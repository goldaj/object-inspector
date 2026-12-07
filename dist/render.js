// Small retained-mode renderer for the inspection counter. Coordinates are in metres.
const TAU = Math.PI * 2;
const ORIGIN = [0, 0, 0];
const WHITE = [1, 1, 1];
const colors = new Map();
function rgb(value) {
  if (Array.isArray(value)) return value;
  if (colors.has(value)) return colors.get(value);
  let hex = String(value || '#ffffff').replace('#', '');
  if (hex.length === 3) hex = hex.split('').map(c => c+c).join('');
  const n = parseInt(hex, 16);
  const result = [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
  colors.set(value, result);
  return result;
}
const dot = (a,b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const sub = (a,b) => [a[0]-b[0],a[1]-b[1],a[2]-b[2]];
function unit(v) {
  const d = Math.hypot(...v) || 1;
  return [v[0]/d,v[1]/d,v[2]/d];
}
function view(eye,target) {
  const z = unit(sub(eye,target));
  const x = unit(cross(Math.abs(z[1])>0.999 ? [0,0,1] : [0,1,0],z));
  const y = cross(z,x);
  return [x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0, -dot(x,eye),-dot(y,eye),-dot(z,eye),1];
}
function projection(degrees,aspect) {
  const near=.035, far=100, f=1/Math.tan(degrees*Math.PI/360);
  return [f/aspect,0,0,0, 0,f,0,0, 0,0,(far+near)/(near-far),-1, 0,0,2*near*far/(near-far),0];
}
function multiply(a,b) {
  const c = new Float32Array(16);
  for(let i=0;i<4;i++) for(let j=0;j<4;j++)
    c[i*4+j]=a[j]*b[i*4]+a[4+j]*b[i*4+1]+a[8+j]*b[i*4+2]+a[12+j]*b[i*4+3];
  return c;
}
function transform(instance) {
  const [x,y,z] = instance.position || ORIGIN;
  const scale = instance.scale ?? 1;
  const [sx,sy,sz] = typeof scale==='number' ? [scale,scale,scale] : scale;
  const a=instance.yaw||0,p=instance.pitch||0;
  const c=Math.cos(a),s=Math.sin(a),cp=Math.cos(p),sp=Math.sin(p);
  // Yaw about the display stand, pitch about the object's local horizontal axis.
  return {model:[c*sx,0,-s*sx,0,s*sp*sy,cp*sy,c*sp*sy,0,s*cp*sz,-sp*sz,c*cp*sz,0,x,y,z,1],
    normal:[c/sx,0,-s/sx,s*sp/sy,cp/sy,c*sp/sy,s*cp/sz,-sp/sz,c*cp/sz]};
}
function turn(x,y,z,a,ox,oy,oz) {
  const c=Math.cos(a),s=Math.sin(a);
  return [ox+x*c+z*s,oy+y,oz-x*s+z*c];
}

export class MeshBuilder {
  constructor(renderer) { this.renderer=renderer; this.vertices=[]; this.signs=[]; }
  write(p,n,c,uv=[0,0]) { this.vertices.push(...p,...n,...c,...uv); }
  tri(p1,p2,p3,color) {
    const n=unit(cross(sub(p2,p1),sub(p3,p1))),c=rgb(color);
    this.write(p1,n,c);this.write(p2,n,c);this.write(p3,n,c);
  }
  quad(p1,p2,p3,p4,color) {
    this.tri(p1,p2,p3,color); this.tri(p1,p3,p4,color);
  }
  box(x,y,z,w,h,d,color,yaw=0) {
    const v=[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]]
      .map(([a,b,c])=>turn(a*w/2,b*h/2,c*d/2,yaw,x,y,z));
    for(const ids of [[0,1,2,3],[5,4,7,6],[1,5,6,2],[4,0,3,7],[3,2,6,7],[4,5,1,0]])
      this.quad(...ids.map(i=>v[i]),color);
  }
  cylinder(x,y,z,rBottom,rTop,height,sides=16,color='#fff',yaw=0) {
    sides=Math.max(3,sides|0);
    const lo=y-height/2,hi=y+height/2,c=rgb(color);
    const radial=(a,r,h)=>[x+Math.sin(a)*r,h,z+Math.cos(a)*r];
    const slope=(rBottom-rTop)/Math.max(.00001,height);
    for(let i=0;i<sides;i++) {
      const a=yaw+TAU*i/sides,b=yaw+TAU*(i+1)/sides;
      const ba=radial(a,rBottom,lo),bb=radial(b,rBottom,lo),ta=radial(a,rTop,hi),tb=radial(b,rTop,hi);
      if(rTop>0) this.tri([x,hi,z],ta,tb,color);
      if(rBottom>0) this.tri([x,lo,z],bb,ba,color);
      if(sides<10) {this.quad(ba,bb,tb,ta,color);continue;}
      const na=unit([Math.sin(a),slope,Math.cos(a)]),nb=unit([Math.sin(b),slope,Math.cos(b)]);
      this.write(ba,na,c);this.write(bb,nb,c);this.write(tb,nb,c);
      this.write(ba,na,c);this.write(tb,nb,c);this.write(ta,na,c);
    }
  }
  ellipsoid(x,y,z,rx,ry,rz,color,segments=22,rings=14) {
    const c=rgb(color);
    segments=Math.max(3,segments|0);rings=Math.max(2,rings|0);
    const rows=[];
    for(let i=0;i<=rings;i++) {
      const phi=Math.PI*i/rings,sp=Math.sin(phi),cp=Math.cos(phi),row=[];
      for(let j=0;j<=segments;j++) {
        const th=TAU*j/segments;
        const dx=sp*Math.sin(th),dy=cp,dz=sp*Math.cos(th);
        row.push([[x+dx*rx,y+dy*ry,z+dz*rz],unit([dx/(rx||.001),dy/(ry||.001),dz/(rz||.001)])]);
      }
      rows.push(row);
    }
    for(let i=0;i<rings;i++) for(let j=0;j<segments;j++){
      const a=rows[i][j],b=rows[i+1][j],d=rows[i][j+1],e=rows[i+1][j+1];
      if(i!==0){ this.write(...a,c);this.write(...e,c);this.write(...d,c); }
      if(i!==rings-1){ this.write(...a,c);this.write(...b,c);this.write(...e,c); }
    }
  }
  label(text,x,y,z,width,height,foreground='#fff',background='transparent',yaw=0) {
    const p=(u,v)=>turn((u-.5)*width,(.5-v)*height,0,yaw,x,y,z);
    const n=[Math.sin(yaw),0,Math.cos(yaw)],data=[];
    for(const uv of [[0,1],[1,1],[1,0],[0,1],[1,0],[0,0]]) data.push(...p(...uv),...n,...WHITE,...uv);
    this.signs.push({text:String(text),width,height,foreground,background,data:new Float32Array(data)});
  }
  finish() {
    const mesh = new Mesh(this.renderer,new Float32Array(this.vertices),this.signs);
    this.vertices=[]; this.signs=[];
    return mesh;
  }
}
function upload(gl,data) {
  const b=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
  return b;
}
export function createSignCanvas(sign,pixelsPerUnit=Infinity) {
  // POT dimensions support filtered mipmaps on WebGL 1, including iOS.
  const ratio=Math.max(.025,Math.min(50,Math.abs(sign.width/sign.height)));
  const canvas=document.createElement('canvas');
  const pot=n=>Math.min(1024,Math.max(32,2**Math.ceil(Math.log2(n))));
  canvas.width=pot(Math.min(144*Math.sqrt(ratio)*1.8,sign.width*pixelsPerUnit));
  canvas.height=pot(canvas.width/ratio);
  const ctx=canvas.getContext('2d');
  if(sign.background && sign.background!=='transparent') {
    ctx.fillStyle=sign.background;ctx.fillRect(0,0,canvas.width,canvas.height);
  }
  // Draw in undistorted physical coordinates, even when the backing POT ratio differs.
  const actualW=canvas.height*ratio;
  ctx.scale(canvas.width/actualW,1);
  ctx.fillStyle=sign.foreground||'#fff';ctx.textAlign='center';ctx.textBaseline='middle';
  const lines=sign.text.split('\n');
  const font=sz=>'700 '+sz+'px "Arial Narrow", "Noto Sans JP", system-ui, sans-serif';
  let size=(canvas.height*.83)/lines.length;
  ctx.font=font(size);
  const maxWidth=Math.max(1,...lines.map(t=>ctx.measureText(t).width));
  size*=Math.min(1,actualW*.94/maxWidth);
  ctx.font=font(size);
  lines.forEach((line,i)=>ctx.fillText(line,actualW/2,canvas.height/2+(i-(lines.length-1)/2)*size*1.08));
  return canvas;
}
function rasterSign(gl,sign) {
  const canvas=createSignCanvas(sign);
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,canvas);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.generateMipmap(gl.TEXTURE_2D);
  return t;
}
class Mesh {
  constructor(r,data,signs) {
    this.renderer=r;this.data=data;this.signs=signs;this.count=data.length/11;
    r.meshes.add(this);this.upload();
  }
  upload() {
    const gl=this.renderer.gl;this.buffer=upload(gl,this.data);
    for(const sign of this.signs) {sign.buffer=upload(gl,sign.data);sign.texture=rasterSign(gl,sign);}
  }
  dispose() {
    if(!this.renderer.meshes.delete(this)) return;
    const gl=this.renderer.gl;gl.deleteBuffer(this.buffer);
    for(const sign of this.signs) {gl.deleteBuffer(sign.buffer);gl.deleteTexture(sign.texture);}
    this.signs=[];this.data=null;this.count=0;
  }
}
const vertexSource=`
attribute vec3 aPos,aNormal,aColor;
attribute vec2 aUv;
uniform mat4 uVp,uModel;
uniform mat3 uNormal;
varying vec3 vWorld,vNormal,vColor;
varying vec2 vUv;
void main(){
 vec4 world=uModel*vec4(aPos,1.);
 vWorld=world.xyz;vNormal=uNormal*aNormal;vColor=aColor;vUv=aUv;gl_Position=uVp*world;
}`;
const fragmentSource=`
precision mediump float;
varying vec3 vWorld,vNormal,vColor;
varying vec2 vUv;
uniform vec3 uEye;
uniform float uAmbient;
uniform bool uSign;
uniform sampler2D uTexture;
void main(){
 vec3 v=normalize(uEye-vWorld),n=normalize(vNormal);
 if(dot(v,n)<0.) n=-n;
 vec3 albedo=vColor;
 float alpha=1.;
 if(uSign){
   vec4 decal=texture2D(uTexture,vUv);
   if(decal.a<.075) discard;
   albedo=decal.rgb;alpha=decal.a;
 }
 vec3 key=normalize(vec3(-.58,.85,.68)), fill=normalize(vec3(.83,.52,-.56));
 float d=max(0.,dot(n,key));
 float hemi=.5+.5*n.y;
 float rim=max(0.,dot(n,fill));
 float sheen=pow(max(0.,dot(n,normalize(key+v))),36.);
 float fres=pow(1.-max(0.,dot(n,v)),3.);
 vec3 light=vec3(.48,.49,.48)*uAmbient+hemi*vec3(.11,.11,.10)
     +d*vec3(.60,.52,.42)+rim*vec3(.12,.19,.18);
 vec3 outColor=albedo*light + sheen*vec3(.075,.069,.059) + fres*rim*vec3(.02,.05,.052);
 if(uSign) outColor=mix(outColor,albedo,.22);
 float fog=smoothstep(7.,37.,length(uEye-vWorld));
 gl_FragColor=vec4(mix(outColor,vec3(.467,.557,.537),fog*.67),alpha);
}`;
function program(gl) {
  function compile(type,source) {
    const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  const vert=compile(gl.VERTEX_SHADER,vertexSource),frag=compile(gl.FRAGMENT_SHADER,fragmentSource);
  const p=gl.createProgram();gl.attachShader(p,vert);gl.attachShader(p,frag);gl.linkProgram(p);
  gl.deleteShader(vert);gl.deleteShader(frag);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  return p;
}
export class Renderer {
  constructor(canvas) {
    this.canvas=canvas;
    const settings={alpha:false,depth:true,stencil:false,antialias:true,premultipliedAlpha:false};
    this.gl=canvas.getContext('webgl',settings)||canvas.getContext('experimental-webgl',settings);
    if(!this.gl) throw new Error('WebGL indisponible');
    this.meshes=new Set();this.lost=false;this.init();
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true;});
    canvas.addEventListener('webglcontextrestored',()=>{
      this.init();for(const m of this.meshes)m.upload();this.lost=false;
    });
  }
  init() {
    const gl=this.gl;
    this.program=program(gl);gl.useProgram(this.program);
    this.a={};this.u={};
    for(const k of ['Pos','Normal','Color','Uv']) this.a[k]=gl.getAttribLocation(this.program,'a'+k);
    for(const k of ['Vp','Model','Normal','Eye','Ambient','Sign','Texture']) this.u[k]=gl.getUniformLocation(this.program,'u'+k);
    gl.clearColor(.467,.557,.537,1);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
    gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    for(const index of Object.values(this.a))gl.enableVertexAttribArray(index);
    gl.uniform1i(this.u.Texture,0);
    // Some WebGL implementations require a complete texture even in the untextured branch.
    this.whiteTexture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this.whiteTexture);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
  }
  mesh() {return new MeshBuilder(this);}
  bind(buffer) {
    const g=this.gl;g.bindBuffer(g.ARRAY_BUFFER,buffer);
    g.vertexAttribPointer(this.a.Pos,3,g.FLOAT,false,44,0);
    g.vertexAttribPointer(this.a.Normal,3,g.FLOAT,false,44,12);
    g.vertexAttribPointer(this.a.Color,3,g.FLOAT,false,44,24);
    g.vertexAttribPointer(this.a.Uv,2,g.FLOAT,false,44,36);
  }
  pose(p) {
    this.gl.uniformMatrix4fv(this.u.Model,false,p.model);
    this.gl.uniformMatrix3fv(this.u.Normal,false,p.normal);
  }
  frame(camera,instances) {
    if(this.lost)return;
    const gl=this.gl,cv=this.canvas;
    const w=Math.max(1,cv.clientWidth),h=Math.max(1,cv.clientHeight);
    const ratio=Math.min(window.devicePixelRatio||1,1.8,Math.sqrt(2200000/(w*h)));
    const rw=Math.max(1,Math.round(w*ratio)),rh=Math.max(1,Math.round(h*ratio));
    if(cv.width!==rw||cv.height!==rh){cv.width=rw;cv.height=rh;}
    gl.viewport(0,0,rw,rh);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(this.program);
    this.width=w;this.height=h;
    const lens=projection(camera.fov||35,camera.aspect||(w/h));
    if(camera.pan){lens[8]-=2*camera.pan.x/w;lens[9]+=2*camera.pan.y/h;}
    this.vp=multiply(lens,view(camera.eye,camera.target));
    gl.uniformMatrix4fv(this.u.Vp,false,this.vp);gl.uniform3fv(this.u.Eye,camera.eye);
    gl.uniform1f(this.u.Ambient,Number.isFinite(camera.ambient)?camera.ambient:1);
    gl.disable(gl.BLEND);gl.uniform1i(this.u.Sign,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.whiteTexture);
    const signs=[];
    for(const item of instances) {
      if(!item?.mesh) continue;
      const m=item.mesh,p=transform(item);
      if(m.count) {this.pose(p);this.bind(m.buffer);gl.drawArrays(gl.TRIANGLES,0,m.count);}
      if(m.signs.length) signs.push([p,m.signs]);
    }
    if(!signs.length) return;
    gl.enable(gl.BLEND);gl.uniform1i(this.u.Sign,1);
    gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(-1,-1);
    for(const [p,list] of signs){
      this.pose(p);
      for(const s of list){this.bind(s.buffer);gl.bindTexture(gl.TEXTURE_2D,s.texture);gl.drawArrays(gl.TRIANGLES,0,6);}
    }
    gl.disable(gl.POLYGON_OFFSET_FILL);gl.disable(gl.BLEND);
  }
  project(point) {
    if(!this.vp)return null;
    const m=this.vp,[x,y,z]=point;
    const w=m[3]*x+m[7]*y+m[11]*z+m[15];
    if(w<=0)return null;
    return {x:((m[0]*x+m[4]*y+m[8]*z+m[12])/w+1)*this.width/2,
      y:(1-(m[1]*x+m[5]*y+m[9]*z+m[13])/w)*this.height/2};
  }
}
