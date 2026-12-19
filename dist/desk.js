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
  {name:'Averti',description:'L’ancien Expert. Trois voyageurs décrivent deux détails du même modèle.',axes:4,groups:2},
  {name:'Spécialiste',description:'Compare deux détails parmi cinq particularités possibles.',axes:5,groups:2},
  {name:'Enquêteur',description:'Compare deux détails parmi six particularités possibles.',axes:6,groups:3},
  {name:'Orfèvre',description:'Compare deux détails parmi huit particularités possibles.',axes:8,groups:3},
  {name:'Expert',description:'Compare deux détails parmi neuf particularités possibles.',axes:9,groups:2}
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
const labels=['Akemi','Ban','Chika','Daigo','Emi','Fumi','Goro','Hana','Isao','Jun','Kaede','Maki','Nana','Rei','Sora','Yuna','Nori','Hina','Keiko','Ren','Suzu','Yoko','Rina','Kai','Aoi','Itsuki','Mio','Toma','Yui','Riku','Nao','Koharu','Shin','Mizuki','Kenta','Ayame','Saki','Hibiki','Nozomi','Tsubasa'];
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
  const rng=randomizer(seed),n=levels[c.level-1].axes;
  if(c.kind==='compass'&&c.level===5)return compassMystery(c,rng);
  if(c.kind==='camera'&&c.level===5)return cameraMystery(c,rng);
  if(c.kind==='fan'&&c.level===5)return fanMystery(c,rng);
  const pool=indices(n).filter(i=>i>=Math.max(0,n-3));
  const chosen=rng.mix(pool);
  const a=chosen[0],b=chosen[1];
  const codes=[0,oneBit(a),oneBit(b)];
  let base=rng.int(512);
  const winner=rng.int(3);
  if(original&&c.level===1&&restorations[c.kind]){
    const old=caseBits(c.kind,5).reduce((a,v,i)=>a|(v<<i),0);
    base=(base&~15)|((old^codes[winner])&15);
  }
  const people=rng.mix(labels);
  const claims=codes.map((code,id)=>({name:people[id],signature:base^code,axes:[a,b],letter:c.letters[rng.int(c.letters.length)]}));
  const partners=codes.map((code,id)=>codes.flatMap((other,j)=>j===id?[]:[{other:j,cue:indices(n).find(i=>(code^other)&oneBit(i))}]));
  return {winner,bits:valueBits(base^codes[winner]),claims,partners,order:rng.mix([0,1,2])};
}
export function anchorFor(c,cue,bits){
  const feature=c.features[cue];
  const resolve=v=>typeof v==='function'?v(bits):v;
  return {point:resolve(feature.point),normal:resolve(feature.normal)};
}
export function newRun(level){return {deck:makeDeck(level),index:0,round:null,started:false,replay:false};}
export function newRound(){return {seed:randomSeed(),tab:null,pin:null,claim:null,step:0,misses:0,delivered:false};}
export const oldCatalogue=former;

// Authored deduction pilot: workshop habits and visible tool samples, not literal object descriptions.
function compassMystery(c,rng){
 const a=7,b=8,base=rng.int(512)&~((1<<a)|(1<<b));
 const codes=[0,1<<a,1<<b],winner=rng.int(3);
 const profiles=[
 {name:'Mina',coat:'#536c61',hair:'#47372e',guide:0,jig:0,story:'Je termine les restaurations dans mon atelier. Je travaille toujours avec mes deux gabarits.'},
 {name:'Haru',coat:'#8a6957',hair:'#302c29',guide:1,jig:0,story:'Je restaure les instruments anciens. Mes gabarits ne quittent jamais ma sacoche.'},
 {name:'Ren',coat:'#526c89',hair:'#514039',guide:0,jig:1,story:'Je viens de fermer mon atelier. Je garde mes outils de réglage avec moi.'}
 ];
 const claims=profiles.map((p,id)=>({...p,signature:base^codes[id],axes:[a,b],letter:c.letters[id%c.letters.length]}));
 const partners=codes.map((code,id)=>codes.flatMap((other,j)=>j===id?[]:[{other:j,cue:[a,b].find(i=>(code^other)&(1<<i))}]));
 return {winner,bits:valueBits(base^codes[winner]),claims,partners,order:rng.mix([0,1,2]),mystery:true};
}

// Camera workshop: the offset guide and seal template identify the repairer.
function cameraMystery(c,rng){
 const a=7,b=8,base=rng.int(512)&~((1<<a)|(1<<b));
 const codes=[0,1<<a,1<<b],winner=rng.int(3);
 const profiles=[
 {name:'Akemi',coat:'#775b69',hair:'#392d29',guide:0,jig:0,story:'Je répare les appareils de presse. Je conserve mes deux gabarits de contrôle.'},
 {name:'Daigo',coat:'#586c79',hair:'#302c29',guide:1,jig:0,story:'Je travaille dans un studio. Mes outils de réglage sont dans ma sacoche.'},
 {name:'Yuna',coat:'#80764e',hair:'#514039',guide:0,jig:1,story:'Je restaure les appareils argentiques. Je rapporte mes outils de contrôle chez moi.'}
 ];
 const claims=profiles.map((p,id)=>({...p,signature:base^codes[id],axes:[a,b],letter:c.letters[id%c.letters.length]}));
 const partners=codes.map((code,id)=>codes.flatMap((other,j)=>j===id?[]:[{other:j,cue:[a,b].find(i=>(code^other)&(1<<i))}]));
 return {winner,bits:valueBits(base^codes[winner]),claims,partners,order:rng.mix([0,1,2]),mystery:'camera'};
}

function fanMystery(c,rng){
 const a=7,b=8,base=rng.int(512)&~((1<<a)|(1<<b));
 const codes=[0,1<<a,1<<b],winner=rng.int(3);
 const profiles=[
 {name:'Chika',coat:'#866477',hair:'#392d29',guide:0,jig:0,story:'Je répare les éventails pour le théâtre. Voici mes échantillons de couture et de papier.'},
 {name:'Fumi',coat:'#607b66',hair:'#302c29',guide:1,jig:0,story:'Je prépare les accessoires du prochain spectacle. Je garde mes essais de réparation.'},
 {name:'Isao',coat:'#78674d',hair:'#514039',guide:0,jig:1,story:'Je restaure les éventails anciens. Ces échantillons me servent de référence.'}
 ];
 const claims=profiles.map((p,id)=>({...p,signature:base^codes[id],axes:[a,b],letter:c.letters[id%c.letters.length],art:'fan'}));
 const partners=codes.map((code,id)=>codes.flatMap((other,j)=>j===id?[]:[{other:j,cue:[a,b].find(i=>(code^other)&(1<<i))}]));
 return {winner,bits:valueBits(base^codes[winner]),claims,partners,order:rng.mix([0,1,2]),mystery:'fan'};
}
