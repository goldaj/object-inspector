import {inspectionMax,inspectionState} from './casework.js';

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ink='#29463f',gold='#b49054',red='#a85f45',cream='#f5ecd4',wood='#845b42';
const t=(x,y,s,size=13,color=ink,anchor='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" text-anchor="'+anchor+'">'+esc(s)+'</text>';
const rect=(x,y,w,h,fill=cream,stroke=ink,rx=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5"/>';
const line=(x,y,x2,y2,color=ink,w=2)=>'<path d="M'+x+' '+y+' L'+x2+' '+y2+'" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round"/>';
const circle=(x,y,r,fill=gold,stroke=ink)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5"/>';
function symbol(name,x,y,s=25,color=red){
 const shape={
 grue:'<path d="M-21 7 L-5 -2 -1 -19 6 -23 14 -17 6 -13 7 0 22 -12 12 4 2 12 -5 21 -10 19 -3 9Z" fill="currentColor"/><circle cx="7" cy="-19" r="1.8" fill="#fff"/>',
 pin:'<path d="M0 -21 -16 2 -7 2 -21 15 21 15 7 2 16 2Z" fill="currentColor"/><path d="M0 13V24" stroke="currentColor" stroke-width="4"/>',
 ginkgo:'<path d="M0 17 Q-32 -4 -21 -18 Q-7 -26 0 -12 Q7 -26 21 -18 Q32 -4 0 17Z" fill="currentColor"/><path d="M0 17V25" stroke="currentColor" stroke-width="3"/>',
 lune:'<path d="M9 -21 A23 23 0 1 0 12 20 A19 19 0 0 1 9 -21Z" fill="currentColor"/>',
 étoile:'<path d="M0 -23 7 -7 24 -7 11 4 16 22 0 12 -16 22 -11 4 -24 -7 -7 -7Z" fill="currentColor"/>',
 prunier:'<path d="M-16 20L13 -12M-4 5L-17 -8M5 -4L17 6" stroke="currentColor" stroke-width="3" fill="none"/><g fill="currentColor"><circle cx="-16" cy="-8" r="7"/><circle cx="13" cy="-12" r="7"/><circle cx="17" cy="6" r="7"/></g>',
 papillon:'<path d="M0 0Q-25 -27 -22 -3Q-24 15 0 4Q24 15 22 -3Q25 -27 0 0Z" fill="currentColor"/><path d="M0 -8V14" stroke="'+ink+'" stroke-width="3"/>',
 cercle:'<circle r="19" fill="currentColor"/>',carré:'<rect x="-18" y="-18" width="36" height="36" rx="3" fill="currentColor"/>',triangle:'<path d="M0 -22L23 18H-23Z" fill="currentColor"/>',
 café:'<g fill="currentColor"><ellipse cx="-12" cy="8" rx="12" ry="7" transform="rotate(-30)"/><ellipse cx="9" cy="-10" rx="12" ry="7" transform="rotate(32)"/></g><path d="M-19 8l15 -8M0 -13l13 9" stroke="'+cream+'" stroke-width="2"/>',
 sésame:'<g fill="currentColor"><ellipse cx="-12" cy="-2" rx="4" ry="10"/><ellipse cx="7" cy="5" rx="4" ry="10"/><ellipse cx="17" cy="-12" rx="4" ry="10"/></g>',
 poivre:'<g fill="currentColor"><circle cx="-10" cy="-6" r="9"/><circle cx="8" cy="-5" r="8"/><circle cy="12" r="7"/></g>'
 }[name];
 return '<g transform="translate('+x+' '+y+') scale('+s/25+')" color="'+color+'">'+(shape||'<circle r="22" fill="none" stroke="currentColor" stroke-width="2"/>'+t(0,4,String(name).slice(0,4),11,color))+'</g>';
}
function paper(x,y,w,h){
 return rect(x+2,y+3,w,h,'#b4a07c','none',4)+rect(x,y,w,h,'#faf0d7','#9c8462',3)+line(x+8,y+7,x+w-8,y+7,'#dfcfab',1);
}
function dial(cx,cy,r,hour,minute,color=ink){
 let svg=circle(cx,cy,r,'#faf1d8',gold);
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6,px=cx+Math.sin(a)*(r-8),py=cy-Math.cos(a)*(r-8);
  svg+=line(px,py,cx+Math.sin(a)*(r-3),cy-Math.cos(a)*(r-3),ink,1.3);
  if(i%3===0)svg+=t(cx+Math.sin(a)*(r-17),cy-Math.cos(a)*(r-17)+4,i||12,10);
 }
 for(const [a,len,w] of [[(hour+minute/60)*Math.PI/6,r*.47,4],[minute*Math.PI/30,r*.72,2.4]])svg+=line(cx,cy,cx+Math.sin(a)*len,cy-Math.cos(a)*len,color,w);
 return svg+circle(cx,cy,3,gold);
}
const scene=(frame)=>{
 const sky=rect(57,18,206,117,'#dddac1','#8c8063',1),ground='<path d="M57 92Q103 61 155 94Q209 68 263 94V135H57Z" fill="#8b9b80"/>';
 let art='';
 if(frame.place==='Voilé')return rect(57,18,206,117,'#30342e','#8c8063',1)+t(160,153,'Négatif noir',12);
 else if(frame.place==='Gare')art=rect(92,53,137,64,'#b59a72',wood,1)+'<path d="M78 53L160 29 241 53Z" fill="'+ink+'"/>'+rect(140,72,40,45,'#738e82',wood,1)+dial(160,56,13,8,15);
 else if(frame.place==='Pont')art='<path d="M57 110Q100 88 150 113T263 108V135H57Z" fill="#82aca6"/><path d="M74 98Q160 12 246 98" fill="none" stroke="'+wood+'" stroke-width="10"/>'+line(74,98,246,98,wood,5);
 else if(frame.place==='Jardin')art='<path d="M60 115Q116 92 141 116T260 116" fill="none" stroke="#d3c09a" stroke-width="13"/>'+symbol(frame.detail,161,80,40,wood)+symbol('pin',94,65,21,ink)+symbol('pin',232,62,28,ink);
 else art=rect(83,48,154,70,'#b6ad91',wood)+symbol(frame.detail,160,79,31,ink);
 return sky+ground+art+t(160,153,frame.place+' · '+frame.detail,12);
};
const controls={
 inscription:['Retourner le détail','Revers'],photo:['Faire défiler les négatifs','Négatif'],
 clock:['Basculer sur la sonnerie','Sonnerie'],lid:['Soulever le capot','Intérieur'],
 audio:['Actionner le mécanisme','Cylindre'],light:['Allumer / éteindre','Projection'],
 mirror:['Incliner vers le miroir','Reflet'],dial:['Tourner le cadran','Fréquence'],
 fragment:['Déplacer les fragments','Assemblage'],layers:['Observer les couches','Couche'],
 timeline:['Feuilleter les étiquettes','Étiquette'],mechanism:['Actionner le mécanisme','Position'],
 route:['Dérouler le ticket','Compostage'],trace:['Tourner le détail','Profil'],
 focus:['Faire la mise au point','Mise au point'],fold:['Déplier le papier','Pli'],
 pair:['Faire pivoter la pièce','Orientation'],motif:['',''],
 lock:['Tourner les molettes','Combinaison'],custody:['Feuilleter le registre','Reçu'],
 reflection:['Retourner la photographie','Orientation'],
 balance:['Changer le poids de référence','Contrepoids'],composite:['Changer de vue / manipuler','Examen libre']
};
export function inspectionVisual(d,raw=0){
 const e=d.evidence,v=inspectionState(d,raw),surface=e.surface||d.title;
 if(d.mechanic==='composite'){
  let index=v;
  for(const view of e.views){
   const count=inspectionMax(view)+1;
   if(index<count){const art=inspectionVisual(view,index);return {...art,observation:(view.title?view.title+' — ':'')+art.observation,svg:art.svg.replace('aria-label="','aria-label="'+esc(view.title||'Vue')+' : ')};}
   index-=count;
  }
 }
 let s='',observation='';
 switch(d.mechanic){
 case 'inscription':{
  s=rect(64,29,192,112,'#b6a281',wood,20)+rect(84,46,152,77,'#d7c5a1',gold,9);
  s+=v?t(160,85,e.mark,28,wood)+t(160,112,e.decoy||'atelier',12,wood):symbol('grue',160,83,29,ink)+t(160,119,'face décorée',11);
  observation=v?'Au revers : '+e.mark:'La face décorée masque le revers.';break;
 }
 case 'motif':{
  s=rect(88,19,144,135,'#688278',ink,13);
  for(let i=0;i<12;i++)s+=line(96,27+i*10,224,27+i*10,'#82958a',.6);
  s+=rect(108,43,104,86,'#e7d6ac',gold,7)+symbol(e.mark,160,85,40,red);
  observation='Motif cousu : '+e.mark+(e.detail?' · '+e.detail:'');break;
 }
 case 'pair':{
  const eg=e.edge==='double'?2:1,angle=v*90;
  s=rect(29,36,117,107,'#9b795a',wood,8)+rect(174,35,117,109,'#b6ae91',wood,8);
  s+=symbol(e.shape,87,88,35,'#413e32');
  for(let n=0;n<eg;n++)s+=circle(87+(n-(eg-1)/2)*26,125,5,'#413e32',wood);
  s+='<g transform="rotate('+angle+' 232 89)">'+symbol(e.shape,232,89,35,gold);
  for(let n=0;n<eg;n++)s+=circle(232+(n-(eg-1)/2)*26,126,5,gold,ink);
  s+='</g>'+line(149,88,171,88,wood,1);
  observation='Ouverture '+e.shape+' ; '+eg+' ergot'+(eg===2?'s':'')+'. '+(v*90)+'°.';break;
 }
 case 'photo':{
  s=paper(43,10,234,155)+scene(e.frames[v]);if(v===e.focus)s+=t(160,16,'DERNIER CLICHÉ',9,red);
  observation='Négatif '+(v+1)+' : '+e.frames[v].place+', '+e.frames[v].detail+(v===e.focus?' — dernier cliché.':'.');break;
 }
 case 'clock':{
  s=rect(74,11,172,151,'#876a47',wood,20)+dial(160,82,63,v?e.hour:10,v?e.minute:10,v?red:ink);
  s+=t(160,152,v?'RÉGLAGE ALARME':'HEURE COURANTE',10,cream);
  observation=v?'Réglage de la sonnerie : '+String(e.hour).padStart(2,'0')+':'+String(e.minute).padStart(2,'0'):'Affichage de l’heure courante.';break;
 }
 case 'lid':{
  s=rect(55,40,210,110,wood,ink,9)+rect(67,51,186,87,'#d8c295',wood,4);
  if(v){s+=symbol(e.contents,133,91,36,e.contents==='café'?wood:red)+paper(174,70,62,47)+t(205,96,e.mark||e.contents,12,wood);s+=rect(55,12,210,26,'#997454',wood,5);}
  else{s+=rect(55,37,210,113,'#a7825b',wood,9)+rect(145,122,30,18,gold,wood,3)+line(66,48,254,48,'#d4b68a',2);}
  observation=v?'Dans le compartiment : '+e.contents+(e.mark?' · '+e.mark:''):'Le capot est fermé.';break;
 }
 case 'audio':{
  s=rect(53,26,214,119,'#8b7352',wood,7)+rect(70,53,180,69,'#d0b77b',wood,16);
  e.notes.forEach((note,i)=>{const x=90+i*70/(Math.max(1,e.notes.length-1));s+=circle(x,107-note*8,5,v?red:ink,gold);});
  for(let i=0;i<5;i++)s+=rect(174+i*13,57,9,65,'#d7d4be',ink,1);
  if(v)s+=t(160,145,e.notes.map(n=>n<=2?'grave':n<=4?'moyen':'aigu').join(' · '),11,cream);
  observation=v?'Picots dans l’ordre : '+e.notes.map(n=>n<=2?'grave':n<=4?'moyen':'aigu').join(', ')+'.':'Le cylindre est au repos.';break;
 }
 case 'light':{
  s=rect(27,17,266,145,v?'#4b5345':'#c6c2ab',ink,8)+rect(36,64,78,70,'#9d8760',wood,5)+rect(45,76,60,48,v?'#f4cb76':'#817c68',wood,3);
  s+=line(54,64,83,41,wood,4)+line(83,41,104,64,wood,4);
  if(v)s+='<path d="M106 78L272 28V151L106 115Z" fill="#ecd07c" opacity=".8"/>'+symbol(e.mark,228,93,40,ink);
  observation=v?'Sur le mur : '+e.mark+(e.detail?' · '+e.detail:''):'La lanterne est éteinte.';break;
 }
 case 'mirror':{
  s=rect(32,26,122,116,'#b4a183',wood,14)+rect(168,25,120,119,'#b6cfca',ink,10);
  s+='<g transform="translate(186 0) scale(-1 1)">'+t(93,92,e.mark,24,wood)+'</g>';
  if(v)s+=t(228,92,e.mark,24,ink)+line(176,34,214,34,'#f3f5e7',3);
  else s+=line(176,34,216,34,'#e1ece1',3)+t(228,100,'—',20);
  observation=v?'Dans le reflet : '+e.mark:'L’inscription est inversée.';break;
 }
 case 'dial':{
  const x=52+(e.frequency||0)*72,p=52+v*72;
  s=rect(25,27,270,120,'#7c7564',wood,8)+rect(39,44,242,73,'#eadfbf',ink,3);
  e.channels.forEach((n,i)=>s+=line(52+i*72,56,52+i*72,72,ink,2)+t(52+i*72,89,n.split(' ')[0],10)+t(52+i*72,101,n.split(' ')[1]||'',9));
  s+=line(x-4,38,x+3,44,red,4)+line(p,49,p,108,red,2)+circle(160,132,9,gold);
  observation='Cadran : '+e.channels[v]+(v===e.frequency?' · repère au crayon'+(e.program?' · '+e.program:''):'');break;
 }
 case 'fragment':{
  const order=[[2,0,1],[1,2,0],[0,1,2]][v]||[0,1,2];
  s=rect(21,27,278,113,'#b7a982',wood);
  order.forEach((n,i)=>{
   const x=33+i*85;
   s+='<path d="M'+x+' 52l74 -4 5 18 -5 18 5 15 -7 17 -70 -3 4 -16 -4 -17 4 -14Z" fill="#f3e5bf" stroke="#ad9370" stroke-width="1.5"/>'+t(x+37,87,e.parts[n],12,wood)+(v===2?line(x+8,105,x+63,105,red,1.4):'');
  });
  observation='Fragments : '+order.map(i=>e.parts[i]).join(' | ');break;
 }
 case 'layers':{
  s=rect(28,20,264,135,'#b8ab85',wood,6);
  for(let i=0;i<e.layers.length;i++)s+=rect(49,113-i*26,222,21,e.layers[i].color,wood,3);
  const chosen=e.layers[v];s+=rect(90,31,140,51,chosen.color,ink,5)+circle(239,49,11,gold)+line(247,58,265,76,wood,4);
  s+=t(160,99,chosen.name,12,ink);if(e.repair)s+=t(160,148,e.repair,10,wood);
  observation='Couche '+(v+1)+' (du fond vers la surface) : '+chosen.name+(e.repair?' · '+e.repair:'');break;
 }
 case 'timeline':{
  s=rect(40,20,240,136,'#a4845e',wood);
  e.events.forEach((event,i)=>{const x=56+i*8,y=33+i*9;s+=paper(x,y,190,92);});
  const el=e.events[v];s+=paper(65,40,190,92)+t(160,67,el.date,14,wood)+t(160,91,el.mark,21,ink)+t(160,111,el.note||'carnet',11,wood);
  observation='Étiquette '+(v+1)+' : '+el.date+', '+el.mark+(el.note?' · '+el.note:'');break;
 }
 case 'mechanism':{
  if(e.mode==='antenna'){
   s=rect(32,61,256,89,'#7c7564',wood,10)+rect(46,74,108,52,'#d7c8a9',wood,4);
   for(let j=0;j<7;j++)s+=line(57,78+j*6,144,78+j*6,'#84765c',1);
   const length=e.outcome==='antenne sortie'?25+v*13:25;
   s+=line(56,60,56,60-length,gold,5)+circle(56,60-length,4,gold);
   s+=circle(231,108,26,'#d2ba84',wood)+line(231,108,231+Math.sin(v*.9)*18,108-Math.cos(v*.9)*18,ink,3);
   s+=line(173,85,200,85,wood,3)+(v===3&&e.outcome==='antenne rentrée'?line(211,85,220,85,wood,3):line(200,85,221,85,wood,3));
   if(v===3)s+=t(160,168,e.outcome+' · '+e.condition,11);
   observation=v===3?'Fin de course : '+e.outcome+' ; '+e.condition:'Le sélecteur tourne ; observe l’antenne.';
   break;
  }
  if(e.mode==='gear'||e.mode==='brake'){
   s=rect(32,28,256,120,'#92886d',wood,8)+line(72,88,247,88,wood,8);
   for(const [x,name] of [[85,'avant'],[235,'arrière']]){
    const moving=e.outcome==='deux roues'||e.outcome.includes(name),ang=moving?v*43:0;
    s+='<g transform="rotate('+ang+' '+x+' 88)">'+circle(x,88,40,'#6b6d59',wood)+circle(x,88,30,'#c7ab71',ink)+line(x-29,88,x+29,88,ink,3)+line(x,59,x,117,ink,3)+circle(x,88,9,gold)+'</g>'+t(x,141,name,11,cream);
   }
   s+=circle(160,88,23,'#d5af66',wood)+line(160,88,160+Math.sin(v)*17,88-Math.cos(v)*17,red,4);
   if(v===3)s+=t(160,16,e.outcome+' · '+e.condition,11);
   observation=v===3?'Fin de course : '+e.outcome+' ; '+e.condition:'La transmission est actionnée. Observe les deux roues.';
   break;
  }
  if(e.mode==='shutter'||e.mode==='gate'||e.mode==='spool'||e.mode==='spring'){
   s=rect(38,23,244,131,'#8f856b',wood,9);
   if(e.mode==='shutter'){
    s+=circle(160,88,53,'#544b3e',gold);
    const opening=e.outcome==='obturateur fermé'?5:10+v*11;
    for(let i=0;i<6;i++)s+='<path d="M160 35L208 70L160 '+(88-opening)+' Z" transform="rotate('+(i*60+v*5)+' 160 88)" fill="#b9ac86" stroke="#6b6654"/>';
    s+=circle(160,88,opening,'#ece1be',ink);
   }else if(e.mode==='gate'){
    const offset=e.outcome==='loquet bloqué'?0:v*15;s+=rect(66,57,188,60,'#d6bd8b',wood)+rect(92+offset,73,104,27,gold,wood)+circle(134+offset,86,6,red);
   }else if(e.mode==='spool'){
    for(const x of [91,229])s+='<g transform="rotate('+(x===91?v*45:e.outcome==='bobine droite immobile'?0:-v*45)+' '+x+' 88)">'+circle(x,88,42,'#d0b680',ink)+circle(x,88,11,ink,gold)+line(x-26,88,x+26,88,ink,4)+line(x,62,x,114,ink,4)+'</g>';
    s+=line(91,129,229,129,wood,3);
   }else{
    s+=rect(73,51,174,79,'#c6b592',wood,6);let path='M92 88';for(let j=0;j<7;j++)path+='l'+(16-v*2)+' '+(j%2?25:-25);
    s+='<path d="'+path+'" stroke="#8c7044" stroke-width="5" fill="none"/>'+rect(196-v*13,64,14,47,red,wood);
   }
   if(v===3)s+=t(160,168,e.outcome+(e.condition?' · '+e.condition:''),11);
   observation=v===3?'Fin de course : '+e.outcome+(e.condition?' · '+e.condition:''):'Actionnement '+(v+1)+'/4.';break;
  }
  const angle=v*35-35;
  s=rect(29,23,262,133,'#a39c81',wood,8)+circle(88,92,42,'#9a8058',wood)+circle(88,92,13,gold);
  s+='<g transform="rotate('+angle+' 88 92)">'+line(88,92,128,92,ink,6)+circle(128,92,10,gold);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;s+=circle(88+Math.sin(a)*32,92+Math.cos(a)*32,4,cream,wood);}
  s+='</g>'+rect(151,57,117,71,'#e5d7b6',wood,4)+rect(162,68,95,49,v===3?'#8aa393':'#c8af83',wood,2);
  if(v===3)s+=t(210,91,e.outcome,12)+t(210,107,e.condition||'',10);else s+=line(168,91,251,91,wood,4);
  observation=v===3?'En fin de course : '+e.outcome+(e.condition?' · '+e.condition:''):'Le mécanisme se déplace ('+(v+1)+'/4).';break;
 }
 case 'lock':{
  const digits=[Math.floor(v/9),Math.floor(v/3)%3,v%3],open=digits.every((n,i)=>n===e.code[i]);
  s=rect(32,13,256,150,'#987450',wood,10);
  if(open)s+=rect(43,23,234,140,'#d9c198',wood,6)+symbol(e.contents,120,71,29,red)+t(203,70,e.mark,13,ink);
  else s+=rect(43,23,234,140,'#b68e64',wood,6)+line(49,33,271,33,gold,2);
  for(let i=0;i<3;i++){
   const x=103+i*57;
   s+=rect(x-19,97,38,43,'#e1cc95',wood,4)+t(x,125,digits[i]+1,21);
   for(let j=0;j<=e.code[i];j++)s+=circle(x+(j-e.code[i]/2)*8,90,2.4,ink,ink);
  }
  s+=t(160,153,open?'OUVERT':'FERMÉ',10,cream);
  observation=open?'Compartiment ouvert : '+e.contents+' · '+e.mark:'Fermé. Molettes '+digits.map(n=>n+1).join(' – ')+'. Repères gravés : '+e.code.map(n=>n+1).join(' · ')+' points.';
  break;
 }
 case 'custody':{
  const event=e.events[v];
  s=rect(36,16,248,144,'#917656',wood)+paper(48,24,224,132);
  s+=t(160,45,'REGISTRE — '+event.date,12,wood)+t(160,69,event.action.toUpperCase(),20,ink)+t(92,100,event.from,13)+t(225,100,event.to,13)+line(126,95,190,95,red,2)+line(190,95,182,89,red,2)+line(190,95,182,101,red,2)+t(160,136,'Origine : '+e.initial,11,wood);
  observation=event.date+' : '+event.from+' → '+event.to+' ('+event.action+'). Premier propriétaire : '+e.initial+'.';break;
 }
 case 'reflection':{
  const x=e.side==='gauche'?97:223,turn=v===1&&e.reflected;
  s=paper(35,12,250,151)+rect(46,23,228,112,'#cbd2bd',wood,1);
  s+='<g transform="'+(turn?'translate(320 0) scale(-1 1)':'translate(0 0)')+'">'+rect(126,48,68,85,'#ad8e61',wood,2)+rect(139,68,42,65,'#64776b',ink,2)+symbol(e.detail,x,79,29,red)+'</g>';
  s+=t(160,149,v?'Image remise dans le sens réel':e.reflected?'Photo prise dans le miroir':'Photo directe',11,wood);
  const side=turn?(e.side==='gauche'?'droite':'gauche'):e.side;
  observation=(v?'Orientation réelle. ':e.reflected?'Photographie d’un reflet. ':'Photographie directe. ')+e.detail+' à '+side+' de la porte.';break;
 }
 case 'balance':{
  const diff=e.mass-e.refs[v],angle=diff===0?0:diff>0?-12:12;
  s=rect(42,140,236,12,'#8e7451',wood,4)+line(160,140,160,52,wood,6)+circle(160,52,6,gold);
  s+='<g transform="rotate('+angle+' 160 52)">'+line(58,52,262,52,ink,4)+line(58,52,58,98,wood,2)+line(262,52,262,98,wood,2)+rect(22,98,72,8,gold,wood,2)+rect(226,98,72,8,gold,wood,2)+rect(30,70,56,28,'#a68b60',wood,4)+t(58,88,e.material||'pièce',11,ink)+rect(239,71,46,27,'#87928b',ink,4)+t(262,89,e.refs[v]+' g',12,cream)+'</g>';
  observation=diff===0?'Plateaux à l’équilibre avec '+e.refs[v]+' g.':diff>0?'Le plateau de l’objet est plus lourd que '+e.refs[v]+' g.':'Le plateau de l’objet est plus léger que '+e.refs[v]+' g.';
  break;
 }
 case 'route':{
  s=paper(28,22,264,130)+line(52,87,270,87,ink,2);
  e.stops.forEach((name,i)=>{const x=52+i*218/Math.max(1,e.stops.length-1);s+=circle(x,87,9,i<=v?red:'#d2c19a',wood)+t(x,111,i<=v?name:'•••',10,wood);});
  s+=t(160,45,'BILLET DE CORRESPONDANCE',10,wood)+t(160,137,'Compostages',11,wood);
  observation='Compostage '+(v+1)+' : '+e.stops[v]+(v===e.stops.length-1?' (dernier).':'.');break;
 }
 case 'trace':{
  s=rect(42,27,236,117,'#b0a186',wood,12);
  for(let i=0;i<7;i++)s+=line(55,39+i*14,266,39+i*14,'#c9b99b',.7);
  const right=e.direction==='droite'||e.direction==='vers le bord'||e.direction==='montante';
  const x1=right?87:236,x2=right?236:87;
  s+='<path d="M'+x1+' 91 L160 '+(v?68:87)+' L'+x2+' 78" fill="none" stroke="'+wood+'" stroke-width="'+(v?4:2)+'" stroke-linecap="round"/>'+circle(x1,91,12,'#8c6e4a',wood)+line(x2,78,x2+(right?-13:13),71,red,2);
  if(v)s+=t(160,132,e.origin+(e.detail?' · '+e.detail:''),11,wood);
  observation=v?'Trace : '+e.direction+' ; '+e.origin+(e.detail?' ; '+e.detail:''):'Une marque traverse la surface.';break;
 }
 case 'focus':{
  s=rect(42,16,236,146,'#6c6857',wood,12)+circle(160,88,62,'#9b9e8e',gold)+circle(160,88,48,'#eee0bd',ink);
  s+='<g '+(v===2?'':'filter="url(#opticalblur)"')+'>'+symbol(e.mark,160,83,31,red)+(e.detail?t(160,124,e.detail,11,ink):'')+'</g>';
  observation=v===2?'Détail net : '+e.mark+(e.detail?' · '+e.detail:''):'Le détail est flou ; mise au point '+(v+1)+'/4.';break;
 }
 case 'fold':{
  const ang=[-24,24,0,-13][v];
  s=rect(29,26,262,118,'#e1c99b',wood,2);
  s+='<defs><clipPath id="foldLeft"><rect x="56" y="44" width="104" height="83"/></clipPath><clipPath id="foldRight"><rect x="160" y="44" width="104" height="83"/></clipPath></defs>';
  s+=paper(56,44,104,83)+'<g clip-path="url(#foldLeft)">'+symbol(e.mark,160,84,38,red)+'</g>';
  s+='<g transform="rotate('+ang+' 160 85)">'+paper(160,44,104,83)+'<g clip-path="url(#foldRight)">'+symbol(e.mark,160,84,38,red)+'</g>'+t(211,118,e.detail||'',10,wood)+'</g>'+line(160,45,160,126,'#a58c64',1.5);
  observation=v===2?'Motif réuni : '+e.mark+(e.detail?' · '+e.detail:''):'Les deux parties du motif forment un pli.';break;
 }

 }
 return {observation,svg:'<svg class="inspection-art" viewBox="0 0 320 178" role="img" aria-label="'+esc(observation)+'" xmlns="http://www.w3.org/2000/svg"><defs><filter id="opticalblur"><feGaussianBlur stdDeviation="'+(v===0?5:3)+'"/></filter><linearGradient id="deskshade" x2="0" y2="1"><stop stop-color="#f6efd9"/><stop offset="1" stop-color="#e0cfaa"/></linearGradient></defs><rect width="320" height="178" rx="8" fill="url(#deskshade)"/>'+s+'</svg>'};
}
function componentAt(d,index){
 if(d.mechanic!=='composite')return {view:d,local:index,start:0};
 let start=0;
 for(const view of d.evidence.views){
  const count=inspectionMax(view)+1;
  if(index<start+count)return {view,local:index-start,start};
  start+=count;
 }
 return {view:d.evidence.views[0],local:0,start:0};
}
export function investigationView(d,v){
 const max=inspectionMax(d),value=inspectionState(d,v),art=inspectionVisual(d,value);
 const label=controls[d.mechanic];
 let offset=0;
 const tabs=d.mechanic==='composite'?'<div class="inspection-tabs" role="group" aria-label="Choisir la partie à examiner">'+d.evidence.views.map(view=>{
  const start=offset;offset+=inspectionMax(view)+1;
  return '<button class="basic" type="button" data-inspection-jump="'+start+'" aria-pressed="'+(value>=start&&value<offset)+'">'+esc(view.title)+'</button>';
 }).join('')+'</div>':'';
 const control=d.mechanic==='lock'?'<div class="lock-wheels" role="group" aria-label="Molettes du compartiment">'+[0,1,2].map((n)=>'<button class="basic" type="button" data-lock-wheel="'+n+'">Molette '+(n+1)+'</button>').join('')+'</div>':max===0?'':max===1?'<button class="basic inspection-action" data-inspection-next type="button" aria-pressed="'+(value===1)+'">'+esc(label[0])+'</button>':
 '<label class="inspection-range"><span>'+esc(label[1])+'</span><input type="range" min="0" max="'+max+'" step="1" value="'+value+'" data-inspection-range aria-label="'+esc(label[0])+'"></label><button class="basic inspection-action" data-inspection-next type="button">'+esc(label[0])+'</button>';
 return '<section class="workbench" aria-label="Vue rapprochée du dossier"><div class="workbench-head"><span class="eyebrow">Vue rapprochée</span><h3>'+esc(d.title)+'</h3></div>'+tabs+'<div data-inspection-visual>'+art.svg+'</div><p class="inspection-observation" data-inspection-observation aria-live="polite">'+esc(art.observation)+'</p><div class="inspection-controls">'+control+'</div></section>';
}
let soundContext=null;
function playNotes(notes){
 try{
  const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
  soundContext??=new Audio();void soundContext.resume();
  const base=soundContext.currentTime+.04;
  notes.forEach((n,i)=>{const freq=[196,220,261.63,329.63,392][n-1]||261.63,o=soundContext.createOscillator(),g=soundContext.createGain(),start=base+i*.36;o.type='sine';o.frequency.value=freq;g.gain.setValueAtTime(.001,start);g.gain.exponentialRampToValueAtTime(.085,start+.02);g.gain.exponentialRampToValueAtTime(.001,start+.28);o.connect(g);g.connect(soundContext.destination);o.start(start);o.stop(start+.30);});
 }catch{}
}
export function bindInvestigation(panel,d,record,onSave,sound){
 const range=panel.querySelector('[data-inspection-range]'),next=panel.querySelector('[data-inspection-next]'),visual=panel.querySelector('[data-inspection-visual]'),observation=panel.querySelector('[data-inspection-observation]');
 if(!visual)return;
 function change(value,triggerSound=false){
  record.inspection=inspectionState(d,value);const art=inspectionVisual(d,record.inspection);
  visual.innerHTML=art.svg;observation.textContent=art.observation;
  if(range)range.value=record.inspection;
  if(next&&inspectionMax(d)===1)next.setAttribute('aria-pressed',String(record.inspection===1));
  const current=componentAt(d,record.inspection);
  panel.querySelectorAll('[data-inspection-jump]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.inspectionJump)===current.start)));
  if(triggerSound&&current.view.mechanic==='audio'&&current.local&&sound)playNotes(current.view.evidence.notes);
  onSave();
 }
 panel.querySelectorAll('[data-lock-wheel]').forEach(button=>button.onclick=()=>{
  const n=Number(button.dataset.lockWheel),weight=[9,3,1][n],value=inspectionState(d,record.inspection);
  const digit=Math.floor(value/weight)%3;
  change(value+(digit===2?-2:1)*weight);
 });
 if(next)next.onclick=()=>change((inspectionState(d,record.inspection)+1)%(inspectionMax(d)+1),true);
 if(range)range.oninput=()=>change(Number(range.value));
 panel.querySelectorAll('[data-inspection-jump]').forEach(button=>button.onclick=()=>change(Number(button.dataset.inspectionJump),true));
}
