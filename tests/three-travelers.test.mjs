import test from 'node:test';
import assert from 'node:assert/strict';
import {catalogue,makeFile,makeDeck} from '../dist/desk.js';
test('all 80 cases retain unique owner with three short testimonies',()=>{
 assert.equal(catalogue.size,80);
 for(let level=1;level<=5;level++)assert.equal(makeDeck(level).length,16);
 for(const c of catalogue.values())for(let seed=0;seed<128;seed++){
  const f=makeFile(c,seed,true);
  assert.equal(f.claims.length,3);
  assert.equal(new Set(f.order).size,3);
  const matches=f.claims.flatMap((p,i)=>{
   assert.equal(p.axes.length,2);
   assert.equal(new Set(p.axes).size,2);
   for(const a of p.axes)assert.ok(c.features[a]?.words?.length>=2);
   return p.axes.every(a=>((p.signature>>a)&1)===f.bits[a])?[i]:[];
  });
  assert.deepEqual(matches,[f.winner]);
  assert.deepEqual(makeFile(c,seed,true),f);
 }
});

test('camera expert uses authored visual deduction and all owners are possible',()=>{
 const c=catalogue.get('camera@5'), winners=new Set();
 for(let seed=0;seed<128;seed++){
  const f=makeFile(c,seed,true);assert.equal(f.mystery,'camera');winners.add(f.winner);
  for(const p of f.claims){assert.equal(p.guide,(p.signature>>7)&1);assert.equal(p.jig,(p.signature>>8)&1);assert.ok(p.story);}
 }
 assert.equal(winners.size,3);
});

test('fan expert uses repair samples with consistent visual evidence',()=>{
 const c=catalogue.get('fan@5'), winners=new Set();
 for(let seed=0;seed<128;seed++){
  const f=makeFile(c,seed,true);assert.equal(f.mystery,'fan');winners.add(f.winner);
  for(const p of f.claims){assert.equal(p.art,'fan');assert.equal(p.guide,(p.signature>>7)&1);assert.equal(p.jig,(p.signature>>8)&1);assert.ok(p.story);}
 }
 assert.equal(winners.size,3);
});

import {mysteries,renderEvidence} from '../dist/mysteries.js';
import {readProgress,writeProgress,storageKey} from '../dist/save3.js';
test('every expert has distinct personal visual samples; both clues are independently necessary',()=>{
 const keys=[...catalogue.values()].filter(c=>c.level===5);
 assert.equal(Object.keys(mysteries).length,16);
 const allNames=new Set();
 for(const c of keys){
  const dossier=mysteries[c.kind];
  assert.ok(dossier);
  for(const p of dossier.profiles){assert.ok(!allNames.has(p.name));allNames.add(p.name);assert.ok(p.story.length<220);}
  for(let i=0;i<2;i++){
   const a=renderEvidence(c.kind,i,0),b=renderEvidence(c.kind,i,1);
   assert.notEqual(a,b);assert.match(a,/<svg .*role="img"/);assert.match(b,/<figcaption>/);
  }
  const winners=new Set(),variants=new Set();
  for(let seed=0;seed<256;seed++){
   const f=makeFile(c,seed);assert.equal(f.mystery,c.kind);
   winners.add(f.winner);variants.add(f.bits.slice(7).join(''));
   for(const axis of [7,8]){
    const matches=f.claims.flatMap((p,i)=>((p.signature>>axis)&1)===f.bits[axis]?[i]:[]);
    assert.equal(matches.length,2);assert.ok(matches.includes(f.winner));
   }
   for(const p of f.claims){
    assert.equal(p.guide,(p.signature>>7)&1);assert.equal(p.jig,(p.signature>>8)&1);
    assert.deepEqual(p.axes,[7,8]);
   }
  }
  assert.equal(winners.size,3);assert.equal(variants.size,4);
 }
 assert.equal(allNames.size,48);
});
test('upgrading a v4 round preserves physical specimen, owner, order and album; new rounds use v5',()=>{
 const db=new Map(),storage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
 for(const kind of ['compass','camera','fan','radio','trainmodel']){
  const key=kind+'@5',deck=makeDeck(5),seed=123;
  const legacy=makeFile(catalogue.get(key),seed,true,4),person=legacy.claims[legacy.winner];
  const album={[key]:{first:true,name:person.name,letter:person.letter}};
  storage.setItem(storageKey,JSON.stringify({version:4,level:5,sound:true,album,runs:{5:{deck,index:deck.indexOf(key),started:true,round:{seed,tab:1,pin:2,misses:1,delivered:true}}}}));
  const state=readProgress(storage),r=state.runs[5].round;
  assert.equal(state.version,6);assert.equal(r.generation,4);assert.equal(r.delivered,true);
  assert.deepEqual(state.album,album);assert.equal(r.tab,1);assert.equal(r.pin,2);
  assert.deepEqual(makeFile(catalogue.get(key),r.seed,true,r.generation),legacy);
  writeProgress(storage,state);assert.deepEqual(readProgress(storage),state);
 }
});
