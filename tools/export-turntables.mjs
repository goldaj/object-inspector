// Build-time geometry export. Usage: node tools/export-turntables.mjs CACHE [cat-d3 thermos0 ...]
import fs from 'node:fs';
import path from 'node:path';
import {Renderer} from '../dist/render.js';
import * as original from '../dist/objects.js';

const [cache,...requested]=process.argv.slice(2);
if (!cache) throw new Error('Supply a directory for temporary geometry.');
fs.mkdirSync(cache,{recursive:true});

const oldKinds=['cat','tape','camera','clock'];
const newKinds=['thermos','fan','bento','compass'];
const allKinds=oldKinds.concat(newKinds);
const defaultKeys=[
  ...newKinds.flatMap(kind=>[0,1,2].map(v=>kind+v)),
  ...allKinds.flatMap(kind=>[2,3,4,5].map(d=>kind+'-d'+d))
];

for (const key of requested.length ? requested : defaultKeys) {
  const match=/^([a-z]+)(-d)?([0-5])$/.exec(key);
  if (!match || !allKinds.includes(match[1])) throw new Error('Unknown turntable: '+key);
  const [,kind,advanced,num]=match,number=Number(num);
  if (advanced ? number<2 : number>2) throw new Error('Invalid level or variant: '+key);
  const builder=Renderer.prototype.mesh.call({});
  const bits=advanced ? (await import('../dist/investigations.js')).caseBits(kind,number) : null;
  if (oldKinds.includes(kind)) {
    if (advanced) original.buildOriginalAdvanced(builder,kind,bits);
    else original.buildObject(builder,kind,number);
  } else {
    const {buildNewObject}=await import('../dist/new-objects.js');
    buildNewObject(builder,kind,advanced ? 0 : number,bits);
  }
  const vertices=Float32Array.from(builder.vertices);
  if (!vertices.length || vertices.length%33 || !vertices.every(Number.isFinite)) throw new Error('Invalid mesh: '+key);
  const labels=builder.signs.map(label=>({...label,data:Array.from(label.data)}));
  fs.writeFileSync(path.join(cache,key+'.bin'),Buffer.from(vertices.buffer));
  fs.writeFileSync(path.join(cache,key+'.json'),JSON.stringify(labels));
  console.log(key,vertices.length/33+' triangles',labels.length+' labels');
}
