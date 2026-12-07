import {familyNames, familyIcons as oldIcons, catalogue as former} from './catalogue.js';
import {newObjects, newTargets} from './new-evidence.js';
import {originalFeatures, originalTargets} from './original-evidence.js';
import {buildOriginalAdvanced} from './objects.js';
import {buildNewObject} from './new-objects.js';
import {caseBits} from './investigations.js';
import {cabinetA} from './cabinet-a.js';
import {cabinetB} from './cabinet-b.js';
import {heritageA} from './heritage-a.js';
import {heritageB} from './heritage-b.js';

const collection={...cabinetA,...cabinetB}, restorations={...heritageA,...heritageB};
const fromBefore={...originalTargets,...newTargets};
export const families={};
export const familyIcons={...oldIcons,radio:'radio',typewriter:'typewriter',musicbox:'musicbox',binoculars:'binoculars',trainmodel:'train',grinder:'grinder',lantern:'lantern',violincase:'violincase'};
for(const [kind,title] of Object.entries(familyNames)){
  const workshop=restorations[kind],features=(newObjects[kind]?.features??originalFeatures[kind]).map(f=>({words:f.options}));
  features[3]={...features[3],point:workshop.legacyPoint??fromBefore[kind].point,normal:workshop.legacyNormal??fromBefore[kind].normal};
  families[kind]={title,features:[...features,...workshop.features],letters:[2,3,4,5].map(i=>former.get(kind+'-d'+i).owner.letter),build(b,bits){
    if(newObjects[kind])buildNewObject(b,kind,0,bits);
    else buildOriginalAdvanced(b,kind,bits);
    workshop.build(b,bits);
  }};
}
Object.assign(families,collection);
export const levels=[
  {name:'Averti',description:'L’ancien Expert. Quatre voyageurs décrivent quatre particularités du même modèle.',axes:4,groups:2},
  {name:'Spécialiste',description:'Une cinquième particularité départage des réparations presque identiques.',axes:5,groups:2},
  {name:'Enquêteur',description:'Six dépositions incomplètes. Il faut croiser les souvenirs de plusieurs voyageurs.',axes:6,groups:3},
  {name:'Orfèvre',description:'Huit particularités possibles. Un seul geste d’atelier sépare les récits les plus proches.',axes:8,groups:3},
  {name:'Expert',description:'Huit voyageurs. Deux autres récits frôlent celui du propriétaire, chacun à un détail différent.',axes:9,groups:2}
];
const sequence=['radio','cat','trainmodel','thermos','typewriter','camera','grinder','bento','musicbox','fan','lantern','clock','binoculars','compass','violincase','tape'];
export const catalogue=new Map(levels.flatMap((_,i)=>sequence.map(kind=>{
  const level=i+1,key=kind+'@'+level;
  return [key,{key,kind,level,...families[kind]}];
})));
export function makeDeck(level){
  const strides=[1,5,9,13,7],starts=[3,6,8,14,0];
  return sequence.map((_,i)=>sequence[(starts[level-1]+i*strides[level-1])%16]+'@'+level);
}
const labels=['Akemi','Ban','Chika','Daigo','Emi','Fumi','Goro','Hana','Isao','Jun','Kaede','Maki','Nana','Rei','Sora','Yuna','Nori','Hina','Keiko','Ren','Suzu','Yoko','Rina','Kai'];
const valueBits=n=>Array.from({length:9},(_,i)=>(n>>i)&1);
const oneBit=axis=>1<<axis;
const axisOf=mask=>Math.log2(mask);
const indices=n=>Array.from({length:n},(_,i)=>i);
const bitCount=n=>{let count=0;while(n){count++;n&=n-1;}return count;};
export function randomSeed(){
  return globalThis.crypto?.getRandomValues?crypto.getRandomValues(new Uint32Array(1))[0]:Math.floor(Math.random()*4294967296);
}
function randomizer(seed){
  let s=seed>>>0;
  const next=()=>{s=(s+0x6D2B79F5)>>>0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)/4294967296;};
  const int=n=>Math.floor(next()*n);
  const mix=array=>{const result=[...array];for(let i=result.length-1;i>0;i--){const j=int(i+1);[result[i],result[j]]=[result[j],result[i]];}return result;};
  return {int,mix};
}
// Each deposition describes a possible specimen. The independent draw is made after
// building that set. Every name can therefore own the object in front of the player.
export function makeFile(c,seed,original=false){
  const rng=randomizer(seed),n=levels[c.level-1].axes,all=indices(n),cut=c.level===1?3:c.level===2?4:c.level===3?4:c.level===4?5:6;
  const shared=[0,1,2,3,4][c.level-1];
  const coarse=rng.mix(all.slice(shared,cut)),fine=all.slice(cut);
  const high=coarse.reduce((mask,i)=>mask|oneBit(i),0);
  const thirds=coarse.filter((_,i)=>i%2===0).reduce((a,v)=>a|oneBit(v),0);
  const groupCodes=[0,high,thirds];
  const codes=[],partners=[];
  for(let g=0;g<levels[c.level-1].groups;g++){
    const axes=rng.mix(fine);
    if(c.level===5){
      const sample=valueBits(0),at=i=>anchorFor(c,i,sample);
      const hardest=8,origin=at(hardest);
      const score=i=>{const f=at(i);return 3*(1-f.normal.reduce((a,x,j)=>a+x*origin.normal[j],0))+Math.hypot(...f.point.map((v,j)=>v-origin.point[j]));};
      const others=axes.filter(i=>i!==hardest).sort((a,b)=>score(b)-score(a));
      axes.splice(0,axes.length,hardest,...(g?others.reverse():others));
    }
    const local=c.level===5?[0,oneBit(axes[0]),oneBit(axes[1]),oneBit(axes[0])|oneBit(axes[1])]:[0,oneBit(axes[0])];
    // The two cabinets of twins differ in finishes as well as in their large fittings.
    const finish=g?rng.int(1<<(n-cut))<<cut:0;
    const start=codes.length;
    local.forEach((mask,i)=>{
      codes.push(groupCodes[g]^finish^mask);
      const neighbors=local.map((v,j)=>({other:start+j,cue:axisOf(v^mask),distance:bitCount(v^mask)})).filter(p=>p.distance===1);
      partners.push(rng.mix(neighbors).map(({other,cue})=>({other,cue})));
    });
  }
  let base=rng.int(512);
  const winner=rng.int(codes.length);
  if(original&&c.level===1&&restorations[c.kind]){
    const old=caseBits(c.kind,5).reduce((a,v,i)=>a|(v<<i),0);
    base=(base&~15)|((old^codes[winner])&15);
  }
  const people=rng.mix(labels),common=rng.mix(all),claims=codes.map((code,id)=>{
    const signature=base^code,shown=new Set(partners[id].map(p=>p.cue));
    if(c.level<=2)all.forEach(i=>shown.add(i));
    else{
      // Incomplete statements must still uniquely identify the specimen they describe.
      const alternatives=codes.filter(v=>v!==code),priority=rng.mix(all);
      for(const other of alternatives){
        if(![...shown].some(i=>(other^code)&oneBit(i)))shown.add(priority.find(i=>(other^code)&oneBit(i)));
      }
      const desired=(c.level===3?4:5)+rng.int(2);
      for(const i of priority){if(shown.size>=desired)break;shown.add(i);}
    }
    const order=c.level<=2?common:rng.mix(all);
    return {name:people[id],signature,axes:order.filter(i=>shown.has(i)),letter:c.letters[rng.int(c.letters.length)]};
  });
  const order=rng.mix(indices(codes.length));
  return {winner,bits:valueBits(base^codes[winner]),claims,partners,order};
}
export function anchorFor(c,cue,bits){
  const feature=c.features[cue];
  const resolve=v=>typeof v==='function'?v(bits):v;
  return {point:resolve(feature.point),normal:resolve(feature.normal)};
}
export function newRun(level){return {deck:makeDeck(level),index:0,round:null,started:false,replay:false};}
export function newRound(){return {seed:randomSeed(),tab:null,pin:null,claim:null,step:0,misses:0,delivered:false};}
export const oldCatalogue=former;
