// CPU triangle renderer for browsers without WebGL. The station backdrop is a
// photograph; every foreground vertex, engraving and label comes from the live model.
import {MeshBuilder,createSignCanvas} from './render.js';

const BASE_ELEVATION = 9.5*Math.PI/180;
const normalise = (x,y,z) => {
  const inv=1/(Math.hypot(x,y,z)||1);
  return [x*inv,y*inv,z*inv];
};
const keyLight=normalise(-.58,.85,.68),fillLight=normalise(.83,.52,-.56);
const clampByte = value => Math.min(255,Math.max(0,value+.5))|0;

// Consecutive triangles share corners. Weld identical position + normal + colour
// tuples once per specimen so the interactive path shades each corner only once.
function indexMesh(values) {
  const input=Float32Array.from(values),words=new Uint32Array(input.buffer);
  const count=input.length/11,indices=new Uint32Array(count);
  let cap=16;
  while(cap<count*2)cap*=2;
  const buckets=new Uint32Array(cap),source=new Uint32Array(count);
  const vertices=new Float32Array(count*9);
  let used=0,maxR=0,low=Infinity,high=-Infinity;
  const eSin=Math.sin(BASE_ELEVATION),eCos=Math.cos(BASE_ELEVATION);
  for(let i=0;i<count;i++) {
    const base=i*11;
    let h=2166136261;
    for(let j=0;j<9;j++)h=Math.imul(h^words[base+j],16777619);
    let slot=(h^(h>>>16))&(cap-1),index;
    for(;;) {
      const found=buckets[slot];
      if(!found) {
        index=used++;buckets[slot]=index+1;source[index]=base;
        for(let j=0;j<9;j++)vertices[index*9+j]=input[base+j];
        const r=Math.hypot(input[base],input[base+2]),y=input[base+1]*eCos;
        maxR=Math.max(maxR,r);
        low=Math.min(low,y-r*eSin);high=Math.max(high,y+r*eSin);
        break;
      }
      const candidate=found-1,offset=source[candidate];
      let j=0;while(j<9 && words[offset+j]===words[base+j])j++;
      if(j===9){index=candidate;break;}
      slot=(slot+1)&(cap-1);
    }
    indices[i]=index;
  }
  if(!used)throw new Error('Le modèle ne contient aucune surface.');
  return {
    data:vertices.slice(0,used*9),indices,
    screen:new Float32Array(used*6),
    centre:(low+high)*.5/eCos,
    scale:.916/Math.max(.001,maxR,(high-low)*.5)
  };
}

// Canvas produces identical type and alpha masks for both renderers. Mip levels
// keep small labels legible through oblique angles and fractional scales.
function prepareLabel(sign) {
  // Keycaps and tiny serial numbers need only tens of pixels, even under the loupe.
  let canvas=createSignCanvas(sign,800);
  const levels=[];
  while(true) {
    const ctx=canvas.getContext('2d');
    levels.push(ctx.getImageData(0,0,canvas.width,canvas.height));
    if(Math.min(canvas.width,canvas.height)<=4)break;
    const small=document.createElement('canvas');
    small.width=Math.max(1,canvas.width>>1);small.height=Math.max(1,canvas.height>>1);
    small.getContext('2d').drawImage(canvas,0,0,small.width,small.height);canvas=small;
  }
  const xyz=i=>Array.from(sign.data.subarray(i*11,i*11+3));
  return {levels,origin:xyz(5),across:xyz(2),down:xyz(0)};
}

function localToScreen(pose,point) {
  const [x,y,z]=point;
  const rx=x*pose.cosYaw+z*pose.sinYaw,rz=z*pose.cosYaw-x*pose.sinYaw;
  return {
    x:pose.cx+pose.unit*rx,
    y:pose.cy-pose.unit*((y-pose.centre)*pose.cosEl-rz*pose.sinEl),
    depth:y*pose.sinEl+rz*pose.cosEl
  };
}

function transformVertices(mesh,p,rxScale,ryScale) {
  const input=mesh.data,out=mesh.screen;
  const {cosYaw:c,sinYaw:s,cosEl:ce,sinEl:se}=p;
  const half=normalise(keyLight[0],keyLight[1]+se,keyLight[2]+ce);
  const sx=p.unit*rxScale,sy=p.unit*ryScale,ox=p.cx*rxScale,oy=(p.cy+p.unit*p.centre*ce)*ryScale;
  for(let i=0,k=0;i<input.length;i+=9,k+=6) {
    const x=input[i],y=input[i+1],z=input[i+2];
    const zz=z*c-x*s;
    out[k]=ox+sx*(x*c+z*s);out[k+1]=oy-sy*(y*ce-zz*se);out[k+2]=y*se+zz*ce;
    let nx=input[i+3]*c+input[i+5]*s,ny=input[i+4],nz=input[i+5]*c-input[i+3]*s;
    let facing=ny*se+nz*ce;
    if(facing<0){nx=-nx;ny=-ny;nz=-nz;facing=-facing;}
    const d=Math.max(0,nx*keyLight[0]+ny*keyLight[1]+nz*keyLight[2]);
    const rim=Math.max(0,nx*fillLight[0]+ny*fillLight[1]+nz*fillLight[2]);
    const hemi=(1+ny)*.5;
    const spec=Math.pow(Math.max(0,nx*half[0]+ny*half[1]+nz*half[2]),36);
    const edge=Math.pow(1-Math.min(1,facing),3)*rim;
    out[k+3]=Math.min(255,255*(input[i+6]*(.576+.11*hemi+.60*d+.12*rim)+.075*spec+.020*edge));
    out[k+4]=Math.min(255,255*(input[i+7]*(.588+.11*hemi+.52*d+.19*rim)+.069*spec+.050*edge));
    out[k+5]=Math.min(255,255*(input[i+8]*(.576+.10*hemi+.42*d+.18*rim)+.059*spec+.052*edge));
  }
}

// Orthographic triangles permit exact affine interpolation. Walk only the rows
// and pixels covered by each face; deeply zoomed/offscreen geometry is clipped.
function rasterTriangles(mesh,w,h,pixels,depth) {
  const v=mesh.screen,indices=mesh.indices;
  for(let i=0;i<indices.length;i+=3) {
    let a=indices[i]*6,b=indices[i+1]*6,c=indices[i+2]*6,t;
    if(v[a+1]>v[b+1]) {t=a;a=b;b=t;}
    if(v[b+1]>v[c+1]) {t=b;b=c;c=t;}
    if(v[a+1]>v[b+1]) {t=a;a=b;b=t;}
    const x0=v[a],y0=v[a+1],x1=v[b],y1=v[b+1],x2=v[c],y2=v[c+1];
    const first=Math.max(0,Math.ceil(y0-.5)),end=Math.min(h,Math.ceil(y2-.5));
    if(first>=end||Math.max(x0,x1,x2)<.5||Math.min(x0,x1,x2)>=w-.5)continue;
    const dx1=x1-x0,dy1=y1-y0,dx2=x2-x0,dy2=y2-y0,area=dx1*dy2-dx2*dy1;
    if(Math.abs(area)<.00001)continue;
    const inv=1/area,shortTop=dy1?dx1/dy1:0,shortBottom=y2!==y1?(x2-x1)/(y2-y1):0,long=dx2/dy2;
    const z0=v[a+2],za=v[b+2]-z0,zb=v[c+2]-z0;
    const zx=(za*dy2-zb*dy1)*inv,zy=(dx1*zb-dx2*za)*inv;
    const r0=v[a+3],g0=v[a+4],b0=v[a+5];
    const ra=v[b+3]-r0,rb=v[c+3]-r0,ga=v[b+4]-g0,gb=v[c+4]-g0,ba=v[b+5]-b0,bb=v[c+5]-b0;
    const flat=Math.abs(ra)+Math.abs(rb)+Math.abs(ga)+Math.abs(gb)+Math.abs(ba)+Math.abs(bb)<1.2;
    const solid=0xff000000|(clampByte(b0)<<16)|(clampByte(g0)<<8)|clampByte(r0);
    let dRx=0,dRy=0,dGx=0,dGy=0,dBx=0,dBy=0;
    if(!flat){
      dRx=(ra*dy2-rb*dy1)*inv;dRy=(dx1*rb-dx2*ra)*inv;
      dGx=(ga*dy2-gb*dy1)*inv;dGy=(dx1*gb-dx2*ga)*inv;
      dBx=(ba*dy2-bb*dy1)*inv;dBy=(dx1*bb-dx2*ba)*inv;
    }
    for(let y=first;y<end;y++) {
      const ySample=y+.5,dy=ySample-y0;
      const xLong=x0+dy*long;
      const xShort=ySample<y1?x0+dy*shortTop:x1+(ySample-y1)*shortBottom;
      const left=Math.max(0,Math.ceil(Math.min(xLong,xShort)-.5));
      const right=Math.min(w,Math.ceil(Math.max(xLong,xShort)-.5));
      if(right<=left)continue;
      const dx=left+.5-x0;
      let z=z0+zx*dx+zy*dy,at=y*w+left;
      const limit=at+right-left;
      if(flat){
        for(;at<limit;at++,z+=zx)if(z>=depth[at]){depth[at]=z;pixels[at]=solid;}
      }else{
        let r=r0+dRx*dx+dRy*dy,g=g0+dGx*dx+dGy*dy,blue=b0+dBx*dx+dBy*dy;
        for(;at<limit;at++,z+=zx,r+=dRx,g+=dGx,blue+=dBx)if(z>=depth[at]){
          depth[at]=z;
          pixels[at]=0xff000000|((blue+.5)<<16)|((g+.5)<<8)|((r+.5)|0);
        }
      }
    }
  }
}

function rasterLabel(sign,p,w,h,pixels,depth,sx,sy) {
  const origin=localToScreen(p,sign.origin),u=localToScreen(p,sign.across),v=localToScreen(p,sign.down);
  const ox=origin.x*sx,oy=origin.y*sy,ux=u.x*sx-ox,uy=u.y*sy-oy,vx=v.x*sx-ox,vy=v.y*sy-oy;
  const det=ux*vy-uy*vx;
  if(Math.abs(det)<.2)return;
  const x0=Math.max(0,Math.floor(ox+Math.min(0,ux)+Math.min(0,vx)));
  const x1=Math.min(w,Math.ceil(ox+Math.max(0,ux)+Math.max(0,vx)));
  const y0=Math.max(0,Math.floor(oy+Math.min(0,uy)+Math.min(0,vy)));
  const y1=Math.min(h,Math.ceil(oy+Math.max(0,uy)+Math.max(0,vy)));
  const udx=vy/det,udy=-vx/det,vdx=-uy/det,vdy=ux/det;
  const reduction=Math.max(Math.hypot(udx,udy)*sign.levels[0].width,Math.hypot(vdx,vdy)*sign.levels[0].height);
  const lv=Math.min(sign.levels.length-1,Math.max(0,Math.floor(Math.log2(reduction))));
  const image=sign.levels[lv],rgba=image.data,tw=image.width,th=image.height;
  const zu=u.depth-origin.depth,zv=v.depth-origin.depth;
  for(let y=y0;y<y1;y++) {
    let tu=(x0+.5-ox)*udx+(y+.5-oy)*udy,tv=(x0+.5-ox)*vdx+(y+.5-oy)*vdy;
    for(let x=x0;x<x1;x++,tu+=udx,tv+=vdx) {
      if(tu<0||tu>=1||tv<0||tv>=1)continue;
      const at=y*w+x,z=origin.depth+tu*zu+tv*zv+.00035;
      if(z<depth[at])continue;
      const idx=((Math.floor(tv*th)*tw+Math.floor(tu*tw))*4);
      const a=rgba[idx+3]/255;
      if(a<.055)continue;
      const dst=pixels[at],behind=(dst>>>24)*(1-a)/255,opacity=a+behind;
      const srcWeight=a/opacity,dstWeight=behind/opacity;
      const r=(dst&255)*dstWeight+rgba[idx]*srcWeight,g=(dst>>>8&255)*dstWeight+rgba[idx+1]*srcWeight,b=(dst>>>16&255)*dstWeight+rgba[idx+2]*srcWeight;
      pixels[at]=(clampByte(255*opacity)<<24)|(clampByte(b)<<16)|(clampByte(g)<<8)|clampByte(r);
      if(a>.55)depth[at]=z;
    }
  }
}

export class SoftwareView {
  constructor(canvas,host) {
    this.canvas=canvas;this.host=host;this.ctx=canvas.getContext('2d',{alpha:true});
    if(!this.ctx)throw new Error('Canvas 2D indisponible');
    this.pose=null;this.mesh=null;this.frame=null;this.timer=0;
    this.motionBudget=155000;
  }

  setModel(build) {
    const b=new MeshBuilder(null);
    build(b);
    const mesh=indexMesh(b.vertices);
    mesh.labels=b.signs.map(prepareLabel);
    this.mesh=mesh;this.pose=null;clearTimeout(this.timer);
  }

  draw(yaw,zoom,pan,tilt=0) {
    if(!this.mesh)return;
    const w=this.host.clientWidth,h=this.host.clientHeight;
    if(w<1||h<1)return;
    const last=this.pose;
    if(last && last.yaw===yaw && last.zoom===zoom && last.panX===pan.x && last.panY===pan.y && last.tilt===tilt && last.w===w && last.h===h){
      if(!this.refined && !this.timer && !document.hidden)this.paint(last,true);
      return;
    }
    const base=Math.min(h*.66,w*.88),extent=base*zoom;
    const baseline=h*.711+base*(zoom-1)*.44+pan.y;
    const elevation=Math.atan(Math.tan(BASE_ELEVATION)+tilt/5);
    const pose={
      yaw,zoom,tilt,w,h,panX:pan.x,panY:pan.y,centre:this.mesh.centre,
      cx:w/2+pan.x,cy:baseline-.44*extent,unit:this.mesh.scale*extent/2,
      cosYaw:Math.cos(yaw),sinYaw:Math.sin(yaw),sinEl:Math.sin(elevation),cosEl:Math.cos(elevation)
    };
    this.pose=pose;
    this.host.style.setProperty('--shadow-x',pose.cx+'px');
    this.host.style.setProperty('--shadow-y',(baseline-extent*.022)+'px');
    this.host.style.setProperty('--shadow-w',extent*.52+'px');
    clearTimeout(this.timer);
    const t=performance.now();
    this.paint(pose,false);
    const elapsed=performance.now()-t;
    if(elapsed>46)this.motionBudget=Math.max(56000,this.motionBudget*.84);
    else if(elapsed<15)this.motionBudget=Math.min(180000,this.motionBudget*1.05);
    this.timer=setTimeout(()=>{
      this.timer=0;
      if(this.pose===pose && !document.hidden && this.host.clientWidth===w && this.host.clientHeight===h)this.paint(pose,true);
    },145);
  }

  paint(pose,settled) {
    this.refined=settled;
    const {w,h}=pose;
    const dpr=window.devicePixelRatio||1;
    const ratio=Math.min(settled?Math.max(1.35,Math.min(2,dpr)):1.2,
      Math.sqrt((settled?1000000:this.motionBudget)/(w*h)));
    const rw=Math.max(1,Math.round(w*ratio)),rh=Math.max(1,Math.round(h*ratio));
    if(!this.frame || this.frame.width!==rw || this.frame.height!==rh) {
      this.canvas.width=rw;this.canvas.height=rh;
      this.frame=this.ctx.createImageData(rw,rh);
      this.pixels=new Uint32Array(this.frame.data.buffer);
      this.depth=new Float32Array(rw*rh);
    }
    this.pixels.fill(0);this.depth.fill(-Infinity);
    const sx=rw/w,sy=rh/h;
    transformVertices(this.mesh,pose,sx,sy);
    rasterTriangles(this.mesh,rw,rh,this.pixels,this.depth);
    for(const sign of this.mesh.labels)rasterLabel(sign,pose,rw,rh,this.pixels,this.depth,sx,sy);
    this.ctx.putImageData(this.frame,0,0);
  }

  project(anchor) {
    if(!this.pose)return {x:0,y:0,visible:false};
    const p=this.pose,q=localToScreen(p,anchor.point),n=anchor.normal;
    const facing=n[1]*p.sinEl+(n[2]*p.cosYaw-n[0]*p.sinYaw)*p.cosEl;
    let visible=facing>Math.hypot(...n)*.40 && q.x>=0 && q.y>=0 && q.x<p.w && q.y<p.h;
    if(visible && this.frame) {
      const ix=Math.floor(q.x*this.frame.width/p.w),iy=Math.floor(q.y*this.frame.height/p.h);
      visible=this.depth[iy*this.frame.width+ix]<=q.depth+.065;
    }
    return {x:q.x,y:q.y,visible};
  }

  dispose() {
    clearTimeout(this.timer);this.mesh=null;this.pose=null;
    this.depth=null;this.frame=null;this.pixels=null;
  }
}
