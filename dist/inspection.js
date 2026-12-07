const clamp=(v,low,high)=>Math.max(low,Math.min(v,high));
export const maxZoom=5.5;

// All gesture coordinates are stage-local CSS pixels, independent of the display's DPR.
export function zoomAt(view,from,to,requested,centre,size){
  const zoom=clamp(requested,1,maxZoom),ratio=zoom/view.zoom;
  const pan={};
  for(const axis of ['x','y']){
    const limit=size[axis]*(zoom-1)*.85;
    pan[axis]=clamp(to[axis]-centre[axis]-(from[axis]-centre[axis]-view.pan[axis])*ratio,-limit,limit);
  }
  return {zoom,pan};
}
export function bindInspection(stage,actions){
  const fingers=new Map();
  let pinch=null;
  const local=e=>{const r=stage.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};};
  const pair=()=>{
    const [a,b]=fingers.values();
    return {mid:{x:(a.x+b.x)/2,y:(a.y+b.y)/2},span:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
  };
  function reset(){
    const ids=[...fingers.keys()];fingers.clear();pinch=null;
    for(const id of ids)if(stage.hasPointerCapture?.(id))stage.releasePointerCapture(id);
    actions.end(true);
  }
  stage.addEventListener('pointerdown',e=>{
    if(e.button!==0||fingers.size>=2||fingers.has(e.pointerId))return;
    const p=local(e);
    fingers.set(e.pointerId,{...p,origin:p,moved:false,time:performance.now()});
    stage.setPointerCapture(e.pointerId);actions.start();
    if(fingers.size===2){
      for(const f of fingers.values())f.moved=true;
      pinch={...pair(),view:actions.view()};
    }
  });
  stage.addEventListener('pointermove',e=>{
    const f=fingers.get(e.pointerId);
    if(!f)return;
    const p=local(e),dx=p.x-f.x,dy=p.y-f.y,now=performance.now(),dt=Math.max(.014,(now-f.time)/1000);
    Object.assign(f,p,{time:now});
    if(pinch){
      const next=pair();
      actions.zoom(pinch.view,pinch.mid,next.mid,pinch.view.zoom*next.span/pinch.span);
      return;
    }
    if(!f.moved&&Math.hypot(p.x-f.origin.x,p.y-f.origin.y)<=5)return;
    const delta=f.moved?{x:dx,y:dy}:{x:p.x-f.origin.x,y:p.y-f.origin.y};f.moved=true;
    if(e.pointerType==='mouse'&&e.shiftKey){
      const view=actions.view();actions.zoom(view,{x:0,y:0},delta,view.zoom);
    }else actions.rotate(delta.x,delta.y,dt);
  });
  function release(e){
    const f=fingers.get(e.pointerId);
    if(!f)return;
    const p=e.type==='pointerup'?local(e):null;
    const tap=p&&!f.moved&&Math.hypot(p.x-f.origin.x,p.y-f.origin.y)<=5;
    const paired=!!pinch;
    fingers.delete(e.pointerId);pinch=null;
    if(fingers.size){
      const remaining=fingers.values().next().value;remaining.moved=true;remaining.time=performance.now();
    }else actions.end(paired||!!tap||!p||performance.now()-f.time>85);
    if(tap)actions.tap(p.x,p.y);
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(name,release);
  stage.addEventListener('wheel',e=>{
    e.preventDefault();const p=local(e),v=actions.view(),unit=e.deltaMode===1?16:e.deltaMode===2?stage.clientHeight:1;
    actions.zoom(v,p,p,v.zoom*Math.exp(-clamp(e.deltaY*unit,-320,320)*.0028));
  },{passive:false});
  return reset;
}
