import {tube,blob,arc,turned,disk,plate,polygon} from './new-objects.js';
const PI=Math.PI, TAU=2*PI;
const bronze='#bf985c', gold='#ddbc7e', ebony='#343c39',bone='#f0dfbc',brown='#825e45',iron='#838a7e',black='#333b3b',silver='#bdc1ae';
const face=[0,0,1], rear=[0,0,-1], right=[1,0,0];
const feat=(point,normal,a,b)=>({point,normal,words:[a,b]});
const tag=(b,t,x,y,z,w,h,c=ebony,rev=false)=>b.label(t,x,y,z,w,h,c,'transparent',rev?PI:0);
const rod=(b,p,q,r,c,n=12)=>tube(b,[p,q],r,c,n);
const ball=(b,p,r,c)=>blob(b,...p,r,r,r,c,16,8);
function screw(b,x,y,z,r=.022,rev=false,col=iron,angle=.52){
  const s=rev?-1:1;
  blob(b,x,y,z,r,r,r*.39,col,16,7);
  const dx=r*.63*Math.cos(angle),dy=r*.63*Math.sin(angle);
  rod(b,[x-dx,y-dy,z+s*r*.39],[x+dx,y+dy,z+s*r*.39],r*.105,'#50564f',5);
}
function sideRivet(b,x,y,z,r=.030){blob(b,x,y,z,r*.32,r,r,gold,14,7);}
function oval(b,x,y,z,rx,ry,c){
  const pts=Array.from({length:32},(_,j)=>[x+rx*Math.cos(j*TAU/32),y+ry*Math.sin(j*TAU/32),z]);
  polygon(b,pts,c);
}
function sideArc(b,x,y,z,ry,rz,s,e,r,c,steps=30){
  tube(b,Array.from({length:steps+1},(_,i)=>[x,y+ry*Math.sin(s+(e-s)*i/steps),z+rz*Math.cos(s+(e-s)*i/steps)]),r,c,6);
}
function glass(b,x,y,z,r,c0,c1){
  turned(b,x,y,[[r,z,'#737d71'],[r*.945,z+.025,black],[r*.849,z+.043,c0],[r*.63,z+.05,c1],[r*.40,z+.064,c0],[0,z+.071,c1]],36);
  arc(b,x,y,z+.059,r*.67,r*.67,.57*PI,.91*PI,.009,'#a6bbaf',12);
  blob(b,x-r*.23,y+r*.29,z+.07,.029,.011,.005,'#bacac2',10,5);
}
function dial(b,x,y,z,r,cap){
  turned(b,x,y,[[r*.9,z-.055,ebony],[r,z-.025,bronze],[r,z+.045,'#b9a77d'],[r*.91,z+.068,'#e0cca0'],[r*.80,z+.076,cap],[0,z+.077,cap]],32);
  for(let j=0;j<26;j++){
    const a=j*TAU/26;rod(b,[x+r*Math.cos(a),y+r*Math.sin(a),z-.009],[x+r*Math.cos(a),y+r*Math.sin(a),z+.039],.0047,'#8b7d5d',4);
  }
}
function yzBox(b,x,y,z,w,h,d,c){b.box(x,y,z,w,h,d,c);}
function radio(b,v) {
  // Two-tone bakelite case, plated face surround, and woven loudspeaker cloth.
  const umber='#805c49', ivory='#e7cc98', front=.335, back=-.343;
  plate(b,0,.866,0,2.02,1.45,.610,.140,umber,'#7c5a48');
  plate(b,0,.865,.272,1.962,1.393,.087,.110,'#b49266','#996f48');
  plate(b,0,.865,.317,1.902,1.339,.049,.095,'#dfbc81','#f0d4a3');
  plate(b,0,.867,-.285,1.944,1.351,.080,.117,'#937054','#705943');
  for(const sx of [-1,1])for(const sz of [-1,1])blob(b,sx*.72,.122,sz*.153,.135,.074,.100,'#5b5548',14,7);
  // Cream tuning glass over two calibrated frequency bands.
  plate(b,0,1.321,front+.020,1.689,.284,.051,.045,'#988668','#725f48');
  plate(b,0,1.322,.389,1.614,.218,.032,.024,'#425e59','#d1c49b');
  for(let i=0;i<43;i++){
    const x=-.758+i*.0356,h=i%5===0?.048:.022;
    b.box(x,1.319+h/2,.408,.006,h,.006,i%5===0?'#e3d7b0':'#c7c9ac');
  }
  for(let j=0;j<6;j++)tag(b,['54','67','78','96','114','145'][j],-.683+j*.273,1.378,.412,.111,.044,'#eee4be');
  tag(b,'AM    ·    FM   /   AOBA TRANSISTOR',-.150,1.252,.411,.818,.041,'#c9cfad');
  b.box(0,1.315,.416,.014,.10,.007,gold);
  const needle=v[2]?.078:-.078;b.box(needle,1.322,.422,.016,.156,.008,'#de8463');
  const gx=-.347,gy=.812;
  plate(b,gx,gy,.354,1.022,.688,.049,.09,'#796c54','#a1845e');
  plate(b,gx,gy,.385,.953,.616,.036,.061,'#8b795e','#b7a078');
  for(let j=0;j<22;j++)b.box(-.793+j*.042,gy,.405,.006,.514,.004,'#a6926e');
  for(let j=0;j<12;j++)b.box(gx,.548+j*.048,.405,.865,.006,.004,'#72674e');
  if(v[0])for(let i=0;i<10;i++)plate(b,-.76+i*.092,gy,.423,.032,.529,.021,.014,ivory);
  else for(let i=0;i<6;i++)plate(b,gx,.57+i*.096,.423,.873,.028,.021,.012,ivory);
  // Twin alternate controls with stamped labels and their own knurled rims.
  for(const [y,r,txt]of [[.982,.12,'ACCORD'],[.665,.128,'VOLUME']]){
    dial(b,.492,y,.374,r,'#96794e');tag(b,txt,.722,y,.345,.217,.042,'#786548');
    if(txt==='VOLUME'){
      const a=v[3]?.70:0,dx=Math.sin(a)*.076,dy=Math.cos(a)*.076;
      rod(b,[.492-dx,y-dy,.457],[.492+dx,y+dy,.457],.009,bone,6);
    }else rod(b,[.467,y+.058,.456],[.502,y-.046,.456],.008,bone);
  }
  tag(b,'HINODE',.330,.386,.348,.504,.108,'#67583e');
  b.box(.73,.363,.354,.045,.048,.013,'#a3664d');
  b.box(.380+(v[7]?.075:0),.332,.357,v[7]?.715:.560,.010,.008,'#a27d48');
  // Leather strap stitched around a formed steel carrying frame.
  const path=[[-.786,1.507,-.012],[-.786,1.708,-.012],[-.724,1.828,-.012],[-.598,1.887,-.012],[.572,1.887,-.012],[.721,1.829,-.012],[.782,1.715,-.012],[.782,1.509,-.012]];
  tube(b,path,.049,'#997d55',10);
  plate(b,0,1.886,-.003,1.212,.121,.125,.05,'#956b4d','#6b5946');
  for(let j=0;j<17;j++){
    const x=-.528+j*.066;if(j===(v[4]?6:5))continue;
    rod(b,[x-.019,1.927,.064],[x+.019,1.927,.064],.005,'#e0b98a',5);
  }
  for(const x of [-.198,.198])screw(b,x,1.875,.066,.025,false,'#d1b180');
  // Rear grille and speaker apertures leave a single interrupted top slot around a pin.
  plate(b,0,.862,back,1.751,1.120,.038,.070,'#8b6c52','#715742');
  for(const sx of [-1,1])for(const yy of [.37,1.348])screw(b,sx*.857,yy,-.337,.03,true);
  for(let i=0;i<4;i++){
    const y=1.115+i*.068;
    if(i===2){
      const x=v[5]?.188:.039;
      plate(b,(-.64+x-.059)/2,y,-.367,x-.059+.64,.031,.016,.014,'#584d3a');
      plate(b,(.65+x+.059)/2,y,-.367,.65-x-.059,.031,.016,.014,'#584d3a');
    }else plate(b,0,y,-.367,1.29,.032,.017,.014,'#584d3a');
  }
  screw(b,.115,1.304,-.373,.022,true,gold);
  plate(b,-.237,.75,-.378,.885,.456,.044,.054,'#aa8865','#594f3e');
  plate(b,-.237,.75,-.406,.804,.38,.022,.044,'#a5815d');
  for(let i=0;i<4;i++)b.box(-.235,.682+i*.034,-.421,.418,.011,.007,'#c09972');
  const s=v[1]?-1:1;
  polygon(b,[[-.326,.805,-.430],[-.234,.805+s*.092,-.430],[-.142,.805,-.430]],'#674e3b');
  // Side panel stitching crosses or skirts a brass washer; visible from the narrow end.
  b.box(1.008,.854,0,.022,.530,.297,'#87694d');
  sideRivet(b,1.024,.855,0,.058);
  const seam=v[6]?[[1.047,.675,0],[1.047,.789,0],[1.047,.822,.069],[1.047,.89,.069],[1.047,.919,0],[1.047,1.047,0]]:[[1.047,.675,0],[1.047,1.047,0]];
  tube(b,seam,.008,'#d1a875',6);
  const by=.507, wx=.523;
  screw(b,wx,by,-.372,.036,true,gold);
  const branch=v[8]?wx+.066:wx-.093;
  tube(b,[[.251,by-.044,-.377],[.354,by+.013,-.377],[wx,by+.021,-.377],[.673,by+.026,-.377]],.007,'#5e5645',5);
  tube(b,[[branch,by+.019,-.380],[branch+.034,by+.073,-.380],[branch+.070,by+.107,-.380]],.0075,'#615340',5);
  for(const x of [-.63,.69])b.cylinder(x,1.60,.112,.072,.072,.090,18,'#af8b59');
  rod(b,[.729,1.583,-.159],[.884,1.824,-.228],.024,iron,10);
  rod(b,[.884,1.824,-.228],[.975,1.961,-.264],.014,silver,9);ball(b,[.979,1.967,-.266],.020,silver);
}
// Transform a key legend from a vertical decal into the inclined key plane.
function tiltedText(b,t,x,y,z,w,h,color,angle) {
  const n=b.signs?.length;
  tag(b,t,x,y,z,w,h,color);
  if(n===undefined || b.signs.length===n)return;
  const data=b.signs[n].data,cs=Math.cos(angle),sn=Math.sin(angle);
  for(let i=0;i<data.length;i+=11){
    const dy=data[i+1]-y,dz=data[i+2]-z;
    data[i+1]=y+dy*cs-dz*sn;data[i+2]=z+dy*sn+dz*cs;
    data[i+4]=-sn;data[i+5]=cs;
  }
}
function typewriter(b,v) {
  const shell='#658683',shadow='#4b6867',lip='#96aba0', roller='#434947', paper='#eee2c3';
  const frontZ=.766;
  // Cast body with a sloping keyboard well and gently crowned projecting front lip.
  const outline=[[-.627,.151],[.710,.151],[.754,.232],[.738,.311],[.389,.469],[-.018,.754],[-.219,.800],[-.599,.741],[-.667,.600]];
  for(const x of [-.900,.900]){
    polygon(b,outline.map(([z,y])=>[x,y,z]),shell);
  }
  for(let i=0;i<outline.length;i++){
    const [z,y]=outline[i],[z2,y2]=outline[(i+1)%outline.length];
    b.quad([-.9,y,z],[.9,y,z],[.9,y2,z2],[-.9,y2,z2],i===1?lip:shell);
  }
  plate(b,0,.175,.041,1.941,.198,1.408,.069,shadow,'#4c635f');
  plate(b,0,.223,frontZ,1.881,.163,.075,.043,shell,lip);
  for(const x of [-.783,.783])for(const z of [-.52,.541])blob(b,x,.087,z,.105,.067,.105,'#4c524c',14,7);
  // A recessed black key basket and the arched side cheeks are sculpted independently.
  b.quad([-.796,.323,.696],[.796,.323,.696],[.796,.718,-.026],[-.796,.718,-.026],'#363f3e');
  for(const x of [-.858,.858])tube(b,[[x,.323,.683],[x,.461,.429],[x,.662,.056],[x,.763,-.112]],[.065,.084,.087,.087],shell,12);
  const keys=['1234567890','QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];
  for(let row=0;row<4;row++) {
    const n=keys[row].length,pitch=.143, z=.030+row*.151,y=.748-row*.084;
    for(let j=0;j<n;j++){
      const x=(j-(n-1)/2)*pitch+.015;
      const pts=[];
      for(let i=0;i<16;i++){
        const th=i*TAU/16;
        pts.push([x+.060*Math.cos(th),y+.044*Math.sin(th),z-.043*Math.sin(th)]);
      }
      rod(b,[x,y-.083,z-.019],[x,y-.007,z+.003],.014,'#a6a99b',7);
      tube(b,[...pts,pts[0]],.0074,silver,6);polygon(b,pts,'#484f4b');
      tiltedText(b,keys[row][j],x,y+.005,z+.006,.072,.087,bone,-.80);
    }
  }
  // A broad shift key retains part of its original chrome rim.
  const sx=-.712,sy=.510,sz=.483,tilt=.81;
  const keyPoint=(th,offset=0)=>[sx+.087*Math.cos(th),sy+.074*Math.sin(th)*Math.cos(tilt)+.707*offset,sz-.074*Math.sin(th)*Math.sin(tilt)+.707*offset];
  polygon(b,Array.from({length:26},(_,i)=>keyPoint(i*TAU/26)),ebony);
  const gapCenter=v[6]?0:PI;
  tube(b,Array.from({length:31},(_,i)=>keyPoint(gapCenter+.42+i*(TAU-.84)/30,.005)),.009, silver,6);
  tiltedText(b,'⇧',sx,sy+.006,sz+.008,.085,.078,bone,-tilt);
  for(const x of [-.425,.425])rod(b,[x,.29,.539],[x,.332,.658],.033,iron,9);
  if(v[0])for(const s of [-1,1])plate(b,s*.251,.340,.676,.427,.066,.110,.026,ebony);
  else plate(b,0,.340,.676,.934,.066,.110,.026,ebony);
  // Ribbon is stretched between two spoked spools above the typebar fan.
  for(const s of [-1,1]){
    const x=s*.506, z=-.270;
    b.cylinder(x,.782,z,.237,.237,.111,32,'#3e4542');
    b.cylinder(x,.845,z,.241,.241,.025,32,'#899087');
    b.cylinder(x,.861,z,.191,.190,.013,32,'#424b48');
    for(let j=0;j<5;j++){
      const th=j*TAU/5;
      rod(b,[x,.875,z],[x+.177*Math.cos(th),.875,z+.177*Math.sin(th)],.013,silver,6);
    }
    b.cylinder(x,.875,z,.035,.035,.030,18,bronze);
  }
  b.box(0,.799,-.286,.955,.054,.024,'#4b4645');
  for(let i=0;i<21;i++){
    const th=-.85+i*.085;
    rod(b,[.28*Math.sin(th),.735+.16*Math.cos(th),-.055],[.06*Math.sin(th),.957,-.305],.0059,iron,5);
  }
  for(const x of [-.759,.759]) {
    tube(b,[[x,.711,-.528],[x,.785,-.503],[x,.898,-.452],[x,.994,-.429]],[.094,.091,.067,.066],shadow,12);
    b.box(x,.766,-.510,.174,.089,.180,lip);
  }
  rod(b,[-.825,.999,-.427],[.825,.999,-.427],.115,roller,30);
  for(const x of [-.849,.849])rod(b,[x-.050,.999,-.427],[x+.05,.999,-.427],.13,iron,22);
  // Thick platen knobs and a narrow lacquered index in the right hub.
  for(const x of [-.955,.955]){
    rod(b,[x-.057,.999,-.427],[x+.057,.999,-.427],.149,ebony,30);
    for(let j=0;j<26;j++){
      const th=j*TAU/26, yy=.999+.147*Math.sin(th),zz=-.427+.147*Math.cos(th);
      rod(b,[x-.053,yy,zz],[x+.053,yy,zz],.0057,'#869084',5);
    }
  }
  const notchA=v[8]?PI*.25+.12:PI*.25;
  const rayA=PI*.25;
  for(const th of [rayA-.24,rayA,rayA+.24]){
    rod(b,[1.015,.999+.104*Math.sin(th),-.427+.104*Math.cos(th)],[1.015,.999+.140*Math.sin(th),-.427+.140*Math.cos(th)],.0048,gold,4);
  }
  rod(b,[1.020,.999+.027*Math.sin(notchA),-.427+.027*Math.cos(notchA)],[1.020,.999+.091*Math.sin(notchA),-.427+.091*Math.cos(notchA)],.0068,'#ebbd84',6);
  // The page follows the platen and bends gently toward the back at its top.
  const paperRows=[[.961,-.319],[1.120,-.339],[1.370,-.416],[1.680,-.487],[1.795,-.520]];
  for(let j=1;j<paperRows.length;j++){
    const [y1,z1]=paperRows[j-1],[y2,z2]=paperRows[j];b.quad([-.470,y1,z1],[.476,y1,z1],[.476,y2,z2],[-.470,y2,z2],paper);
    b.quad([-.470,y1,z1-.005],[-.470,y2,z2-.005],[.476,y2,z2-.005],[.476,y1,z1-.005],'#e1d4b7');
  }
  for(const [i,txt] of ['Hana,','Le train arrive à huit heures.','Garde-moi une place','près de la fenêtre.'].entries()){
    const y=1.625-i*.095,z=-.487+(1.680-y)*.229;
    tag(b,txt,-.021,y,z+.012,.794,.063,'#786f5e');
  }
  // Platen release and return lever terminate outside the left side.
  const ly=v[2]?1.076:1.231;
  tube(b,[[-.796,1.025,-.506],[-.926,1.102,-.468],[-1.038,1.121,-.327],[-1.074,1.143,-.196],[-1.074,ly,-.092]],.022,'#afb4a7',9);
  blob(b,-1.074,ly,-.092,.056,.034,.049,'#6d7166',14,7);
  // Carriage paper support and spring retainers with a folding steel foot.
  rod(b,[-.622,1.233,-.513],[.640,1.233,-.513],.019,iron,9);
  for(const x of [-.286,.290])tube(b,[[x,.95,-.558],[x,1.077,-.589],[x,1.344,-.524],[x,1.575,-.481]],.018,'#9da295',7);
  const pos=v[1]?.552:.465;
  tube(b,[[pos,1.161,-.526],[pos,1.232,-.534],[pos-.025,1.275,-.531]],.026,'#a3906f',8);
  plate(b,0,.543,-.652,1.560,.302,.036,.039,'#6b8380','#58706c');
  for(let j=0;j<7;j++)plate(b,-.533+j*.146,.531,-.674,.082,.028,.014,.013,'#485c56');
  screw(b,-.606,.585,-.680,.030,true,bronze);screw(b,.607,.585,-.680,.029,true,bronze);
  // Registered notch just below the left screw; on one production run the jig was offset.
  const xx=v[5]?-.533:-.606;
  polygon(b,[[xx-.025,.496,-.685],[xx+.025,.496,-.685],[xx,.549,-.685]],'#d5b480');
  // A steel batten on the rear left shoulder was locally polished across its retaining screw.
  plate(b,-.593,.771,-.582,.438,.085,.044,.027,'#9aa397');
  screw(b,-.721,.770,-.609,.025,true,'#bfb49d');
  rod(b,[v[7]?-.778:-.678,.751,-.612],[-.403,.751,-.612],.006,'#dfd1aa',5);
  plate(b,.593,.233,.808,.379,.102,.018,.017,'#beab80');
  tag(b,'AOBA',.605,.243,.824,.208,.054,'#565d50');
  b.box(.574,.205,.825,.008,.037,.006,'#877855');
  screw(b,v[3]?.636:.512,.208,.824,.015,false,'#806e4b');
  // Alignment of the cover’s centerline and its nearest paper-scale tooth.
  rod(b,[-.594,.951,-.307],[.581,.951,-.307],.017,'#b5b7a4',8);
  const xxIndex=v[4]?.385:.350;
  for(let j=0;j<17;j++){const x=-.56+j*.07; b.box(x,.977,-.302,.006,.026,.007,gold);}
  polygon(b,[[xxIndex-.033,.920,-.263],[xxIndex+.033,.920,-.263],[xxIndex,.963,-.263]],'#d89569');
}
function musicbox(b,v) {
  const wood='#8d604c',edge='#684b42',border='#be885f',felt='#527975',pearl='#e6d4ad';
  // The open lid is framed in layers of cherry, black lacquer and pale holly inlay.
  plate(b,0,.420,0,1.775,.709,1.078,.073,wood,edge);
  plate(b,0,.121,0,1.846,.121,1.11,.04,'#785743','#7b5744');
  plate(b,0,.739,0,1.826,.090,1.11,.041,border,'#926647');
  for(const x of [-.715,.715])for(const z of [-.409,.409])blob(b,x,.080,z,.105,.075,.090,'#805a45',16,7);
  b.box(0,.797,0,1.65,.034,.912,'#71634a');
  b.box(0,.819,.012,1.501,.032,.810,'#ae9164');
  for(let j=0;j<7;j++){
    const y=.218+j*.067;
    const knots=Array.from({length:15},(_,i)=>{const x=-.791+i*.113;return [x,y+.007*Math.sin(3*x+j*.9)+.004*Math.cos(12*x+j),.544];});
    tube(b,knots,.0029,j%2?'#a97658':'#ac7d5c',4);
  }
  plate(b,0,1.314,-.482,1.802,1.096,.131,.087,edge,'#6e5144');
  plate(b,0,1.312,-.406,1.708,1.008,.038,.055,border,'#b18762');
  plate(b,0,1.307,-.380,1.597,.906,.037,.044,'#ad906b');
  plate(b,0,1.307,-.352,1.532,.842,.029,.033,felt,'#bda171');
  // Botanical marquetry and individual pearl blossoms around the lid escutcheon.
  for(const s of [-1,1]) {
    const stem=[[s*.632,1.019,-.327],[s*.542,1.085,-.324],[s*.471,1.163,-.322],[s*.430,1.274,-.321],[s*.377,1.339,-.319]];
    tube(b,stem,.0082,'#d3b783',7);
    for(const [x,y] of [[.539,1.088],[.466,1.162],[.426,1.27]]){
      polygon(b,[[s*x,y,-.317],[s*(x+.071),y+.088,-.317],[s*(x+.089),y+.085,-.317],[s*(x+.066),y+.034,-.317]],'#b0b798');
      polygon(b,[[s*x,y,-.316],[s*(x-.041),y+.071,-.316],[s*(x-.076),y+.083,-.316],[s*(x-.061),y+.023,-.316]],'#dfc79f');
    }
    for(let j=0;j<5;j++){const a=j*TAU/5;blob(b,s*.369+.042*Math.cos(a),1.364+.041*Math.sin(a),-.316,.041,.040,.007,pearl,12,6);}
    blob(b,s*.369,1.364,-.309,.024,.024,.009,gold,12,6);
  }
  const starX=v[0]?.102:0;
  polygon(b,Array.from({length:10},(_,i)=>{const a=PI/2+i*PI/5,r=i%2?.052:.108;return [starX+r*Math.cos(a),1.551+r*Math.sin(a),-.319];}),pearl);
  b.box(0,1.712,-.320,.011,.063,.009,gold);
  tag(b,'SERENADE',0,1.23,-.321,.607,.085,pearl);
  plate(b,0,1.360,-.550,1.563,.818,.015,.050,'#805d4c','#795740');
  for(const sx of [-1,1])for(const sy of [-1,1]) {
    const x=sx*.712,y=1.359+sy*.346;
    tube(b,[[x-sx*.133,y,-.563],[x-sx*.027,y,-.563],[x,y-sy*.025,-.563],[x,y-sy*.115,-.563]],.0086,'#b58f65',7);
    blob(b,x-sx*.041,y-sy*.041,-.565,.013,.013,.008,'#bca071',10,5);
  }
  tag(b,'A O B A',0,1.331,-.566,.374,.049,'#ab8b62',true);
  // The rear cover carries two distinct hinge leaves and all their pin heads.
  for(const sx of [-1,1]) {
    const x=sx*.493;
    plate(b,x,.856,-.570,.315,.183,.032,v[3]?.008:.068,brass(),'#8f7450');
    plate(b,x,.708,-.570,.318,.107,.034,.022,bronze);
    rod(b,[x-.175,.783,-.593],[x+.175,.783,-.593],.038,bronze,12);
    for(const p of [-1,1])screw(b,x+p*.104,.893,-.595,.021,true,'#c6ac7d',.68);
  }
  function brass(){return '#bc9b64';}
  // Pinned brass cylinder, cheeks, arbor, governor, and alternating comb tines.
  rod(b,[-.622,.937,-.106],[.628,.937,-.106],.028,iron,12);
  rod(b,[-.430,.937,-.106],[.415,.937,-.106],.112,'#ae8b55',32);
  for(const x of [-.439,.426]){
    rod(b,[x-.018,.937,-.106],[x+.018,.937,-.106],.128,bronze,24);
    b.box(x,.870,-.105,.076,.097,.210,'#8a714e');
  }
  for(let i=0;i<17;i++)for(let j=0;j<4;j++) {
    const t=.28+(j+(i%4)*.171)*.60,x=-.397+i*.048;
    const c=Math.cos(t),s=Math.sin(t);
    rod(b,[x,.937+.108*s,-.106+.108*c],[x,.937+.127*s,-.106+.127*c],.0065,gold,5);
  }
  for(let i=0;i<19;i++) {
    const x=-.432+i*.0475,len=.218+(19-i)*.0035, base=.31, end=base-len;
    // The repaired fifth tongue sits toward or away from the raised guide beside it.
    const dx=i===4?(v[8]?.022:-.022):0;
    const y=.865;
    b.quad([x-.015,y,base],[x+.015,y,base],[x+.011+dx,y+.027,end],[x-.011+dx,y+.027,end],'#d2c7a3');
    b.quad([x-.015,y-.010,base],[x-.015,y,base],[x-.011+dx,y+.027,end],[x-.011+dx,y+.012,end],'#8a8774');
  }
  const combX=-.242;
  b.box(combX+.027,.878,.104,.006,.042,.072,'#b78c51');
  b.box(0,.882,.291,.973,.044,.102,'#b0aa8d');
  for(const x of [-.359,0,.359]){b.cylinder(x,.911,.288,.026,.026,.015,14,iron);b.box(x,.920,.288,.029,.001,.004,'#676f62');}
  b.box(0,.838,.395,1.031,.019,.030,'#a88e62');
  const contactZ=v[2]?.300:.353;
  tube(b,[[.542,.858,.139],[.547,.878,.215],[.554,.897,contactZ],[.590,.891,contactZ]],.012,'#d4bc8e',7);
  for(let j=0;j<3;j++){
    const x=.529+j*.039;
    rod(b,[x-.013,.936,-.105],[x+.013,.936,-.105],.081-j*.012,iron,15);
  }
  rod(b,[.624,.852,-.102],[.624,.998,-.101],.015,'#766e59',8);
  b.box(.624,1.006,-.104,.196,.012,.047,'#ab9f7d',.24);
  // Escutcheon hoop and keyhole are both actual solid units on the long front face.
  const gap=v[4]?-PI/2:PI/2;
  plate(b,0,.465,.554,.265,.321,.028,.103,'#a18050','#997951');
  arc(b,0,.465,.581,.108,.132,gap+.31,gap+TAU-.31,.009,gold,32);
  disk(b,0,.492,.584,.032,'#594e3e',20);
  polygon(b,[[-.008,.482,.585],[-.024,.425,.585],[.023,.425,.585],[.009,.482,.585]],'#594e3e');
  // Side-winding handle rotates in a turned brass rose, flanked by a carved groove.
  rod(b,[.863,.459,.026],[.955,.459,.026],.089,bronze,20);
  rod(b,[.947,.459,.026],[1.022,.459,.026],.032,gold,12);
  rod(b,[1.006,.459,.026],[1.006,.634,-.022],.026,bronze,10);
  rod(b,[.996,.633,-.022],[1.106,.633,-.022],.021,bronze,9);
  if(v[1])blob(b,1.088,.633,-.022,.083,.043,.047,brown,18,9);
  else blob(b,1.088,.633,-.022,.060,.060,.060,brown,18,9);
  const passing=v[5]?1:-1;
  tube(b,[[.896,.452,.290],[.896,.452,.208],[.896,.459+passing*.100,.087],[.896,.459+passing*.108,-.056],[.896,.472,-.207]],.0084,'#c2986b',6);
  // Hairline repair crossing a back pin, and a separate lid thread terminating at an inlay.
  screw(b,-.373,.392,-.548,.031,true,'#c4a378');
  const forkX=v[6]?-.441:-.299;
  tube(b,[[-.143,.352,-.555],[-.257,.386,-.555],[-.371,.399,-.555],[-.548,.422,-.555]],.0065,'#5f4b40',5);
  tube(b,[[forkX,.390,-.559],[forkX-.054,.349,-.559],[forkX-.093,.338,-.559]],.006,'#6c4e40',5);
  blob(b,.590,1.495,-.319,.023,.023,.009,pearl,12,6);
  rod(b,[.318,1.478,-.317],[v[7]?.662:.540,1.478,-.317],.0067,gold,6);
}
function binoculars(b,v) {
  const enamel='#ba8d81',pearl='#dec7af',shade='#9c726b', brass='#c3a16a', yc=.586;
  // Two turned optical barrels, nacre staves, cut brass galleries and blued glass.
  for(const s of [-1,1]){
    const cx=s*.468;
    turned(b,cx,yc,[[0,-.539,ebony],[.243,-.539,'#65594f'],[.264,-.513,bronze],[.274,-.455,'#866c4e'],[.249,-.415,brass],[.252,-.346,'#b39970'],[.287,-.296,brass],[.318,-.213,shade],[.365,.146,enamel],[.398,.309,shade],[.423,.319,brass],[.439,.371,'#d2af79'],[.446,.429,'#ac905f'],[.423,.471,gold],[.385,.474,'#766c54'],[.363,.447,ebony]],40);
    for(let j=0;j<12;j++){
      const a=j*TAU/12,w=.213;
      const P=(r,t,z)=>[cx+r*Math.cos(t),yc+r*Math.sin(t),z];
      b.quad(P(.315,a-w,-.211),P(.315,a+w,-.211),P(.399,a+w,.298),P(.399,a-w,.298),j%3===0?'#d6b6a3':j%3===1?'#dabdaf':'#c99f93');
      rod(b,P(.316,a-w,-.195),P(.399,a-w,.287),.0048,'#b89b79',5);
    }
    for(const [r,z,c] of [[.320,-.201,brass],[.392,.251,bronze],[.435,.385,brass]])arc(b,cx,yc,z,r,r,0,TAU,.009,c,40);
    glass(b,cx,yc,.401,.364,'#36565d','#4b6a70');
    for(let k=0;k<12;k++){
      const a=k*TAU/12,inside=.412;
      const f=(rr,t)=>[cx+rr*Math.cos(t),yc+rr*Math.sin(t),.478];
      tube(b,[f(inside,a-.049),f(.405,a),f(inside,a+.049)],.0037,'#b09365',4);
    }
    // Rear ocular has a hollow rubber cup and a much smaller violet lens.
    turned(b,cx,yc,[[.239,-.484,'#645e54'],[.269,-.548,'#796a57'],[.259,-.587,bronze],[.213,-.593,black],[.184,-.558,'#4e595c'],[.167,-.547,'#545b67'],[0,-.553,'#536572']],32);
    arc(b,cx,yc,-.556,.105,.105,.08*PI,.54*PI,.007,'#96abac',12);
    for(let i=0;i<10;i++){
      const th=i*TAU/10,r=.418;
      const x=cx+r*Math.cos(th),y=yc+r*Math.sin(th);
      rod(b,[x,y,.463],[x+(x-cx)*.020,y+(y-yc)*.020,.463],.007,'#a78c5c',5);
    }
  }
  // Fixed lower feet let the binoculars rest naturally without changing their optical axis.
  for(const x of [-.468,.468])blob(b,x,.161,.207,.119,.037,.181,'#92794f',14,7);
  // Front and rear bridge plates fold at different pivot screws.
  const rise=v[2]?.021:.138;
  tube(b,[[-.282,.777,.310],[-.153,.78,.310],[0,.720+rise,.310],[.153,.780,.310],[.282,.777,.310]],.033,brass,10);
  tube(b,[[-.268,.739,-.278],[-.126,.776,-.278],[.126,.776,-.278],[.268,.739,-.278]],.034,brass,10);
  for(const x of [-.26,.26]){screw(b,x,.778,.336,.032,false,gold);screw(b,x,.748,-.308,.028,true,gold);}
  rod(b,[0,.739,-.315],[0,.739,.324],.034,bronze,10);
  rod(b,[0,.739,-.013],[0,.739,.129],.122,ebony,27);
  for(let i=0;i<24;i++){
    const a=i*TAU/24;
    rod(b,[.120*Math.cos(a),.739+.120*Math.sin(a),-.012],[.120*Math.cos(a),.739+.120*Math.sin(a),.128],.0055,'#7c7e73',5);
  }
  const gap=v[0]?.036:.004;
  for(const z of [.057-gap/2-.007,.057+gap/2+.007])arc(b,0,.739,z,.124,.124,0,TAU,.0085,brass,32);
  // A gap in the left ocular rim faces toward or away from the bridge.
  const left=-.468, ga=v[1]?PI:0;
  arc(b,left,yc,-.599,.238,.238,ga+.26,ga+TAU-.26,.011,gold,36);
  // A second collimation witness mark on the other eye cup.
  const rx=.468,markerTheta=2.26;
  const pt=(r,t,z)=>[rx+r*Math.cos(t),yc+r*Math.sin(t),z];
  for(const [dt,len] of [[-.23,.036],[0,.055],[.23,.036]])
    rod(b,pt(.198,markerTheta+dt,-.599),pt(.198+len,markerTheta+dt,-.599),.0052,bone,5);
  const offset=v[4]?.120:0;ball(b,pt(.178,markerTheta+offset,-.581),.012,'#ddb47e');
  // Control lug and folding lorgnette handle, fluted rosewood with a pin and brass binding.
  rod(b,[.757,.772,-.045],[.963,.884,-.045],.039,brass,10);
  rod(b,[.950,.873,-.044],[1.002,1.035,-.044],.046,brass,12);
  const gx=1.017;
  b.cylinder(gx,1.147,-.045,.060,.095,.229,20,'#9b7155');
  b.cylinder(gx,1.370,-.045,.095,.070,.224,20,'#a87a5b');
  b.cylinder(gx,1.513,-.045,.070,.082,.063,20,brass);
  blob(b,gx,1.552,-.045,.082,.051,.082,'#c7ab7a',18,8);
  b.cylinder(gx,1.033,-.045,.071,.070,.064,18,bronze);
  for(let i=0;i<9;i++){
    const a=i*TAU/9;
    tube(b,[[gx+.069*Math.cos(a),1.084,-.045+.069*Math.sin(a)],[gx+.093*Math.cos(a),1.260,-.045+.093*Math.sin(a)],[gx+.078*Math.cos(a),1.414,-.045+.078*Math.sin(a)]],.0036,'#c0926d',5);
  }
  blob(b,gx,1.354,.046,.023,.023,.009,gold,12,6);
  b.cylinder(gx,v[6]?1.312:1.398,-.045,.091,.090,.021,20,bronze);
  screw(b,.954,.880,.005,.038,false,bronze,v[3]?PI/4:0);
  // A shallow varnish scratch either meets the edge of the pearl stave or falls short.
  const sc=-.468,start=3.196;
  const outlinePos=(t,z)=>[sc+.383*Math.cos(t),yc+.383*Math.sin(t),z];
  tube(b,[outlinePos(start,.231),outlinePos(3.301,.175),outlinePos(v[5]?3.571:3.374,.095)],.0075,'#8f7261',6);
  // Reverse bridge has a pair of pointed chevrons. They face or turn away from one another.
  plate(b,0,.777,-.311,.270,.088,.030,.021,'#a78c62');
  for(const s of [-1,1]){
    const orient=v[7]?-s:s,cx=s*.074;
    tube(b,[[cx+.023*orient,.799,-.336],[cx-.016*orient,.777,-.336],[cx+.023*orient,.755,-.336]],.0082,bone,6);
  }
  // Hinged cap locking dot and engraved arc; cut stops before or runs past dot.
  const cx=.468,at=-.985,rr=.242;
  ball(b,[cx+rr*Math.cos(at),yc+rr*Math.sin(at),-.603],.015,gold);
  arc(b,cx,yc,-.603,.225,.225,-1.72,at+(v[8]?.17:-.15),.007,bone,19);
}
export const cabinetA={
  radio:{
    title:'La radio de voyage',build:radio,
    features:[
      feat([-.347,.812,.433],face,'les barrettes de la grille sont horizontales','les barrettes de la grille sont verticales'),
      feat([-.234,.805,-.430],rear,'la languette triangulaire du compartiment à piles pointe vers le haut','la languette triangulaire du compartiment à piles pointe vers le bas'),
      feat([0,1.319,.423],face,'l’aiguille corail du cadran est à gauche du grand trait doré','l’aiguille corail du cadran est à droite du grand trait doré'),
      feat([.492,.665,.458],face,'le trait du bouton de volume est vertical','le trait du bouton de volume est oblique'),
      feat([-.175,1.918,.065],face,'la couture de la poignée s’interrompt à l’aplomb du premier rivet','la couture de la poignée s’interrompt entre ses deux rivets'),
      feat([.115,1.251,-.376],rear,'vue de dos, la coupure de la fente d’aération est à droite de la petite vis dorée','vue de dos, la coupure de la fente d’aération est à gauche de la petite vis dorée'),
      feat([1.046,.855,.028],right,'la couture du petit panneau traverse la rondelle','la couture du petit panneau contourne la rondelle'),
      feat([.718,.338,.358],face,'le filet sous la marque s’arrête avant le petit carré de cuivre','le filet sous la marque passe sous le petit carré de cuivre'),
      feat([.526,.529,-.379],rear,'en suivant la rayure depuis le centre du dos, elle se divise avant la vis','en suivant la rayure depuis le centre du dos, elle se divise après la vis')
    ],
    letters:['J’ai retrouvé l’émission du matin juste à temps pour la devinette. Pour une fois, j’avais la réponse.','Je transportais la radio à la cuisine pour le match. En mon absence, ma mère a déjà commenté toute la première mi-temps.','J’ai réglé le poste sur la station que mon père écoutait. Le présentateur a changé, mais le carillon est le même.','Demain je pourrai de nouveau faire sécher mon linge en écoutant les recettes. Aujourd’hui, j’ai suivi les instructions de mémoire et oublié le riz.']
  },
  typewriter:{
    title:'La machine à écrire',build:typewriter,
    features:[
      feat([0,.344,.723],face,'la barre d’espace est d’un seul tenant','la barre d’espace est fendue au milieu'),
      feat([.480,1.237,-.534],rear,'la patte de retenue mord sur le bord du feuillet','il reste un jour entre la patte de retenue et le bord du feuillet'),
      feat([-1.071,1.153,-.117],face,'la poignée du levier de chariot se relève à son extrémité','la poignée du levier de chariot redescend à son extrémité'),
      feat([.574,.208,.828],face,'le petit rivet de la plaque AOBA est à gauche de son trait vertical','le petit rivet de la plaque AOBA est à droite de son trait vertical'),
      feat([.367,.954,-.262],face,'la pointe cuivrée sous la feuille est alignée avec une graduation','la pointe cuivrée sous la feuille tombe entre deux graduations'),
      feat([-.590,.551,-.685],rear,'le cran triangulaire du dos est à l’aplomb de la vis de gauche','le cran triangulaire du dos est décalé de la vis de gauche'),
      feat([-.709,.516,.489],[0,.7071,.7071],'le cerclage de la touche majuscule est ouvert du côté gauche','le cerclage de la touche majuscule est ouvert du côté droit'),
      feat([-.713,.752,-.612],rear,'la trace polie sur la patte métallique arrière s’arrête avant la vis','la trace polie sur la patte métallique arrière se prolonge sous la vis'),
      feat([1.020,1.073,-.350],right,'sur la molette droite du rouleau, le repère intérieur prolonge la graduation centrale','sur la molette droite du rouleau, le repère intérieur vise le premier intervalle après la graduation centrale')
    ],
    letters:['J’ai repris la lettre là où elle s’arrêtait. Ma sœur va deviner où commence la seconde journée, j’ai changé le ruban.','Je tape les menus de la cantine le dimanche. Cette semaine, la cuisinière a exigé des majuscules pour sa brioche.','Je voulais taper un poème de trois lignes. Ma fille a ajouté son prénom sur la quatrième et je crois que c’est mieux.','Mon petit-fils a découvert la sonnette en bout de ligne. Depuis, il connaît une façon très longue d’écrire son prénom.']
  },
  musicbox:{
    title:'La boîte à musique',build:musicbox,
    features:[
      feat([.041,1.550,-.318],face,'l’étoile du couvercle est alignée avec le filet vertical du cadre','l’étoile du couvercle est décalée du filet vertical du cadre'),
      feat([1.106,.633,-.022],right,'le bouton de manivelle en bois est rond','le bouton de manivelle en bois est allongé'),
      feat([.554,.901,.299],[0,.70,.7141],'le ressort à droite du peigne dépasse la barrette métallique','le ressort à droite du peigne s’arrête sur la barrette métallique'),
      feat([-.493,.910,-.588],rear,'les deux pattes supérieures de charnière ont des coins arrondis','les deux pattes supérieures de charnière ont des coins presque carrés'),
      feat([0,.470,.583],face,'le filet ovale autour de la serrure est ouvert en haut','le filet ovale autour de la serrure est ouvert en bas'),
      feat([.898,.459,.109],right,'la rainure du flanc contourne le moyeu de manivelle par le bas','la rainure du flanc contourne le moyeu de manivelle par le haut'),
      feat([-.374,.392,-.557],rear,'depuis le centre du dos, la fissure se partage avant la goupille','depuis le centre du dos, la fissure se partage après la goupille'),
      feat([.590,1.479,-.316],face,'le filet d’or à droite du décor s’arrête avant le point de nacre','le filet d’or à droite du décor passe sous le point de nacre'),
      feat([-.240,.892,.078],[0,.80,.60],'la lame réparée du peigne s’écarte du petit guide en laiton','la lame réparée du peigne s’incline vers le petit guide en laiton')
    ],
    letters:['En rouvrant le couvercle, j’ai enfin retrouvé la note que je cherchais. Je chantais trop haut depuis trois jours.','J’ai joué la berceuse à mon neveu. Il s’est endormi sur la dernière note et moi, sur l’avant-dernière.','Mon père avait caché un billet de spectacle sous le mécanisme. Je m’en souviens chaque fois que je tourne la manivelle.','Je la poserai près de la fenêtre dimanche. Notre voisine prétend que son chat reconnaît la mélodie et j’aimerais beaucoup le rencontrer.']
  },
  binoculars:{
    title:'Les jumelles de théâtre',build:binoculars,
    features:[
      feat([0,.855,.056],[0,.80,.60],'les deux bagues en laiton de la molette centrale se touchent','un mince jour sépare les deux bagues de la molette centrale'),
      feat([-.468,.587,-.594],rear,'l’ouverture du cerclage d’oculaire regarde vers le pont central','l’ouverture du cerclage d’oculaire regarde vers le bord extérieur'),
      feat([0,.798,.342],face,'le pont des objectifs dessine un petit sommet au milieu','le pont des objectifs dessine un petit creux au milieu'),
      feat([.954,.880,.019],face,'la fente de la vis à la base du manche est horizontale','la fente de la vis à la base du manche est oblique'),
      feat([.337,.745,-.598],rear,'le point doré de l’oculaire prolonge la graduation la plus longue','le point doré de l’oculaire vise l’intervalle à côté de la graduation la plus longue'),
      feat([-.831,.485,.133],[-.950,-.24,.1987],'la rayure du fût nacré s’arrête avant le filet de séparation','la rayure du fût nacré franchit le filet de séparation'),
      feat([1.017,1.355,.050],face,'la ligature du manche passe au-dessus de sa goupille','la ligature du manche passe au-dessous de sa goupille'),
      feat([0,.777,-.336],rear,'les deux chevrons du pont arrière se font face','les deux chevrons du pont arrière se tournent le dos'),
      feat([.597,.395,-.607],rear,'l’arc gravé sur le bord de l’oculaire s’arrête avant le plot doré','l’arc gravé sur le bord de l’oculaire se prolonge au-delà du plot doré')
    ],
    letters:['J’ai pu reconnaître ma nièce au deuxième rang des violons. Elle avait promis de rester sérieuse et elle m’a fait un clin d’œil.','Je les ai passées à la dame du fauteuil voisin. Elle a repéré la couture du costume de scène qu’elle avait fabriqué il y a trente ans.','J’arrivais tout juste pour le lever de rideau. Je me suis assis à l’envers dans ma précipitation, mais les jumelles vont très bien.','Mon fils voulait voir de près la lune peinte au fond du décor. Il en a dessiné les ficelles et tout.']
  }
};
