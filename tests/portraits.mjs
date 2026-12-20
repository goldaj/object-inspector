import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {catalogue,makeFile} from '../dist/desk.js';
import {mysteries} from '../dist/mysteries.js';
import {portraits,portraitFor,portraitAssets} from '../dist/portraits.js';

test('all 48 Expert identities and every standard traveler have distinct, stable illustrated portraits',()=>{
  const names=new Set(Object.values(mysteries).flatMap(d=>d.profiles.map(p=>p.name)));
  assert.equal(names.size,48);
  assert.equal(Object.keys(portraits).length,49);
  const keys=new Set();
  for(const name of Object.keys(portraits)){
    const p=portraitFor(name);
    assert.ok(p.src);assert.ok(p.column>=0&&p.column<p.columns&&p.row>=0&&p.row<p.rows);
    keys.add(p.src+':'+p.column+':'+p.row);
  }
  assert.equal(keys.size,49);
  for(const name of names)assert.ok(portraitFor(name),name);
  assert.ok(portraitFor('Ban'));assert.equal(portraitFor('Unknown'),null);assert.equal(portraitFor('__proto__'),null);
  for(const c of catalogue.values())for(let seed=0;seed<128;seed++){
    for(const traveler of makeFile(c,seed).claims)assert.ok(portraitFor(traveler.name),traveler.name);
  }
});
test('all portrait sheets are WebP, budgeted and included in offline cache',()=>{
  const sw=readFileSync(new URL('../dist/sw.js',import.meta.url),'utf8');
  assert.match(sw,/'\.\/portraits\.js'/);
  let total=0;
  for(const src of portraitAssets){
    const path=new URL('../dist/'+src.slice(2),import.meta.url);
    const bytes=readFileSync(path);
    assert.equal(bytes.subarray(0,4).toString(),'RIFF',src);
    assert.equal(bytes.subarray(8,12).toString(),'WEBP',src);
    assert.ok(sw.includes("'"+src+"'"),src);
    total+=statSync(path).size;
  }
  assert.ok(total<1500000,'portrait pack exceeds 1.5 MB: '+total);
});
