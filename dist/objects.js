export const objectInfo = {
  cat: {
    name: 'Chat porte-bonheur',
    code: 'MK–07',
    marks: ['Épi doré', 'Fleur de prunier', 'Poisson bleu'],
    clues: ['Un épi doré orne la pièce du chat.', 'Une fleur rose de prunier décore sa pièce.', 'Un petit poisson bleu est peint dans son dos.']
  },
  tape: {
    name: 'Lecteur de cassettes',
    code: 'KT–90',
    marks: ['Trèfle vert', 'Étoile jaune', 'Deux cœurs roses'],
    clues: ['Un trèfle vert décore le capot arrière.', 'Une étoile jaune est collée au dos.', 'Deux petits cœurs roses décorent le dos.']
  },
  camera: {
    name: 'Appareil photographique',
    code: 'FT–35',
    marks: ['Soleil doré', 'Feuille menthe', 'Fleur rose'],
    clues: ['Un soleil doré décore le porte-étiquette au dos.', 'Une feuille vert menthe orne le porte-étiquette au dos.', 'Une fleur rose est peinte sous le viseur.']
  },
  clock: {
    name: 'Réveil mécanique',
    code: 'TK–12',
    marks: ['Cœur rouge', 'Étoile bleue', 'Marguerite blanche'],
    clues: ['Un cœur rouge est peint sous le 12.', 'Une étoile bleue est peinte sous le 12.', 'Une marguerite blanche décore le dos.']
  }
};

const TAU = Math.PI * 2;
const PI = Math.PI;
const add=(p,q)=>p.map((v,k)=>v+q[k]);
const sub=(p,q)=>p.map((v,k)=>v-q[k]);
const scale=(p,n)=>p.map(v=>v*n);
const unit=p=>scale(p,1/(Math.hypot(...p)||1));
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];

// A swept tube also handles the bent wire, engraved strokes and cable details.
function wire(b,points,radius,color,sides=7) {
  let last;
  for (let i=0; i<points.length;i++) {
    let tangent=unit(sub(points[Math.min(i+1,points.length-1)],points[Math.max(0,i-1)]));
    let ref=Math.abs(tangent[2]) > .86 ? [0,1,0] : [0,0,1];
    let right=unit(cross(ref,tangent)), up=cross(tangent,right);
    let ring=Array.from({length:sides},(_,j)=>{
      const theta=j*TAU/sides, r=Array.isArray(radius)?radius[i]:radius;
      return add(points[i],add(scale(right,r*Math.cos(theta)),scale(up,r*Math.sin(theta))));
    });
    if(last) for(let j=0;j<sides;j++) {
      let k=(j+1)%sides;
      b.quad(last[j],last[k],ring[k],ring[j],color);
    }
    if (i===0 || i===points.length-1) for(let j=0;j<sides;j++) {
      const k=(j+1)%sides;
      if(i===0) b.tri(points[i],ring[k],ring[j],color);
      else b.tri(points[i],ring[j],ring[k],color);
    }
    last=ring;
  }
}
function arc(b,cx,cy,z,rx,ry,a0,a1,r,col,n=24) {
  wire(b,Array.from({length:n+1},(_,i)=>{
    let a=a0+(a1-a0)*i/n;
    return [cx+rx*Math.cos(a),cy+ry*Math.sin(a),z];
  }),r,col,6);
}
// Rounded metal and bakelite faceplates (the broad faces are on the XY plane).
function plate(b,x,y,z,w,h,d,r,face,edge=face) {
  r=Math.min(r,w*.499,h*.499);
  const ring=[];
  for(let corner=0;corner<4;corner++) {
    const a0=corner*PI/2;
    const ox=x+[1,-1,-1,1][corner]*(w/2-r), oy=y+[1,1,-1,-1][corner]*(h/2-r);
    for(let j=0;j<=4;j++) {
      const a=a0+j*PI/8;
      ring.push([ox+r*Math.cos(a),oy+r*Math.sin(a)]);
    }
  }
  for(let j=0;j<ring.length;j++) {
    let p=ring[j], q=ring[(j+1)%ring.length];
    let a=[...p,z-d/2], c=[...q,z-d/2], e=[...q,z+d/2], f=[...p,z+d/2];
    b.quad(a,c,e,f,edge);
    b.tri([x,y,z+d/2],f,e,face);
    b.tri([x,y,z-d/2],c,a,face);
  }
}
// A lathed front-facing profile. Each ring sets its own radius, depth and material.
function lens(b,x,y,rings,segments=48) {
  let previous=null;
  for (const [rx,ry,z,color] of rings) {
    const ring=Array.from({length:segments},(_,i)=>{
      let a=i*TAU/segments;return [x+rx*Math.cos(a),y+ry*Math.sin(a),z];
    });
    if(previous) for(let i=0;i<segments;i++){
      let j=(i+1)%segments;
      b.quad(previous[i],previous[j],ring[j],ring[i],color);
    }
    previous=ring;
  }
}
function disc(b,x,y,z,rx,ry,color,n=32) {
  for(let i=0;i<n;i++){
    let a=i*TAU/n,d=(i+1)*TAU/n;
    b.tri([x,y,z],[x+rx*Math.cos(a),y+ry*Math.sin(a),z],[x+rx*Math.cos(d),y+ry*Math.sin(d),z],color);
  }
}
function blob(b,x,y,z,rx,ry,rz,color,segments=20,rings=12) {
  b.ellipsoid(x,y,z,rx,ry,rz,color,segments,rings);
}
// Closed vessel whose elliptic cross-sections change radius, depth and center.
function loft(b,x,z,rings,color,n=48) {
  let previous, previousNormals;
  const pigment=[1,3,5].map(k=>parseInt(color.slice(k,k+2),16)/255);
  for (let step=0;step<rings.length;step++) {
    const [y,rx,rz,ox=0,oz=0]=rings[step];
    const below=rings[Math.max(0,step-1)], above=rings[Math.min(rings.length-1,step+1)];
    const points=[], normals=[];
    for(let j=0;j<n;j++) {
      let a=j*TAU/n, c=Math.cos(a),sn=Math.sin(a);
      points.push([x+ox+rx*c,y,z+oz+rz*sn]);
      const vertical=[(above[1]-below[1])*c,above[0]-below[0],(above[2]-below[2])*sn];
      normals.push(unit(cross(vertical,[-rx*sn,0,rz*c])));
    }
    if(previous) for(let j=0;j<n;j++) {
      const k=(j+1)%n;
      if(b.write) {
        b.write(previous[j],previousNormals[j],pigment);b.write(points[j],normals[j],pigment);b.write(points[k],normals[k],pigment);
        b.write(previous[j],previousNormals[j],pigment);b.write(points[k],normals[k],pigment);b.write(previous[k],previousNormals[k],pigment);
      } else b.quad(previous[j],points[j],points[k],previous[k],color);
    }
    if(step===0||step===rings.length-1) for(let j=0;j<n;j++){
      const k=(j+1)%n;
      if(step===0) b.tri([x+ox,y,z+oz],points[j],points[k],color);
      else b.tri([x+ox,y,z+oz],points[k],points[j],color);
    }
    previous=points;previousNormals=normals;
  }
}
function mark(b,text,x,y,z,w,h,color,yaw=0) {
  if(b.label) b.label(text,x,y,z,w,h,color,'transparent',yaw);
}
function screw(b,x,y,z,r=.022,back=false) {
  const sign=back?-1:1;
  blob(b,x,y,z,r,r,.007,'#89918b',10,5);
  wire(b,[[x-r*.56,y-r*.33,z+sign*.007],[x+r*.56,y+r*.33,z+sign*.007]],.0028,'#333834',4);
}
function facePolygon(b,points,color) {
  const center=points.reduce((a,p)=>add(a,scale(p,1/points.length)),[0,0,0]);
  for(let i=0;i<points.length;i++) b.tri(center,points[i],points[(i+1)%points.length],color);
}
// These enamel signatures are modeled curves with their own silhouettes and colors.
// Turning the object exposes the maker’s reverse-side badge under the same scene light.
function signature(b,kind,x,y,z,size,back=false) {
  const sign=back?-1:1;
  const p=(u,v,depth=0)=>[x+size*u*sign,y+size*v,z+size*depth*sign];
  const ellipse=(u,v,w,h,depth,color)=>blob(b,...p(u,v,depth),size*w,size*h,.007,color,22,9);
  const stroke=(pts,width,color,depth=.016)=>wire(b,pts.map(([u,v])=>p(u,v,depth)),width*size,color,6);
  const shape=(pts,color,depth=.016)=>{
    let arr=pts.map(([u,v])=>p(u,v,depth));
    facePolygon(b,arr,color);
  };
  const star=(color)=>{
    const pts=Array.from({length:10},(_,i)=>{
      const a=PI/2+i*PI/5,r=i%2?.40:1;
      return [r*Math.cos(a),r*Math.sin(a)];
    });
    shape(pts,color);
    stroke([...pts,pts[0]],.035,color);
  };
  const heart=(u,v,sc,color)=>{
    let pts=[];
    for(let i=0;i<40;i++){
      const a=TAU*i/40;
      pts.push([u+sc*Math.sin(a)**3,v+sc*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/17]);
    }
    shape(pts,color);stroke([...pts,pts[0]],.033*sc,color);
  };
  const flower=(n,petal,core)=>{
    for(let i=0;i<n;i++){
      const a=TAU*i/n+PI/2,k=n===5?.51:.58;
      // Each petal has a rounded tip and a taper where it joins the center.
      const pts=Array.from({length:22},(_,j)=>{
        const t=TAU*j/22, along=k+.40*Math.cos(t), side=.32*Math.sin(t)*(n===5?1:.72);
        return [along*Math.cos(a)-side*Math.sin(a),along*Math.sin(a)+side*Math.cos(a)];
      });
      shape(pts,petal);stroke([...pts,pts[0]],.031,petal,.017);
    }
    ellipse(0,0,.237,.237,.037,core);
  };
  if(kind==='star') star('#eab954');
  if(kind==='blue-star') star('#397c9e');
  if(kind==='red-heart') heart(0,0,.95,'#ba4e50');
  if(kind==='hearts') {heart(-.30,.14,.58,'#d6758b');heart(.37,-.24,.50,'#efaea9');}
  if(kind==='plum') flower(5,'#d77689','#ffd078');
  if(kind==='daisy') flower(8,'#fbf3d8','#d69a46');
  if(kind==='clover'){
    for(const [u,v] of [[-.36,.32],[.31,.38],[-.37,-.22],[.33,-.18]])ellipse(u,v,.405,.391,.03,'#55946f');
    stroke([[.04,.09],[.15,-.51],[.35,-.89]],.075,'#477c57',.052);
  }
  if(kind==='wheat'){
    stroke([[0,-.94],[-.05,-.42],[-.012,.09],[.112,.86]],.074,'#a36626');
    for(let i=0;i<3;i++){
      const v=-.41+i*.35;
      shape([[.001,v],[-.24,v+.10],[-.42,v+.39],[-.22,v+.34],[-.035,v+.15]],'#995c24');
      shape([[.015,v+.12],[.20,v+.37],[.452,v+.53],[.36,v+.26],[.163,v+.10]],'#995c24');
    }
    shape([[.048,.54],[-.055,.72],[.14,.99],[.22,.84]],'#995c24');
  }
  if(kind==='fish'){
    shape([[-.37,.02],[-.97,.51],[-.83,.03],[-.99,-.43],[-.35,-.08]],'#397b9a');
    ellipse(.13,0,.68,.40,.027,'#4688a4');
    shape([[-.11,.24],[.16,.66],[.40,.28]],'#397b9a');
    ellipse(.49,.086,.075,.075,.078,'#f6e9ce');
    ellipse(.51,.086,.037,.037,.122,'#354c53');
    stroke([[.14,.26],[.02,.10],[.014,-.063],[.11,-.24]],.034,'#b7d7cd',.085);
  }
  if(kind==='sun'){
    ellipse(0,0,.48,.48,.03,'#d68d32');
    for(let i=0;i<10;i++){
      const a=TAU*i/10,c=Math.cos(a),s=Math.sin(a);
      stroke([[.67*c,.67*s],[.99*c,.99*s]],.082,'#df9d3d');
    }
  }
  if(kind==='leaf'){
    shape([[-.80,-.67],[-.71,-.06],[-.52,.48],[.04,.79],[.78,.86],[.65,.12],[.42,-.34],[-.10,-.64]],'#68a88a');
    stroke([[-.87,-.85],[-.47,-.38],[-.04,.01],[.40,.41]],.047,'#3c756a',.046);
    stroke([[-.06,.003],[-.14,.38]],.039,'#3c756a',.046);
  }
}
function happyEye(b,side) {
  const points=[];
  const widths=[];
  for(let i=0;i<=16;i++) {
    const t=i/16,x=.101+.242*t,y=1.468+.034*t+.043*Math.sin(PI*t);
    const z=.404*Math.sqrt(1-(x/.526)**2)-.004+.008;
    points.push([side*x,y,z]);
    widths.push(.005+.015*Math.sin(PI*t)**.72);
  }
  wire(b,points,widths,'#524038',7);
}
function ear(b,side) {
  const s=side;
  const shell=[
    [[.22,1.735,.33],[.38,1.765,.27],[.55,1.72,.16],[.54,1.85,.07],[.50,2.078,-.017],[.455,2.135,-.060],[.39,2.095,-.04],[.255,1.92,.04]],
    [[.23,1.735,-.13],[.33,1.72,-.27],[.54,1.7,-.22],[.55,1.83,-.17],[.50,2.075,-.11],[.455,2.13,-.078],[.39,2.09,-.11],[.25,1.92,-.13]]
  ].map(r=>r.map(([x,y,z])=>[x*s,y,z]));
  for(let i=0;i<8;i++){let j=(i+1)%8; b.quad(shell[0][i],shell[0][j],shell[1][j],shell[1][i],'#e8d9b7');}
  facePolygon(b,shell[1],'#d9ccb2');
  const center=[s*.42,1.87,.145];
  for(let i=0;i<8;i++)b.tri(center,shell[0][i],shell[0][(i+1)%8],'#f7eacc');
  facePolygon(b,[[.306,1.85,.19],[.46,2.055,.014],[.479,1.979,.065],[.503,1.854,.126],[.476,1.803,.221],[.398,1.805,.246]].map(([x,y,z])=>[x*s,y,z+.009]),'#bb645f');
}
function luckyCat(b,v,bits) {
  const ivory='#f5e7ca', light='#ffefd6', red='#ad3433', gold='#dbaf5e', dark='#503a31';
  // Wheel-thrown porcelain body and its unglazed footring.
  loft(b,0,0,[[.008,.37,.26],[.028,.45,.31],[.060,.455,.315],[.078,.44,.31]],'#c1ae8f');
  loft(b,0,0,[[.041,.39,.28],[.085,.49,.34],[.18,.55,.385],[.37,.56,.42],[.57,.54,.412],[.79,.475,.367],[.99,.415,.324],[1.16,.34,.263]],ivory);
  for(const s of [-1,1]) {
    blob(b,.32*s,.20,.23,.247,.178,.263,ivory);
    blob(b,.32*s,.11,.38,.231,.102,.150,light);
    for(let i=0;i<2;i++) wire(b,[[s*.32-.065+i*.115,.087,.518],[s*.32-.061+i*.115,.12,.516],[s*.32-.049+i*.115,.145,.507]],.007,'#b89d85',5);
  }
  // Paint the raised patch on the back of the body, and model a curling tail.
  blob(b,-.151,.555,-.346,.225,.232,.079,'#b88558');
  blob(b,-.232,.589,-.365,.134,.160,.079,'#624940');
  if(bits) {
    const tip=bits[1] ? [[.20,.62,-.462],[.155,.53,-.478],[.15,.465,-.484]]
                      : [[.20,.71,-.445],[.16,.79,-.425],[.16,.859,-.397]];
    wire(b,[[.35,.275,-.22],[.44,.30,-.319],[.47,.425,-.386],[.425,.588,-.406],[.335,.676,-.422],[.257,.679,-.438],...tip],
      [.098,.096,.091,.084,.075,.063,.060,.052,.035],ivory,14);
    wire(b,tip,[.057,.054,.036],'#715449',14);
    blob(b,...tip[2],.038,.039,.038,'#715449',16,8);
  } else {
    wire(b,[[.35,.27,-.22],[.42,.29,-.32],[.45,.39,-.40],[.44,.53,-.42],[.38,.61,-.414],[.32,.621,-.405]], [.097,.093,.08,.075,.069,.052],ivory,12);
    blob(b,.315,.619,-.405,.055,.062,.064,'#6b5148');
  }
  // Apron, collar and individual brass bells are distinct glazed layers.
  blob(b,0,.891,.285,.345,.270,.095,red,32,16);
  blob(b,0,.867,.331,.302,.222,.073,'#cd4c43',32,14);
  const neck=[];for(let i=0;i<=40;i++){let a=i*TAU/40;neck.push([.348*Math.cos(a),1.049,.303*Math.sin(a)]);}
  wire(b,neck,.047,red,10);
  wire(b,[[-.14,1.056,.321],[0,1.013,.363],[.14,1.05,.327]],.018,'#e8b94f',7);
  blob(b,0,1.001,.421,.069,.073,.059,gold);
  wire(b,[[-.053,.996,.461],[0,.99,.478],[.053,.996,.461]],.008,'#866326',6);

  loft(b,0,-.003,[[1.045,.20,.21],[1.087,.34,.292],[1.159,.45,.354],[1.297,.51,.385],[1.46,.527,.405],[1.61,.514,.388],[1.741,.467,.337],[1.827,.39,.267],[1.869,.26,.185],[1.881,.08,.065]],ivory);
  ear(b,-1);ear(b,1);
  if(bits) {
    // A real staple repair: each copper bridge enters the glaze on either side of the crack.
    const shell=(x,y,lift=0)=>{
      const rings=[[1.159,.45,.354],[1.297,.51,.385],[1.46,.527,.405],[1.61,.514,.388],[1.741,.467,.337]];
      let j=0;while(j<rings.length-2 && y>rings[j+1][0])j++;
      const q=rings[j],r=rings[j+1],t=(y-q[0])/(r[0]-q[0]),rx=q[1]+t*(r[1]-q[1]),rz=q[2]+t*(r[2]-q[2]);
      return [x,y,-.003-rz*Math.sqrt(Math.max(0,1-(x/rx)**2))-.006-lift];
    };
    const path=[[-.09,1.685],[-.153,1.63],[-.15,1.57],[-.213,1.522],[-.185,1.465],[-.239,1.422],[-.218,1.353],[-.274,1.301]];
    wire(b,path.map(([x,y])=>shell(x,y)),.009,'#756557',6);
    const branch=bits[3] ? [[-.236,1.421],[-.282,1.386],[-.313,1.389],[-.359,1.346]]
                           : [[-.151,1.627],[-.190,1.647],[-.218,1.639],[-.283,1.672]];
    wire(b,branch.map(([x,y])=>shell(x,y)),[.009,.008,.006,.0035],'#756557',6);
    const spans=[[-.158,1.595],[-.225,1.397]];
    for(const [x,y] of spans){
      const a=shell(x-.055,y-.018),c=shell(x+.055,y+.018);
      blob(b,...a,.018,.018,.011,'#614d37',12,6);blob(b,...c,.018,.018,.011,'#614d37',12,6);
      wire(b,[a,shell(x-.043,y-.014,.018),shell(x+.04,y+.014,.018),c],.011,'#b57b43',8);
    }
  }
  // Painted forehead stripes, following the curved glaze.
  for(let i=-1;i<=1;i++) {
    const x=i*.115, c=Math.abs(i);
    wire(b,[[x*1.17,1.841,.247-.016*c],[x*1.11,1.818,.277-.018*c],[x,1.774,.306-.009*c],[x*.91,1.738,.341-.011*c]], [.018,.024,.017,.005], '#b08153',7);
  }
  for(const s of [-1,1]) {
    happyEye(b,s);
    blob(b,s*.104,1.337,.374,.127,.079,.040,light);
    blob(b,s*.333,1.356,.308,.066,.024,.013,'#d58d7c',16,8);
    const whiskers=bits ? 2+bits[2] : 3;
    for(let i=0;i<whiskers;i++) {
      const by=bits ? 1.345-i*(whiskers===2?.063:.044) : 1.337-i*.030;
      wire(b,[[s*.281,by,.335],[s*.355,by+(1-i)*.008,.296],[s*.429,by+(1-i)*.018,.224]], [.007,.008,.004],dark,5);
    }
    wire(b,[[0,1.352,.425],[s*.018,1.316,.422],[s*.048,1.297,.419],[s*.076,1.294,.414],[s*.10,1.304,.409]],.007,dark,6);
  }
  facePolygon(b,[[-.064,1.382,.424],[-.039,1.402,.427],[.035,1.402,.427],[.062,1.385,.424],[.012,1.348,.431],[-.009,1.347,.431]],'#a65b58');
  // Left foreleg rests on the coin. Right foreleg is the curled beckoning paw.
  wire(b,[[-.37,.859,.145],[-.44,.822,.245],[-.445,.72,.323],[-.40,.64,.362],[-.337,.616,.402]], [.126,.121,.11,.099,.081],ivory,18);
  blob(b,-.328,.61,.404,.132,.099,.091,light);
  wire(b,[[.364,.755,.111],[.492,.816,.126],[.585,.948,.125],[.622,1.122,.136],[.628,1.233,.165]], [.15,.144,.132,.116,.111],ivory,22);
  blob(b,.622,1.264,.184,.135,.141,.125,light);
  for(let i=0;i<2;i++)wire(b,[[.568+i*.060,1.317,.291],[.570+i*.060,1.284,.302],[.573+i*.060,1.248,.300]],.007,'#997c69',5);
  blob(b,.622,1.238,.303,.051,.040,.008,'#d39886',18,8);
  for(let i=0;i<3;i++)blob(b,.579+i*.042,1.300+(i===1?.010:0),.301,.014,.019,.006,'#d39886',12,7);
  for(const side of [-1,1])for(let dot=0;dot<3;dot++)blob(b,side*(.125+dot*.032),.880+.023*Math.sin(dot*1.5),.391-dot*.010,.014,.014,.007,'#f0c17e',10,5);
  const coinX=-.008, coinY=.533;
  if(bits) {
    lens(b,coinX,coinY,[[.208,.319,.373,'#9f752d'],[.233,.333,.402,'#ab843e'],[.222,.324,.436,'#f2ce76'],[.209,.309,.447,'#b6893e'],[.198,.296,.453,gold]],48);
    // The inner wall of the aperture ends against the cat, below the face of the coin.
    const point=(a,r,z)=>[coinX+r[0]*Math.cos(a),coinY+r[1]*Math.sin(a),z];
    const inner=(a,z,extra=0)=>{
      const x=Math.cos(a),y=Math.sin(a),r=bits[0] ? .090/Math.max(Math.abs(x),Math.abs(y)) : .112;
      return [coinX+(r+extra)*x,coinY+(r+extra)*y,z];
    };
    for(let i=0;i<48;i++){
      const a=i*TAU/48,c=(i+1)*TAU/48;
      b.quad(point(a,[.198,.296],.453),point(c,[.198,.296],.453),inner(c,.455,.012),inner(a,.455,.012),gold);
      b.quad(inner(a,.455,.012),inner(c,.455,.012),inner(c,.453),inner(a,.453),'#f4d98e');
      b.quad(inner(a,.453),inner(c,.453),inner(c,.419),inner(a,.419),'#8b642c');
      b.tri([coinX,coinY,.419],inner(a,.419),inner(c,.419),'#6f5635');
    }
  } else {
    lens(b,coinX,coinY,[[.208,.319,.373,'#9f752d'],[.233,.333,.402,'#ab843e'],[.222,.324,.436,'#f2ce76'],[.209,.309,.447,'#b6893e'],[.20,.30,.453,gold],[0,0,.454,gold]],40);
    if(v===0) {
      signature(b,'wheat',coinX,coinY,.463,.20);
    } else if(v===1) {
      signature(b,'plum',coinX,coinY,.464,.184);
    } else {
      mark(b,'千',coinX,.636,.458,.161,.147,'#745323');
      mark(b,'万',coinX,.488,.458,.163,.139,'#745323');
      mark(b,'両',coinX,.358,.458,.142,.116,'#745323');
      blob(b,-.005,.577,-.419,.295,.197,.055,'#e5c999',30,14);
      signature(b,'fish',-.005,.579,-.477,.244,true);
    }
  }
  for(const s of [-1,1])for(let i=0;i<4;i++)wire(b,[[coinX+s*.166,coinY-.112+.066*i,.455],[coinX+s*.177,coinY-.101+.066*i,.455]],.004,'#f9dd95',5);
  for(let i=0;i<2;i++)wire(b,[[-.365+i*.054,.614,.487],[-.354+i*.054,.589,.487]],.006,'#967866',5);
}

function cassetteReel(b,x,y,z,r) {
  disc(b,x,y,z,r*1.05,r*1.05,'#1d2527',28);
  lens(b,x,y,[[r,r,z+.002,'#6a6963'],[r*.94,r*.94,z+.009,'#bebcb0'],[r*.70,r*.70,z+.010,'#797b73'],[r*.60,r*.60,z+.012,'#e3d9bb'],[r*.34,r*.34,z+.013,'#c7c1a8'],[0,0,z+.013,'#7d837c']],26);
  for(let i=0;i<6;i++){
    const a=i*TAU/6;const xx=x+r*.65*Math.cos(a), yy=y+r*.65*Math.sin(a);
    blob(b,xx,yy,z+.016,r*.135,r*.135,.004,'#363d3d',8,4);
  }
  disc(b,x,y,z+.017,r*.32,r*.32,'#354142',16);
}
function cassette(b,v,bits) {
  const teal='#344f51', dark='#222c2e', silver='#c0c3ae', amber='#da7b46';
  plate(b,0,.919,0,1.55,1.76,.63,.105,teal,dark);
  plate(b,0,.91,-.27,1.49,1.70,.13,.094,'#3d5958','#465e5d');
  plate(b,0,.906,.276,1.50,1.695,.102,.087,'#a0aaa0','#697772');
  plate(b,0,.914,.326,1.438,1.614,.039,.071,'#344d4d','#526866');
  // Separate door, brushed-metal frame and sunken playback well.
  plate(b,0,1.028,.354,1.325,1.245,.044,.054,'#162627','#182526');
  plate(b,0,1.029,.381,1.277,1.193,.042,.047,'#426160','#647773');
  plate(b,0,1.190,.404,1.113,.614,.035,.073,'#1a2e30','#8d998e');
  plate(b,0,1.191,.425,1.023,.527,.013,.05,'#496260','#213637');
  plate(b,0,1.174,.436,.957,.391,.009,.035,'#a5a790','#c7bc97');
  plate(b,0,1.139,.443,.864,bits ? .322 : .215,.010,.075,'#51463c','#787863');
  for(let i=0;i<2;i++) {
    const x=(i-.5)*.478;
    if(bits) {
      const r=i===bits[0] ? .157 : .085;
      lens(b,x,1.143,[[r,r,.447,'#4b382c'],[r,r,.454,'#916d4c'],[r*.94,r*.94,.457,'#5b4232'],[0,0,.457,'#79573d']],36);
      if(r>.1) for(const f of [.74,.84,.94])arc(b,x,1.143,.460,r*f,r*f,0,TAU,.0025,'#ae8560',32);
      cassetteReel(b,x,1.143,.464,.069);
    } else cassetteReel(b,x,1.143,.450,.111);
  }
  for(const s of [-1,1]) {
    b.quad([s*.46,1.318,.453],[s*.385,1.318,.453],[s*.405,1.29,.453],[s*.48,1.29,.453],'#a45f40');
  }
  mark(b,'A    90',0,1.309,.454,.33,.056,'#3c4944');
  mark(b,'STEREO',-.14,.778,.408,.733,.134,'#ebd8b4');
  if(bits) {
    // Pinned hinge: the old scrape either meets the screw head or skirts it and
    // continues beyond. Both endpoints remain on the front face after a half-turn.
    plate(b,-.025,.534,.415,.72,.136,.025,.028,'#889283','#68786c');
    plate(b,-.025,.534,.432,.675,.112,.012,.021,'#99a190');
    blob(b,.150,.516,.444,.040,.040,.009,'#677362',18,8);
    wire(b,[[.134,.498,.456],[.163,.537,.456]],.0045,'#38493f',5);
    const cut=bits[3]?[[ -.293,.502],[-.170,.531],[-.134,.522],[-.013,.547],[.061,.548],[.135,.571],[.235,.563],[.265,.574]]
                     :[[ -.293,.502],[-.170,.531],[-.134,.522],[-.013,.547],[.042,.541],[.076,.532],[.113,.521]];
    wire(b,cut.map(([x,y])=>[x,y,.443]),.008,'#586252',6);
  } else mark(b,'K I S A R A G I   •   K T – 9 0',0,.576,.408,.967,.050,'#c7c7b1');
  for(let i=0;i<3;i++)plate(b,.379,.757-i*.032,.407,.259,.016,.008,.008,['#d98853','#dfaa61','#d1b574'][i]);
  plate(b,-.125,.241,.354,.979,.139,.028,.025,'#213638');
  for(let j=0;j<4;j++)for(let i=0;i<22;i++){
    const x=-.562+i*.041,y=.201+j*.027;
    b.box(x,y,.374,.022,.009,.005,'#72817a');
  }
  plate(b,.52,.243,.359,.112,.084,.021,.015,'#192927');
  disc(b,.521,.245,.374,.021,.021,'#c27247',12);
  // Proud mechanical push keys, headphone jack, and the side thumb wheel.
  for(let i=0;i<4;i++) {
    const x=-.506+i*.284;
    plate(b,x,1.812,.051,.244,i===3?.128:.099,.32,.022,i===3?amber:'#afb0a0',i===3?'#8f5738':'#6f7b72');
    for(let j=0;j<3;j++)b.box(x-.067+j*.061,1.82,.213,.009,.045,.004,i===3?'#b7653d':'#80897d');
  }
  b.cylinder(.583,1.812,-.078,.078,.078,.037,20,'#899287');
  b.cylinder(.583,1.835,-.078,.050,.050,.012,20,'#1a2627');
  b.cylinder(.738,1.452,-.014,.099,.099,.271,20,'#333d3b');
  for(let j=0;j<9;j++)b.cylinder(.737,1.331+j*.03,-.014,.104,.104,.007,20,'#8d998a');

  // Rear hatch seen when rotated. The inspection clues work from either direction.
  plate(b,0,.856,-.344,1.274,1.39,.046,.048,'#344d4c','#78867a');
  plate(b,-.004,.492,-.376,1.17,.507,.022,.044,'#344b49','#1a2c2b');
  if(bits) {
    for(let i=0;i<4;i++) {
      if(bits[2]) plate(b,(i-1.5)*.09,.488,-.392,.017,.244,.009,.008,'#839185');
      else plate(b,0,.488+(i-1.5)*.058,-.392,.441,.017,.009,.008,'#839185');
    }
  } else for(let i=0;i<4;i++) b.box(-.009,.419+i*.033,-.391,.405,.012,.009,'#68776b');
  if(bits) {
    plate(b,0,1.567,-.378,.291,.170,.045,.045,'#727e73','#53635b');
    plate(b,0,1.416,-.425,.258,.432,.055,.039,'#a5ad9d','#76847b');
    screw(b,0,1.559,-.455,.027,true);
    if(bits[1]){
      for(const s of [-1,1])plate(b,s*.087,1.177,-.426,.078,.283,.055,.032,'#a5ad9d','#76847b');
    } else plate(b,0,1.163,-.426,.252,.262,.055,.094,'#a5ad9d','#76847b');
  } else {
    plate(b,0,1.351,-.384,.26,.633,.046,.04,'#8f9b8c','#515f59');
    plate(b,0,1.342,-.410,.205,.564,.015,.025,'#9ca797');
  }
  for(const sx of [-1,1])for(const sy of [-1,1])screw(b,sx*.632,.911+sy*.735,-.349,.029,true);
  if(bits) return;
  blob(b,-.338,.913,-.381,.222,.221,.014,'#e3d6b9',32,9);
  signature(b,['clover','star','hearts'][v],-.338,.913,-.405,.184,true);
}

function photoLens(b,x,y,s) {
  const base=.32, R=.440*s;
  const profile=[
    [1.025,.006,'#363c3c'],[1.10,.034,'#7b837c'],[1.09,.073,'#bdbfb0'],[.990,.095,'#282e2f'],
    [1.005,.14,'#464b49'],[1.005,.226,'#333b3c'],[.958,.25,'#767a70'],[.982,.267,'#b7baa8'],
    [.965,.284,'#777d76'],[.929,.303,'#283436'],[.930,.38,'#394244'],[.887,.42,'#9c9e8c'],
    [.826,.428,'#43494a'],[.719,.434,'#202b2d'],[.636,.434,'#475355'],[.608,.425,'#83918a'],
    [.594,.418,'#262c37'],[.486,.426,'#203b49'],[.350,.440,'#2f5360'],[.215,.450,'#345767'],[0,.451,'#283b49']
  ];
  lens(b,x,y,profile.map(([r,z,c])=>[r*R,r*R,base+z*s,c]),46);
  // Individually machined focusing ridges, radial calibration lines and glass reflections.
  for(let j=0;j<48;j++) {
    let a=TAU*j/48;
    const xx=x+Math.cos(a)*R*1.007, yy=y+Math.sin(a)*R*1.007;
    wire(b,[[xx,yy,base+.148*s],[xx,yy,base+.22*s]],.006*s,'#5d6259',4);
    if(j%3===0) {
      let r=R*.792;wire(b,[[x+r*Math.cos(a),y+r*Math.sin(a),base+.438*s],[x+(r+.022*s)*Math.cos(a),y+(r+.022*s)*Math.sin(a),base+.438*s]],.004*s,'#c7c6ac',4);
    }
  }
  arc(b,x,y,base+.447*s,R*.474,R*.464,.53*PI,.89*PI,.010*s,'#83a8a6',14);
  blob(b,x-R*.223,y+R*.232,base+.452*s,.058*s,.023*s,.003,'#89b8af',14,6);
  mark(b,'1 : 2.8',x,y-R*.793,base+.440*s,.162*s,.046*s,'#d9d3b6');
}
function camera(b,v,bits) {
  const silver='#c1c3b2', dark='#343a37', tan='#a47a52', black='#272e2d';
  plate(b,0,.753,0,2.01,1.35,.673,.121,black,'#62695e');
  plate(b,0,.736,.285,1.964,1.279,.146,.089,dark,'#9ea697');
  plate(b,0,.714,.355,1.937,1.203,.034,.071,'#cdcbbb','#a3a89a');
  plate(b,0,.620,.382,1.924,.935,.045,.05,tan,'#634f3c');
  // Front leather grain sewn into the two outer hand grips.
  for(const side of [-1,1])for(let i=0;i<5;i++)for(let j=0;j<12;j++) {
    const x=side*(.642+i*.060)+(j%2)*.012,y=.244+j*.061;
    wire(b,[[x,y,.410],[x+.015*side,y+.005,.411],[x+.024*side,y+.019,.409]],.0027,(i+j)%3?'#906d4c':'#b58c60',4);
  }
  plate(b,0,1.241,.348,1.946,.348,.103,.056,silver,'#7c8781');
  plate(b,0,.118,.298,1.93,.119,.147,.037,'#b2b8ab','#798278');
  plate(b,-.638,1.234,.410,.363,.188,.037,.032,'#596359','#a5ab98');
  plate(b,-.638,1.235,.431,.312,.14,.010,.019,'#c9c8ab');
  for(let i=0;i<5;i++)b.box(-.765+i*.060,1.235,.440,.020,.118,.007,'#e6dfbd');
  plate(b,.593,1.240,.415,.394,.222,.036,.035,'#293633','#768278');
  plate(b,.593,1.240,.440,.310,.159,.015,.020,'#53747c','#182729');
  b.quad([.46,1.287,.450],[.579,1.308,.450],[.657,1.177,.450],[.578,1.176,.450],'#6f9094');
  if(v===2) {
    blob(b,.656,.944,.408,.125,.125,.009,'#f6debe',26,9);
    signature(b,'plum',.656,.944,.425,.110);
  }
  mark(b,'TSUKI',-.062,1.274,.409,.482,.112,'#434d47');
  mark(b,'FT · 35',-.055,1.167,.410,.285,.056,'#6a736a');
  photoLens(b,-.041,.665,1.0);
  if(bits) {
    // The blades overlap inside the glass barrel and leave a polygonal aperture.
    const cx=-.041,cy=.665,n=bits[3]?6:5,step=TAU/n;
    const pt=(a,r,z)=>[cx+r*Math.cos(a),cy+r*Math.sin(a),z];
    disc(b,cx,cy,.776,.207,.207,'#34494c',40);
    disc(b,cx,cy,.778,.125,.125,'#14262a',40);
    for(let i=0;i<n;i++) {
      const a=PI*.5+i*step;
      const start=pt(a,.13,.784), end=pt(a+step,.13,.784);
      const outer=pt(a+.27,.200,.782),outerMid=pt(a+step*.5+.27,.201,.782),outerEnd=pt(a+step+.27,.200,.782);
      b.quad(start,outer,outerMid,end,i%2?'#74807a':'#63726e');
      b.tri(end,outerMid,outerEnd,i%2?'#74807a':'#63726e');
      wire(b,[start,end],.004,'#b0b9a8',5);
      wire(b,[start,outer],.005,'#415552',5);
    }
    // An old leather repair, secured by short individual waxed stitches.
    plate(b,.693,.650,.416,.348,.350,.022,.045,'#82593f','#76543f');
    const paths=bits[2]?[[[-.125,-.119],[.125,.119]],[[-.125,.119],[.125,-.119]]]:
      [[[-.109,-.123],[-.109,.123]],[[.109,-.123],[.109,.123]]];
    for(const [[x0,y0],[x1,y1]] of paths)for(let k=0;k<4;k++){
      const point=(t,z)=>[.693+x0+(x1-x0)*t,.650+y0+(y1-y0)*t,z];
      wire(b,[point((k+.06)/4,.429),point((k+.18)/4,.438),point((k+.83)/4,.438),point((k+.94)/4,.429)],.009,'#d6bd89',6);
    }
  }
  // Advance lever, knurled knobs, concentric shutter release and hot shoe.
  for(const [x,rz,r,h] of [[-.712,-.014,.191,.11],[.732,.004,.161,.101]]) {
    b.cylinder(x,1.457,rz,r,r,h,32,'#7f897f');
    b.cylinder(x,1.503,rz,r*.95,r*.95,.027,32,silver);
    for(let i=0;i<22;i++) {
      let a=i*TAU/22;
      b.box(x+r*.986*Math.cos(a),1.455,rz+r*.986*Math.sin(a),.013,h*.65,.015,'#a9ac9c');
    }
    b.cylinder(x,1.524,rz,r*.67,r*.67,.023,28,'#58645b');
  }
  b.cylinder(.453,1.461,.133,.084,.085,.08,24,'#686e61');
  b.cylinder(.453,1.522,.133,.066,.058,.057,24,'#d1d0ba');
  b.box(.057,1.446,-.060,.41,.047,.26,'#59635a');
  for(const s of [-1,1])b.box(.057+s*.166,1.478,-.06,.055,.047,.265,silver);
  wire(b,[[.725,1.547,0],[.732,1.554,-.101],[.83,1.554,-.18],[.942,1.55,-.192]], [.033,.041,.034,.024],'#777f72',7);
  for(const s of [-1,1]) {
    screw(b,s*.914,1.238,.409,.018);
    wire(b,[[s*.962,.932,0],[s*1.079,.926,0],[s*1.095,.787,0],[s*.977,.779,0]],.023,'#a9ab98',7);
  }
  if(bits) {
    const side=bits[0]?1:-1;
    const path=[[1.063,.87,.015],[1.098,.83,.077],[1.115,.817,.154],[1.112,.726,.175],[1.115,.625,.182],[1.14,.499,.192],[1.179,.343,.215],[1.177,.255,.239],[1.146,.228,.265],[1.099,.270,.285],[1.071,.401,.286],[1.058,.569,.243],[1.075,.723,.184],[1.088,.821,.116]];
    wire(b,path.map(([x,y,z])=>[side*x,y,z]),.032,'#70503a',10);
    blob(b,side*1.094,.766,.175,.059,.069,.039,'#9c7954',16,8);
    blob(b,side*1.093,.773,.210,.022,.022,.008,'#d4b575',12,6);
  }
  // Film door, eyepiece, film reminder frame, and rear latching plate.
  plate(b,0,.701,-.329,1.905,1.080,.082,.075,'#40453e','#81867b');
  plate(b,0,.675,-.378,1.815,.923,.04,.051,'#735b44','#a87e53');
  for(let i=0;i<17;i++) b.box(-.793,.284+i*.045,-.402,.10,.009,.007,'#957658');
  plate(b,.602,1.244,-.369,.388,.239,.094,.055,'#343a35');
  plate(b,.602,1.242,-.423,.262,.130,.026,.019,'#526963');
  plate(b,.054,.743,-.410,.548,.471,.048,.021,'#b2b1a0','#58615a');
  plate(b,.054,.743,-.436,.461,.383,.018,.01,'#f0deb9');
  if(bits){
    const n=bits[1]?3:2, w=.461, cx=.054,cy=.743;
    plate(b,cx,cy,-.449,w,.319,.012,.011,'#764832','#7f6748');
    for(let k=0;k<n;k++){
      const f=w*.90/n,x=cx+(k-(n-1)/2)*f;
      plate(b,x,cy,-.460,f-.017,.193,.007,.006,k%2?'#374446':'#4d5144');
    }
    for(let i=0;i<9;i++)for(const sign of [-1,1])
      plate(b,cx+(i-4)*.047,cy+sign*.126,-.460,.025,.023,.006,.004,'#cfb38b');
  } else if(v===2) mark(b,'ASA  200',.054,.746,-.450,.387,.092,'#52432f',PI);
  else signature(b,v===0?'sun':'leaf',.054,.743,-.451,.154,true);
  screw(b,-.901,1.234,-.354,.027,true);
  screw(b,.886,.185,-.36,.022,true);
}

function clockBell(b,x,y,z,r,height,color) {
  // Bell flare in a turned, slightly slanted shell with a brass lip.
  const tilt=x*.18;
  let last;
  const rings=[[0,.90],[.015,1],[.073,1.02],[.126,.93],[.25,.89],[.43,.76],[.62,.57],[.77,.33],[.84,.14]];
  for(let i=0;i<rings.length;i++) {
    const [h,rad]=rings[i];
    const ring=Array.from({length:32},(_,j)=>{
      const a=j*TAU/32,dx=r*rad*Math.cos(a);
      return [x+dx + tilt*h,y+height*h-tilt*dx,z+r*rad*Math.sin(a)*.87];
    });
    if(last)for(let j=0;j<32;j++) {
      const k=(j+1)%32;b.quad(last[j],ring[j],ring[k],last[k],i<=2?'#bd9859':color);
    }
    if(i===0) facePolygon(b,ring,'#6d5337');
    last=ring;
  }
  blob(b,x+tilt*.83,y+height*.85,z,r*.138,.044,r*.14,'#c4a464',14,7);
}
function clockHand(b,cx,cy,z,len,ratio,width,col,tail) {
  const a=TAU*ratio,dir=[Math.sin(a),Math.cos(a)],orth=[Math.cos(a),-Math.sin(a)];
  const point=(l,w)=>[cx+dir[0]*l+orth[0]*w,cy+dir[1]*l+orth[1]*w,z];
  facePolygon(b,[point(-tail,0),point(-.015,width*.64),point(len*.29,width),point(len*.75,width*.56),point(len,0),point(len*.75,-width*.56),point(len*.29,-width),point(-.015,-width*.64)],col);
}
function clock(b,v,bits) {
  const red='#a94b42',wine='#763c35',gold='#c5a260',dark='#46443c',cream='#f3dfb9',cy=.916,R=.770;
  lens(b,0,cy,[[0,0,-.374,wine],[R*.756,R*.756,-.375,wine],[R*.953,R*.953,-.336,wine],[R*1.05,R*1.05,-.244,red],[R*1.076,R*1.076,-.090,'#b65d4e'],[R*1.076,R*1.076,.16,red],[R*1.057,R*1.057,.240,'#94443c'],[R*1.045,R*1.045,.288,'#86673c'],[R*1.040,R*1.040,.322,'#d1ad70'],[R*1.009,R*1.009,.344,'#e0c68c'],[R*.975,R*.975,.354,'#886a40'],[R*.952,R*.952,.349,'#bd9d6c'],[R*.936,R*.936,.345,cream],[0,0,.345,cream]],64);
  // Feet splay below the case and carry small black rubber pads.
  for(const s of [-1,1]) {
    wire(b,[[s*.456,.318,-.043],[s*.513,.152,-.055],[s*.603,.039,-.076]], [.069,.062,.051],gold,12);
    blob(b,s*.602,.033,-.078,.070,.032,.060,'#574e42',16,7);
    wire(b,[[s*.463,1.537,0],[s*.525,1.708,0],[s*.578,1.784,0]],.035,'#a17e44',10);
    clockBell(b,s*.590,1.688,0,.341,.345,red);
  }
  // Wire carry handle and its fittings.
  const handle=[];
  if(bits && bits[0]) {
    for(const [x,y] of [[.299,1.663],[.278,1.732],[.244,1.924],[.213,1.977],[.182,1.993],[-.182,1.993],[-.213,1.977],[-.244,1.924],[-.278,1.732],[-.299,1.663]])handle.push([x,y,-.013]);
  } else for(let i=0;i<=24;i++){const a=PI*i/24;handle.push([.299*Math.cos(a),1.663+.36*Math.sin(a),-.013]);}
  wire(b,handle,.026,gold,10);
  for(const s of [-1,1])blob(b,s*.299,1.662,-.013,.047,.053,.048,'#a58c57',16,7);
  {
    wire(b,[[0,1.716,0],[.006,1.857,0]],.019,'#836b44',10);
    blob(b,0,1.858,0,.092,.046,.044,'#c4a368',18,7);
  }
  arc(b,0,cy,.349,.658,.658,0,TAU,.005,'#aa8d5e',60);
  for(let i=0;i<60;i++){
    const a=i*TAU/60,x=Math.sin(a),y=Math.cos(a);
    const r1=i%5===0?.628:.651, r2=.676;
    wire(b,[[x*r1,cy+y*r1,.351],[x*r2,cy+y*r2,.351]],i%5===0?.008:.0038,i%5===0?dark:'#957d58',5);
  }
  for(let i=0;i<12;i++) {
    const a=i*TAU/12, numeral=i===0?'12':String(i), pos=.548;
    mark(b,numeral,pos*Math.sin(a),cy+pos*Math.cos(a),.354,i===0?.185:.139,i===0?.144:.130,'#514438');
  }
  if(!bits && v!==2) signature(b,v===0?'red-heart':'blue-star',0,cy+.386,.358,.078);
  mark(b,'TSUKI',0,cy+.245,.353,.276,.066,'#8c7451');
  mark(b,'SEVEN  JEWELS',0,cy-.258,.353,.305,.038,'#9d8663');
  // Frozen at ten past ten, with a fine red sweep seconds hand.
  clockHand(b,0,cy,.365,.338,10.17/12,.052,'#4e4c40',.061);
  clockHand(b,0,cy,.379,.469,10/60,.034,'#48473b',.071);
  clockHand(b,0,cy,.394,.552,37/60,.009,'#a44239',.164);
  if(bits){
    const a=TAU*37/60,x=-Math.sin(a),y=-Math.cos(a),px=x*.244,py=cy+y*.244;
    wire(b,[[x*.125,cy+y*.125,.396],[x*.19,cy+y*.19,.396]],.009,'#9f3d36',6);
    if(bits[2]){
      const r=.072;
      wire(b,[[px,py+r,.398],[px+r,py,.398],[px,py-r,.398],[px-r,py,.398],[px,py+r,.398]],.012,'#a44239',7);
    } else arc(b,px,py,.398,.061,.061,0,TAU,.012,'#a44239',28);
  }
  blob(b,0,cy,.398,.061,.061,.029,'#ac8750',24,10);
  blob(b,0,cy,.423,.025,.025,.009,'#dec18a',16,7);
  // Mechanical backplate, twin key loops, vents and winding directions.
  lens(b,0,cy,[[.583,.583,-.372,wine],[.572,.572,-.389,'#ad9270'],[.555,.555,-.397,'#8e7761'],[0,0,-.397,'#a18c71']],40);
  for(const s of [-1,1]) {
    screw(b,s*.392,cy+.325,-.400,.032,true);
    screw(b,s*.279,cy-.413,-.400,.026,true);
  }
  blob(b,.19,cy+.061,-.432,.071,.071,.052,'#ae915b',16,8);
  if(bits && !bits[1]) arc(b,.19,cy+.065,-.497,.151,.082,0,TAU,.021,gold,28);
  else for(const s of [-1,1])arc(b,.192+s*.070,cy+.06,-.492,.075,.051,0,TAU,bits ? .019 : .014,gold,16);
  blob(b,-.244,cy+.054,-.425,.094,.095,.040,'#796349',18,9);
  if(bits) {
    for(let j=-2;j<=2;j++){
      const t=bits[3]?-j*.27:0,ax=Math.sin(t)*.085,ay=Math.cos(t)*.085,cx=j*.094,yy=cy-.226;
      wire(b,[[cx-ax,yy-ay,-.402],[cx+ax,yy+ay,-.402]],.015,'#594c41',8);
    }
  } else for(let j=0;j<5;j++)b.box(-.157+j*.077,cy-.216,-.400,.031,.134,.008,'#695a4d');
  if(v===2) signature(b,'daisy',.013,cy+.291,-.412,.173,true);
}
const modeling = {cat:luckyCat,tape:cassette,camera,clock};
export function buildObject(b,kind,variant=0) {
  (modeling[kind]||luckyCat)(b,variant);
}


export function buildOriginalAdvanced(b,kind,bits) {
  const model=modeling[kind];
  if(!model) throw new RangeError('Famille inconnue : '+kind);
  model(b,0,bits);
}
