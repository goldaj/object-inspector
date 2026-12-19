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
