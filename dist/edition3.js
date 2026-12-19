import {bindInspection,zoomAt} from './inspection.js';
import {Renderer} from './render.js';
import {SoftwareView} from './soft-render.js';
import {worldHit} from './picking.js';
import {buildOffice} from './office.js';
import {StationAudio} from './sound.js';
import {services,twoDigits,shuffle} from './cases.js';
import {catalogue,oldCatalogue,makeDeck,newRun,newRound,levels,familyIcons,makeFile,anchorFor} from './desk.js';
import {readProgress,writeProgress,activeRun} from './save3.js';
const $=id=>document.getElementById(id);
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const cap=text=>text.charAt(0).toLocaleUpperCase('fr')+text.slice(1);
let storage;
try{storage=window.localStorage;}catch{}
const state=readProgress(storage);
const linkedLevel=Number(new URLSearchParams(location.search).get('niveau'));
if(Number.isInteger(linkedLevel)&&linkedLevel>=1&&linkedLevel<=5)state.level=linkedLevel;
const save=()=>writeProgress(storage,state);
const run=()=>activeRun(state);
const current=()=>catalogue.get(run().deck[run().index]);
const round=()=>run().round;
const levelName=()=>levels[state.level-1].name;
const total=catalogue.size;
let file=null;
let pointerAim=null;
const stage=$('stage'),canvas=$('scene'),dialog=$('overlay');
const station=new StationAudio();

let page='home',r,office,item,meshId='',drag=null,velocity=0,yaw=.11,tilt=0,zoom=1;
let pan={x:0,y:0},targetYaw=null,lastTime=0,raf=0,dirty=true,fallback=null;
let onDialogClose=null,feedback='',showHint=false,journalLevel=0;

function countLevel(level){
  return Object.keys(state.album).filter(id=>catalogue.get(id).level===level).length;
}
function refreshHome(){
  const currentRun=run(),level=state.level;
  $('journalCount').textContent=Object.keys(state.album).length+'/'+total;
  $('startLabel').textContent=currentRun.index===currentRun.deck.length?'Rejouer ce niveau':currentRun.started?'Reprendre le service':'Ouvrir le guichet';
  $('levelLabel').textContent=levelName();
  $('levelBtn').setAttribute('aria-label','Changer de difficulté. Niveau actuel : '+levelName());
  $('route').innerHTML=levels.map((l,i)=>{
    const n=i+1,count=countLevel(n),max=makeDeck(n).length;
    return '<button class="difficulty-stop '+(n===level?'active':'')+'" data-level="'+n+'" aria-label="Jouer en difficulté '+l.name+', '+count+' sur '+max+' dossiers retrouvés"><span class="route-no">'+(count===max?icon('check'):twoDigits(n))+'</span><span><span class="route-day">'+count+' / '+max+'</span><strong>'+l.name+'</strong></span></button>';
  }).join('');
  $('route').querySelectorAll('[data-level]').forEach(el=>el.onclick=()=>playLevel(Number(el.dataset.level)));
  $('soundUse').setAttribute('href',state.sound?'#sound':'#mute');
  $('soundBtn').setAttribute('aria-label',state.sound?'Couper le son':'Activer le son');
  $('soundBtn').setAttribute('aria-pressed',String(state.sound));
}
function stopFrames(){cancelAnimationFrame(raf);raf=0;}
function home(){
  page='home';$('home').hidden=false;$('game').hidden=true;$('homeBtn').hidden=true;
  $('context').textContent='Objets trouvés';resetGestures();velocity=0;
  stopFrames();refreshHome();window.scrollTo(0,0);
}
function playLevel(level){
  if(dialog.open){onDialogClose=null;dialog.close();}
  state.level=level;
  if(run().index>=run().deck.length){
    state.runs[level]=newRun(level);run().deck=shuffle(run().deck);run().replay=true;
  }
  page='game';$('home').hidden=true;$('game').hidden=false;$('homeBtn').hidden=false;
  $('context').textContent='Au guichet · '+levelName();
  run().started=true;station.setEnabled(state.sound);station.cue('start');
  loadCase();window.scrollTo(0,0);
}
function chooseLevel(){
  const options=levels.map((l,i)=>{
    const n=i+1,max=makeDeck(n).length;
    return '<button class="level-choice" data-choice="'+n+'" aria-pressed="'+(n===state.level)+'"><span class="route-no">'+twoDigits(n)+'</span><span><strong>'+l.name+'</strong><small>'+l.description+'</small></span><span class="level-count">'+countLevel(n)+'/'+max+'</span></button>';
  }).join('');
  showDialog('<span class="eyebrow">GARE D’AOBA</span><h2 id="dialogTitle">Choisir un niveau</h2><p>Chaque difficulté garde sa propre partie. Touche un niveau pour ouvrir le guichet.</p><div class="level-options">'+options+'</div>');
  $('dialogContent').querySelectorAll('[data-choice]').forEach(el=>el.onclick=()=>playLevel(Number(el.dataset.choice)));
}

function createMeshes(){
  const c=current(),key=c.key+'-'+file.bits.join('');
  const build=b=>c.build(b,file.bits);
  try{
    if(meshId!==key){
      if(!fallback){
        try{
          if(!r){r=new Renderer(canvas);const room=r.mesh();buildOffice(room);office=room.finish();}
          const b=r.mesh();build(b);const mesh=b.finish();item?.dispose();item=mesh;
        }catch{
          fallback=new SoftwareView($('modelFrames'),$('turntable'));canvas.hidden=true;$('turntable').hidden=false;
        }
      }
      if(fallback)fallback.setModel(build);
      meshId=key;
    }
    $('graphicsError').hidden=true;return true;
  }catch(err){
    console.error('Chargement du modèle',err);$('graphicsError').hidden=false;return false;
  }
}
function cameraEye(){
  const elevation=Math.atan(.192+tilt/5),distance=Math.hypot(5,.96);
  return [0,.96+Math.sin(elevation)*distance,Math.cos(elevation)*distance];
}
function setCameraTools(){
  $('zoomLabel').textContent='×'+Number(zoom.toFixed(1)).toLocaleString('fr');
}
function loadCase(){
  const c=current();run().round??=newRound();file=makeFile(c,round().seed,!run().replay);round().tab??=file.order[0];save();
  yaw=c.kind==='cat'?-.16:.12;tilt=0;targetYaw=null;velocity=0;zoom=1;pan={x:0,y:0};
  showHint=false;feedback='';resetGestures();lastTime=0;setCameraTools();
  $('caseNum').textContent=levelName().toLocaleUpperCase('fr')+' · '+twoDigits(run().index+1)+' / '+twoDigits(run().deck.length);
  pointerAim=null;drawPanel();refreshHome();if(createMeshes())repaint();
}
function repaint(){
  dirty=true;if(!raf&&page==='game'&&!document.hidden&&!dialog.open)raf=requestAnimationFrame(frame);
}
function frame(now){
  raf=0;if(page!=='game'||document.hidden||dialog.open||(!fallback&&(!r||!item)))return;
  const dt=Math.min(.04,(now-(lastTime||now))/1000);lastTime=now;
  if(targetYaw!==null){
    const delta=targetYaw-yaw;yaw+=delta*(1-Math.exp(-14*dt));dirty=true;
    if(Math.abs(delta)<.004){yaw=targetYaw;targetYaw=null;}
  }else if(!drag&&Math.abs(velocity)>.024){yaw+=velocity*dt;velocity*=Math.exp(-5.8*dt);dirty=true;}
  if(dirty){
    const aspect=stage.clientWidth/Math.max(1,stage.clientHeight);
    const baseFov=(aspect<.87?39:36)*Math.PI/180;
    const fov=2*Math.atan(Math.tan(baseFov/2)/zoom)*180/Math.PI;
    if(fallback)fallback.draw(yaw,zoom,pan,tilt);
    else r.frame({eye:cameraEye(),target:[0,.96,0],pan,fov,time:now/1000},[{mesh:office},{mesh:item,yaw}]);
    dirty=false;
  }
  if(targetYaw!==null||Math.abs(velocity)>.024&&!drag)raf=requestAnimationFrame(frame);
}
function turn(angle){
  velocity=0;targetYaw=(targetYaw??yaw)+angle;lastTime=0;repaint();
}
const viewState=()=>({zoom,pan:{...pan}});
function changeZoom(previous,from,to,requested){
  const w=stage.clientWidth,h=stage.clientHeight;
  const centre={x:w/2,y:fallback?h*.711-Math.min(h*.66,w*.88)*.44:h/2};
  ({zoom,pan}=zoomAt(previous,from,to,requested,centre,{x:w,y:h}));
  velocity=0;targetYaw=null;setCameraTools();repaint();
}
const resetGestures=bindInspection(stage,{
  view:viewState, zoom:changeZoom,
  start(){drag=true;velocity=0;targetYaw=null;stage.classList.add('drag');},
  end(stop){drag=null;if(stop)velocity=0;stage.classList.remove('drag');repaint();},
  rotate(dx,dy,dt){
    const angle=dx*6/(Math.max(245,Math.min(620,stage.clientWidth))*Math.sqrt(zoom));
    yaw+=angle;tilt=Math.max(-.92,Math.min(13,tilt+dy*.028/Math.sqrt(zoom)));
    velocity=Math.max(-5,Math.min(5,angle/dt));repaint();
  },
  tap(x,y){if(round()?.claim!=null&&!round().delivered)pickDetail(x,y);}
});
window.addEventListener('blur',resetGestures);
stage.onkeydown=e=>{
  if(e.target!==stage)return;
  const locating=round()?.claim!=null&&!round().delivered;
  if(locating&&(e.key==='Enter'||e.key===' ')){
    e.preventDefault();const aim=pointerAim||{x:stage.clientWidth/2,y:stage.clientHeight/2};pickDetail(aim.x,aim.y);return;
  }
  if(['+','=','-','0'].includes(e.key)){
    e.preventDefault();const mid={x:stage.clientWidth/2,y:stage.clientHeight/2};
    changeZoom(viewState(),mid,mid,e.key==='0'?1:zoom*(e.key==='-'?1/1.22:1.22));return;
  }
  if(!e.key.startsWith('Arrow'))return;
  const dx=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0,dy=e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0;
  e.preventDefault();
  if(e.altKey){changeZoom(viewState(),{x:0,y:0},{x:dx*35,y:dy*35},zoom);return;}
  if(locating&&!e.shiftKey){
    const aim=pointerAim||{x:stage.clientWidth/2,y:stage.clientHeight/2};
    displayAim(Math.max(0,Math.min(stage.clientWidth,aim.x+dx*8)),Math.max(0,Math.min(stage.clientHeight,aim.y+dy*8)));
  }else if(dx)turn(dx*Math.PI/6);else tilt=Math.max(-.92,Math.min(13,tilt+dy*.7));
  repaint();
};
$('retryGraphics').onclick=()=>{if(createMeshes())repaint();};
canvas.addEventListener('webglcontextrestored',()=>requestAnimationFrame(repaint));

function displayAim(x,y){
  pointerAim={x,y};const cursor=$('locatorCursor');
  cursor.style.left=x+'px';cursor.style.top=y+'px';cursor.hidden=false;
}
function pickDetail(x,y){
  const c=current(),record=round();
  if(record?.claim==null||record.delivered)return;
  const contrasts=file.partners[record.claim],cue=contrasts[record.step].cue;
  const anchor=anchorFor(c,cue,file.bits);
  // Draw the final pose first when a tap follows a drag within one animation frame.
  if(dirty){cancelAnimationFrame(raf);raf=0;frame(performance.now());}
  const point=fallback?fallback.project(anchor):r&&worldHit(r,yaw,cameraEye(),anchor);
  if(!point)return;
  const tolerance=Math.max(17,Math.min(35,Math.min(stage.clientWidth,stage.clientHeight)*.045*Math.sqrt(zoom)));
  const hit=point.visible&&Math.hypot(point.x-x,point.y-y)<=tolerance;
  pointerAim=null;showHint=false;
  if(!hit||record.step===contrasts.length-1&&record.claim!==file.winner){
    record.misses++;record.claim=null;record.step=0;
    feedback='La restitution reste en suspens. Vérifie le témoignage et l’endroit que tu as désigné.';station.cue('retry');
  }else if(record.step+1<contrasts.length){
    record.step++;feedback='';station.cue('paper');
  }else{
    record.delivered=true;
    const owner=file.claims[file.winner];
    state.album[c.key]??={first:record.misses===0,name:owner.name,letter:owner.letter};
    feedback='';station.cue('correct');
  }
  save();refreshHome();drawPanel();
  if(record.delivered||record.claim==null)$('casePanel').scrollIntoView({block:'nearest'});
}
const caseHeading=()=>'<span class="eyebrow"><i></i>'+levelName()+' · Service '+twoDigits(1+Math.floor(run().index/4))+'</span>';
function workshopPortrait(p){
 if(p.art==='fan')return '<svg viewBox="0 0 120 108" width="120" height="108" role="img" aria-label="Portrait et échantillons de réparation"><rect width="120" height="108" rx="8" fill="#eee5d4"/><path d="M25 67 Q60 42 95 67 V108 H25Z" fill="'+p.coat+'"/><ellipse cx="60" cy="33" rx="19" ry="24" fill="#e7bc9a"/><path d="M40 36 Q31 4 60 5 Q87 5 80 37 L70 19 Q51 31 40 36" fill="'+p.hair+'"/><circle cx="53" cy="35" r="2"/><circle cx="67" cy="35" r="2"/><rect x="12" y="65" width="44" height="36" rx="4" fill="#d4c6a9"/><circle cx="34" cy="83" r="4" fill="#705b48"/><path d="M34 83 C12 60 57 65  '+(p.guide?'43 90':'34 83')+'" fill="none" stroke="#925e50" stroke-width="2.5"/><rect x="64" y="65" width="44" height="36" rx="4" fill="#d4c6a9"/><path d="M70 83 H102 L86 '+(p.jig?70:96)+' Z" fill="#967857"/></svg>';
 const guide=p.guide?'M22 83 L48 69':'M22 83 L48 83';
 const jig=p.jig?88:80;
 return '<svg viewBox="0 0 120 108" width="120" height="108" role="img" aria-label="Portrait et deux gabarits de travail"><rect width="120" height="108" rx="8" fill="#eee5d4"/><path d="M25 67 Q60 42 95 67 V108 H25Z" fill="'+p.coat+'"/><ellipse cx="60" cy="33" rx="19" ry="24" fill="#e7bc9a"/><path d="M40 36 Q31 4 60 5 Q87 5 80 37 L70 19 Q51 31 40 36" fill="'+p.hair+'"/><circle cx="53" cy="35" r="2"/><circle cx="67" cy="35" r="2"/><path d="M55 46 Q60 49 65 46" fill="none" stroke="#925e50"/><rect x="14" y="65" width="43" height="34" rx="4" fill="#d4c6a9"/><path d="M22 83 H48" stroke="#777" stroke-dasharray="2 2"/><path d="'+guide+'" stroke="#433b32" stroke-width="3"/><rect x="64" y="65" width="42" height="34" rx="4" fill="#d4c6a9"/><path d="M80 70 V95" stroke="#777" stroke-dasharray="2 2"/><path d="M'+jig+' 73 V92" stroke="#433b32" stroke-width="4"/></svg>';
}
function travelerPortrait(p){
 const names=['Akemi','Ban','Chika','Daigo','Emi','Fumi','Goro','Hana','Isao','Jun','Kaede','Maki','Nana','Rei','Sora','Yuna','Nori','Hina','Keiko','Ren','Suzu','Yoko','Rina','Kai','Aoi','Itsuki','Mio','Toma','Yui','Riku','Nao','Koharu','Shin','Mizuki','Kenta','Ayame','Saki','Hibiki','Nozomi','Tsubasa'];
 const i=Math.max(0,names.indexOf(p.name)),colors=['#536c61','#8a6957','#526c89','#9b6b76','#b49a61','#6e6488','#466d78','#a35f48'];
 const coat=colors[i%8],hair=['#302c29','#514039','#75604b','#92908b'][Math.floor(i/6)%4],skin=['#e7bc9a','#d7a17e','#f0cdb0'][i%3];
 const style=i%4, glasses=i%5===0?'<g fill="none" stroke="#51483e" stroke-width="1.5"><rect x="41" y="33" width="15" height="10" rx="3"/><rect x="64" y="33" width="15" height="10" rx="3"/><path d="M56 37H64"/></g>':'';
 const hairs=['M39 39 Q28 5 60 5 Q91 5 81 39 L70 19 Q51 31 39 39','M37 50 Q22 3 60 4 Q98 3 83 50 L76 24 Q50 18 42 39','M39 28 Q36 3 60 5 Q86 5 82 28 L65 16 L53 26Z','M38 40 Q24 9 50 6 Q80 -2 86 31 L73 20 L58 28 L43 23Z'];
 return '<svg class="traveler-portrait" viewBox="0 0 120 108" width="120" height="108" role="img" aria-label="Portrait provisoire de '+esc(p.name)+'"><rect width="120" height="108" rx="8" fill="#eee5d4"/><path d="M20 108V78Q60 45 100 78V108Z" fill="'+coat+'"/><path d="M45 66L60 86 75 66" fill="#f3e7d5"/><ellipse cx="60" cy="35" rx="21" ry="25" fill="'+skin+'"/><path d="'+hairs[style]+'" fill="'+hair+'"/><circle cx="51" cy="37" r="2"/><circle cx="69" cy="37" r="2"/>'+glasses+'<path d="M54 49Q60 53 66 49" fill="none" stroke="#925e50"/><path d="M29 77L45 108" stroke="#705b48" stroke-width="5"/><circle cx="85" cy="82" r="5" fill="#d5b57a"/></svg>';
}
function deposition(id,caption=''){
  const c=current(),p=file.claims[id];
  if(file.mystery)return '<article class="deposition"><h3>'+esc(p.name)+'</h3>'+workshopPortrait(p)+'<p>'+esc(p.story)+'</p></article>';
  const phrases=p.axes.map(i=>cap(c.features[i].words[(p.signature>>i)&1]).replace(/[.!?]$/,'')+'.');
  return '<article class="deposition">'+(caption?'<span class="eyebrow">'+caption+'</span>':'')+'<h3>'+p.name+'</h3>'+travelerPortrait(p)+phrases.reduce((html,line,i)=>html+(i%2===0?'<p>':' ')+esc(line)+(i%2===1||i===phrases.length-1?'</p>':''),'')+'</article>';
}
function claimsView(record){
  const selected=record.tab??file.order[0],who=file.claims[selected],pinned=record.pin;
  const tabs=file.order.map(id=>'<button class="witness-tab '+(id===selected?'selected':'')+'" data-witness="'+id+'" aria-pressed="'+(id===selected)+'">'+file.claims[id].name+'</button>').join('');
  const two=pinned!=null&&pinned!==selected;
  if(file.mystery)return '<p class="case-lead">Observe les voyageurs, leurs gabarits et les traces de restauration. À qui appartient '+(file.mystery==='fan'?'l’éventail':file.mystery==='camera'?'l’appareil photo':'la boussole')+' ?</p><div class="papers">'+file.order.map(id=>deposition(id)+'<button class="primary" data-give="'+id+'">Choisir '+esc(file.claims[id].name)+'</button>').join('')+'</div>';
  return '<p class="case-lead">Qui a perdu cet objet ? Lis les dépositions et examine-le à ton rythme.</p><div class="witness-tabs" role="group" aria-label="Dépositions des voyageurs">'+tabs+'</div><div class="papers'+(two?' two':'')+'">'+deposition(selected,two?'Déposition ouverte':'Déposition')+(two?deposition(pinned,'Fiche épinglée'):'')+'</div><div class="panel-actions"><button class="primary" data-give="'+selected+'">'+icon('stamp')+'Choisir '+who.name+'</button><button class="linkish" id="pinCard">'+icon('pin')+(pinned==null?'Épingler pour comparer':'Détacher la fiche')+'</button></div>';
}
function locateView(record){
  const pairs=file.partners[record.claim],other=pairs[record.step].other;
  const a=file.claims[record.claim].name,b=file.claims[other].name;
  return '<div class="locate-card ledger"><span class="eyebrow">Restitution à '+a+(pairs.length>1?' · '+(record.step+1)+' sur '+pairs.length:'')+'</span><p>Quel détail départage '+a+' et '+b+' ?</p></div><p class="case-lead">Touche ce détail sur l’objet pour appuyer ton choix.</p><details class="compare-proof"><summary>Relire les deux dépositions</summary><div class="papers two">'+deposition(record.claim)+deposition(other)+'</div></details><div class="panel-actions"><button class="basic" id="changeClaim">Revenir aux voyageurs</button><button class="linkish" id="locateKeys">Pointer au clavier</button></div>';
}
function drawPanel(){
  const c=current(),record=round(),panel=$('casePanel'),locating=record.claim!=null&&!record.delivered;
  stage.classList.toggle('locating',locating);
  $('locatorCursor').hidden=!(locating&&pointerAim);
  $('stageTask').hidden=!locating;
  if(locating){
    const other=file.partners[record.claim][record.step].other;
    $('stageTask').textContent=file.claims[record.claim].name+' ou '+file.claims[other].name+' ? Touche le détail qui les départage.';
  }
  if(record.delivered){
    const owner=file.claims[file.winner];
    const proof=file.mystery==='fan'?'Les échantillons de '+owner.name+' correspondent à la fermeture du lacet et à l’orientation du coin de papier réparé. Les autres voyageurs ne concordent que partiellement':file.mystery==='camera'?'Les outils de '+owner.name+' correspondent au décalage du trait de la semelle et au passage du trait sur le plomb de contrôle. Les autres ateliers ne concordent que partiellement':file.mystery?'Les deux gabarits de '+owner.name+' correspondent à la direction du trait de contrôle et à la position de la soudure. Les autres ateliers ne concordent que partiellement':owner.axes.map(i=>cap(c.features[i].words[(owner.signature>>i)&1]).replace(/[.!?]$/,'')).join(' ; ');
    panel.innerHTML='<span class="postmark">'+icon('stamp')+'</span>'+caseHeading()+'<h2>Objet retrouvé !</h2><p class="case-lead">Les détails concordent : '+esc(proof)+'.</p><p class="letter">« '+esc(owner.letter)+' »</p><span class="sign">— '+owner.name+'</span><button class="primary next" id="nextCase">'+icon('ticket')+(run().index%4===3?'Clore le service':'Objet suivant')+'</button>';
    $('nextCase').onclick=advance;return;
  }
  const hint=locating?'Compare les deux dépositions. Une seule particularité change de forme entre ces deux exemplaires.':'Tu peux épingler une déposition et en ouvrir une autre. Pince ou écarte deux doigts pour régler le zoom. Fais-les glisser ensemble pour déplacer la vue. À la souris, utilise la molette et Majuscule + glisser.';
  const progress=[0,1,2,3].map(i=>'<i class="'+(i<run().index%4?'past':i===run().index%4?'now':'')+'"></i>').join('');
  panel.innerHTML=caseHeading()+'<h2>'+esc(c.title)+'</h2>'+(feedback?'<p class="verdict" role="status">'+esc(feedback)+'</p>':'')+(locating?locateView(record):claimsView(record))+'<p class="case-note" aria-live="polite">'+(showHint?hint:'')+'</p><div class="case-footer"><button class="linkish" id="hint">'+icon('bulb')+(showHint?'Fermer l’aide':'Aide de jeu')+'</button><span class="case-progress" aria-label="Dossier '+(run().index%4+1)+' sur 4">'+progress+'</span></div>';
  panel.querySelectorAll('[data-witness]').forEach(el=>el.onclick=()=>{record.tab=Number(el.dataset.witness);station.cue('paper');save();drawPanel();});
  panel.querySelectorAll('[data-give]').forEach(el=>el.onclick=()=>{
    const selected=Number(el.dataset.give);
    record.claim=null;record.step=0;showHint=false;pointerAim=null;
    if(selected===file.winner){
      record.delivered=true;
      const owner=file.claims[file.winner];
      state.album[c.key]??={first:record.misses===0,name:owner.name,letter:owner.letter};
      feedback='';station.cue('correct');
    }else{
      record.misses++;feedback='Ce témoignage ne correspond pas à tous les détails de l’objet.';station.cue('retry');
    }
    save();refreshHome();drawPanel();
  });
  if($('pinCard'))$('pinCard').onclick=()=>{record.pin=record.pin==null?record.tab:null;save();drawPanel();};
  if($('changeClaim'))$('changeClaim').onclick=()=>{record.claim=null;record.step=0;pointerAim=null;feedback='';showHint=false;save();drawPanel();};
  if($('locateKeys'))$('locateKeys').onclick=()=>{
    stage.focus();displayAim(stage.clientWidth/2,stage.clientHeight/2);
    feedback='Déplace le viseur avec les flèches et valide avec Entrée. Majuscule + flèches manipule l’objet.';showHint=false;drawPanel();
  };
  $('hint').onclick=()=>{showHint=!showHint;if(showHint)station.cue('paper');drawPanel();};
}
function advance(){
  if(!round()?.delivered)return;
  const currentRun=run(),serviceIndex=Math.floor(currentRun.index/4);
  currentRun.index++;currentRun.round=null;save();refreshHome();
  if(currentRun.index%4!==0){loadCase();return;}
  const finished=currentRun.index===currentRun.deck.length,allDone=Object.keys(state.album).length===total;
  const nextLevel=state.level<5?state.level+1:null;
  const headline=allDone&&finished?'Le carnet est complet.':finished?'Niveau terminé.':'Service terminé.';
  const summary=finished?'Les '+currentRun.deck.length+' objets de ce niveau ont retrouvé leurs propriétaires.':services[serviceIndex%3].end;
  let action=finished?'Retour à la gare':'Ouvrir le service suivant';
  if(finished&&nextLevel)action='Jouer en niveau '+levels[nextLevel-1].name;
  station.cue('complete');
  showDialog('<span class="postmark">'+icon('stamp')+'</span><span class="eyebrow">'+levelName()+' · Service '+twoDigits(serviceIndex+1)+'</span><h2 id="dialogTitle">'+headline+'</h2><p>'+summary+'</p><span class="reward">'+icon('book')+Object.keys(state.album).length+' souvenirs sur '+total+'</span><div class="panel-actions"><button class="primary" id="shiftNext">'+action+'</button></div>',finished?home:loadCase);
  $('shiftNext').onclick=()=>{if(finished&&nextLevel)playLevel(nextLevel);else closeModal();};
}
function showDialog(content,after=null){
  onDialogClose=after;$('dialogContent').innerHTML=content;
  if(!dialog.open)dialog.showModal();
  resetGestures();stopFrames();velocity=0;dialog.scrollTop=0;
}
function closeModal(){
  const after=onDialogClose;onDialogClose=null;dialog.close();if(after)after();else repaint();
}
function journal(filter=0){
  journalLevel=filter;
  const historical=filter===-1,album=historical?state.archive:state.album;
  const ids=Object.keys(album).filter(id=>historical||!filter||catalogue.get(id).level===filter);
  const size=historical?ids.length:filter?makeDeck(filter).length:total;
  const entries=ids.map(id=>{
    const c=historical?oldCatalogue.get(id):catalogue.get(id),owner=historical?c.owner:album[id];
    return '<li>'+icon(familyIcons[c.kind])+'<div><details><summary>'+esc(c.title)+' · '+esc(owner.name)+'</summary><small>'+(historical?'Ancienne édition':levels[c.level-1].name)+'</small><p>« '+esc(owner.letter)+' »</p></details></div></li>';
  }).join('');
  showDialog('<span class="eyebrow">GARE D’AOBA · ARCHIVES</span><h2 id="dialogTitle">Le carnet</h2><p>Chaque voyageur te laisse quelques mots quand il retrouve son objet.</p><label class="journal-filter">Difficulté <select id="journalLevel"><option value="0">Toutes</option>'+levels.map((l,i)=>'<option value="'+(i+1)+'">'+l.name+'</option>').join('')+(Object.keys(state.archive).length?'<option value="-1">Ancienne édition ('+Object.keys(state.archive).length+')</option>':'')+'</select></label><span class="reward">'+icon('book')+ids.length+(historical?'':' / '+size)+' souvenirs</span>'+(entries?'<ul class="collection">'+entries+'</ul>':''));
  $('journalLevel').value=String(filter);$('journalLevel').onchange=e=>journal(Number(e.target.value));
}
$('homeBtn').onclick=home;$('startBtn').onclick=()=>playLevel(state.level);$('levelBtn').onclick=chooseLevel;
$('journalBtn').onclick=()=>{station.cue('paper');journal(journalLevel);};
$('soundBtn').onclick=async()=>{state.sound=!state.sound;save();refreshHome();await station.setEnabled(state.sound);if(state.sound)station.cue('paper');};
$('closeDialog').onclick=closeModal;dialog.addEventListener('cancel',e=>{e.preventDefault();closeModal();});
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeModal();
});
window.addEventListener('resize',repaint);if(window.ResizeObserver)new ResizeObserver(repaint).observe(stage);
document.addEventListener('visibilitychange',()=>{if(document.hidden){resetGestures();stopFrames();}else repaint();});
home();
if('serviceWorker' in navigator&&location.protocol==='https:'){
  window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{});});
}
