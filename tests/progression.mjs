import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogue, makeDeck, matchingNotes, newRound, oldOrder, tutorialExtension } from '../dist/catalogue.js';
import { caseBits, kinds } from '../dist/investigations.js';
import { activeRun, readProgress, storageKey, writeProgress } from '../dist/progress.js';
import { campaign } from '../dist/cases.js';

function memory(entries = {}) {
  const store = new Map(Object.entries(entries));
  return {
    getItem: key => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value)
  };
}

function assertPermutation(actual, expected) {
  assert.equal(actual.length, expected.length);
  assert.deepEqual(new Set(actual), new Set(expected));
}

function legacy(index, order = campaign) {
  const keys = order.map(([kind, v]) => kind + v);
  const album = Object.fromEntries(keys.slice(0, index).map((key, i) => [key, {
    kind: order[i][0], v: order[i][1], first: i % 2 === 0
  }]));
  return { index, misses: [], delivered: false, album, completed: 0,
    bonus: null, order: [2, 0, 1], sound: false, started: true };
}

const fromV1 = old => readProgress(memory({'aoba.quai13.v1': JSON.stringify(old)}));

test('the five campaigns contain 56 distinct files from eight families', () => {
  assert.equal(kinds.length, 8);
  const decks = [1, 2, 3, 4, 5].map(makeDeck);
  assert.deepEqual(decks.map(d => d.length), [24, 8, 8, 8, 8]);
  assertPermutation(decks.flat(), [...catalogue.keys()]);
  assert.equal(catalogue.size, 56);
  for (const [i, deck] of decks.entries()) {
    for (const kind of kinds) {
      assert.equal(deck.filter(id => catalogue.get(id).kind === kind).length, i === 0 ? 3 : 1);
    }
    for (const id of deck) assert.equal(catalogue.get(id).level, i + 1);
  }
  for (const kind of kinds) {
    const profiles = [2, 3, 4, 5].map(level => caseBits(kind, level));
    assert.equal(new Set(profiles.map(bits => bits.join(''))).size, 4, kind);
    for (let i = 0; i < 4; i++) assert.deepEqual(new Set(profiles.map(bits => bits[i])), new Set([0, 1]));
  }
  assert.throws(() => caseBits('missing', 4));
});

test('every report has one matching witness and the owner writes the letter', () => {
  for (const c of catalogue.values()) {
    const owner = c.claims[c.winner];
    assert.equal(c.owner.name, owner.name, c.key);
    assert.ok(c.owner.letter.trim().length > 0);
    assert.equal(new Set(c.claims.map(w => w.name)).size, c.claims.length, c.key);
    const round = newRound(c);
    assertPermutation(round.order, c.claims.map((_, i) => i));
    if (c.level === 1) {
      assert.deepEqual(c.claims.filter(w => w.claim === c.owner.claim), [owner]);
      assert.equal(c.v, c.winner);
      assert.ok(c.mark && c.hint);
      continue;
    }
    assert.deepEqual(c.bits, caseBits(c.kind, c.level));
    assert.deepEqual(c.axes.length, [2, 2, 3, 4][c.level - 2]);
    const truth = c.axes.map(axis => c.features[axis].options[c.bits[axis]]);
    const claims = c.claims.map(w => w.details);
    assert.equal(new Set(claims.map(row => JSON.stringify(row))).size, claims.length, c.key);
    for (const row of claims) {
      assert.equal(row.length, c.axes.length);
      row.forEach((item, i) => assert.ok(c.features[c.axes[i]].options.includes(item), c.key));
    }
    assert.deepEqual(c.claims.filter(w => w.details.every((text, i) => text === truth[i])), [owner], c.key);
    if (c.level === 2) {
      assert.equal(c.claims.filter(w => w.details[0] === truth[0]).length, 2, c.key);
    }
    if (c.level < 4) continue;
    assert.equal(round.phase, 'observe');
    assert.equal(matchingNotes(c, round), false);
    for (const order of round.optionOrder) assertPermutation(order, [0, 1]);
    // Every binary notebook is possible, but exactly one agrees with all physical details.
    for (let code = 0; code < 2 ** c.axes.length; code++) {
      const notes = c.axes.map((_, i) => (code >> i) & 1);
      const correct = notes.every((n, i) => n === c.bits[c.axes[i]]);
      assert.equal(matchingNotes(c, { notes }), correct, c.key);
    }
  }
});

test('v1 migration preserves a shuffled replay, delivery, sound and first-attempt history', () => {
  for (const replay of [false, true]) {
    const order = replay ? [...campaign].reverse() : campaign;
    for (const index of [0, 5, 11, 12]) {
      const old = legacy(index, order);
      if (replay) {
        old.completed = 1;
        old.bonus = order;
        old.album = legacy(12).album; // Collected letters survive subsequent playthroughs.
      }
      if (index < 12) {
        const winner = order[index][1];
        old.misses = [(winner + 1) % 3];
        old.delivered = index === 5;
      }
      const state = fromV1(old);
      const run = activeRun(state);
      assert.equal(state.sound, false);
      assert.equal(run.index, index);
      assert.deepEqual(run.deck, [...order.map(([k, v]) => k + v), ...tutorialExtension()]);
      for (const [key, value] of Object.entries(old.album)) {
        assert.equal(state.album[key].first, value.first);
      }
      if (index === 12) {
        assert.equal(run.round, null);
        assert.equal(run.deck[index], tutorialExtension()[0]);
      } else {
        assert.deepEqual(run.round.order, old.order);
        assert.deepEqual(run.round.misses, old.misses);
        assert.equal(run.round.delivered, old.delivered);
        if (old.delivered) assert.ok(state.album[run.deck[index]]);
      }
      const storage = memory();
      writeProgress(storage, state);
      assert.deepEqual(readProgress(storage), state);
    }
  }
});

test('expert notes and the position of every displayed answer survive reopening the game', () => {
  const storage = memory();
  const state = readProgress(storage);
  state.level = 5;
  const run = activeRun(state);
  run.started = true;
  run.index = 3;
  const c = catalogue.get(run.deck[run.index]);
  run.round = newRound(c);
  run.round.cursor = 2;
  run.round.notes = c.axes.slice(0, 2).map(axis => c.bits[axis]);
  run.round.help = 1;
  for (const phase of ['observe', 'claim']) {
    if (phase === 'claim') {
      run.round.notes = c.axes.map(axis => c.bits[axis]);
      run.round.cursor = 3;
      run.round.phase = phase;
      run.round.witness = c.winner;
      run.round.revisions = 1;
    }
    writeProgress(storage, state);
    assert.deepEqual(readProgress(storage), state);
  }
  state.level = 3;
  activeRun(state).started = true;
  writeProgress(storage, state);
  const reopened = readProgress(storage);
  assert.equal(reopened.level, 3);
  reopened.level = 5;
  assert.deepEqual(activeRun(reopened), run);
});

test('malformed saves recover valid dossiers and known souvenirs', () => {
  assert.equal(readProgress(memory({[storageKey]: '{'})).level, 1);
  const old = legacy(2);
  old.bonus = [['tape', 9], ['tape', 9]];
  old.order = [2, 2, 2];
  old.misses = [9, 'bad', oldOrder()[2], 0, 0];
  const migrated = fromV1(old);
  const initial = activeRun(migrated);
  assert.deepEqual(initial.deck.slice(0, 12), oldOrder());
  assertPermutation(initial.round.order, [0, 1, 2]);
  assert.deepEqual(initial.round.misses, [0]);
  const state = readProgress(memory());
  state.level = 5;
  state.album = { cat1: { first: true }, irrelevant: { first: true } };
  const r = activeRun(state);
  const c = catalogue.get(r.deck[0]);
  r.round = {
    order: [7, 0], phase: 'claim', notes: [0, 1, 'oops'], optionOrder: [[0, 0]],
    cursor: 42, witness: 'unknown', misses: [19, c.winner, 19], revisions: -1
  };
  state.runs[2] = { index: 900, deck: ['cat-d2'], round: {} };
  const restored = readProgress(memory({[storageKey]: JSON.stringify(state)}));
  const round = activeRun(restored).round;
  assert.deepEqual(restored.album, { cat1: { first: true } });
  assert.equal(restored.runs[2], undefined);
  assert.equal(round.phase, 'observe');
  assert.equal(round.cursor, 0);
  assert.equal(round.witness, null);
  assert.deepEqual(round.misses, []);
  assertPermutation(round.order, [0, 1, 2, 3]);
  round.optionOrder.forEach(order => assertPermutation(order, [0, 1]));
});
