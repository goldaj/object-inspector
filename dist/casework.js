// Authored close-up investigations. Each case has a physical/readable evidence
// model, three alternative accounts, and an independently evaluated criterion.
// The 3D object remains freely inspectable; the close-up is an optional view
// of its contents, accessories, working parts or associated documents.
import {firstInvestigations} from './casework-a.js';
import {secondInvestigations} from './casework-b.js';
import {thirdInvestigations} from './casework-c.js';
import {fourthInvestigations} from './casework-d.js';
export const investigations = Object.freeze(Object.fromEntries(
  [...firstInvestigations,...secondInvestigations,...thirdInvestigations,...fourthInvestigations].map(x=>[x.key,Object.freeze(x)])
));
export const caseworkFor = key=>Object.hasOwn(investigations,key)?investigations[key]:null;
export function evidenceFacts(d){
  const e=d.evidence;
  switch(d.mechanic){
    case 'inscription': return [e.mark];
    case 'motif': return [e.mark];
    case 'pair': return [e.shape,e.edge].filter(Boolean);
    case 'photo': return [e.frames[e.focus].place,e.frames[e.focus].detail].filter(Boolean);
    case 'clock': return [String(e.hour).padStart(2,'0')+':'+String(e.minute).padStart(2,'0')];
    case 'lid': return [e.contents,e.mark].filter(Boolean);
    case 'audio': return [e.notes.join('-')];
    case 'light': return [e.mark,e.detail].filter(Boolean);
    case 'mirror': return [e.mark];
    case 'dial': return [e.station,e.program].filter(Boolean);
    case 'fragment': return [e.parts.join('')];
    case 'layers': return [e.layers[0].name,e.layers.at(-1).name,e.repair].filter(Boolean);
    case 'timeline': {const history=[...e.events].sort((a,b)=>(a.rank??0)-(b.rank??0));return [history.at(-1).mark,history.map(x=>x.mark).join(' → ')];}
    case 'mechanism': return [e.outcome,e.condition].filter(Boolean);
    case 'route': return [e.stops.at(-1),e.stops.join(' → ')];
    case 'trace': return [e.direction,e.origin,e.detail].filter(Boolean);
    case 'focus': return [e.mark,e.detail].filter(Boolean);
    case 'fold': return [e.mark,e.detail].filter(Boolean);
    case 'balance':return [String(e.mass)+' g',e.material].filter(Boolean);
    case 'lock':return [e.contents,e.mark];
    case 'reflection':return [e.reflected?(e.side==='gauche'?'droite':'gauche'):e.side,e.detail];
    case 'custody': {
      let owner=e.initial;
      for(const event of [...e.events].sort((a,b)=>a.rank-b.rank))if(event.action==='don')owner=event.to;
      return ['propriétaire:'+owner];
    }
    case 'composite':return [...new Set(e.views.flatMap(v=>evidenceFacts(v)))];
    default: throw new Error('Unknown casework mechanic: '+d.mechanic);
  }
}
export function fitsAccount(d,account){
  const facts=evidenceFacts(d);
  return account.want.every(x=>facts.includes(x))&&!(account.not||[]).some(x=>facts.includes(x));
}
export function solveInvestigation(d){
  const matches=d.accounts.flatMap((p,i)=>fitsAccount(d,p)?[i]:[]);
  if(matches.length!==1)throw new Error(d.key+': '+matches.length+' matching accounts');
  return matches[0];
}
export function investigationFile(d,base,c,rng){
  const winner=solveInvestigation(d);
  const claims=d.accounts.map((a,i)=>({name:a.name,story:a.story,letter:c.letters[i%c.letters.length]}));
  return {...base,claims,order:rng.mix([0,1,2]),winner,casework:d.key};
}
export function inspectionMax(d){
  const e=d.evidence;
  switch(d.mechanic){
    case 'photo':return e.frames.length-1;
    case 'balance':return e.refs.length-1;
    case 'composite':return e.views.reduce((n,view)=>n+inspectionMax(view)+1,0)-1;
    case 'layers':return e.layers.length-1;
    case 'timeline':case 'custody':return e.events.length-1;
    case 'lock':return 26;
    case 'route':return e.stops.length-1;
    case 'fragment':return 2;
    case 'dial':case 'pair':case 'focus':case 'mechanism':case 'fold':return 3;
    case 'motif':return 0;
    default:return 1;
  }
}
export function inspectionState(d,value){
  return Number.isInteger(value)&&value>=0&&value<=inspectionMax(d)?value:0;
}
