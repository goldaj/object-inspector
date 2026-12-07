import {reliefFace as face, reliefWire as wire, detailRecord as feature} from './cabinet-b.js';

const front=[0,0,1], back=[0,0,-1], left=[-1,0,0], right=[1,0,0];
const repairGold='#c49158', iron='#56645a';
const catFeatures=[
  feature('la fêlure de la patte levée atteint le coussinet','la fêlure de la patte levée bifurque avant le coussinet',[.668,1.215,.292],front),
  feature('la rayure du grelot traverse sa gorge horizontale','la rayure du grelot s’arrête avant sa gorge horizontale',[.016,1.004,.481],front),
  feature('la retouche déborde le contour de la tache sombre','la retouche suit le bord intérieur de la tache sombre',[-.125,.665,-.412],back),
  feature('l’ébréchure du talon franchit le bourrelet du socle','l’ébréchure du talon s’arrête sur le bourrelet du socle',[-.095,.096,-.345],back),
  feature('la barre centrale du sceau du potier rejoint son cadre','la barre centrale du sceau garde un intervalle avec le cadre',[.202,1.479,-.384],back)
];
function cat(b,bits){
  // Glaze work follows the spherical cheek of the raised forepaw.
  const paw=(x,y)=>[x,y,.184+.125*Math.sqrt(Math.max(.001,1-((x-.622)/.135)**2-((y-1.264)/.141)**2))+.008];
  const crack=[[.716,1.193],[.694,1.204],[.682,1.202],[.669,1.219]];
  if(bits[4]){
    wire(b,[...crack,[.683,1.231],[.692,1.234]].map(p=>paw(...p)),.0048,'#966e53',6);
    wire(b,[[.669,1.219],[.666,1.207],[.646,1.201]].map(p=>paw(...p)),.0045,'#966e53',6);
  }else wire(b,[...crack,[.640,1.232]].map(p=>paw(...p)),.005,'#966e53',6);
  const bell=face(b,[0,1.001,.481],front);
  bell.line([[.008,.047],[.018,.036],[.013,.029],[.018,bits[5]?.014:-.022]],.0048,'#916935',.002);
  const patch=(x,y)=>[x,y,-.365-.079*Math.sqrt(Math.max(.005,1-((x+.232)/.134)**2-((y-.589)/.160)**2))-.005];
  if(bits[6]){
    wire(b,[[-.263,.704],[-.204,.719],[-.155,.696],[-.134,.672],[-.126,.640]].map(p=>patch(...p)),.0085,'#bc976e',7);
  }else{
    wire(b,[[-.263,.704],[-.204,.719],[-.155,.696],[-.124,.671],[-.091,.641],[-.074,.627]].map(p=>{
      let q=patch(...p);if(q[0]>-.123)q[2]=-.424+(q[0]+.123)*.36;return q;
    }),.009,'#bc976e',7);
  }
  const heel=face(b,[-.095,.094,-.343],back);
  heel.line([[-.062,0],[-.021,.002],[.061,.002]],.007,'#bca27b',.006);
  heel.shape([[-.035,.051],[-.016,.040],[-.012,.041],[.022,bits[7]?.007:-.028],[.004,.005]],'#967857',.010);
  // A shallow impressed kiln seal, conforming to the reverse of the porcelain head.
  const stamp=(u,v)=>{const x=.202+u,y=1.479+v;const ry=y<1.46?.405+(y-1.46)*.12:.405-(y-1.46)*.113;
    return[x,y,-.003-ry*Math.sqrt(Math.max(.01,1-(x/.523)**2))-.006];};
  const trace=(list,r)=>wire(b,list.map(q=>stamp(...q)),r,'#ba966f',6);
  trace([[-.083,-.079],[-.083,.079],[.079,.079],[.079,-.079],[-.083,-.079]],.0058);
  trace([[-.047,-.054],[-.047,.050],[.023,.049]],.0058);
  trace([[-.047,-.001],[bits[8]?.049:.080,-.001]],.0061);
}
const tapeFeatures=[
  feature('le repère du galet tombe dans la première encoche','le repère du galet tombe entre les deux encoches',[-.319,1.563,.413],front),
  feature('la marque de levier traverse le joint de la trappe à piles','la marque de levier reste du côté du couvercle des piles',[.407,.255,-.397],back),
  feature('l’index de volume pointe sur une crête de la molette','l’index de volume pointe dans un creux de la molette',[.839,1.452,-.010],right),
  feature('la suture du capot passe entre les deux agrafes','la suture du capot passe sous la seconde agrafe',[-.383,1.219,-.379],back),
  feature('le creux de la grille mord sur la bordure métallique','le creux de la grille s’arrête à la dernière perforation',[-.570,.217,.377],front)
];
function tape(b,a){
  const index=face(b,[-.30,1.565,.405],front);
  index.rect(0,0,.311,.089,'#587067',.003);
  for(const x of [-.048,.048])index.shape([[x-.014,.038],[x+.014,.038],[x,.017]],'#243b38',.009);
  const u=a[4]?0:-.048;index.line([[u-.027,-.032],[u,-.001],[u,.017]],.006,'#cebc8b',.013);
  const hatch=face(b,[.406,.253,-.390],back);
  hatch.line([[-.076,-.012],[.087,-.012]],.005,'#9caa98',.006);
  hatch.line([[-.058,.061],[-.034,.051],[-.031,.039],[.008,.021],[.018,a[5]?.004:-.036]],.006,'#b19d78',.012);
  const wheel=face(b,[.836,1.451,-.010],right),y=a[6]?.015:0;
  wheel.shape([[-.095,y-.014],[-.095,y+.014],[-.040,y]],'#d1ad73',.006);
  wheel.line([[-.047,y],[-.009,y]],.005,'#cabb97',.009);
  const weld=face(b,[-.382,1.218,-.371],back);
  const points=a[7]?[[-.140,-.026],[-.077,-.012],[.042,.032],[.132,.050]]:[[-.140,-.026],[-.066,-.008],[.021,-.012],[.134,-.004]];
  weld.line(points,.0064,'#829787',.009);
  for(const [x,y] of [[-.077,-.011],[.047,.033]]){
    weld.line([[x-.012,y-.018],[x-.013,y+.026]],.007,'#b5b39a',.015);
    weld.disc(x-.014,y-.018,.010,.009,'#b5b39a',.015,12);
  }
  const mesh=face(b,[-.56,.217,.375],front);
  mesh.line([[-.061,-.051],[-.061,.067]],.0055,'#7a8b7e',.005);
  mesh.line([[.052,.023],[.039,.023],[.023,.014],[.011,.017],[a[8]?-.013:-.073,-.017]],.008,'#b1aa8f',.010);
}
const cameraFeatures=[
  feature('la fêlure du flash franchit la dernière nervure','la fêlure du flash s’arrête sur la dernière nervure',[-.527,1.235,.451],front),
  feature('la coupure de l’œilleton reste dans sa gorge','la coupure de l’œilleton débouche hors de sa gorge',[.644,1.238,-.444],back),
  feature('l’ergot de la glissière arrive au cran','l’ergot de la glissière dépasse le cran',[.087,.400,-.407],back),
  feature('le trait de la semelle est dans l’axe de la vis','le trait de la semelle est décalé de l’axe de la vis',[-.694,.133,.381],front),
  feature('le trait de contrôle traverse le centre du plomb','le trait de contrôle effleure le bord du plomb',[-1.014,.639,-.027],left)
];
function camera(b,a){
  const flash=face(b,[-.640,1.235,.444],front);
  flash.line([[-.095,-.045],[-.044,-.012],[-.021,-.025],[.032,.006],[.065,.003],[a[4]?.115:.143,.035]],.0054,'#8a7c60',.006);
  const eye=face(b,[.602,1.243,-.438],back);
  eye.line([[-.102,-.044],[.102,-.044],[.102,.047]],.0061,'#7d9180',.004);
  eye.line([[-.09,.009],[-.073,.020],[-.052,-.002],[-.043,a[5]?-.061:-.034]],.0055,'#b7ab89',.012);
  const lever=face(b,[.044,.398,-.402],back);
  lever.rect(0,0,.372,.070,'#6b6753',.003);
  lever.rect(.062,.010,.022,.055,'#bfaa82',.010);
  lever.shape([[-.144,-.016],[a[6]?.121:.065,-.016],[a[6]?.121:.065,.012],[-.144,.021]],'#a6a58b',.015);
  lever.screw(-.107,.002,.016,.22,.020);
  const base=face(b,[-.698,.127,.374],front);
  base.screw(0,-.009,.026,.7,.003);
  const offs=a[7]?.034:0;base.line([[offs,.012],[offs,.049]],.0052,'#776a52',.012);
  const seal=face(b,[-1.011,.650,-.027],left);
  seal.rect(0,0,.283,.115,'#798076',.003);seal.disc(.021,0,.048,.044,'#a59b88',.009,19);
  const y=a[8]?.036:0;seal.line([[-.105,y-.012],[-.038,y+.006],[.091,y]],.006,'#635d4e',.015);
}
const clockFeatures=[
  feature('la flèche du ressort vise le commencement de la gravure','la flèche du ressort vise la fin de la gravure',[.026,1.201,-.406],back),
  feature('l’éclat d’émail de la cloche touche sa lèvre de laiton','l’éclat d’émail de la cloche s’arrête avant la lèvre',[-.582,1.718,.290],front),
  feature('l’entaille du bouton de mise à l’heure prolonge le trait du boîtier','l’entaille du bouton est décalée du trait du boîtier',[-.242,.975,-.471],back),
  feature('la griffe du cadran touche une grande graduation','la griffe du cadran finit entre deux graduations',bits=>{const t=2*Math.PI*(bits[7]?41.4:40)/60;return [.648*Math.sin(t),.916+.648*Math.cos(t),.362];},front),
  feature('le joint de la coque débouche à l’angle du pontet','le joint de la coque débouche au milieu du pontet',[.832,.922,.028],right)
];
function clock(b,a){
  const spiral=face(b,[.022,1.201,-.402],back);
  const curve=[[-.081,-.022],[-.065,.031],[-.033,.053],[.008,.058],[.053,.040],[.079,.009],[.077,-.025]];
  spiral.line(curve,.0065,'#766448',.005);const sign=a[4]?1:-1;
  spiral.line([[0,-.053],[sign*.06,-.028]],.006,'#5e5849',.010);
  spiral.shape([[sign*.074,-.024],[sign*.045,-.027],[sign*.054,-.045]],'#5e5849',.011);
  const lip=face(b,[-.582,1.727,.284],front);
  const d=a[5]?.004:-.024;
  lip.shape([[-.04,.06],[-.012,.033],[-.004,.039],[.011,.014],[.023,d],[-.002,.004]],'#cbac7d',.012);
  const knob=face(b,[-.244,.970,-.469],back),yy=a[6]?.032:0;
  knob.line([[-.072,yy],[-.020,yy],[.012,yy+.005]],.007,'#c7b087',.006);
  const fixed=face(b,[-.244,.970,-.403],back);fixed.line([[-.153,0],[-.100,0]],.0065,'#645c4a',.004);
  const dial=face(b,[0,.916,.355],front);
  const th=2*Math.PI*(a[7]?41.4:40)/60,end=[.656*Math.sin(th),.656*Math.cos(th)];
  dial.line([[end[0]*.79+.010,end[1]*.79-.013],[end[0]*.88,end[1]*.88],[end[0]*.91-.009,end[1]*.91+.009],end],.0058,'#ac8c68',.004);
  const casework=face(b,[.828,.923,.026],right);
  casework.rect(0,0,.174,.098,'#997b54',.003);
  casework.line([[-.068,.032],[.069,.032],[.069,-.013]],.008,'#d2b77e',.012);
  const endX=a[8]?0:.066;
  casework.line([[endX-.045,-.04],[endX-.009,-.008],[endX,.03]],.006,'#674f3f',.010);
}
export const heritageB={
  cat:{features:catFeatures,build:cat,legacyPoint:bits=>bits[3]?[-.236,1.421,-.369]:[-.151,1.627,-.373],legacyNormal:bits=>bits[3]?[-.364,-.082,-.927]:[-.212,.360,-.9085460913]},
  tape:{features:tapeFeatures,build:tape,legacyPoint:bits=>bits[3]?[.150,.568,.447]:[.113,.521,.447],legacyNormal:()=>front},
  camera:{features:cameraFeatures,build:camera,legacyPoint:()=>[-.041,.665,.784],legacyNormal:()=>front},
  clock:{features:clockFeatures,build:clock,legacyPoint:()=>[0,.690,-.410],legacyNormal:()=>back}
};
