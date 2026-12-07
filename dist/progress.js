import {catalogue,makeDeck,newRun,newRound,matchingNotes,oldOrder,tutorialExtension} from './catalogue.js';
export const storageKey='aoba.quai13.v2';
const legacyKey='aoba.quai13.v1';
const fresh=()=>({version:2,level:1,runs:{},album:{},sound:true});
const bounded=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max;
const permutation=(values,reference)=>Array.isArray(values)&&values.length===reference.length&&new Set(values).size===reference.length&&values.every(x=>reference.includes(x));
function readJson(storage,key){try{return JSON.parse(storage.getItem(key));}catch{return null;}}
export function writeProgress(storage,state){try{storage.setItem(storageKey,JSON.stringify(state));}catch{}}
export function activeRun(state){return state.runs[state.level]??=newRun(state.level);}
function migrate(x){
  const state=fresh();
  if(!x||!bounded(x.index,12))return state;
  state.sound=x.sound!==false;
  const ids=oldOrder(),oldDeck=Array.isArray(x.bonus)?x.bonus.map(entry=>Array.isArray(entry)?entry.join(''):''):ids;
  const deck=permutation(oldDeck,ids)?oldDeck:ids;
  const run={deck:[...deck,...tutorialExtension()],index:x.index,started:Boolean(x.started||x.index),round:null};
  state.runs[1]=run;
  for(const [key,value] of Object.entries(x.album||{})){
    if(ids.includes(key)&&value)state.album[key]={first:Boolean(value.first)};
  }
  if(x.index<12 && run.started){
    const c=catalogue.get(deck[x.index]),round=newRound(c);
    if(permutation(x.order,[0,1,2]))round.order=x.order;
    round.misses=Array.isArray(x.misses)?[...new Set(x.misses.filter(i=>[0,1,2].includes(i)&&i!==c.winner))]:[];
    round.delivered=x.delivered===true;
    if(round.delivered && !state.album[c.key])state.album[c.key]={first:!round.misses.length};
    run.round=round;
  }
  return state;
}
function restoreRound(c,x){
  if(!x||!c)return null;
  const round=newRound(c),choices=c.claims.map((_,i)=>i);
  if(permutation(x.order,choices))round.order=x.order;
  round.misses=Array.isArray(x.misses)?[...new Set(x.misses.filter(i=>choices.includes(i)&&i!==c.winner))]:[];
  round.delivered=x.delivered===true;round.revisions=bounded(x.revisions,100000)?x.revisions:0;
  round.help=bounded(x.help,10)?x.help:0;
  if(c.level>=4){
    round.notes=Array.isArray(x.notes)?x.notes.slice(0,c.axes.length).map(n=>n===0||n===1?n:null):[];
    const complete=c.axes.every((_,i)=>[0,1].includes(round.notes[i]));
    round.phase=x.phase==='claim'&&complete?'claim':'observe';
    round.cursor=bounded(x.cursor,c.axes.length-1)?x.cursor:0;
    if(Array.isArray(x.optionOrder))round.optionOrder=round.optionOrder.map((order,i)=>permutation(x.optionOrder[i],[0,1])?x.optionOrder[i]:order);
  }
  round.witness=choices.includes(x.witness)?x.witness:null;
  if(c.level>=4 && !matchingNotes(c,round))round.delivered=false;
  if(c.level===5 && x.phase==='locate' && matchingNotes(c,round) && round.witness===c.winner)round.phase='locate';
  return round;
}
export function readProgress(storage){
  const x=readJson(storage,storageKey);
  if(!x||x.version!==2)return migrate(readJson(storage,legacyKey));
  const state=fresh();
  state.level=bounded(x.level,5)&&x.level>0?x.level:1;state.sound=x.sound!==false;
  for(const [key,value] of Object.entries(x.album||{}))if(catalogue.has(key)&&value)state.album[key]={first:Boolean(value.first)};
  for(let level=1;level<=5;level++){
    const run=x.runs?.[level];
    if(!run)continue;
    const ids=makeDeck(level);
    if(!permutation(run.deck,ids)||!bounded(run.index,ids.length))continue;
    state.runs[level]={deck:run.deck,index:run.index,started:Boolean(run.started),round:restoreRound(catalogue.get(run.deck[run.index]),run.round)};
  }
  return state;
}
