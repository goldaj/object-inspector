import test from 'node:test';
import assert from 'node:assert/strict';
import {catalogue,makeFile,newRound,makeDeck} from '../dist/desk.js';
import {caseworkFor,investigations,evidenceFacts,fitsAccount,solveInvestigation,inspectionMax,inspectionState} from '../dist/casework.js';
import {inspectionVisual,investigationView} from '../dist/casework-view.js';
import {portraitFor} from '../dist/portraits.js';
import {readProgress,writeProgress,storageKey} from '../dist/save3.js';
test('every authored investigation is playable, has one owner and a distinct visual proof; Expert remains intact',()=>{
 for(const [key,d] of Object.entries(investigations)){
  const c=catalogue.get(key);assert.ok(c&&c.level<5,key);
  const actual=evidenceFacts(d);assert.ok(actual.length>0,key);
  assert.equal(d.accounts.length,3);assert.equal(d.accounts.filter(a=>fitsAccount(d,a)).length,1,key);
  assert.ok(d.proof.length>20);
  assert.equal(newRound(c).generation,6);
  assert.equal(new Set(d.accounts.map(a=>a.name)).size,3);
  assert.ok(d.accounts.every(a=>a.story.length<200&&portraitFor(a.name)));
  const seen=new Set();
  for(let n=0;n<128;n++){
   const f=makeFile(c,n,true,6);assert.equal(f.casework,key);assert.equal(f.winner,solveInvestigation(d));assert.equal(f.claims[f.winner].name,d.accounts[f.winner].name);seen.add(f.order.indexOf(f.winner));
  }
  assert.equal(seen.size,3,key);
  let distinct=new Set();
  for(let v=0;v<=inspectionMax(d);v++){
   const view=inspectionVisual(d,v);assert.match(view.svg,/^<svg/);assert.ok(view.observation);distinct.add(view.svg);
   assert.match(investigationView(d,v),/data-inspection-visual/);
  }
  assert.equal(distinct.size,inspectionMax(d)+1,key);
  assert.equal(inspectionState(d,-1),0);
 }
 for(const c of catalogue.values())if(c.level===5){assert.equal(caseworkFor(c.key),null);assert.deepEqual(makeFile(c,65,true,6),makeFile(c,65,true,5));}
 assert.ok(new Set(Object.values(investigations).map(x=>x.mechanic)).size>=12);
});
test('casework migration preserves old in-flight puzzles and new inspection progress',()=>{
 const db=new Map(),storage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
 const deck=makeDeck(1),key=deck.find(k=>caseworkFor(k)),c=catalogue.get(key),seed=71;
 const old={version:5,level:1,sound:false,runs:{1:{deck,index:deck.indexOf(key),started:true,round:{seed,generation:5,misses:1,tab:2}}},album:{},archive:{}};
 storage.setItem(storageKey,JSON.stringify(old));let restored=readProgress(storage);
 assert.equal(restored.runs[1].round.generation,5);
 assert.equal(makeFile(c,seed,true,restored.runs[1].round.generation).casework,undefined);
 restored.runs[1].round={...newRound(c),seed,inspection:inspectionMax(caseworkFor(key)),misses:1,tab:2};
 writeProgress(storage,restored);assert.deepEqual(readProgress(storage),restored);
});
test('full authored campaign and advanced evidence rules',()=>{
 assert.equal(Object.keys(investigations).length,64);
 for(let level=1;level<=4;level++)assert.equal(Object.keys(investigations).filter(k=>k.endsWith('@'+level)).length,16);
 const lock=caseworkFor('bento@4');
 const correct=lock.evidence.code.reduce((acc,n)=>acc*3+n,0);
 for(let value=0;value<=26;value++){
  const art=inspectionVisual(lock,value);
  assert.equal(art.observation.includes('Compartiment ouvert'),value===correct);
  assert.equal(art.svg.includes('SORA'),value===correct);
 }
 const radio=caseworkFor('radio@4');
 assert.deepEqual(evidenceFacts(radio),['propriétaire:Aoi']);
 assert.deepEqual(evidenceFacts({...radio,evidence:{...radio.evidence,events:[...radio.evidence.events].reverse()}}),['propriétaire:Aoi']);
 const camera=caseworkFor('camera@4');
 assert.ok(evidenceFacts(camera).includes('droite'));
 assert.match(inspectionVisual(camera.evidence.views[0],0).observation,/gauche/);
 assert.match(inspectionVisual(camera.evidence.views[0],1).observation,/droite/);
});
