// Original prop models for the inspection counter. +Z is the front of every prop.
const TAU=2*Math.PI, PI=Math.PI;
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const mul=(p,s)=>p.map(n=>n*s);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=p=>mul(p,1/(Math.hypot(...p)||1));
const hsvColor=hex=>[1,3,5].map(k=>parseInt(hex.slice(k,k+2),16)/255);
function polygon(b,points,color){
  const mid=points.reduce((a,p)=>add(a,mul(p,1/points.length)),[0,0,0]);
  for(let j=0;j<points.length;j++)b.tri(mid,points[j],points[(j+1)%points.length],color);
}
function tube(b,points,radius,color,sides=8){
  let prev;
  for(let j=0;j<points.length;j++){
    const t=norm(sub(points[Math.min(j+1,points.length-1)],points[Math.max(0,j-1)]));
    const a=norm(cross(Math.abs(t[2])<.88?[0,0,1]:[0,1,0],t)), u=cross(t,a);
    const r=Array.isArray(radius)?radius[j]:radius;
    const ring=Array.from({length:sides},(_,i)=>add(points[j],add(mul(a,r*Math.cos(TAU*i/sides)),mul(u,r*Math.sin(TAU*i/sides)))));
    if(prev)for(let k=0;k<sides;k++)b.quad(prev[k],prev[(k+1)%sides],ring[(k+1)%sides],ring[k],color);
    if(j===0||j===points.length-1)polygon(b,ring,color);
    prev=ring;
  }
}
function blob(b,x,y,z,rx,ry,rz,c,segs=22,rings=10){b.ellipsoid(x,y,z,rx,ry,rz,c,segs,rings);}
function arc(b,x,y,z,rx,ry,start,end,r,c,n=32){
  tube(b,Array.from({length:n+1},(_,i)=>[x+rx*Math.cos(start+(end-start)*i/n),y+ry*Math.sin(start+(end-start)*i/n),z]),r,c,7);
}
function turned(b,x,y,profiles,n=48){
  let prev;
  for(const [r,z,c] of profiles){
    const ring=Array.from({length:n},(_,j)=>[x+r*Math.cos(j*TAU/n),y+r*Math.sin(j*TAU/n),z]);
    if(prev)for(let k=0;k<n;k++)b.quad(prev[k],prev[(k+1)%n],ring[(k+1)%n],ring[k],c);
    prev=ring;
  }
}
function disk(b,x,y,z,r,c,sides=30) {
  polygon(b,Array.from({length:sides},(_,j)=>[x+r*Math.cos(j*TAU/sides),y+r*Math.sin(j*TAU/sides),z]),c);
}
function plate(b,x,y,z,w,h,d,r,face,edge=face){
  r=Math.min(r,w/2-.0001,h/2-.0001);
  const ring=[];
  for(let j=0;j<4;j++)for(let i=0;i<=4;i++){
    const th=j*PI/2+i*PI/8;
    ring.push([x+([1,-1,-1,1][j])*(w/2-r)+r*Math.cos(th),y+([1,1,-1,-1][j])*(h/2-r)+r*Math.sin(th)]);
  }
  for(let i=0;i<ring.length;i++){
    const a=ring[i],q=ring[(i+1)%ring.length];
    const f=[...a,z+d/2],g=[...q,z+d/2],h=[...q,z-d/2],j=[...a,z-d/2];
    b.quad(f,g,h,j,edge);
    b.tri([x,y,z+d/2],f,g,face);b.tri([x,y,z-d/2],h,j,face);
  }
}
function signature(b,id,x,y,z,s,back=false){
  const side=back?-1:1;
  const p=(u,v,e=0)=>[x+s*u*side,y+s*v,z+s*e*side];
  const shape=(pts,c,e=.013)=>polygon(b,pts.map(([a,v])=>p(a,v,e)),c);
  const stroke=(pts,w,c,e=.039)=>tube(b,pts.map(([a,v])=>p(a,v,e)),w*s,c,6);
  const ellipse=(u,v,w,h,c,e=.032)=>blob(b,...p(u,v,e),s*w,s*h,s*.018,c,24,9);
  if(id==='citrus'){
    ellipse(0,-.12,.61,.59,'#efae44');
    shape([[0,.44],[.07,.7],[.44,.93],[.68,.91],[.54,.68],[.31,.52]],'#4e7657');
    stroke([[-.09,.4],[-.04,.55],[.11,.72]],.035,'#806540');
    for(const[a,q]of[[-.29,-.34],[-.43,-.12],[.27,-.26]])ellipse(a,q,.025,.026,'#bd7d39',.06);
  }else if(id==='swallows'){
    for(const [u,v,k] of [[-.24,.26,.67],[.21,-.35,.55]]){
      const bird=[[-.95,.39],[-.58,.34],[-.17,.11],[0,.18],[.48,.48],[.97,.56],[.45,.25],[.12,-.03],[-.02,-.28],[-.22,-.42],[-.12,-.17],[-.41,.015]].map(([a,t])=>[u+k*a,v+k*t]);
      shape(bird,'#2f555a');
    }
  }else if(id==='crescent'){
    for(let i=0;i<28;i++){
      const a=-PI*.46+i*PI*.92/28,t=-PI*.46+(i+1)*PI*.92/28;
      const outer=q=>[-.70*Math.cos(q)+.27,.83*Math.sin(q)];
      const inner=q=>[-.27*Math.cos(q)+.26,.83*Math.sin(q)];
      b.quad(p(...outer(a)),p(...outer(t)),p(...inner(t)),p(...inner(a)),'#e9bd62');
    }
    ellipse(.61,.21,.084,.085,'#f3cc76');
  }else if(id==='sun'){ellipse(0,0,.76,.76,'#cd6858');}
  else if(id==='crane'){
    shape([[-.89,.44],[-.48,.37],[.05,.05],[.53,.50],[.97,.61],[.60,.26],[.18,-.14],[-.03,-.20],[-.53,.16]],'#fff0d5');
    stroke([[-.08,-.1],[-.37,-.04],[-.52,.04],[-.73,.01]],.058,'#fbeacc');
    shape([[-.74,.04],[-.97,.075],[-.76,-.025]],'#b97b41');ellipse(-.60,.047,.043,.039,'#b85243');
  }else if(id==='plum'){
    for(let j=0;j<5;j++){
      const a=j*TAU/5+PI/2;
      ellipse(.44*Math.cos(a),.44*Math.sin(a),.347,.351,'#d47783');
    }
    ellipse(0,0,.213,.219,'#edbf6d',.09);
  }else if(id==='rice'){
    const contour=[[-.70,-.49],[-.82,-.28],[-.65,.01],[-.24,.64],[-.07,.78],[.09,.78],[.25,.64],[.70,-.01],[.80,-.30],[.64,-.48]];
    shape(contour,'#f4e8c9');stroke([...contour,contour[0]],.037,'#b59768');
    shape([[-.24,-.48],[-.24,.025],[.21,.025],[.21,-.48]],'#44645a',.065);
    for(const [a,q]of[[-.35,.13],[-.16,.43],[.28,.14]])stroke([[a,q],[a+.045,q+.05]],.016,'#bcad89');
  }else if(id==='cherries'){
    stroke([[-.39,-.23],[-.16,.20],[.20,.72],[.37,.84]],.056,'#51765c');
    stroke([[.39,-.25],[.35,.28],[.20,.72]],.049,'#51765c');
    ellipse(-.40,-.27,.31,.33,'#bf5656');ellipse(.39,-.29,.31,.32,'#cd6260');
    ellipse(-.49,-.17,.063,.068,'#edb390',.070);ellipse(.32,-.19,.062,.069,'#edb390',.070);
  }else if(id==='maple'){
    const leaf=[[-.05,-.63],[-.63,-.46],[-.51,-.34],[-.88,-.04],[-.48,-.08],[-.60,.42],[-.26,.20],[.03,.90],[.23,.26],[.57,.52],[.49,.02],[.84,.19],[.58,-.27],[.65,-.37],[.09,-.54]];
    shape(leaf,'#bb594b');stroke([[-.16,-.83],[0,-.42],[.03,.49]],.031,'#864d37');
  }else if(id==='boat'){
    shape([[-.8,-.26],[.83,-.26],[.51,-.52],[-.52,-.52]],'#e5aa69');stroke([[-.06,-.23],[-.06,.81]],.032,'#f3dfb9');
    shape([[-.12,.74],[-.12,-.15],[-.76,-.15]],'#f3e5c8');shape([[.025,.49],[.59,-.15],[.024,-.15]],'#e2d3ae');
  }else if(id==='star'){
    shape(Array.from({length:10},(_,i)=>{const a=PI/2+i*PI*.2,r=i%2?.37:.87;return [r*Math.cos(a),r*Math.sin(a)];}),'#efbf62');
  }else if(id==='mountains'){
    shape([[-.96,-.43],[-.35,.58],[.27,-.44]],'#537c66');shape([[-.28,-.45],[.34,.72],[.98,-.45]],'#3c6f61');
    shape([[.15,.38],[.34,.72],[.55,.33],[.39,.41],[.33,.34],[.27,.45]],'#e2ddbd');
  }
}
function thermos(b,v,bits){
  const a=bits??[0,0,0,0],cx=-.08, teal='#4b8380',cream='#eee1c2',brass='#bf965d',leather='#9c6749';
  // Enamel body rises from a stepped rubber foot into a tapering shoulder.
  const body=[[.028,.325,.325,'#575850'],[.065,.352,.365,'#63716a'],[.102,.369,.371,'#b5c0ae'],[.148,.370,.387,teal],[1.379,.387,.389,teal],[1.468,.389,.373,teal],[1.535,.373,.300,teal],[1.572,.30,.266,'#929e8f'],[1.650,.266,.267,'#b3ab94']];
  for(let i=1;i<body.length;i++){const [previousY]=body[i-1],[y,rb,rt,c]=body[i];b.cylinder(cx,(previousY+y)/2,0,rb,rt,y-previousY,48,c);}
  b.cylinder(cx,.031,0,.32,.332,.054,48,'#505b55');
  for(const h of [.163,.19])b.cylinder(cx,h,0,.389,.390,.012,48,'#819e86');
  b.cylinder(cx,1.624,0,.337,.349,.095,48,'#b9ad94');
  b.cylinder(cx,1.785,0,.35,.344,.286,48,cream);
  b.cylinder(cx,1.943,0,.344,.314,.034,48,'#efe4c6');
  b.cylinder(cx,1.964,0,.314,.287,.011,48,'#cabc9b');
  for(let i=0;i<2+a[0];i++)b.cylinder(cx,1.714+i*.057,0,.359,.360,.022,48,'#bd9c6f');
  // Raised handle made from a bent carry grip with riveted leather feet.
  for(const y of [.545,1.31]){
    plate(b,.375,y,.083,.26,.152,.18,.047,leather,'#765941');
    plate(b,.371,y,.174,.228,.109,.018,.03,'#ae7a53');
  }
  tube(b,[[.421,.546,.02],[.527,.557,.02],[.608,.64,.02],[.644,.749,.02],[.644,1.113,.02],[.613,1.216,.02],[.54,1.286,.02],[.436,1.307,.02]],.061,'#7e604b',14);
  tube(b,[[.646,.747,.02],[.652,.804,.02],[.652,1.05,.02],[.643,1.117,.02]], [.069,.078,.078,.070],leather,14);
  for(let j=0;j<7;j++)tube(b,[[.595,.796+j*.041,.041],[.613,.801+j*.041,.077],[.650,.801+j*.041,.091],[.688,.801+j*.041,.071]],.0045,'#c69465',5);
  for(let i=0;i<1+a[3];i++)blob(b,.378+(i-a[3]*.5)*.104,.545,.194,.025,.025,.009,'#d8b675',14,7);
  blob(b,.377,1.31,.194,.028,.028,.009,brass,14,7);
  // Visible cartridge straps curve over an inset patch on the rear quarter.
  for(let j=0;j<1+a[1];j++){
    const x=cx+(j-a[1]*.5)*.190;
    plate(b,x,1.035,-.390,.104,.402,.042,.044,'#936c4f','#685744');
    for(const y of [.875,1.197])blob(b,x,y,-.420,.022,.022,.012,'#d3b079',14,7);
    tube(b,[[x-.028,.936,-.419],[x-.028,1.143,-.419]],.004,'#c99e72',5);
  }
  const yc=.91;
  if(bits && a[2]){
    const pts=[[0,.212],[.239,0],[0,-.212],[-.239,0]];
    for(let j=0;j<4;j++){
      const p=pts[j],q=pts[(j+1)%4];b.quad([cx+p[0],yc+p[1],.32],[cx+q[0],yc+q[1],.32],[cx+q[0],yc+q[1],.401],[cx+p[0],yc+p[1],.401],'#a3865b');
    }
    polygon(b,pts.map(([x,y])=>[cx+x,yc+y,.401]),'#d4b17a');
  }else{
    blob(b,cx,yc,.357,.241,.192,.052,brass,32,13);
    blob(b,cx,yc,.389,.219,.172,.029,'#d6ba88',32,13);
  }
  if(bits||v===2){b.label('HINATA',cx,yc+.022,.423,.36,.074,'#605645','transparent');b.label('VACUUM FLASK',cx,yc-.057,.423,.30,.037,'#71674e','transparent');}
  if(!bits){
    if(v===2){
      blob(b,cx,.571,-.369,.200,.170,.042,'#617e70',30,12);
      signature(b,'crescent',cx,.571,-.420,.156,true);
    }else signature(b,['citrus','swallows'][v],cx,yc,.425,.198);
  }
  // Fine double rule and an enamel manufacturer's stamp distinguish the front.
  b.label('AOBA  •  450',cx,.343,.396,.375,.052,'#d2d5b9','transparent');
}
export function buildNewObject(b,kind,variant=0,bits=null) {
  if(kind==='thermos')return thermos(b,variant,bits);
  if(kind==='fan')return fan(b,variant,bits);
  if(kind==='bento')return bento(b,variant,bits);
  if(kind==='compass')return compass(b,variant,bits);
}
function fan(b,v,bits) {
  const a=bits??[0,0,0,0],cy=.386,outer=1.426,angle=1.16,wedgeCount=24,bamboo='#bb8a55',pale='#ecdbb6';
  const th=i=>-angle+2*angle*i/wedgeCount;
  const stripPt=(i,r,offset=0)=>[r*Math.sin(th(i)),cy+r*Math.cos(th(i)),r*(i%2?.039:-.027)+offset];
  const guard=(s,r,depth)=>[s*r*Math.sin(angle),cy+r*Math.cos(angle),depth];
  function band(i,r0,r1,next0,next1,c,offset=0) {
    b.quad(stripPt(i,r0,offset),stripPt(i+1,next0,offset),stripPt(i+1,next1,offset),stripPt(i,r1,offset),c);
  }
  const mountain=t=>.829+.389*Math.max(0,1-Math.abs(t+.22)/.49)+.174*Math.max(0,1-Math.abs(t-.59)/.46)+.092*Math.max(0,1-Math.abs(t+.92)/.36);
  const near=t=>.745+.128*Math.max(0,1-Math.abs(t-.30)/.55)+.075*Math.max(0,1-Math.abs(t+.69)/.34);
  for(let i=0;i<wedgeCount;i++){
    const t=th(i),s=th(i+1);
    const top0=outer-.004*(i%2),top1=outer-.004*((i+1)%2);
    band(i,.632,top0,.632,top1,i%2?'#dba989':'#e8bfa1',.010);
    band(i,.632,mountain(t),.632,mountain(s),i%2?'#5e9090':'#71a1a0',.012);
    band(i,.632,near(t),.632,near(s),i%2?'#417270':'#58837c',.014);
    band(i,.637,.669,.637,.669,'#caad72',.019);
    band(i,top0-.032,top0-.014,top1-.032,top1-.014,'#bd945f',.014);
    band(i,.632,top0,.632,top1,i%2?'#deccaa':'#ecdfc3',-.017);
    b.quad(stripPt(i,top0,.010),stripPt(i+1,top1,.010),stripPt(i+1,top1,-.017),stripPt(i,top0,-.017),'#cdb18b');
    b.quad(stripPt(i,.632,.010),stripPt(i+1,.632,.010),stripPt(i+1,.632,-.017),stripPt(i,.632,-.017),bamboo);
    if(i%2===0) {
      const r0=.047,r1=1.366,lo=stripPt(i,r0,-.037),hi=stripPt(i,r1,-.039);
      tube(b,[lo,stripPt(i,.647,-.036),hi],[.028,.019,.006],'#c79b64',7);
      tube(b,[stripPt(i,.174,.011),stripPt(i,.62,.009)],[.016,.011],bamboo,6);
      tube(b,[stripPt(i,.309,.028),stripPt(i,.566,.028)],[.003,.002],'#debb84',5);
    }
  }
  // The dark outer guard slats are chiseled to a lens-shaped cross section.
  for(const s of [-1,1]) {
    tube(b,[guard(s,.021,.001),guard(s,.238,.024),guard(s,.79,.032),guard(s,1.405,.038),guard(s,1.445,.039)],[.049,.047,.035,.031,.019],'#866348',9);
    tube(b,[guard(s,.231,.064),guard(s,1.386,.062)],[.011,.006],'#d1a16c',6);
  }
  const cuffSide=a[3]?1:-1;
  tube(b,[guard(cuffSide,.796,.036),guard(cuffSide,.890,.036)],.052,'#d8ad61',10);
  for(let i=0;i<2+a[1];i++){
    const r=.855+i*.180;
    tube(b,Array.from({length:wedgeCount+1},(_,j)=>stripPt(j,r,-.052)),.014,'#b8945a',7);
  }
  // Painted snow cap breaks the horizon of the high peak.
  const snow=[[-.48,1.359],[-.297,1.564],[-.124,1.380],[-.224,1.414],[-.272,1.390],[-.311,1.432],[-.366,1.395]];
  polygon(b,snow.map(([x,y])=>[x,y,.057]),'#f6dcc2');
  for(const [x,y,w] of [[.34,1.251,.24],[.44,1.216,.25],[-.73,1.220,.15]]) {
    tube(b,[[x-w*.5,y,.063],[x+w*.5,y,.063]],.0047,'#ebcaa3',5);
  }
  // Each tassel has a separate knotted loop, cap, skirt, and visible silk strands.
  for(let i=0;i<1+a[0];i++) {
    const x=a[0]?(i===0?-.123:.125):.052;
    tube(b,[[0,.375,.028],[x*.4,.295,.035],[x,.272,.043],[x,.222,.047]],.015,'#87684b',7);
    blob(b,x,.217,.048,.044,.047,.041,'#cd935a',12,7);
    b.cylinder(x,.125,.046,.069,.034,.151,16,'#a35451');
    b.cylinder(x,.183,.046,.049,.042,.033,16,'#c59c54');
    for(let j=0;j<8;j++){
      const th=j*TAU/8;
      tube(b,[[x+.036*Math.cos(th),.172,.046+.036*Math.sin(th)],[x+.066*Math.cos(th),.036+(j%3)*.006,.046+.066*Math.sin(th)]],.0049,'#ce8580',5);
    }
  }
  if(a[2])plate(b,0,cy,.064,.154,.154,.059,.008,'#d7b16c','#9f7950');
  else turned(b,0,cy,[[.094,.031,'#795c3c'],[.101,.067,'#b98b56'],[.09,.094,'#ddbe79'],[0,.094,'#d6ae6f']],28);
  blob(b,0,cy,.097,.025,.025,.012,'#865f44',14,7);
  if(!bits) {
    if(v===2) {
      disk(b,0,1.625,-.081,.134,'#ddc4a1',36);
      signature(b,'plum',0,1.625,-.086,.147,true);
    }else {
      const right=.31,y=1.58;
      signature(b,v===0?'sun':'crane',right,y,.079,v===0?.154:.256);
    }
  }
}
function bento(b,v,bits) {
  const a=bits??[0,0,0,0],wood='#ba875c',red='#a35347',gold='#c29b62',cord='#f0cca2';
  // Each bentwood tier is a rounded rectangle with its own recessed rim and foot.
  function xzRing(y,w,d,r){
    const ring=[];
    for(let i=0;i<4;i++)for(let k=0;k<=5;k++){
      const angle=i*PI/2+k*PI/10;
      ring.push([[1,-1,-1,1][i]*(w/2-r)+r*Math.cos(angle),y,[1,1,-1,-1][i]*(d/2-r)+r*Math.sin(angle)]);
    }
    return ring;
  }
  function tier(profile,base,cap){
    let last;
    for(const [y,w,d,r,c] of profile){
      const ring=xzRing(y,w,d,r);
      if(last)for(let i=0;i<ring.length;i++)b.quad(last[i],ring[i],ring[(i+1)%ring.length],last[(i+1)%ring.length],c);
      else polygon(b,ring,base);
      last=ring;
    }
    polygon(b,last,cap);
  }
  tier([[.026,1.66,.871,.17,'#6f5241'],[.060,1.74,.94,.19,'#79583f'],[.094,1.82,.987,.20,'#ad8054'],[.134,1.857,1.002,.202,wood],[.491,1.903,1.042,.206,wood],[.52,1.911,1.049,.208,'#d4ae78'],[.552,1.911,1.050,.208,'#987348']],wood,'#816349');
  tier([[.541,1.83,.987,.2,'#6c4e3d'],[.591,1.875,1.012,.2,'#825c44'],[.609,1.926,1.058,.202,'#cca06a'],[.627,1.928,1.062,.203,'#b48656'],[.994,1.934,1.076,.208,'#bd9162'],[1.033,1.953,1.085,.211,'#d6ab77']],wood,'#a47b55');
  tier([[1.021,1.96,1.09,.216,'#7c493b'],[1.041,2.009,1.127,.215,'#824335'],[1.109,2.018,1.13,.213,red],[1.137,1.988,1.107,.209,'#c1775c'],[1.151,1.941,1.067,.199,'#a95849']],'#844a3a',red);
  // Subtle, varied horizontal grain in the curved wooden wall.
  for(let side of [-1,1])for(let tierIndex=0;tierIndex<2;tierIndex++)for(let i=0;i<8;i++) {
    const by=.149+tierIndex*.47+i*.038;
    const z=side*(.503+(.019*(by-.15)/.39)+(tierIndex?-.003:0));
    const x0=-.76+(i%4)*.072,span=1.18+(i%3)*.123;
    const line=Array.from({length:12},(_,j)=>{
      const x=x0+span*j/11;return[x,by+.011*Math.sin(x*4+i*.7)+.003*Math.sin(x*13-i),z];
    });
    tube(b,line,.0029,i%3?'#b0855b':'#d0a16a',4);
  }
  // The woven retaining bands run continuously across front, lid, reverse and foot.
  for(let j=0;j<1+a[0];j++) {
    const x=a[0]?(j===0?-.552:.552):-.552,w=.119;
    const points=[[.066,.488],[.112,.508],[.508,.540],[.615,.548],[1.016,.553],[1.056,.576],[1.112,.573],[1.149,.546],[1.162,.498],[1.162,-.500],[1.147,-.553],[1.112,-.574],[1.055,-.572],[1.016,-.554],[.613,-.546],[.508,-.538],[.110,-.507],[.065,-.486],[.037,-.435],[.039,.434],[.066,.488]];
    for(let k=1;k<points.length;k++){
      const [y0,z0]=points[k-1],[y1,z1]=points[k];
      b.quad([x-w/2,y0,z0],[x+w/2,y0,z0],[x+w/2,y1,z1],[x-w/2,y1,z1],'#486e68');
    }
    for(const ed of [-1,1])tube(b,points.map(([y,z])=>[x+ed*(w/2-.014),y,z+Math.sign(z)*.001]),.0042,'#88a38a',5);
    for(let k=0;k<7;k++)tube(b,[[x-w*.30,.21+k*.13,.512+k*.006],[x+w*.29,.209+k*.13,.512+k*.006]],.0026,'#719187',4);
  }
  // The scoop in the front lip is lined in worn dark lacquer.
  const notch = a[2] ? [[-.144,1.100],[0,1.028],[.144,1.100]]:Array.from({length:15},(_,i)=>{const q=PI+i*PI/14;return[.144*Math.cos(q),1.104+.073*Math.sin(q)];});
  polygon(b,[...notch].map(([x,y])=>[x,y,.570]),'#593f35');
  tube(b,notch.map(([x,y])=>[x,y,.573]),.008,'#dfb37e',7);
  for(let j=0;j<1+a[1];j++) {
    const x=a[1]?(j===0?-.275:.275):0;
    plate(b,x,.92,-.543,.166,.162,.043,.028,'#b48a57','#94764e');
    plate(b,x,.933,-.575,.115,.185,.04,.024,'#d3b17a','#91724f');
    tube(b,[[x-.066,1.038,-.562],[x+.066,1.038,-.562]],.030,'#967548',10);
    blob(b,x,.882,-.6,.024,.024,.008,'#92744c',12,7);
  }
  // A visible sashiko repair sits just above or below the join between tiers.
  const yc=a[3]?.346:.790, xx=a[3]?.949:.969,zc=.04;
  for(const slope of [-1,1]){
    const p=[[-.128,slope*-.100],[-.072,slope*-.059],[0,0],[.076,slope*.064],[.128,slope*.102]].map(([z,y])=>[xx+.014,yc+y,zc+z]);
    for(const i of [0,4])blob(b,xx+.006,p[i][1],p[i][2],.006,.023,.023,'#7c624c',12,6);
    tube(b,p,.016,cord,8);
  }
  // Chopstick pair restrained in a cotton sleeve on the lacquer lid.
  for(const [z,dark]of [[-.075,false],[.066,true]]) {
    tube(b,[[-.860,1.205,z],[-.634,1.205,z],[-.202,1.211,z],[.719,1.215,z],[.865,1.215,z]], [.014,.019,.024,.033,.034],dark?'#926745':'#a57c52',12);
    for(let j=0;j<2;j++)tube(b,[[.674+j*.079,1.214,z],[.700+j*.079,1.214,z]],.0345,dark?'#e3b276':'#ddac72',12);
  }
  b.box(-.37,1.205,0,.158,.098,.23,'#ded1ad');
  for(const x of [-.419,-.328])b.box(x,1.258,0,.015,.008,.224,'#aab090');
  if(!bits) {
    if(v===2) {
      blob(b,0,.343,-.508,.225,.159,.028,'#d7ac76',28,12);
      signature(b,'maple',0,.35,-.543,.168,true);
    } else {
      blob(b,0,.799,.520,.231,.165,.032,'#d9b77f',28,12);
      signature(b,v===0?'rice':'cherries',0,.798,.561,.179);
    }
  }else b.label('MAGEWAPPA',0,.81,.546,.476,.065,'#775e43','transparent');
}

function compass(b,v,bits) {
  const a=bits??[0,0,0,0],cy=.852,brass='#ccab72',brown='#866d4b',cream='#eee1bc',teal='#315b5b';
  // Stepped brass case with a recessed enamel face and knurled rim.
  turned(b,0,cy,[[0,-.207,'#ac8e5d'],[.611,-.205,'#ae8c5a'],[.712,-.175,'#af8c57'],[.776,-.113,'#cead73'],[.784,-.068,'#a88a58'],[.789,.104,'#b69b66'],[.777,.169,'#e1c18b'],[.744,.205,'#d0b582'],[.722,.215,'#997d52'],[.695,.199,'#d0b785'],[.676,.183,'#9b855d'],[.661,.175,teal],[0,.175,teal]],64);
  for(let j=0;j<64;j++){
    const th=j*TAU/64,x=.787*Math.cos(th),y=cy+.787*Math.sin(th);
    tube(b,[[x,y,-.05],[x,y,.068]],.0048,'#cfb585',4);
  }
  // Each of the eight points of the compass rose has a sunlit and shaded facet.
  for(let j=0;j<8;j++){
    const th=j*PI/4,L=j%2?.361:.465,W=j%2?.067:.088;
    const xy=(r,w,z)=>[r*Math.sin(th)+w*Math.cos(th),cy+r*Math.cos(th)-w*Math.sin(th),z];
    b.tri(xy(.035,0,.181),xy(.146,-W,.181),xy(L,0,.181),j%2?'#799797':'#d1b782');
    b.tri(xy(.035,0,.181),xy(L,0,.181),xy(.146,W,.181),j%2?'#5c7f80':'#9c986f');
  }
  for(let i=0;i<72;i++){
    const th=i*TAU/72, major=i%3===0,inner=major?.598:.636;
    tube(b,[[inner*Math.sin(th),cy+inner*Math.cos(th),.181],[.652*Math.sin(th),cy+.652*Math.cos(th),.181]],major?.0063:.003,'#dfcfaa',5);
  }
  arc(b,0,cy,.182,.589,.589,0,TAU,.0049,'#ada786',60);
  ['N','E','S','O'].forEach((letter,i)=>{
    const th=i*PI/2;b.label(letter,.526*Math.sin(th),cy+.526*Math.cos(th),.186,.128,.116,i===0?'#ecaa85':cream,'transparent');
  });
  // Coral nose is always the reading end. It rotates independently of engravings.
  const th=(a[0]?-1:1)*PI/4,dir=[Math.sin(th),Math.cos(th)],side=[Math.cos(th),-Math.sin(th)];
  const xy=(len,w,z)=>[dir[0]*len+side[0]*w,cy+dir[1]*len+side[1]*w,z];
  for(const [len,c1,c2] of [[.532,'#d77d65','#ae6758'],[-.432,'#eee0b4','#b7b897']]) {
    b.tri(xy(.015,.056,.211),xy(len,0,.215),xy(0,0,.249),c1);
    b.tri(xy(0,0,.249),xy(len,0,.215),xy(.015,-.056,.211),c2);
  }
  blob(b,0,cy,.241,.059,.059,.028,'#d5b478',20,9);
  blob(b,0,cy,.270,.028,.028,.012,'#725c40',14,7);
  // Top bow is either round or a rounded rectangular military pattern.
  b.cylinder(0,1.663,0,.087,.099,.114,24,brown);
  for(let j=0;j<3;j++)b.cylinder(0,1.648+j*.036,0,.107,.107,.017,24,brass);
  if(a[2]){
    const shape=[[-.210,1.719],[-.234,1.751],[-.234,1.959],[-.208,1.994],[.210,1.994],[.238,1.965],[.238,1.755],[.209,1.719],[-.210,1.719]];
    tube(b,shape.map(([x,y])=>[x,y,0]),.028,'#ba9b66',10);
  }else arc(b,0,1.844,0,.182,.177,0,TAU,.030,brass,36);
  // The reverse is a distinct engine-turned lid. Dark iron screw heads stand out.
  turned(b,0,cy,[[.644,-.190,'#856f51'],[.634,-.218,'#c0a674'],[.612,-.233,'#c7ad79'],[.596,-.235,'#887954'],[.580,-.238,'#cab584'],[0,-.240,'#bca77d']],52);
  for(const r of [.548,.532,.494,.485])arc(b,0,cy,-.243,r,r,0,TAU,.0045,'#a3936b',52);
  const screws=a[1]?[[0,.503],[-.425,-.25],[.425,-.25]]:[[-.483,.094],[.483,.094]];
  for(const [x,y] of screws){
    blob(b,x,cy+y,-.256,.053,.053,.017,'#635f52',17,8);
    tube(b,[[x-.023,cy+y-.017,-.275],[x+.023,cy+y+.017,-.275]],.0075,'#c5b290',5);
  }
  const hinges=2+a[3];
  tube(b,[[-.30,.262,-.191],[.30,.262,-.191]],.029,'#796b51',10);
  for(let i=0;i<hinges;i++){
    const w=.456/hinges, x=-.228+i*w;
    tube(b,[[x+.014,.262,-.207],[x+w-.014,.262,-.207]],.058,brass,14);
  }
  if(!bits){
    if(v===2)signature(b,'mountains',0,cy+.012,-.257,.249,true);
    else signature(b,v===0?'boat':'star',0,cy-.328,.199,.142);
  }else{
    b.label('HOSHI',0,cy+.066,-.253,.475,.111,'#71664d','transparent',PI);
    b.label('AOBA   SEIKI',0,cy-.060,-.253,.316,.044,'#837355','transparent',PI);
  }
}

// Reused by original instrument models in the cabinet series.
export {tube,blob,arc,turned,disk,plate,polygon};
