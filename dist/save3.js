import {catalogue, oldCatalogue, newRun, newRound, makeDeck, makeFile} from './desk.js';
import {readProgress as previousProgress} from './progress.js';
import {caseworkFor,inspectionState} from './casework.js';
export const storageKey='aoba.quai13.v3';
const validInt=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max;
const blank=()=>({version:6,level:1,sound:true,runs:{},album:{},archive:{}});
export const activeRun=state=>state.runs[state.level]??=newRun(state.level);
export function writeProgress(storage,state){try{storage.setItem(storageKey,JSON.stringify(state));}catch{}}
function previousEdition(storage){
  const old=previousProgress(storage),state=blank(),credited=[];
  state.sound=old.sound;
  for(const [key,value] of Object.entries(old.album)){
    const dossier=oldCatalogue.get(key);
    if(!dossier)continue;
    if(dossier.level===5){
      const id=dossier.kind+'@1';
      state.album[id]={first:value.first,name:dossier.owner.name,letter:dossier.owner.letter};
      credited.push(id);
    }else state.archive[key]={first:value.first};
  }
  const ongoing=old.runs?.[5],prior=ongoing?.started?oldCatalogue.get(ongoing.deck[ongoing.index]):null;
  if(credited.length||prior){
    const run=activeRun(state),next=prior?prior.kind+'@1':null;
    run.deck=[...credited,...(next&&!credited.includes(next)?[next]:[]),...run.deck.filter(id=>!credited.includes(id)&&id!==next)];
    run.index=credited.length;run.started=true;
  }
  return state;
}
export function readProgress(storage){
  let data;try{data=JSON.parse(storage.getItem(storageKey));}catch{}
  if(![3,4,5,6].includes(data?.version))return previousEdition(storage);
  const state=blank();state.level=validInt(data.level-1,4)?data.level:1;state.sound=data.sound!==false;
  for(const [key,entry] of Object.entries(data.album||{})){
    if(catalogue.has(key)&&typeof entry?.name==='string'&&typeof entry?.letter==='string')
      state.album[key]={first:!!entry.first,name:entry.name,letter:entry.letter};
  }
  for(const [key,entry] of Object.entries(data.archive||{}))if(oldCatalogue.has(key)&&entry)state.archive[key]={first:!!entry.first};
  for(let level=1;level<=5;level++){
    const r=data.runs?.[level],ids=makeDeck(level);
    if(!r||!Array.isArray(r.deck)||r.deck.length!==ids.length||new Set(r.deck).size!==ids.length||!r.deck.every(id=>ids.includes(id))||!validInt(r.index,ids.length))continue;
    const run=state.runs[level]={...newRun(level),deck:r.deck,index:r.index,started:!!r.started,replay:!!r.replay};
    const raw=r.round,c=catalogue.get(r.deck[r.index]);
    if(!c||!raw||!validInt(raw.seed,0xffffffff))continue;
    const generation=data.version===6&&raw.generation===6&&caseworkFor(c.key)?6:data.version>=5&&raw.generation===5?5:4;
    const file=makeFile(c,raw.seed,!run.replay,generation),validId=id=>validInt(id,file.claims.length-1);
    const claim=null;
    const step=claim!==null&&validInt(raw.step,file.partners[claim].length-1)?raw.step:0;
    run.round={...newRound(),seed:raw.seed,generation,tab:data.version>=4&&validId(raw.tab)?raw.tab:null,pin:data.version>=4&&validId(raw.pin)?raw.pin:null,claim,step,
      misses:validInt(raw.misses,1000000)?raw.misses:0,delivered:!!raw.delivered&&!!state.album[c.key],...(generation===6?{inspection:inspectionState(caseworkFor(c.key),raw.inspection)}:{})};
  }
  return state;
}
