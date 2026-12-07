// Orthographic vertical centre and scale used for each expert contact sheet.
// The offline camera fits all 24 orientations using the specimen's bounding radius.
const atlasFraming = {
  cat: [1.065965291, 0.810533167],
  tape: [0.941994025, 0.904420016],
  camera: [0.813113826, 0.744002222],
  clock: [1.018138485, 0.828789828],
  thermos: [0.983988821, 0.887108726],
  fan: [0.923290882, 0.687203471],
  bento: [0.636426074, 0.846218280],
  compass: [1.048247802, 0.925833145]
};
const elevation = 9.5 * Math.PI / 180;
const atlasEye = [0, Math.sin(elevation), Math.cos(elevation)];

function rotate([x,y,z],yaw) {
  const c=Math.cos(yaw),s=Math.sin(yaw);
  return [x*c+z*s, y, z*c-x*s];
}

function facesViewer(normal,direction) {
  const length=Math.hypot(...normal)*Math.hypot(...direction);
  if (!length) return false;
  const alignment=normal[0]*direction[0]+normal[1]*direction[1]+normal[2]*direction[2];
  // A mark on the obscured side or seen almost edge-on cannot be identified.
  return alignment > length * 0.40;
}

// u,v are within the selected tile, independent of the atlas dimensions or DPR.
export function atlasHit(kind,frame,anchor) {
  const [centre,scale]=atlasFraming[kind];
  const yaw=Math.round(frame)*Math.PI/12;
  const [x,y,z]=rotate(anchor.point,yaw);
  const normal=rotate(anchor.normal,yaw);
  return {
    u: .5 + x*scale*.5,
    v: .5 - ((y-centre)*atlasEye[2]-z*atlasEye[1])*scale*.5,
    visible: facesViewer(normal,atlasEye)
  };
}

// renderer.project includes camera zoom, panning, aspect ratio and CSS-pixel size.
export function worldHit(renderer,yaw,eye,anchor) {
  const world=rotate(anchor.point,yaw);
  const screen=renderer.project(world);
  if (!screen) return {x:0,y:0,visible:false};
  const direction=eye.map((v,i)=>v-world[i]);
  return {...screen,visible:facesViewer(rotate(anchor.normal,yaw),direction)};
}
