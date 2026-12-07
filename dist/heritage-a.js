import {tube,blob,arc,plate,polygon} from './new-objects.js';

const PI=Math.PI;
const face=[0,0,1], rear=[0,0,-1],left=[-1,0,0],right=[1,0,0];
const trait=(point,normal,a,b)=>({point,normal,words:[a,b]});
const rod=(b,p,q,r,c,n=7)=>tube(b,[p,q],r,c,n);

function flaskWork(b,v) {
  const cx=-.08, copper='#d5aa76',patina='#856d52';
  // Traces left by hand stitching at the upper attachment and by the lid alignment tool.
  const course=v[4]?[[.302,1.310,.201],[.335,1.307,.207],[.377,1.306,.208],[.422,1.303,.204],[.452,1.303,.199]]:[[.30,1.31,.198],[.331,1.313,.201],[.349,1.342,.203],[.381,1.351,.203],[.410,1.333,.202],[.432,1.311,.201],[.453,1.305,.198]];
  tube(b,course,.0068,'#e5bd92',6);
  const capP=(y,r)=>[cx+r*Math.sin(-.47),y,r*Math.cos(-.47)];
  tube(b,[capP(1.763,.353),capP(1.744,.354),capP(v[5]?1.692:1.733,v[5]?.365:.356)],.0068,'#8e7959',6);
  // Heel clip with three crimp teeth; seam alignment is visible from the rear.
  plate(b,cx,.115,-.372,.237,.039,.031,.014,'#a7ac94');
  for(let j=-1;j<=1;j++)b.box(cx+j*.069,.132,-.394,.015,.037,.010,'#7e897a');
  const x=cx+(v[6]?.0345:0);
  rod(b,[x,.055,-.355],[x,.108,-.392],.0065,'#756c58',5);
  // A diagonal repair stitch traversing the existing stitched wrap grip.
  const lo=[.617,.882,.091],mid=[.651,.921,.102],hi=[.686,.962,.086];
  if(v[7]){
    tube(b,[lo,[.639,.907,.102]],.007,'#f1d09f',6);
    tube(b,[[.660,.935,.102],hi],.007,'#f1d09f',6);
  }else tube(b,[lo,mid,hi],.007,'#f1d09f',6);
  // Enamel chip and two-stage touch-up on the opposite flank.
  const py=.617,px=-.470;
  polygon(b,[[px,py+.047,-.060],[px,py+.071,.020],[px,py+.026,.073],[px,py-.020,.036],[px,py-.005,-.023]],'#c9b18b');
  tube(b,[[px-.002,py-.163,.006],[px-.003,py-.114,-.030],[px-.003,py-.064,.007],[px-.003,py+(v[8]?.027:-.032),.011]],.0075,'#a39a77',6);
}
function fanWork(b,v) {
  const edge=1.16,cy=.386,n=24,guard=(s,r,z)=>[s*r*Math.sin(edge),cy+r*Math.cos(edge),z];
  // Reconstruct the actual front and rear slopes of the original folded paper.
  function paper(theta,r,offset) {
    const col=(theta+edge)/(edge*2)*n,j=Math.max(0,Math.min(n-1,Math.floor(col))),t=col-j;
    const d1=j%2?.039:-.027,d2=(j+1)%2?.039:-.027;
    return[r*Math.sin(theta),cy+r*Math.cos(theta),r*(d1+(d2-d1)*t)+offset];
  }
  // An ink cloud stops short of a crease or continues onto the next paper facet.
  const theta=-.581, from=-.818,to=theta+(v[4]?.071:-.037),r=1.245;
  const air=Array.from({length:23},(_,i)=>{const t=i/22;return paper(from+(to-from)*t,r+.019*Math.sin(t*PI*1.5),.028);});
  tube(b,air,.008,'#eacda5',6);
  // Lacquered left guard has a repair that splits before or beyond a setting pin.
  const rr=1.139;
  blob(b,...guard(-1,rr,.074),.024,.024,.008,'#d0ae73',13,6);
  const fork=rr+(v[5]?.055:-.063);
  tube(b,[guard(-1,.991,.077),guard(-1,1.082,.075),guard(-1,1.139,.077),guard(-1,1.276,.074)],.0055,'#684a38',5);
  const off=guard(-1,fork+.048,.076);off[1]+=.022;
  tube(b,[guard(-1,fork,.076),off],.0068,'#634d3a',5);
  // Knotted silk mending crosses the lowest bamboo stay, which is present on every fan.
  const thetaK=.391, base=.855;
  const line=Array.from({length:12},(_,i)=>paper(thetaK+.005*Math.sin(i*.52),.749+i*.021,-.086));
  tube(b,line,.0089,'#aa7759',6);
  const knot=paper(thetaK,base+(v[6]?-.050:.050),-.091);
  blob(b,...knot,.031,.022,.012,'#a87353',14,7);
  // A loop of silk at the right guard returns to its pin or leaves a small gap.
  const rg=1.079, p=guard(1,rg,-.061);
  blob(b,...p,.025,.025,.012,'#a78c64',12,7);
  const start=guard(1,rg-.101,-.068),q=guard(1,rg+.072,-.071);
  const close=v[7]?[p[0]-.021,p[1]+.049,-.080]:[p[0],p[1],-.083];
  tube(b,[start,[p[0]-.057,p[1]+.036,-.081],q,[p[0]+.012,p[1]+.057,-.082],close],.0065,'#dcb481',6);
  // The triangular turned-up corner of this paper repair faces toward the pivot or outer hem.
  const c=paper(-.270,1.236,-.091),s=v[8]?1:-1;
  const ips=[[-.073,-.052],[.063,-.042],[.084,.041],[-.047,.063]].map(([x,y])=>[c[0]+x,c[1]+y,c[2]]);
  polygon(b,ips,'#d1bc91');
  polygon(b,[[c[0]-.045,c[1],c[2]-.006],[c[0]+.047,c[1],c[2]-.006],[c[0]+.015,c[1]+s*.070,c[2]-.018]],'#ad936e');
  rod(b,[c[0]-.044,c[1],c[2]-.012],[c[0]+.046,c[1],c[2]-.012],.005,'#efe0ba',5);
}
function bentoWork(b,v) {
  // A repair stitch on the webbing is either returned or carried past the near selvedge.
  const sx=-.552;
  blob(b,sx+.029,.753,.559,.008,.013,.007,'#e2be8b',11,5);
  const end=v[4]?sx-.069:sx-.033;
  tube(b,[[sx+.030,.751,.564],[sx+.007,.784,.566],[end,.789,.563],[end+.010,.807,.562]],.0068,'#ecd5a2',6);
  // Resin knot and a very shallow regraining on the rear bottom tier.
  const kx=.336, ky=.331;
  blob(b,kx,ky,-.517,.055,.037,.008,'#947051',18,7);
  const grain=v[5]?[[.127,.331,-.521],[.241,.328,-.524],[.334,.329,-.532],[.43,.338,-.526],[.525,.348,-.523]]:[[.127,.331,-.521],[.241,.328,-.524],[.291,.372,-.527],[.356,.382,-.529],[.399,.355,-.527],[.525,.348,-.523]];
  tube(b,grain,.0068,'#d1ab77',6);
  // Incised line on the front chopstick next to its first brass ring.
  const tip=v[6]?.719:.647;
  rod(b,[.526,1.220,.099],[tip,1.231,.101],.0055,'#503e35',6);
  // A scarf splice in the thin bentwood sidewall tapers toward top or bottom.
  const h=.797, xx=-.971, narrow=.033,w=.130;
  const top=v[7]?w:narrow,bt=v[7]?narrow:w;
  polygon(b,[[xx,h+.101,-top],[xx,h+.101,top],[xx,h-.102,bt],[xx,h-.102,-bt]],'#a27953');
  tube(b,[[xx-.002,h+.101,-top],[xx-.002,h+.101,top],[xx-.002,h-.102,bt],[xx-.002,h-.102,-bt],[xx-.002,h+.101,-top]],.0048,'#d9ae79',5);
  // On the lid a scored line changes direction before/after the pale rivet.
  const ox=.322,ridge=v[8]?ox+.051:ox-.060;
  blob(b,ox,1.075,.571,.021,.021,.009,'#d9b77c',16,8);
  tube(b,[[.173,1.053,.577],[ridge,1.054,.578],[ridge+.073,1.083,.579],[.501,1.086,.577]],.0055,'#e0b392',6);
}
function compassWork(b,v) {
  const cy=.852;
  // Index bead on the southern degree scale, stamped after the dial was ruled.
  const loc=(r,a,z)=>[r*Math.sin(a),cy+r*Math.cos(a),z];
  const southern=v[4]?PI+PI/72:PI;
  blob(b,...loc(.616,southern,.200),.015,.015,.008,'#dc9c77',14,7);
  // The graver leaves a line across one or two decorative concentric pairs on the lid.
  const theta=2.56;
  tube(b,[loc(.406,theta,-.249),loc(.466,theta+.018,-.251),loc(v[5]?.566:.518,theta+.043,-.252)],.0068,'#7f7158',7);
  // Spring-lock arm and its hard stop, seen edge-on from the starboard side.
  const sideX=.795;
  blob(b,sideX,.835,-.055,.018,.040,.038,'#817452',16,7);
  blob(b,sideX,.989,.019,.021,.022,.024,'#9c865e',15,7);
  tube(b,[[.806,.835,-.055],[.820,.897,-.043],[.816,.939,-.016],[.810,v[6]?.960:.986,v[6]?-.006:.011]],.013,'#cfb77b',8);
  // Registration cut beside the southwest point of the rose.
  const p=[-.293,cy-.238,.192];
  const delta=v[7]?[.059,.001,0]:[.052,.052,0];
  tube(b,[[p[0]-delta[0],p[1]-delta[1],p[2]],[p[0]+delta[0],p[1]+delta[1],p[2]]],.0063,'#dfc698',6);
  // Crown solder seam is constrained to the original round or squared bow.
  const x=v[8]?.068:0, y=v[2]?1.994:1.844+.177*Math.sqrt(1-(x/.182)**2);
  rod(b,[x,y-.022,.025],[x+.008,y+.023,.026],.0068,'#876f4a',6);
}
export const heritageA={
  thermos:{
    build:flaskWork,legacyPoint:bits=>[bits[3]?.430:.378,.545,.203],legacyNormal:()=>face,
    features:[
      trait([.377,1.314,.208],face,'le fil de reprise contourne le rivet supérieur de la poignée','le fil de reprise passe sur le rivet supérieur de la poignée'),
      trait([-.243,1.725,.320],[-.453,0,.892],'le trait vertical du bouchon s’arrête avant son anneau inférieur','le trait vertical du bouchon barre son anneau inférieur'),
      trait([-.064,.116,-.394],rear,'la jonction du pied arrière prolonge la dent centrale de l’agrafe','la jonction du pied arrière tombe entre deux dents de l’agrafe'),
      trait([.651,.921,.103],face,'le point oblique du manchon de poignée est continu','le point oblique du manchon de poignée est interrompu sur la couture horizontale'),
      trait([-.472,.613,.010],left,'sur le flanc sans poignée, le trait de retouche s’arrête avant l’éclat d’émail','sur le flanc sans poignée, le trait de retouche entre dans l’éclat d’émail')
    ]
  },
  fan:{
    build:fanWork,legacyPoint:bits=>[bits[3]?.773:-.773,.723,.087],legacyNormal:()=>face,
    features:[
      trait([-.682,1.419,.041],face,'le nuage fin à gauche du sommet s’arrête avant le pli','le nuage fin à gauche du sommet franchit le pli'),
      trait([-1.045,.840,.077],face,'en remontant la garde gauche, la fente se divise avant la petite cheville','en remontant la garde gauche, la fente se divise au-delà de la petite cheville'),
      trait([.326,1.177,-.091],rear,'le nœud de reprise est au-dessus de la traverse la plus basse','le nœud de reprise est au-dessous de la traverse la plus basse'),
      trait([.989,.817,-.078],rear,'au revers, le petit lacet du brin extérieur revient toucher sa cheville','au revers, le petit lacet du brin extérieur laisse un jour près de sa cheville'),
      trait([-.330,1.577,-.113],rear,'la pointe de la reprise en papier regarde vers l’axe','la pointe de la reprise en papier regarde vers le bord de l’éventail')
    ]
  },
  bento:{
    build:bentoWork,legacyPoint:bits=>[bits[3]?.978:.999,bits[3]?.346:.790,.04],legacyNormal:()=>right,
    features:[
      trait([-.592,.788,.565],face,'sur la face avant, le fil clair de la sangle gauche revient avant sa lisière','sur la face avant, le fil clair de la sangle gauche dépasse sa lisière'),
      trait([.336,.344,-.530],rear,'la veine claire contourne le nœud du bois sur la paroi arrière','la veine claire traverse le nœud du bois sur la paroi arrière'),
      trait([.674,1.230,.103],face,'le trait oblique de la baguette avant s’arrête avant sa première bague','le trait oblique de la baguette avant traverse sa première bague'),
      trait([-.974,.797,0],left,'la reprise en biseau du petit côté gauche s’amincit vers le couvercle','la reprise en biseau du petit côté gauche s’amincit vers le fond'),
      trait([.321,1.060,.579],face,'depuis l’encoche, le filet du couvercle remonte avant le petit clou','depuis l’encoche, le filet du couvercle remonte après le petit clou')
    ]
  },
  compass:{
    build:compassWork,legacyPoint:bits=>[bits[3]?0:.113,.262,-.264],legacyNormal:()=>rear,
    features:[
      trait([0,.235,.205],face,'la pastille près du sud est centrée sur une graduation','la pastille près du sud est à mi-chemin entre deux graduations'),
      trait([.270,.420,-.251],rear,'la rayure du fond s’arrête entre les deux paires de filets circulaires','la rayure du fond traverse les deux paires de filets circulaires'),
      trait([.815,.966,.005],right,'le levier du flanc droit vient toucher sa butée','un jour sépare le levier du flanc droit de sa butée'),
      trait([-.293,.614,.192],face,'le trait de contrôle est parallèle à la branche sud-ouest de la rose','le trait de contrôle fait un angle avec la branche sud-ouest de la rose'),
      trait([.031,2.005,.033],face,'la soudure au sommet de l’anneau est dans l’axe du col','la soudure au sommet de l’anneau est décalée de l’axe du col')
    ]
  }
};
