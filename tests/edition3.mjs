import test from 'node:test';
import assert from 'node:assert/strict';
import {catalogue,makeDeck,makeFile,newRound,families,anchorFor} from '../dist/desk.js';
import {caseBits,kinds} from '../dist/investigations.js';
import {readProgress,writeProgress,activeRun} from '../dist/save3.js';
import {zoomAt,bindInspection,maxZoom} from '../dist/inspection.js';

test('each level has all sixteen models and every partial account identifies precisely one of the possible physical specimens',()=>{
  assert.equal(catalogue.size,80);
  for(let level=1;level<=5;level++){
    const deck=makeDeck(level);
    assert.equal(deck.length,16);assert.equal(new Set(deck).size,16);
    for(const key of deck){
      const c=catalogue.get(key);assert.equal(c.level,level);assert.equal(c.features.length,9);
      for(const f of c.features){assert.equal(f.words.length,2);assert.notEqual(...f.words);}
      const owners=new Set(),positions=new Set();
      for(let seed=0;seed<96;seed++){
        const f=makeFile(c,seed,true),{claims,winner,bits}=f;
        assert.equal(claims.length,[4,4,6,6,8][level-1]);
        assert.equal(new Set(claims.map(p=>p.name)).size,claims.length);
        owners.add(winner);positions.add(f.order.indexOf(winner));
        const actual=bits.reduce((a,b,i)=>a|(b<<i),0);
        assert.equal(claims[winner].signature,actual);
        if(level===1&&kinds.includes(c.kind))assert.deepEqual(bits.slice(0,4),caseBits(c.kind,5));
        for(const [i,w] of claims.entries()){
          assert.deepEqual(claims.filter(q=>w.axes.every(axis=>!((q.signature^w.signature)&(1<<axis)))),[w]);
          assert.equal(f.partners[i].length,level===5?2:1);
          for(const p of f.partners[i]){
            assert.equal(w.signature^claims[p.other].signature,1<<p.cue);
            assert.ok(w.axes.includes(p.cue));assert.ok(claims[p.other].axes.includes(p.cue));
            const hit=anchorFor(c,p.cue,bits);
            for(const vec of Object.values(hit))assert.ok(vec?.length===3&&vec.every(Number.isFinite),key+' cue '+p.cue);
          }
        }
        if(level===5){
          assert.ok(claims.every(q=>(q.signature&15)===(actual&15)));
          assert.equal(new Set(f.partners[winner].map(p=>p.cue)).size,2);
        }
      }
      assert.equal(owners.size,[4,4,6,6,8][level-1]);assert.equal(positions.size,owners.size);
    }
  }
  assert.equal(Object.keys(families).length,16);
});

test('earned letters survive both migrations; choosing and partially justifying a hypothesis survives a reload',()=>{
  const db=new Map(),storage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
  db.set('aoba.quai13.v2',JSON.stringify({version:2,level:5,sound:false,album:{'cat-d5':{first:true},'thermos-d3':{first:false}},runs:{}}));
  const state=readProgress(storage);assert.equal(state.level,1);assert.equal(state.sound,false);
  assert.ok(state.archive['thermos-d3']);assert.ok(state.album['cat@1'].letter);
  assert.equal(activeRun(state).deck[0],'cat@1');assert.equal(activeRun(state).index,1);
  state.level=5;const r=activeRun(state);
  r.round={...newRound(),claim:2,pin:4,tab:2,step:1,misses:1};writeProgress(storage,state);
  assert.deepEqual(readProgress(storage),state);
  db.clear();db.set('aoba.quai13.v1',JSON.stringify({index:1,started:true,sound:false,album:{cat1:{first:true}}}));
  assert.ok(readProgress(storage).archive.cat1);
});
test('touch pinch follows the midpoint, pans with both fingers, and neither release nor cancellation can submit an answer',()=>{
  const listeners={},handlers={};let view={zoom:1,pan:{x:0,y:0}},taps=0,rotations=0;
  const centre={x:180,y:160},size={x:360,y:320};
  const stage={addEventListener:(n,f)=>listeners[n]=f,getBoundingClientRect:()=>({left:20,top:10}),setPointerCapture(){},clientHeight:320};
  Object.assign(handlers,{view:()=>view,start(){},end(){},rotate:()=>rotations++,tap:()=>taps++,zoom:(v,from,to,z)=>{view=zoomAt(v,from,to,z,centre,size);}});
  const cancel=bindInspection(stage,handlers);
  const send=(type,id,x,y)=>listeners[type]({type,pointerId:id,button:0,pointerType:'touch',clientX:x+20,clientY:y+10});
  send('pointerdown',1,60,105);send('pointerdown',2,140,105);
  send('pointermove',1,20,105);send('pointermove',2,180,105);
  assert.deepEqual(view,{zoom:2,pan:{x:80,y:55}});
  send('pointermove',1,40,130);send('pointermove',2,200,130);
  assert.deepEqual(view,{zoom:2,pan:{x:100,y:80}});
  send('pointerup',1,40,130);send('pointermove',2,210,130);send('pointerup',2,210,130);
  assert.equal(rotations,1);assert.equal(taps,0);
  send('pointerdown',3,20,20);send('pointercancel',3,20,20);
  send('pointerdown',4,20,20);cancel();send('pointerup',4,20,20);assert.equal(taps,0);
  send('pointerdown',5,20,20);send('pointerup',5,20,20);assert.equal(taps,1);
  assert.equal(zoomAt(view,centre,centre,100,centre,size).zoom,maxZoom);
  const reset=zoomAt(view,centre,centre,-1,centre,size);assert.equal(reset.zoom,1);assert.ok(!reset.pan.x&&!reset.pan.y);
});
