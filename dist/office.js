// An original sunlit miniature of the lost-property counter at Aoba Station. Coordinates are in metres.
export function buildOffice(b) {
  const box = (...args) => b.box(...args);
  const label = (...args) => b.label(...args);
  let state = 260510;
  function random() {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  }
  const cross = (a, c) => [a[1]*c[2]-a[2]*c[1], a[2]*c[0]-a[0]*c[2], a[0]*c[1]-a[1]*c[0]];
  const norm = a => { const n = Math.hypot(...a); return a.map(s => s/n); };
  function tube(from, to, bottom, top, color, sides=10, caps=true) {
    const axis = norm(to.map((s,i)=>s-from[i]));
    const u = norm(cross(axis, Math.abs(axis[1]) < .85 ? [0,1,0] : [0,0,1]));
    const v = cross(axis,u);
    const ring = (c,r) => Array.from({length:sides},(_,j)=>{
      const a = j*2*Math.PI/sides;
      return c.map((x,i)=> x + r*(u[i]*Math.cos(a)+v[i]*Math.sin(a)));
    });
    const lo=ring(from,bottom), hi=ring(to,top);
    for (let j=0;j<sides;j++) {
      const k=(j+1)%sides;
      b.quad(lo[j],lo[k],hi[k],hi[j],color);
      if (caps) { b.tri(from,lo[k],lo[j],color); b.tri(to,hi[j],hi[k],color); }
    }
  }
  function disc(x,y,z,rx,rz,color,segments=48) {
    for (let j=0;j<segments;j++) {
      const a=j*2*Math.PI/segments, c=(j+1)*2*Math.PI/segments;
      b.tri([x,y,z],[x+rx*Math.cos(c),y,z+rz*Math.sin(c)],[x+rx*Math.cos(a),y,z+rz*Math.sin(a)],color);
    }
  }
  function surface(x,z,y,w,d,r,color) {
    const outline=[];
    for (const [cx,cz,start] of [[x+w/2-r,z+d/2-r,0],[x-w/2+r,z+d/2-r,90],[x-w/2+r,z-d/2+r,180],[x+w/2-r,z-d/2+r,270]]) {
      for (let k=0;k<=5;k++) {
        const a=(start+k*18)*Math.PI/180;
        outline.push([cx+r*Math.cos(a),y,cz+r*Math.sin(a)]);
      }
    }
    for (let k=0;k<outline.length;k++) b.tri([x,y,z],outline[(k+1)%outline.length],outline[k],color);
  }
  function ledge(x,y,z,w,d) {
    box(x,y,z,w,.07,d,'#7c9584');
    box(x,y-.044,z+d*.46,w,.024,.035,'#657f72');
  }
  // A painted late-afternoon sky, fine bands interpolated at the horizon.
  const stops = [[.0,[249,195,150]],[.28,[250,204,164]],[.52,[246,204,177]],[.78,[190,210,205]],[1,[157,195,201]]];
  for(let row=0;row<36;row++) {
    const t=row/35;
    const i=Math.min(stops.length-2,stops.findIndex((stop,j)=> j===stops.length-1||stops[j+1][0]>=t));
    const [ta,lower]=stops[i], [tb,upper]=stops[i+1], mix=(t-ta)/(tb-ta);
    const color='#'+lower.map((v,c)=>Math.round(v*(1-mix)+upper[c]*mix).toString(16).padStart(2,'0')).join('');
    box(0,-4+row*.34,-19,43,.343,.08,color);
  }
  b.ellipsoid(4.12,2.69,-17.86,.98,.98,.058,'#ffe7ae',40,16);
  for(let j=0;j<9;j++) {
    const x=-13+random()*28, y=2.35+random()*1.77;
    b.ellipsoid(x,y,-18.33,.79+random()*1.33,.035+random()*.04,.06,'#fad5b0',16,6);
  }
  for(let layer=0;layer<2;layer++) {
    const points=[];
    for(let i=0;i<=56;i++){
      const x=-21+i*.75;
      const y=.28+Math.sin(x*.24+layer)*.44+Math.sin(x*.75)*.11+random()*.1-layer*.31;
      points.push([x,y,-17.42+layer*.39]);
    }
    for(let j=1;j<points.length;j++) b.quad(points[j-1],points[j],[points[j][0],-4,points[j][2]],[points[j-1][0],-4,points[j-1][2]],layer?'#a0a89a':'#b3b6a9');
  }
  for (let i=0;i<22;i++) {
    const x=-20+i*1.86, h=.75+random()*2.05, z=-16-random();
    box(x,h/2-1.4,z,1.6+random()*.32,h,.75,i%3===0?'#aaa99a':'#b7afa1');
    for (let floor=0;floor<Math.floor(h/.58);floor++) {
      for (let w=0;w<3;w++) {
        if (random()>.58) continue;
        box(x+(w-1)*.4,floor*.52-1.05,z+.385,.22,.105,.01,random()>.7?'#d6b991':'#869f99');
      }
    }
  }
  // Platform canopy, fluorescent tubes, aging tile and tactile warning strip.
  box(0,-.56,-7.1,31,.40,1.8,'#78877b');
  box(0,-.348,-6.44,31,.016,.19,'#e8bb6c');
  box(0,-.58,-6.175,31,.065,.032,'#9ea794');
  box(-1.1,2.35,-7.5,32,.16,2,'#75897e');
  box(-1.1,2.24,-6.57,32,.085,.055,'#d1b98d');
  for (let j=-4;j<=4;j++) {
    const x=j*3.35-1.25;
    box(x,1,-7.49,.19,2.58,.19,'#829a88');
    for(let row=0;row<6;row++) box(x,row*.36-.33,-7.385,.195,.014,.02,'#647d70');
    box(x,1.52,-7.38,.205,.17,.021,'#d09962');
    box(x+.82,2.16,-6.8,1.22,.038,.11,'#e4ceb1');
    box(x+.82,2.13,-6.8,1.14,.02,.06,'#ffe1ab');
    box(x-.06,2.06,-7.49,.56,.12,.24,'#688a7f');
  }
  // A stationary, partly occluded local train.
  box(-6.75,.64,-9.75,10.8,1.95,1.35,'#dbcfb1');
  box(-6.75,.235,-9.06,10.78,.22,.028,'#5f9a8e');
  box(-6.75,.083,-9.06,10.78,.042,.028,'#ce805f');
  for(let j=0;j<13;j++) {
    const x=-11.73+j*.82;
    box(x,1.02,-9.057,.66,.58,.04,'#637e7a');
    box(x,1.04,-9.027,.57,.49,.023,j%3===0?'#9fb6af':'#afc3b5');
    box(x+.04,1.14,-9.01,.045,.46,.015,'#75918a');
  }
  // Panelled plaster wall, worn sill and window frame.
  box(0,-.59,-2.55,16,1.90,.23,'#83998a');
  box(0,4.81,-2.55,16,2.62,.23,'#a8b2a0');
  box(-5.75,1.92,-2.55,3.9,3.24,.23,'#b4bb9c');
  box(5.38,1.92,-2.55,4.6,3.24,.23,'#b4bb9c');
  for(let j=-18;j<=18;j++)
    box(j*.34,-.09,-2.424,.009,.85,.012,'#708a79');
  const frame='#659383', trim='#afbf9f';
  for(const x of [-3.8,-1.96,1.43,3.09]) {
    box(x,1.92,-2.48,.081,3.22,.16,frame);
    box(x+.034,1.92,-2.38,.013,3.22,.02,trim);
  }
  for(const y of [.34,2.95,3.50]) {
    box(-.35,y,-2.49,6.95,.085,.18,frame);
    box(-.35,y+.037,-2.386,6.95,.013,.013,trim);
  }
  ledge(-.35,.32,-2.39,7.11,.32);
  // Fine vertical highlights on the vintage panes catch the sunset.
  for(let j=0;j<22;j++){
    const x=-3.73+random()*6.73, y=.46+random()*2.39, h=.035+random()*.17;
    if(Math.abs(x)<1.24 && j%5!==0) continue;
    const w=.002+random()*.004;
    b.quad([x,y,-2.485],[x+w,y,-2.485],[x+w-.012,y-h,-2.485],[x-.012,y-h,-2.485],j%3===0?'#cadaac':'#bdc9aa');
  }
  // An upper wired-glass transom.
  for(let j=0;j<44;j++){
    const x=-3.73+j*.146;
    for (const s of [-1,1]) {
      const a=x+(s===-1?.17:0), end=a+s*.17;
      b.quad([a,3.03,-2.47],[a+.006,3.03,-2.47],[end+.006,3.43,-2.47],[end,3.43,-2.47],'#9db4a2');
    }
  }
  // Platform number and the amber destination panel.
  box(-2.68,1.75,-6.77,1.44,.55,.095,'#4d8172');
  label('13',-2.68,1.76,-6.712,.72,.42,'#fff0c3','#4d8172');
  tube([-3.28,2.3,-6.77],[-3.28,2.01,-6.77],.015,.015,'#8c9b83');
  tube([-2.12,2.3,-6.77],[-2.12,2.01,-6.77],.015,.015,'#8c9b83');
  box(2.2,1.73,-6.9,2.03,.38,.10,'#625c49');
  label('アオバ駅',2.2,1.74,-6.838,1.82,.24,'#fff1c2','#bd7f54');
  // The wooden counter with a scuffed steel nosing.
  box(0,-.19,-.28,10.9,.24,4.6,'#955f41');
  box(0,-.083,-.28,10.88,.049,4.61,'#bf9064');
  box(0,-.122,2.03,10.90,.09,.08,'#8b7660');
  box(0,-.10,2.077,10.90,.019,.022,'#d2b28b');
  for(let j=0;j<64;j++){
    const x=-5.4+random()*10.8,z=-2.38+random()*4.33;
    box(x,-.056,z,.09+random()*.58,.003,.004,j%3===0?'#ce9c6c':'#ae815d',random()*.06);
  }
  // Flat rubber and cloth inspection pad, with fine registration marks and brass tabs.
  surface(0,0,-.051,3.16,2.19,.13,'#736c51');
  surface(0,0,-.045,3.14,2.17,.13,'#b49f78');
  surface(0,0,-.037,3.109,2.134,.111,'#5b7e6f');
  surface(0,0,-.031,3,2.04,.085,'#90a991');
  surface(0,0,-.028,2.988,2.028,.083,'#759884');
  for(const s of [-1,1]) {
    for(let j=0;j<=22;j++) box(-1.32+j*.12,-.023,s*.938,.006,.003,j%5===0?.079:.031,'#b2c4a6');
    for(let j=0;j<13;j++) box(s*1.39,-.023,-.75+j*.12,j%4===0?.073:.027,.003,.006,'#a7b69b');
    for(const r of [-1,1]){
      const x=s*1.355, z=r*.901;
      box(x,-.021,z,.125,.006,.015,'#d2b87a');
      box(x+s*.054,-.021,z-r*.054,.016,.006,.116,'#d2b87a');
    }
  }
  // Baked contact shadow keeps the collectible anchored on the stage.
  disc(.015,-.020,.012,.63,.35,'#6d8c78');
  disc(.015,-.018,.012,.52,.265,'#648370');
  // Adjustable enamel inspection lamp. The spun reflector has a rolled lip and
  // a second inner surface; its opening faces the centre of the worktop.
  const lampX=-2.26, lampZ=-.51;
  disc(lampX,-.052,lampZ,.40,.32,'#9a7854');
  b.ellipsoid(lampX,.018,lampZ,.355,.085,.285,'#5f8876',28,9);
  b.cylinder(lampX,.102,lampZ,.131,.106,.131,22,'#849681');
  const pivot=[lampX,.20,lampZ], elbow=[-2.58,1.22,-.58], neck=[-1.70,1.79,-.61];
  for(const depth of [-.047,.047]) {
    const shift = (p,d) => [p[0]+d,p[1],p[2]+depth];
    tube(shift(pivot,-.039),shift(elbow,-.039),.021,.021,'#b4b096',10);
    tube(shift(pivot,.042),shift(elbow,.042),.020,.020,'#85957d',10);
    tube(shift(elbow,-.036),shift(neck,-.036),.023,.02,'#bcac8a',10);
    tube(shift(elbow,.036),shift(neck,.036),.021,.02,'#849f88',10);
  }
  const springStart=[-2.46,.55,-.427],springEnd=[-2.61,1.18,-.487];
  let prev=springStart;
  for(let j=1;j<=38;j++){
    const t=j/38, a=t*Math.PI*16;
    const p=springStart.map((q,i)=>q+t*(springEnd[i]-q)+(i===0?Math.sin(a)*.022:i===2?Math.cos(a)*.022:0));
    tube(prev,p,.008,.008,'#c0b394',6); prev=p;
  }
  for(const p of [pivot,elbow,neck]) {
    tube([p[0],p[1],p[2]-.092],[p[0],p[1],p[2]+.094],.077,.077,'#80927b',14);
    tube([p[0],p[1],p[2]+.091],[p[0],p[1],p[2]+.108],.031,.031,'#dbbb78',12);
  }
  const lampPoint=t=>[-1.70+t*.40,1.82-t*.64,-.62+t*.15];
  const rings=[[0,.077,'#cfb38e'],[.13,.088,'#819780'],[.20,.125,'#8da591'],[.29,.19,'#a2b19b'],[.43,.277,'#b5bca0'],[.53,.294,'#a7ae91'],[.55,.299,'#d7b685'],[.57,.29,'#edcb91']];
  for(let j=1;j<rings.length;j++)
    tube(lampPoint(rings[j-1][0]),lampPoint(rings[j][0]),rings[j-1][1],rings[j][1],rings[j][2],28,false);
  tube(lampPoint(.50),lampPoint(.57),.235,.277,'#f1d9aa',28,false);
  tube(lampPoint(.497),lampPoint(.508),.235,.235,'#fce1aa',28);
  b.ellipsoid(...lampPoint(.54),.108,.085,.10,'#ffe0a6',18,8);
  box(lampX+.17,.058,lampZ+.12,.055,.042,.089,'#dd9a60');
  // The left corner of the counter acts as a small print station.
  function sheet(x,z,w,d,height,yaw,paper,ink,rows=9) {
    const pt=(a,c)=>[x+a*Math.cos(yaw)+c*Math.sin(yaw),z-a*Math.sin(yaw)+c*Math.cos(yaw)];
    const rect=(a,c,ww,dd,yy,color)=>{const [xx,zz]=pt(a,c);box(xx,yy,zz,ww,.004,dd,color,yaw);};
    box(x,height,z,w,.012,d,paper,yaw);
    rect(-w*.17,-d*.35,w*.44,.022,height+.009,ink);
    rect(.29*w,-d*.35,w*.16,.045,height+.009,ink);
    for(let j=0;j<rows;j++) {
      const c=-d*.22+j*d*.066;
      rect(0,c,w*.81,.005,height+.010,ink);
      rect(-w*.19,c+.016,w*(.13+random()*.17),.007,height+.01,ink);
    }
    for(const t of [-.08,.22]) rect(w*t,d*.035,.004,d*.52,height+.010,ink);
  }
  sheet(-1.85,.61,.69,.88,-.043,.07,'#c3b398','#8d9076');
  sheet(-1.81,.66,.69,.86,-.022,.19,'#ded2b2','#bbb195');
  tube([-2.31,.01,.69],[-2.15,.01,1.20],.022,.022,'#ae7057',12);
  tube([-2.31,.01,.69],[-2.333,.01,.614],.021,0,'#e1c498',12);
  // Telephone on a dark rubber footprint, complete with curled receiver cord.
  const phoneX=2.05,phoneZ=-.43;
  surface(phoneX,phoneZ,-.047,.94,.72,.11,'#aa7c58');
  surface(phoneX,phoneZ,-.042,.88,.67,.105,'#5b6551');
  box(phoneX,.032,phoneZ,.79,.14,.58,'#779b8d');
  box(phoneX,.12,phoneZ-.067,.75,.13,.43,'#8eada0');
  box(phoneX,.166,phoneZ-.11,.76,.085,.33,'#98b5a8');
  for(let j=0;j<4;j++) for(let k=0;k<3;k++){
    box(phoneX+(k-1)*.078,.112,phoneZ+.112+j*.035,.056,.029,.026,j===3&&k===2?'#e6946b':'#dedac1');
  }
  box(phoneX,.192,phoneZ-.008,.22,.018,.092,'#65897b');
  box(phoneX,.202,phoneZ-.008,.17,.006,.054,'#c8cfac');
  for(const s of [-1,1]) {
    b.ellipsoid(phoneX+s*.32,.223,phoneZ-.13,.14,.113,.151,'#648d80',20,9);
    b.ellipsoid(phoneX+s*.307,.269,phoneZ-.13,.144,.095,.124,'#729b8f',20,9);
    tube([phoneX+s*.29,.286,phoneZ-.13],[phoneX+s*.16,.326,phoneZ-.14],.082,.06,'#7ca494',14);
  }
  tube([phoneX-.168,.327,phoneZ-.14],[phoneX+.168,.327,phoneZ-.14],.063,.063,'#80a79a',14);
  let cord=[phoneX-.37,.223,phoneZ-.16];
  for(let j=1;j<=64;j++) {
    const t=j/64, a=t*12*Math.PI;
    const x=phoneX-.395-.19*Math.sin(Math.PI*t)+Math.sin(a)*.023;
    const p=[x,.24*(1-t)-.03+.022*Math.cos(a),phoneZ-.16+t*.47];
    tube(cord,p,.009,.009,'#687e69',6); cord=p;
  }
  // A pothos cutting in a hand-thrown pot. Individual creased leaves emerge
  // from curved stems; every profile ends in a taper with a light midrib.
  function potPlant(x,z,y,size) {
    const loc=(u,v,w)=>[x+u*size,y+v*size,z+w*size];
    tube(loc(0,0,0),loc(0,.032,0),.21*size,.228*size,'#ac7455',26);
    tube(loc(0,.035,0),loc(0,.34,0),.164*size,.221*size,'#c88a68',28);
    tube(loc(0,.318,0),loc(0,.369,0),.236*size,.235*size,'#dfaa7c',28);
    tube(loc(0,.366,0),loc(0,.369,0),.21*size,.21*size,'#655740',24);
    const greens=['#7c9b65','#6c9b70','#94ae6d','#629172','#83a879','#94b77c'];
    for(let j=0;j<16;j++) {
      const a=j*2.39996+random()*.12, length=.19+random()*.28, height=.40+random()*.42;
      const dir=[Math.cos(a),0,Math.sin(a)], side=[-dir[2],0,dir[0]];
      const local=(along,lift,across=0)=>loc(dir[0]*along+side[0]*across,lift,dir[2]*along+side[2]*across);
      const mid=local(length*.30,(height+.36)*.50), start=local(length*.72,height);
      tube(loc(0,.32,0),mid,.0075*size,.0065*size,'#738a53',6);
      tube(mid,start,.0065*size,.004*size,'#8b9a63',6);
      const leafSize=.15+random()*.12;
      const spine=[start,local(length*.72+leafSize*.30,height+.035),local(length*.72+leafSize*.68,height-.005),local(length*.72+leafSize,height-.14)];
      const left=[start,local(length*.72+leafSize*.20,height+.012,-leafSize*.39),local(length*.72+leafSize*.58,height-.018,-leafSize*.31),spine[3]];
      const right=[start,local(length*.72+leafSize*.20,height+.012,leafSize*.39),local(length*.72+leafSize*.58,height-.018,leafSize*.31),spine[3]];
      const tone=greens[j%greens.length];
      for(let k=0;k<3;k++){b.quad(spine[k],spine[k+1],left[k+1],left[k],tone);b.quad(right[k],right[k+1],spine[k+1],spine[k],tone);}
      tube(spine[0],spine[2],.006*size,.002*size,'#bac38b',5,false);
    }
  }
  potPlant(1.78,-1.51,-.051,.95);
  potPlant(-1.36,-2.28,.38,.62);
  // Afternoon sun on pots of miniature flowers at the far end of the platform.
  for(let k=0;k<2;k++) {
    const x=3+k*.76,z=-6.81;
    tube([x,-.33,z],[x,.09,z],.27,.34,'#bb906f',14);
    b.ellipsoid(x,.26,z,.38,.23,.28,'#7f9f7a',14,7);
    for(let j=0;j<14;j++) {
      const a=random()*Math.PI*2,r=Math.sqrt(random())*.30;
      b.ellipsoid(x+r*Math.cos(a),.36+random()*.07,z+r*Math.sin(a),.047,.035,.047,j%3?'#e9a998':'#f0c391',9,5);
    }
  }
  // A rubber hanko on its open ink box beside a small off-white claim ticket.
  surface(1.77,.65,-.051,.34,.265,.055,'#946e53');
  surface(1.77,.65,-.035,.30,.23,.045,'#8c7159');
  surface(1.77,.65,-.023,.26,.188,.034,'#c06453');
  b.cylinder(2.03,.035,.55,.09,.092,.17,18,'#8c6549');
  b.cylinder(2.03,.126,.55,.076,.075,.04,18,'#d5af73');
  b.ellipsoid(2.03,.22,.55,.078,.11,.076,'#ad8161',16,8);
  sheet(2.07,.93,.51,.32,-.037,-.16,'#e4d3ae','#bda486',4);
  // Tiered mail sorter, paper tags and a little physical wear on its face plates.
  const rackX=3.05, rackZ=-1.50;
  box(rackX,.74,rackZ-.29,1.39,1.56,.07,'#809481');
  for(const s of [-1,1]) box(rackX+s*.67,.71,rackZ,.061,1.55,.58,'#afae8e');
  for(let j=0;j<5;j++) {
    const y=.04+j*.335;
    ledge(rackX,y,rackZ,1.35,.59);
    if (j<4) {
      const pile=j%2===0?.22:.10;
      box(rackX-.10,y+pile/2+.045,rackZ-.025,1.02,pile,.41,'#d6c5a3',.027);
      for(let k=1;k<5;k++) box(rackX-.10,y+.048+k*.175*pile,rackZ+.185,1.01,.006,.008,'#adab8f');
      box(rackX+.46,y+.006,rackZ+.319,.21,.084,.014,'#e4c68e');
    }
  }
  box(3.87,1.25,-2.39,.72,1.34,.07,'#d6b37c');
  box(3.87,1.26,-2.344,.63,1.21,.025,'#799988');
  label('遺失物',3.87,1.57,-2.322,.5,.14,'#f0dec1','#799988');
  label('取扱所',3.87,1.32,-2.322,.5,.14,'#f0dec1','#799988');
  // A stack of tied archive ledgers and their linen binding strips.
  for(let j=0;j<4;j++) {
    const x=-3.13+(j%2)*.038,y=.013+j*.137;
    box(x,y,-1.69,.89,.126,.62,j%2===0?'#a88460':'#81a28e',.01*j);
    box(x,y,-1.372,.875,.084,.015,'#cec7a4');
    box(x-.36,y,-1.355,.029,.145,.022,'#a99f7d');
    box(x+.36,y,-1.355,.029,.145,.022,'#a99f7d');
  }
  // A brass grille protects a small amber courtesy light.
  box(-3.85,2.14,-2.25,.38,.57,.18,'#83987f');
  b.ellipsoid(-3.85,2.14,-2.12,.115,.17,.085,'#dda45e',16,8);
  for(let j=0;j<5;j++) box(-3.85,2.02+j*.059,-2.035,.19,.012,.014,'#c5a875');
  tube([-4.13,2.44,-2.32],[-4.13,-.04,-2.32],.023,.023,'#b2b597');
}
