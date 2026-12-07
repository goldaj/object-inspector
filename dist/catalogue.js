import {campaign,residents,directions,names,icons,shuffle} from './cases.js';
import {objectInfo} from './objects.js?edition=2';
import {newObjects} from './new-evidence.js';
import {originalFeatures} from './original-evidence.js';
import {caseBits,kinds} from './investigations.js';

const letters={
  cat:[
    ['Yone','Je le laisse sur le tabouret du salon de thé. Les habitués tirent une chaise pour lui avant de s’asseoir.'],
    ['Tatsuo','Mon père lui racontait sa journée en fermant boutique. Ce soir, j’ai quelque chose à lui raconter à mon tour.'],
    ['Suzu','En rentrant, je l’ai posé sur le rebord de la fenêtre. Le chat du voisin est venu lui donner un coup de tête.'],
    ['Noboru','Je l’ai enveloppé dans mon écharpe pour le trajet. La dame en face de moi lui a souhaité bon voyage.']
  ],
  tape:[
    ['Isao','La première chanson commence au milieu du refrain. C’est là que ma mère avait enfin trouvé la touche rouge.'],
    ['Rina','J’enregistre le son de chaque gare. À Aoba, on entend le marchand de marrons juste après le carillon.'],
    ['Kenta','Dans notre groupe, le seul qui savait garder le rythme, c’était le clignotant de la camionnette. On l’entend sur la démo.'],
    ['Misaki','La cassette dit « leçon d’anglais ». Dessus, c’est ma meilleure amie qui essaie de m’apprendre à siffler.']
  ],
  camera:[
    ['Sei','Je prends une photo de la même table chaque dimanche. Cette semaine, il y aura une chaise haute en plus.'],
    ['Nana','Mon chien change de trottoir dès qu’il voit l’objectif. J’ai tout un album de queues qui sortent du cadre.'],
    ['Taichi','Ma fille développe sa première pellicule ce soir. Je lui ai promis le portrait du monsieur qui arrose le quai.'],
    ['Rie','Sur la dernière image, ma grand-mère rit déjà. Elle avait repéré la ficelle du cerf-volant dans mes cheveux.']
  ],
  clock:[
    ['Akira','Le premier jour de mon apprentissage, il a sonné un dimanche. Mon patron m’a quand même gardé pour le petit déjeuner.'],
    ['Chika','J’enlève ses cloches du rebord de la fenêtre pour fermer les volets. C’est ma façon de lui souhaiter bonne nuit.'],
    ['Shun','Le bruit de son ressort fait accourir notre perroquet. Jusqu’ici, c’est le seul réveil qui réclame des graines.'],
    ['Mayu','Il sonnait pour la sieste à la crèche. J’ai demandé aux anciens élèves ce qu’ils entendaient en le regardant. Ils ont tous bâillé.']
  ],
  thermos:[
    ['Tomoe','Il reste une tasse de thé aux écorces de mandarine. Je la garde pour la conductrice qui termine son service.'],
    ['Goro','Mon petit-fils tient à servir lui-même. Ce matin, sa tasse était sèche et ma manche sentait le bouillon.'],
    ['Hina','En promenade, on attend le premier banc au soleil pour l’ouvrir. Aujourd’hui, on s’est assis sur une marche.'],
    ['Kenji','J’ai failli rater deux correspondances pour la retrouver. En rentrant, le café était encore tiède.']
  ],
  fan:[
    ['Yoko','Il sèche les aquarelles beaucoup mieux que mon souffle. Mon cerisier a enfin gardé toutes ses fleurs sur la branche.'],
    ['Ban','Ma petite sœur le referme en disant que le vent est prisonnier. Elle a promis de le relâcher à la maison.'],
    ['Rei','C’est avec lui que je donne le départ au théâtre de quartier. Sans moi, ce soir, le rideau serait resté en l’air.'],
    ['Kiku','Je croyais l’avoir oublié à la fête des lanternes. Je suis bien contente de pouvoir encore le prêter à mon voisin éventé.']
  ],
  bento:[
    ['Nori','Ma fille dépose toujours le dernier petit pois dans un coin. Pour le cuisinier, dit-elle. Aujourd’hui, il y en avait deux.'],
    ['Maki','J’avais préparé trop d’omelette. Le monsieur du guichet m’a prêté une fourchette et nous avons réglé le problème.'],
    ['Daigo','À l’école, mon père dessinait un terrain de foot dans le riz. À midi, mon fils a mangé les deux gardiens en premier.'],
    ['Yuna','On entend un petit clic quand je la ferme. Mon chien connaît ce bruit. Il est déjà assis à côté de mes chaussures.']
  ],
  compass:[
    ['Etsu','Je voulais montrer le nord à mon neveu. Il a tourné très lentement sur lui-même pour voir si le nord allait le suivre.'],
    ['Saki','À la chorale, on se retrouve au nord du kiosque. Après quinze ans, j’ai enfin pu leur prouver qu’on répétait à l’est.'],
    ['Hideo','Sur ma carte du village, le chemin du lavoir a disparu. La boussole et ma vieille voisine sont encore d’accord.'],
    ['Mina','Enfant, je cherchais un trésor sous le prunier. Ce matin, j’y ai enterré une boîte de billes pour le prochain explorateur.']
  ]
};
export const familyNames={...names,...Object.fromEntries(Object.entries(newObjects).map(([kind,obj])=>[kind,obj.name]))};
export const familyIcons={...icons,thermos:'thermos',fan:'fan',bento:'bento',compass:'compass'};
const features={...originalFeatures,...Object.fromEntries(Object.entries(newObjects).map(([kind,obj])=>[kind,obj.features]))};
export const catalogue=new Map();
for(const kind of kinds){
  const newFamily=newObjects[kind];
  const owners=newFamily?.owners??residents[kind].map((owner,i)=>({...owner,mark:objectInfo[kind].marks[i],hint:directions[kind][i]}));
  owners.forEach((owner,v)=>{
    const key=kind+v;
    catalogue.set(key,{key,kind,v,level:1,title:familyNames[kind],winner:v,owner,claims:owners.map(p=>({name:p.name,claim:p.claim})),hint:owner.hint,mark:owner.mark});
  });
  const familyIndex=kinds.indexOf(kind);
  for(let level=2;level<=5;level++){
    const bits=caseBits(kind,level),key=kind+'-d'+level;
    const all=features[kind],axes=level<=3?[0,1]:level===4?[0,1,2]:[0,1,2,3];
    const ownerIndex=(familyIndex+level+1)%4;
    const [name,letter]=letters[kind][ownerIndex];
    const owner={name,letter};
    const masks=level===2?[0,2,1]:level===3?[0,1,2,3]:level===4?[0,1,6,7]:[0,4,11,15];
    // Assign the match a different position across files. Candidate order is also shuffled in each playthrough.
    const winner=(familyIndex*3+level)%masks.length;
    const claims=masks.map((_,i)=>{
      const offset=(i-winner+masks.length)%masks.length;
      const mask=masks[offset],who=letters[kind][(ownerIndex+offset)%4][0];
      return {name:who,details:axes.map(axis=>all[axis].options[bits[axis]^((mask>>axis)&1)])};
    });
    catalogue.set(key,{key,kind,v:0,level,title:familyNames[kind],bits,axes,features:all,owner,winner,claims,
      hint:all[1].where,mark:familyNames[kind]});
  }
}
const heritage=campaign.map(([k,v])=>k+v);
const newer=['thermos','fan','bento','compass'];
export function tutorialExtension(){return Array.from({length:3},(_,i)=>newer.map((k,j)=>k+((i+j)%3))).flat();}
export function makeDeck(level){
  if(level===1){const extra=tutorialExtension();return heritage.flatMap((id,i)=>[id,extra[i]]);}
  const orders=[
    ['bento','clock','thermos','camera','fan','cat','compass','tape'],
    ['compass','cat','tape','fan','clock','bento','camera','thermos'],
    ['camera','fan','cat','bento','tape','compass','thermos','clock'],
    ['thermos','camera','fan','clock','compass','tape','bento','cat']
  ];
  return orders[level-2].map(kind=>kind+'-d'+level);
}
export const newRun=level=>({deck:makeDeck(level),index:0,round:null,started:false});
export function newRound(c){
  return {order:shuffle(c.claims.map((_,i)=>i)),misses:[],delivered:false,notes:[],cursor:0,
    optionOrder:c.axes?.map(()=>shuffle([0,1]))??[],revisions:0,phase:c.level>=4?'observe':'claim',witness:null,help:0};
}
export function matchingNotes(c,round){return c.level<4||c.axes.every((axis,i)=>round.notes[i]===c.bits[axis]);}
export const oldOrder=()=>[...heritage];
