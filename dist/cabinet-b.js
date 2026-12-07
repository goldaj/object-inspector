// Measured shop models in model space. Local +Z is the first inspection face.
const TAU=2*Math.PI, PI=Math.PI;
const front=[0,0,1], back=[0,0,-1], right=[1,0,0], left=[-1,0,0];
const brass='#c99a58', gold='#f0c987', gun='#384848', steel='#88948a', ink='#423e33';
const walnut='#946343', honey='#bd8960', woodEdge='#735139', velvet='#476f61';
const add=(a,b)=>a.map((n,i)=>n+b[i]), times=(a,s)=>a.map(n=>n*s);
const minus=(a,b)=>a.map((n,i)=>n-b[i]), unit=a=>times(a,1/(Math.hypot(...a)||1));
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const feature=(a,b,point,normal)=>({words:[a,b],point,normal});
function poly(b,p,c){
  const mid=times(p.reduce(add,[0,0,0]),1/p.length);
  for(let i=0;i<p.length;i++)b.tri(mid,p[i],p[(i+1)%p.length],c);
}
function wire(b,p,r,c,n=9){
  let last;
  for(let j=0;j<p.length;j++){
    const tangent=unit(minus(p[Math.min(j+1,p.length-1)],p[Math.max(0,j-1)]));
    const u=unit(cross(tangent,Math.abs(tangent[2])<.87?front:[0,1,0])),v=cross(tangent,u);
    const radius=Array.isArray(r)?r[j]:r;
    const loop=Array.from({length:n},(_,i)=>add(p[j],add(times(u,radius*Math.cos(i*TAU/n)),times(v,radius*Math.sin(i*TAU/n)))));
    if(last)for(let k=0;k<n;k++)b.quad(last[k],loop[k],loop[(k+1)%n],last[(k+1)%n],c);
    if(j===0||j===p.length-1)poly(b,loop,c);
    last=loop;
  }
}
function face(b,pos,n){
  const u=[n[2],0,-n[0]];
  const point=(x,y,d=0)=>add(pos,add(times(u,x),[n[0]*d,y,n[2]*d]));
  const shape=(p,col,d=0)=>poly(b,p.map(([x,y])=>point(x,y,d)),col);
  const line=(p,r,col,d=.006)=>wire(b,p.map(([x,y,offset=0])=>point(x,y,d+offset)),r,col,7);
  const rect=(x,y,w,h,c,d=0)=>shape([[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]],c,d);
  function ring(x,y,rx,ry,r,col,d=.012,phase=0,rounds=1,steps=28){
    line(Array.from({length:steps+1},(_,i)=>{let a=phase+TAU*rounds*i/steps;return [x+rx*Math.cos(a),y+ry*Math.sin(a)];}),r,col,d);
  }
  function disc(x,y,rx,ry,c,d=0,steps=28){
    shape(Array.from({length:steps},(_,i)=>[x+rx*Math.cos(i*TAU/steps),y+ry*Math.sin(i*TAU/steps)]),c,d);
  }
  function screw(x,y,r,angle=PI*.24,d=.012){
    disc(x,y,r,r,'#716852',d,18);disc(x,y,r*.80,r*.80,'#b9a479',d+.002,18);
    const a=Math.cos(angle)*r*.65, q=Math.sin(angle)*r*.65;
    line([[x-a,y-q],[x+a,y+q]],Math.max(.003,r*.12),'#504d3f',d+.005);
  }
  function stitch(x,y,ex,ey,count,col='#e0c69a',d=.01,width=.005){
    for(let i=0;i<count;i++){
      const p=t=>[x+(ex-x)*t,y+(ey-y)*t];
      line([p((i+.07)/count),p((i+.80)/count)],width,col,d);
    }
  }
  return {point,shape,line,rect,ring,disc,screw,stitch};
}
function radial(b,a,z,profile,sides=32){
  for(let i=1;i<profile.length;i++){
    const [y0,r0]=profile[i-1],[y1,r1,c]=profile[i];
    b.cylinder(a,(y0+y1)/2,z,r0,r1,y1-y0,sides,c);
  }
}
function text(b,txt,x,y,z,w,h,c,rev=false){b.label?.(txt,x,y,z,w,h,c,'transparent',rev?PI:0);}
function ticks(f,cx,cy,r,start,end,n){
  for(let i=0;i<=n;i++){
    const a=start+i*(end-start)/n,outer=r+(i%2?0:.014);
    f.line([[cx+r*.83*Math.cos(a),cy+r*.83*Math.sin(a)],[cx+outer*Math.cos(a),cy+outer*Math.sin(a)]],.0045,ink,.011);
  }
}
function roundedBox(b,x,y,z,w,h,d,r,base,edge){
  const outline=[];
  for(let k=0;k<4;k++){
    for(let i=0;i<=6;i++){
      const a=k*PI/2+i*PI/12;
      outline.push([(k===0||k===3?1:-1)*(w/2-r)+r*Math.cos(a),(k<2?1:-1)*(h/2-r)+r*Math.sin(a)]);
    }
  }
  const layers=[[z-d/2,edge],[z-d/2+.016,base],[z+d/2-.016,base],[z+d/2,edge]];
  for(let l=0;l<layers.length;l++){
    const diff=l===0||l===3?.985:1;
    const points=outline.map(([a,c])=>[x+a*diff,y+c*diff,layers[l][0]]);
    if(l===0||l===3)poly(b,points,base);
    if(l){const prev=layers[l-1][2];for(let j=0;j<points.length;j++)b.quad(prev[j],prev[(j+1)%points.length],points[(j+1)%points.length],points[j],layers[l][1]);}
    layers[l].push(points);
  }
}
const trainFeatures=[
  feature('le loquet de vitre est au-dessus de la traverse','le loquet de vitre est sous la traverse',[.66,.982,.32],front),
  feature('la rainure de la bielle rejoint le moyeu central','la rainure de la bielle s’interrompt avant le moyeu central',[-.05,.237,-.324],back),
  feature('le conduit de cuivre contourne la bride par le haut','le conduit de cuivre contourne la bride par le bas',[-.43,.730,.295],front),
  feature('la poignée de la porte ronde monte vers le crochet','la poignée de la porte ronde descend depuis son axe',[-.942,.765,0],left),
  feature('l’éclat de la traverse avant touche son rivet','un filet de peinture sépare l’éclat du rivet',[-1.039,.431,.14],left),
  feature('les fentes des vis de la plaque numérotée sont parallèles','les fentes des vis de la plaque numérotée sont perpendiculaires',[.844,.695,.329],front),
  feature('la reprise de tôle à l’arrière franchit le joint vertical','la reprise de tôle à l’arrière s’arrête contre le joint',[.963,.722,0],right),
  feature('la bague du conduit arrière touche la bride','une gorge sépare la bague du conduit arrière et la bride',[-.45,.786,-.294],back),
  feature('le trait du frein traverse le milieu de l’encoche','le trait du frein suit le bord de l’encoche',[.604,.654,-.334],back)
];
function trainmodel(b,values){
  const a=values,green='#466960', trim='#e4cb94',black='#343e3d',red='#995342';
  const box=(...p)=>b.box(...p);
  box(0,.392,0,2.04,.132,.656,black);box(0,.448,0,2.01,.044,.679,green);
  for(const s of [-1,1]){
    box(0,.456,s*.336,2.01,.017,.014,gold);
    for(let i=0;i<16;i++){const x=-.941+i*.124;b.ellipsoid(x,.398,s*.331,.016,.016,.013,'#667268',10,5);}
    for(const x of [-.66,-.23,.20,.665]){
      const cy=.215,rad=.202;
      const z=s*.246,f=face(b,[x,cy,z+s*.034],[0,0,s]); 
      wire(b,[[x,cy,z-s*.045],[x,cy,z+s*.032]],rad,black,36);
      f.disc(0,0,rad,rad,'#5e6054');f.disc(0,0,.169,.169,red,.004);
      f.ring(0,0,.182,.182,.012,'#999c89');
      for(let k=0;k<9;k++){
        const t=TAU*k/9;f.line([[.04*Math.cos(t),.04*Math.sin(t)],[.153*Math.cos(t),.153*Math.sin(t)]],.0095,'#cb8c64',.010);
      }
      f.disc(0,0,.052,.052,steel,.022);
    }
    const f=face(b,[0,0,s*.306],[0,0,s]);
    f.shape([[-.716,.204],[.661,.204],[.692,.239],[.654,.272],[-.679,.272]],'#adb1a2');
    for(const x of [-.66,-.23,.20,.665])f.screw(x,.237,.027,.25,.010);
    if(s<0){
      f.disc(.05,.237,.036,.036,gun,.012);
      f.line([[-.20,.246],[-.13,.242],[a[1]?-.021:.021,.237]],.007,'#605f51',.020);
    }
  }
  // Bolted tube boiler, brass steam collector, safety valve and tapered smokestack.
  wire(b,[[-.91,.76,0],[.415,.76,0]],.277,green,42);
  for(const x of [-.887,-.665,-.315,.051,.309])
    wire(b,[[x-.018,.76,0],[x+.018,.76,0]],.282,black,40);
  for(const x of [-.666,-.31,.054])wire(b,[[x,.76,0],[x+.009,.76,0]],.288,brass,36);
  radial(b,-.695,0,[[.952,.159],[.991,.157,black],[1.022,.087,brass],[1.191,.099,black],[1.245,.153,black],[1.293,.153,'#59655d'],[1.307,.136,brass]],32);
  b.cylinder(-.695,1.311,0,.10,.10,.012,32,'#222d2a');
  radial(b,-.16,0,[[.968,.151],[1.02,.147,brass],[1.156,.126,brass],[1.19,.073,gold],[1.201,.038,gold]],32);
  radial(b,.145,0,[[1.006,.041],[1.098,.039,'#a87b48'],[1.126,.067,brass],[1.15,.048,gold]],16);
  for(const x of [-.47,-.057])wire(b,[[x,.947,-.069],[x,.993,-.171],[x+.11,1.017,-.160]],.015,'#9c844e',8);
  // Cab on the footplate with glazed sashes, arched roof and rear access ladder.
  roundedBox(b,.645,.844,0,.609,.80,.615,.052,green,black);
  for(const s of [-1,1]){
    const f=face(b,[.642,.995,s*.308],[0,0,s]);
    f.rect(0,0,.431,.32,'#899380');f.rect(0,0,.385,.282,'#354b4d',.005);
    f.shape([[-.164,.119],[-.098,.119],[-.153,-.02],[-.180,-.04]],'#6b8580',.007);
    f.rect(0,-.013,.397,.024,'#c4b18b',.008);
    f.rect(-.063,0,.020,.284,'#c4b18b',.010);
    if(s===1){
      f.rect(.021,a[0]?-.062:.039,.104,.022,brass,.012);
      f.disc(-.016,a[0]?-.062:.039,.015,.015,gold,.016);
    }
    for(let j=0;j<5;j++)f.screw(-.238+j*.119,-.229,.012,PI*.20,.003);
  }
  for(let j=0;j<9;j++){
    const z=-.367+j*.092;
    box(.648,1.287-.095*(z/.367)**2,z,.716,.047,.101,j===0||j===8?gun:'#52685e');
  }
  for(const x of [.481,.793])for(const s of [-1,1])wire(b,[[x,.492,s*.349],[x,.528,s*.365],[x,.602,s*.365]],.012,brass,9);
  for(let j=0;j<3;j++)box(.919,.166+j*.080,0,.147,.019,.314,steel);
  for(const z of [-.139,.139])wire(b,[[.975,.160,z],[.961,.464,z]],.014,'#758478');
  const pipe=face(b,[0,0,.284],front);
  pipe.rect(-.43,.731,.109,.152,'#809283');pipe.screw(-.43,.733,.023,.33,.013);
  const by=a[2]?.659:.805;
  pipe.line([[-.815,.731],[-.577,.731],[-.51,by],[-.347,by],[-.286,.733],[.218,.733]],.018,'#c7925c',.018);
  // Smokebox face and hinged locking handle sit perpendicular to the side rods.
  const smokebox=face(b,[-.922,.76,0],left);
  smokebox.disc(0,0,.27,.27,black);smokebox.ring(0,0,.228,.228,.013,'#8d9184',.008);
  for(let j=0;j<10;j++){const t=j*TAU/10;smokebox.disc(.242*Math.cos(t),.242*Math.sin(t),.011,.011,'#b0afa0',.012);}
  smokebox.rect(0,.16,.036,.071,brass,.021);
  smokebox.disc(0,0,.063,.063,'#716c52',.024);
  smokebox.line([[0,0],[.03,a[3]?-.081:.081],[.076,a[3]?-.139:.139]],.017,brass,.033);
  for(const z of [-.222,.222]){wire(b,[[-.994,.408,z],[-1.04,.408,z]],.045,'#4b4c42',16);}
  const beam=face(b,[-1.027,.43,0],left);beam.rect(0,0,.661,.098,red);
  beam.screw(.16,-.002,.023,.32,.004);beam.line([[.018,-.026],[.063,-.014],[.076,-.017],[a[4]?.11:.14,-.002]],.007,'#e3c59a',.008);
  const number=face(b,[.647,.695,.313],front);
  number.rect(0,0,.462,.122,'#ae956c');number.rect(0,0,.441,.098,'#3e5148',.004);
  text(b,'C12  48',.647,.694,.322,.299,.075,'#eed5a5');
  number.screw(-.197,0,.022,.7,.010);number.screw(.197,0,.022,.7+(a[5]?PI/2:0),.010);
  const aft=face(b,[.955,.752,0],right);
  aft.rect(0,0,.464,.306,'#566e60');aft.line([[.015,-.148],[.015,.148]],.007,'#303f37',.003);
  if(a[6])aft.shape([[-.188,-.073],[.010,-.073],[.010,-.004],[-.153,.008]],'#8c9480',.011);
  else aft.shape([[-.188,-.073],[.103,-.073],[.086,-.004],[-.153,.008]],'#8c9480',.011);
  aft.screw(-.13,-.033,.016,.2,.014);
  const rear=face(b,[0,0,-.286],back);
  rear.line([[-.217,.792],[.718,.792]],.027,'#8e7455',.012);
  rear.rect(.432,.792,.03,.101,steel,.025);
  rear.rect(a[7]?.505:.465,.792,.028,.086,brass,.033);
  const brake=face(b,[.61,.647,-.315],back);
  brake.disc(0,0,.095,.095,gun);brake.ring(0,0,.091,.091,.006,brass,.006);
  brake.rect(0,.058,.046,.048,'#c2aa7a',.008);
  brake.line([[a[8]?.019:0,-.031],[a[8]?.019:0,.082]],.007,'#424b40',.016);
}
const grinderFeatures=[
  feature('sur le tiroir, la rainure du bouton vise le petit clou','sur le tiroir, la rainure du bouton vise au-dessus du clou',[.037,.53,.504],front),
  feature('la cale au dos se termine en biseau','la cale au dos se termine en gradin',[-.19,.84,-.466],back),
  feature('la languette de la trappe repose dans une encoche en V','la languette de la trappe repose dans une encoche arrondie',[0,1.183,.343],front),
  feature('la piqûre du bouton de manivelle est au-dessus de sa gorge','la piqûre du bouton de manivelle est au-dessous de sa gorge',[.665,1.875,.103],front),
  feature('le curseur de mouture tombe sur la longue graduation','le curseur de mouture tombe entre deux graduations',[.541,.665,0],right),
  feature('la gerce du flanc traverse la cheville de bois','la gerce du flanc se sépare devant la cheville',[-.541,.540,0],left),
  feature('la fente de la vis haute suit l’axe de la bride','la fente de la vis haute coupe l’axe de la bride',[.325,.906,-.467],back),
  feature('la soudure de la couronne est à l’aplomb du rivet','la soudure de la couronne est décalée du rivet',[.204,1.353,.433],[.39,-.49,.7796]),
  feature('au dos, la pointe de l’écharde rejoint le joint inférieur','au dos, la pointe de l’écharde s’arrête au-dessus du joint',[.056,.327,-.466],back)
];
function grinder(b,a){
  const box=(...p)=>b.box(...p);
  for(const x of [-.386,.386])for(const z of [-.326,.326]){
    radial(b,x,z,[[.006,.096],[.035,.118,woodEdge],[.080,.112,walnut],[.151,.08,honey]],20);
  }
  roundedBox(b,0,.582,0,1.065,.886,.920,.062,walnut,woodEdge);
  roundedBox(b,0,.182,0,1.124,.135,.985,.048,honey,woodEdge);
  roundedBox(b,0,.231,0,1.075,.039,.948,.017,'#926742','#694f3a');
  roundedBox(b,0,.998,0,1.117,.103,.98,.032,honey,woodEdge);
  roundedBox(b,0,1.071,0,1.057,.059,.924,.020,'#6a7162',gun);
  const show=face(b,[0,0,.460],front),rev=face(b,[0,0,-.460],back);
  const boards=[show,rev,face(b,[.533,0,0],right),face(b,[-.533,0,0],left)];
  for(const [j,f] of boards.entries()){
    for(let n=0;n<14;n++){
      const y=.272+n*.049, s=Math.sin(n*21+j)*.042, len=j<2?.46:.402;
      f.line([[-len,y],[s-.12,y+.007],[s+.015,y+.014],[s+.14,y-.001],[len,y+.007]],.0025,n%3?'#926543':'#ad7954',.003);
    }
    for(const sign of [-1,1])for(let k=0;k<4;k++){
      const edge=j<2?.481:.411,y=.305+k*.16;
      f.shape([[sign*edge,y],[sign*(edge-.1),y+.014],[sign*(edge-.082),y+.064],[sign*edge,y+.068]],'#b48359',.006);
    }
  }
  roundedBox(b,0,.557,.465,.831,.493,.048,.041,'#ab7953','#6d503a');
  const drawer=face(b,[0,.557,.492],front);
  drawer.rect(0,.177,.69,.016,'#c39368',.001);drawer.rect(0,-.177,.69,.016,'#926442',.001);
  for(const x of [-.324,.324])drawer.disc(x,.004,.015,.014,'#7f6142',.013,12);
  drawer.disc(-.024,0,.119,.119,'#745641',.014);
  b.ellipsoid(-.024,.557,.542,.111,.105,.087,'#936443',24,12);
  const knob=face(b,[-.024,.557,.628],front);
  knob.line([[-.053,-.008],[.021,.006],[.066,a[0]?.036:.008]],.007,'#d1a875',.001);
  drawer.screw(.120,.012,.020,.6,.012);
  // Brass hopper, exposed turned rim, central cone and asymmetric lid leaves.
  radial(b,0,0,[[1.067,.26],[1.140,.272,blackIron()],[1.212,.348,'#806943'],[1.384,.497,brass],[1.409,.507,gold],[1.428,.478,'#a6804f']],42);
  b.cylinder(0,1.429,0,.451,.451,.010,42,'#7b593e');
  for(let i=0;i<14;i++){
    const t=i*2.39996,r=.12+.039*(i%6);
    const x=Math.cos(t)*r,z=Math.sin(t)*r;
    b.ellipsoid(x,1.453+(i%3)*.008,z,.063,.031,.048,i%2?'#76513c':'#694936',16,7);
    wire(b,[[x-.033,1.480+(i%3)*.008,z-.012],[x,1.485+(i%3)*.008,z+.007],[x+.032,1.479+(i%3)*.008,z+.01]],.004,'#49382c',5);
  }
  radial(b,0,0,[[1.407,.092],[1.513,.085,'#857855'],[1.547,.117,brass],[1.571,.117,gold],[1.594,.063,gun],[1.653,.064,steel]],24);
  wire(b,[[0,1.641,0],[.12,1.637,.003],[.23,1.614,.026],[.43,1.61,.049],[.578,1.635,.065],[.665,1.692,.065]],[.044,.047,.044,.041,.042,.044],'#56645b',11);
  radial(b,.665,.065,[[1.658,.033],[1.711,.047,brass],[1.753,.069,woodEdge],[1.814,.101,walnut],[1.851,.104,honey],[1.865,.101,'#78523a'],[1.882,.103,walnut],[1.934,.086,honey],[1.961,.051,walnut],[1.971,.01,honey]],26);
  const pin=face(b,[.665,1.862,.165],front);
  pin.disc(0,a[3]?-.025:.030,.014,.012,'#714e36',.003,14);
  const wedge=face(b,[-.19,.838,-.468],back);
  wedge.shape(a[1]?[[-.139,-.05],[.15,-.05],[.15,-.006],[.079,-.006],[.079,.052],[-.139,.069]]:[[-.139,-.05],[.15,-.05],[.074,.047],[-.139,.069]],'#c39566',.005);
  wedge.screw(-.095,0,.019,.3,.013);
  const catchFace=face(b,[0,1.164,.351],front);
  catchFace.shape([[-.12,-.059],[.12,-.059],[.12,.06],[-.12,.06]],'#665b46',.003);
  if(a[2])catchFace.ring(0,.050,.052,.060,.011,gold,.016,PI, .5,15);
  else catchFace.line([[-.057,.05],[0,-.014],[.057,.05]],.010,gold,.016);
  catchFace.line([[0,.078],[0,.023]],.013,'#bac1a3',.020);
  const gauge=face(b,[.537,.67,0],right);
  gauge.disc(0,0,.164,.164,'#756849',.005);gauge.disc(0,0,.148,.148,'#c5b08b',.009);
  gauge.ring(0,0,.151,.151,.011,brass,.015);
  ticks(gauge,0,0,.13,PI*.12,PI*.88,8);
  const angle=PI*(a[4]?.548:.5);
  gauge.line([[0,-.02],[.109*Math.cos(angle),.109*Math.sin(angle)]],.008,'#5b6151',.024);gauge.disc(0,0,.023,.023,gun,.026);
  const crack=face(b,[-.538,.54,0],left);
  crack.disc(.01,0,.045,.045,'#ccb082',.006,22);crack.ring(.01,0,.043,.043,.004,'#795440',.009);
  const cut=[[-.223,-.031],[-.159,-.013],[-.13,-.022],[-.084,.004],[-.042,-.01]];
  if(a[5]){crack.line([...cut,[-.031,.024],[-.051,.068]],.006,'#614b39',.015);crack.line([[-.042,-.01],[-.061,-.037],[-.062,-.062]],.005,'#614b39',.015);}
  else crack.line([...cut,[.004,-.004],[.037,.018],[.098,.025]],.006,'#614b39',.016);
  const strap=face(b,[.322,.823,-.469],back);
  strap.rect(0,0,.104,.25,'#a39572',.003);strap.screw(0,.085,.031,a[6]?0:PI/2,.009);strap.screw(0,-.086,.028,.40,.009);
  const bowlSurface=(x,y,lift=0)=>{
    const r=y<=1.384 ? .348+.149*(y-1.212)/.172 : .497+.010*(y-1.384)/.025;
    return [x,y,Math.sqrt(r*r-x*x)+lift];
  };
  b.ellipsoid(...bowlSurface(.204,1.330,.005),.023,.017,.013,'#956e45',18,9);
  b.ellipsoid(...bowlSurface(.204,1.332,.013),.016,.011,.007,'#e5c38b',16,8);
  const seam=.204+(a[7]?.046:0);
  wire(b,[[seam-.009,1.392],[seam+.006,1.375],[seam,1.349]].map(([x,y])=>bowlSurface(x,y,.009)),.0065,'#845c38',7);
  const spl=face(b,[.056,.349,-.467],back);
  spl.line([[-.253,-.035],[.233,-.035]],.005,'#735441',.01);
  spl.shape([[-.121,.080],[-.095,.047],[-.061,.055],[.028,a[8]?-.005:-.034],[-.039,.058]],'#d2aa76',.01);
  const nameplate=face(b,[0,.887,.469],front);
  nameplate.rect(0,0,.437,.077,brass);text(b,'AOBA   •   No. 17',0,.887,.476,.375,.048,'#574b37');
}
const blackIron=()=>'#455249';
const lanternFeatures=[
  feature('la mèche est taillée en biseau','la mèche est taillée en fourche',[0,.624,.375],front),
  feature('l’œillet de la goupille du volet est rond','l’œillet de la goupille du volet est en goutte',[.20,.915,-.385],back),
  feature('le rivet de la patte se trouve dans l’axe de l’anse','le rivet de la patte est décalé de l’axe de l’anse',[.398,1.363,0],right),
  feature('le fil de garde passe par-dessus la bague du verre','le fil de garde disparaît sous la bague du verre',[.200,.960,.391],front),
  feature('la fêlure du verre rejoint le coin du cadre','la fêlure du verre rejoint la moulure avant son coin',[.361,1.035,-.190],right),
  feature('la rayure du chapeau traverse la nervure','la rayure du chapeau s’interrompt sur la nervure',[.061,1.367,-.373],back),
  feature('la dent du verrou atteint le trait de réglage','la dent du verrou s’arrête avant le trait',[0,.472,-.375],back),
  feature('le cran du bouton suit la graduation longue','le cran du bouton se trouve entre deux graduations',[-.399,.434,.055],left),
  feature('la soudure du réservoir franchit le bourrelet','la soudure du réservoir finit au bord du bourrelet',[-.147,.295,.389],front)
];
function lantern(b,a){
  const enamel='#455d5b', rim='#718276', dark='#374b49', cream='#e6bd7c';
  radial(b,0,0,[[.01,.385],[.061,.420,gun],[.082,.428,brass],[.125,.391,enamel],[.253,.376,enamel],[.286,.394,rim],[.302,.392,brass],[.35,.367,enamel],[.397,.353,'#66776a']],48);
  roundedBox(b,0,.445,0,.708,.146,.690,.047,enamel,rim);
  roundedBox(b,0,1.244,0,.773,.139,.741,.048,enamel,rim);
  // Different panes, copper mullions, reflected flame, soldered flanges and rivets.
  for(const dir of [front,right,back,left]){
    const f=face(b,[dir[0]*.349,.853,dir[2]*.351],dir);
    f.rect(0,0,.664,.722,'#95876b');
    f.rect(0,0,.617,.677,dir===back?'#57665c':dir===front?'#7d7257':'#939579',.004);
    f.rect(0,0,.545,.618,dir===back?'#677768':dir===front?'#ccb17e':'#b5b398',.008);
    for(const s of [-1,1]){
      f.rect(s*.296,0,.017,.67,'#aaa07e',.013);f.rect(0,s*.315,.577,.012,'#d0bb8b',.014);
      for(const v of [-1,1])f.screw(s*.307,v*.332,.015,.6,.012);
    }
    if(dir!==back){
      f.shape([[-.249,-.27],[-.176,-.28],[.004,.295],[-.039,.295]],dir===front?'#d7bd8b':'#cad0b1',.013);
      f.shape([[.03,-.265],[.086,-.265],[.227,.245],[.203,.289]],dir===front?'#dfc897':'#c8c8aa',.013);
      f.line([[-.261,-.269],[-.241,-.292],[.24,-.292],[.259,-.269]],.007,'#a69a77',.015);
    }
  }
  for(const x of [-.338,.338])for(const z of [-.338,.338]){
    wire(b,[[x*.93,.425,z*.93],[x,.50,z],[x,1.215,z],[x*.96,1.299,z*.96]],[.034,.034,.030,.04],enamel,11);
    wire(b,[[x*.985,.519,z*1.036],[x*.985,1.169,z*1.036]],.009,'#9b9c7e',8);
  }
  // Raised basket-like pressure hood with drilled vent windows and an oxidised cap.
  radial(b,0,0,[[1.258,.414],[1.298,.431,gun],[1.314,.425,brass],[1.381,.377,enamel],[1.427,.292,enamel],[1.452,.214,rim],[1.594,.184,enamel],[1.621,.255,gun],[1.649,.257,brass],[1.698,.139,enamel],[1.713,.067,steel]],40);
  for(let i=0;i<16;i++){const t=TAU*i/16;
    wire(b,[[.198*Math.cos(t),1.475,.198*Math.sin(t)],[.187*Math.cos(t),1.566,.187*Math.sin(t)]],.011,'#374642',8);
  }
  const h=[];for(let k=0;k<=32;k++){const t=PI*k/32;h.push([.42*Math.cos(t),1.356+.675*Math.sin(t),-.023]);}
  wire(b,h,.024,brass,12);
  for(let i=0;i<=9;i++){const t=PI*(.36+i*.031);b.ellipsoid(.42*Math.cos(t),1.356+.675*Math.sin(t),-.023,.044,.026,.04,'#836449',14,7);}
  // The wick is physically silhouetted against the lit reflector with its own flame facets.
  const glass=face(b,[0,.847,.365],front);
  glass.disc(0,-.085,.148,.230,'#dbae6a',.001,32);
  glass.shape([[-.095,-.185],[-.084,-.063],[-.044,-.019],[-.026,.103],[.002,.064],[.039,.179],[.045,.058],[.089,-.050],[.094,-.154],[.054,-.198]],'#ffe2a1',.006);
  glass.shape([[-.041,-.188],[-.027,-.09],[.004,-.042],[.027,.017],[.034,-.056],[.058,-.138],[.043,-.188]],'#f1ac5a',.010);
  glass.rect(0,-.24,.16,.030,'#706348',.012);
  glass.shape(a[0]?[[-.041,-.225],[.040,-.225],[.038,-.149],[0,-.186],[-.039,-.151]]:[[-.041,-.225],[.040,-.225],[.04,-.146],[-.041,-.182]],'#4f4839',.015);
  glass.ring(0,.02,.243,.240,.008,'#ad9a6f',.018);
  // Wire/band crossing, carefully bridged or interrupted to show which piece lies on top.
  const crossing=(u)=>.115+(u-.2)*.75;
  glass.line([[-.245,-.217],[.007,-.029],[.168,crossing(.168)]],.010,'#6f7664',.022);
  glass.line([[.232,crossing(.232)],[.267,crossing(.267)]],.010,'#6f7664',.022);
  if(!a[3])glass.line([[.165,crossing(.165)],[.235,crossing(.235)]],.010,'#707b65',.031);
  else glass.line([[.165,crossing(.165)],[.188,crossing(.188)]],.010,'#707b65',.022);
  glass.line([[-.25,.23],[-.126,.091],[-.064,.024]],.010,'#727968',.019);
  const shutter=face(b,[0,.828,-.370],back);
  shutter.rect(0,0,.504,.502,'#4b655e',.002);
  for(let k=0;k<5;k++){shutter.rect(-.016,-.137+k*.065,.346,.029,'#354b44',.007);shutter.rect(-.016,-.125+k*.065,.346,.010,'#91a18b',.009);}
  shutter.line([[-.201,-.038],[-.201,.077]],.015,'#a88b5d',.011);
  if(a[1])shutter.line([[-.201,.073],[-.241,.101],[-.241,.134],[-.210,.153],[-.178,.142],[-.166,.117],[-.201,.073]],.009,brass,.017);
  else shutter.ring(-.201,.11,.038,.038,.010,brass,.017);
  const lug=face(b,[.385,1.354,-.023],right);
  lug.disc(0,0,.077,.071,gun,.003);lug.rect(0,.032,.063,.157,'#968967',.007);lug.screw(a[2]?.030:0,.012,.020,.3,.011);
  const lateral=face(b,[.364,.845,0],right);
  lateral.line([[.015,.04],[.072,.086],[.060,.122],[.132,.177],[.156,.173],[.246,a[4]?.201:.285]],.0058,'#777b69',.007);
  const hood=face(b,[.061,1.344,-.378],back);
  hood.rect(0,.02,.033,.091,'#839382',.002);
  hood.line([[-.08,.006],[-.055,.02],[-.04,.017],[-.014,.028]],.006,'#c4b79a',.009);
  hood.line([[.014,.036],[.035,.047],[.065,.044]],.006,'#c4b79a',.009);
  if(!a[5])hood.line([[-.014,.028],[.014,.036]],.006,'#c4b79a',.013);
  const latch=face(b,[0,.467,-.360],back);
  latch.rect(0,0,.235,.097,gun,.002);latch.rect(.038,0,.012,.079,'#d5b779',.007);
  latch.shape([[-.092,-.025],[a[6]?.012:.044,-.018],[a[6]?.012:.044,.015],[-.092,.03]],brass,.012);
  const wind=face(b,[-.381,.430,.055],left);
  wind.disc(0,0,.097,.097,'#c5ae83',.003);ticks(wind,0,0,.09,.2*PI,.8*PI,6);
  wind.disc(0,0,.062,.062,gun,.018);const t=(a[7]?.55:.50)*PI;
  wind.line([[.025*Math.cos(t),.025*Math.sin(t)],[.065*Math.cos(t),.065*Math.sin(t)]],.0065,brass,.022);
  const weld=face(b,[-.147,.286,.376],front);
  weld.rect(0,0,.130,.091,'#7b806d');weld.line([[-.080,.005],[.081,.005]],.008,brass,.010);
  weld.line([[-.032,.046],[-.012,.028],[.003,.028],[.012,a[8]?.011:-.025]],.007,'#c9b799',.019);
}
const violinFeatures=[
  feature('l’entaille du chevalet rejoint son cœur','l’entaille du chevalet s’écarte vers un pied',[-.409,.565,.246],front),
  feature('la couture du dos croise la cicatrice du cuir','la couture du dos longe la cicatrice du cuir',[-.435,.688,-.261],back),
  feature('le filet de nacre de la hausse est interrompu par l’œillet','le filet de nacre de la hausse passe sous l’œillet',[.433,.491,.041],front),
  feature('le fermoir se loge dans une encoche arrondie','le fermoir se loge dans une encoche en pointe',[.647,.937,.037],front),
  feature('la fente du chevillier rejoint la cheville basse','la fente du chevillier passe entre deux chevilles',[-.411,1.614,.170],front),
  feature('le filet du cordier rencontre son premier bouton','le filet du cordier passe au-dessus des boutons',[-.405,.353,.238],front),
  feature('le dernier point de la bride mord sur le passepoil','le dernier point de la bride s’arrête avant le passepoil',[.420,.832,-.168],back),
  feature('le sillon de la colophane part de son bord ébréché','le sillon de la colophane part à côté de l’ébréchure',[.528,.28,.089],front),
  feature('la rayure de la plaque de poignée bifurque avant la vis','la rayure de la plaque de poignée bifurque après la vis',[-.415,1.006,-.264],back)
];
function violincase(b,a){
  const bass=-.410,lid=.412,wine='#9c664e',stitchColor='#b8966e',maple='#bc7b46',ebony='#433c33';
  // Each moulded half is built in horizontal sections: a real waist, a slim neck pocket
  // and a broad chamber around the lower bouts of the instrument.
  const body=[[.035,.19],[.063,.295],[.128,.348],[.33,.366],[.578,.353],[.690,.308],[.757,.269],[.858,.265],[.967,.306],[1.081,.304],[1.177,.26],[1.247,.146],[1.712,.136],[1.810,.146],[1.960,.120],[2.042,.072],[2.067,.014]];
  function half(cx,cz,depth){
    for(let i=1;i<body.length;i++){
      const [y0,w0]=body[i-1],[y1,w1]=body[i];
      for(const s of [-1,1]){
        b.quad([cx+s*w0,y0,cz-depth],[cx+s*w0,y0,cz+depth],[cx+s*w1,y1,cz+depth],[cx+s*w1,y1,cz-depth],wine);
        b.quad([cx,y0,cz-depth],[cx+s*w0,y0,cz-depth],[cx+s*w1,y1,cz-depth],[cx,y1,cz-depth],walnut);
        b.quad([cx,y0,cz+depth],[cx+s*w0,y0,cz+depth],[cx+s*w1,y1,cz+depth],[cx,y1,cz+depth],'#825c4c');
        b.quad([cx,y0,cz+depth+.003],[cx+s*(w0-.027),y0,cz+depth+.003],[cx+s*(w1-.027),y1,cz+depth+.003],[cx,y1,cz+depth+.003],velvet);
        wire(b,[[cx+s*w0,y0,cz+depth],[cx+s*w1,y1,cz+depth]],.016,'#ba8c65',7);
        wire(b,[[cx+s*w0,y0,cz-depth],[cx+s*w1,y1,cz-depth]],.013,'#79573f',7);
        const q=y0+(y1-y0)*.66;
        if(y1-y0>.041)wire(b,[[cx+s*(w0-.013),y0+.013,cz+depth+.008],[cx+s*(w0*.34+w1*.66-.012),q,cz+depth+.008]],.005,stitchColor,5);
      }
    }
  }
  half(bass,-.093,.152);half(lid,-.069,.085);
  for(const y of [.183,.628,.931]){
    b.box(0,y,-.061,.164,.055,.059,'#876f49');wire(b,[[0,y-.054,-.064],[0,y+.054,-.064]],.026,brass,12);
  }
  const violin=[[.139,.052],[.16,.143],[.203,.203],[.292,.237],[.388,.242],[.46,.218],[.506,.183],[.518,.207],[.544,.153],[.613,.133],[.681,.151],[.706,.187],[.72,.161],[.761,.191],[.857,.205],[.93,.193],[1.002,.155],[1.063,.084],[1.073,.044]];
  for(let i=1;i<violin.length;i++){
    const [y0,w0]=violin[i-1],[y1,w1]=violin[i];
    for(const s of [-1,1]){
      const pt=(y,w,x,z)=>[bass+s*w*x,y,z];
      for(const [t0,t1,z0,z1,col] of [[0,.62,.185,.179,'#bf854d'],[.62,.90,.179,.157,maple],[.90,1,.157,.147,'#ae7143']])
        b.quad(pt(y0,w0,t0,z0),pt(y0,w0,t1,z1),pt(y1,w1,t1,z1),pt(y1,w1,t0,z0),col);
      b.quad(pt(y0,w0,1,.075),pt(y0,w0,1,.146),pt(y1,w1,1,.146),pt(y1,w1,1,.075),wine);
      wire(b,[pt(y0,w0,.96,.152),pt(y1,w1,.96,.152)],.005,'#634b35',6);
    }
  }
  const instrument=face(b,[bass,0,.186],front);
  for(const s of [-1,1]){
    const p=[[s*.132,.681],[s*.148,.683],[s*.145,.655],[s*.112,.603],[s*.116,.557],[s*.126,.521],[s*.095,.508]];
    instrument.line(p,.009,'#413629',.001);instrument.disc(s*.133,.681,.012,.015,ebony,.002);
    instrument.disc(s*.097,.511,.012,.014,ebony,.002);instrument.line([[s*.105,.598],[s*.130,.606]],.006,ebony,.002);
  }
  instrument.shape([[-.043,1.057],[-.030,1.569],[.032,1.572],[.047,1.057]],maple,-.032);
  instrument.shape([[-.071,.830],[-.029,1.548],[.029,1.548],[.073,.830]],ebony,.006);
  const scroll=face(b,[bass,0,.150],front);
  scroll.shape([[-.033,1.508],[-.067,1.679],[-.073,1.756],[-.023,1.807],[.042,1.794],[.063,1.744],[.037,1.637],[.032,1.512]],maple,.002);
  scroll.ring(-.009,1.749,.043,.048,.008,'#945a37',.011,.2, .86,21);scroll.disc(-.003,1.752,.016,.017,honey,.015);
  for(let i=0;i<4;i++){
    const x=i%2?-1:1,y=1.593+i*.036;
    wire(b,[[bass,y,.143],[bass+x*.094,y+.012,.141]],.015,ebony,8);
    b.ellipsoid(bass+x*.096,y+.012,.141,.022,.025,.015,'#584534',14,7);
    scroll.disc(x*.026,y,.012,.012,'#63472f',.012,14);
  }
  scroll.line([[-.012,1.681],[.004,1.66],[-.009,1.636],[a[4]?.007:.026,a[4]?1.613:1.593]],.0055,'#704731',.017);
  // Maple blocks join the fingerboard and scroll to the velvet-lined neck rest.
  wire(b,[[bass,1.013,.127],[bass,1.521,.141],[bass,1.673,.134]],[.044,.034,.047],'#a86e41',14);
  for(const s of [-1,1])wire(b,[[bass+s*.111,1.221,.063],[bass+s*.071,1.223,.133]],.027,'#668471',10);
  // Arched bridge with individual feet, center heart, four notches and four real strings.
  const bridge=face(b,[bass,.574,.222],front);
  bridge.shape([[-.084,-.047],[-.056,-.047],[-.041,-.013],[.034,-.013],[.054,-.047],[.082,-.047],[.067,.043],[.031,.056],[-.037,.056],[-.074,.040]],'#deb484',.006);
  bridge.shape([[-.015,.02],[0,.008],[.015,.02],[0,-.001]],'#986e49',.012);
  bridge.line([[-.059,.025],[-.042,.016],[a[0]?-.060:-.010,a[0]?-.018:.014]],.0045,'#8c6243',.014);
  const tail=face(b,[bass,.342,.211],front);
  tail.shape([[-.067,.083],[.064,.083],[.056,.017],[.025,-.123],[0,-.166],[-.025,-.124],[-.052,-.03]],ebony,.003);
  for(let i=0;i<4;i++)tail.disc((i-1.5)*.027,.045,.009,.012,'#ceb68e',.01);
  tail.line([[-.054,.051],[-.043,a[5]?.071:.045],[.049,a[5]?.069:.044]],.004,'#b49a70',.016);
  for(let i=0;i<4;i++){
    const q=i-1.5;
    wire(b,[[bass+q*.027,.39,.231],[bass+q*.032,.624,.243],[bass+q*.018,1.546,.197],[bass+q*.015,1.63,.169]],i===0?.0038:.0031,'#c6c3a6',5);
  }
  // Bow on the lid, independent frog, ferrule, mother-of-pearl eye and rosin tray.
  wire(b,[[lid+.026,.402,.040],[lid+.025,.628,.044],[lid+.028,.986,.042],[lid+.029,1.479,.039],[lid+.013,1.834,.039],[lid-.012,1.877,.050]],.013,'#815435',10);
  wire(b,[[lid-.034,.441,.041],[lid-.033,1.801,.041],[lid-.013,1.859,.046]],.0097,'#e9d7ad',8);
  const frog=face(b,[lid+.007,.492,.052],front);
  frog.shape([[-.056,-.063],[.044,-.063],[.043,.074],[.005,.076],[-.014,.048],[-.055,.042]],ebony,.002);
  frog.rect(0,-.061,.105,.021,'#b9bbaa',.006);frog.disc(-.003,.009,.018,.018,'#c6c9a6',.008);
  const inlay=a[2]?-.019:.009;frog.line([[-.038,inlay],[-.019,inlay]],.0045,'#d9caac',.011);frog.line([[.013,inlay],[.037,inlay]],.0045,'#d9caac',.011);
  for(const h of [.735,1.425]){b.box(lid,h,.071,.145,.045,.045,'#b78c66');b.ellipsoid(lid+.052,h,.098,.012,.012,.004,brass,9,5);}
  const keeper=face(b,[.653,.941,.027],front);
  keeper.rect(0,0,.105,.168,'#b18a5c');keeper.screw(0,-.055,.013,.34,.009);
  if(a[3])keeper.line([[-.032,.055],[0,.009],[.031,.055]],.009,'#604f3a',.011);
  else keeper.ring(0,.046,.030,.032,.009,'#604f3a',.012,PI,.5,15);
  const resin=face(b,[.530,.279,.047],front);
  resin.rect(0,0,.182,.222,'#8a684e');resin.disc(0,0,.077,.092,'#d3924d',.020,20);
  resin.shape([[-.053,.065],[-.028,.084],[-.030,.059],[-.042,.052]],'#835d3a',.024);
  resin.line([[a[7]?-.007:-.036,a[7]?.083:.064],[-.006,.031],[-.014,.010],[.033,-.061]],.006,'#a36f44',.030);
  const leather=face(b,[bass,.676,-.248],back);
  leather.rect(0,0,.29,.207,'#8c6047',.004);
  leather.line([[-.126,-.045],[-.054,-.009],[-.035,-.017],[.018,.011],[.12,.043]],.006,'#584b39',.010);
  if(a[1])leather.stitch(-.125,-.021,.101,.071,6,'#d4b586',.015,.006);
  else leather.stitch(-.09,.069,.093,-.051,6,'#d4b586',.015,.006);
  const edging=face(b,[lid,.835,-.157],back);
  edging.rect(0,0,.24,.09,'#967459',.007);edging.line([[.075,-.065],[.075,.065]],.008,'#cc9c70',.013);
  edging.stitch(-.11,.002,a[6]?.049:.090,.006,4,'#e0c7a0',.022,.006);
  // Reinforced handle plate and two mount loops on the back of the main shell.
  const grip=face(b,[bass,1.026,-.249],back);grip.rect(0,0,.39,.130,'#94734f',.003);
  grip.screw(.052,.008,.030,.35,.010);grip.screw(-.15,.008,.024,.67,.010);
  const fork=a[8]?.090:-.011;
  grip.line([[-.12,-.022],[fork-.034,-.027],[fork,-.020],[.150,.039]],.005,'#594a36',.015);
  grip.line([[fork,-.02],[fork+.028,-.045],[fork+.055,-.044]],.005,'#594a36',.015);
  wire(b,[[bass-.16,1.141,-.25],[bass-.15,1.174,-.32],[bass-.096,1.198,-.35],[bass+.10,1.198,-.35],[bass+.154,1.166,-.308],[bass+.159,1.142,-.25]],.023,'#865b43',10);
}
export const cabinetB={
  trainmodel:{title:'La locomotive miniature',features:trainFeatures,build:trainmodel,letters:[
    'J’ai construit la première roue quand mon fils était encore petit. Aujourd’hui, c’est lui qui m’apporte mes lunettes pour huiler les bielles. Merci de nous l’avoir rendue.',
    'Je la pose sur le piano pendant mes gammes. Mon petit frère attend la dernière note pour crier « en voiture ! ». Il retrouvera son poste ce soir.',
    'Je garde cette locomotive dans la vitrine du kiosque. Les habitués lui ont inventé une ligne avec terminus au rayon des bonbons. Merci au guichet.',
    'Je reconnaîtrais son petit cliquetis les yeux fermés. En la retrouvant, je me suis surpris à vérifier que j’avais bien mon billet.']},
  grinder:{title:'Le moulin à café de voyage',features:grinderFeatures,build:grinder,letters:[
    'Je tourne toujours la manivelle à rebours au premier coup. Mon mari rit avant même que le café soit prêt. Merci de nous rendre ce petit rituel.',
    'J’ai promis un café à ma voisine au sommet du sentier. Elle a pris l’eau, j’ai le moulin. Il nous reste la montée.',
    'Je mouds mon café sur le balcon pour que l’odeur descende à la boulangerie. En échange, on me monte parfois le premier croissant.',
    'J’avais commencé à piler les grains avec une cuillère. Mon petit-fils a appelé ça mon concert du matin. Grâce à vous, il pourra dormir demain.']},
  lantern:{title:'La lanterne de gare',features:lanternFeatures,build:lantern,letters:[
    'Je l’allume pour raccompagner les invités jusqu’au portail. Mon frère habite juste en face, mais il exige lui aussi le grand service.',
    'Ma fille fait tourner la lanterne et les ombres défilent sur le mur. Elle a déjà réservé une place au premier rang pour notre chat.',
    'Je la tenais le soir de notre première promenade. En rentrant du quai, je suis repassée par le même chemin, juste pour voir si la lumière y tombait encore pareil.',
    'J’aime nettoyer les vitres à la table de la cuisine. Quand tout brille, j’y vois deux soleils et le bout de mon nez. Merci de me l’avoir rapportée.']},
  violincase:{title:'L’étui du violoniste',features:violinFeatures,build:violincase,letters:[
    'Je range une mèche de l’ancien archet dans la poche de l’étui. Au premier cours, le professeur disait que les chevaux aussi participaient au concert.',
    'J’avais laissé dans cet étui l’alto de papier que ma nièce a plié. Il joue merveilleusement les silences. Merci d’avoir retrouvé les deux instruments.',
    'Je dois jouer au mariage de ma sœur demain. Elle prétend qu’elle n’aurait pas dansé sans ce violon. Elle danse pourtant même quand la bouilloire siffle.',
    'J’ai ouvert l’étui au milieu du quai. Je voulais seulement vérifier les cordes, puis un enfant a demandé une note. Son train est parti sur un la.']}
};

// Kept in the asset module so later restoration details use the same tool widths.
export {face as reliefFace, wire as reliefWire, feature as detailRecord};
