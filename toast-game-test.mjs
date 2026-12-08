import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {readToastMesh} from './dist/toast-soft.mjs';
import {GOLD_FROM,GOLD_TO,BURN_AT,toastStage} from './dist/toast-game.mjs';
assert.equal(toastStage(0),'pale');assert.equal(toastStage(GOLD_FROM-1),'pale');
assert.equal(toastStage(GOLD_FROM),'gold');assert.equal(toastStage(GOLD_TO-1),'gold');
assert.equal(toastStage(GOLD_TO),'dark');assert.equal(toastStage(BURN_AT),'dark');
const files=JSON.parse(readFileSync('dist/props/kitchen-library/source.json','utf8'));
assert.deepEqual(files.assets.map(m=>m.id),['indoor-0112','indoor-0461','indoor-0145']);
for(const m of files.assets){
 const b=readFileSync('dist/props/kitchen-library/'+m.asset);
 assert.equal(b.toString('ascii',0,4),'glTF');assert.equal(b.length,m.bytes);
 const mesh=readToastMesh(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength));
 assert(mesh.length>=68&&mesh.every(t=>t.points.length===3));
 if(m.id==='indoor-0112')assert(mesh.some(t=>t.lever));
 assert.equal(createHash('sha256').update(b).digest('hex'),m.sha256);
}
console.log('Authentic catalog GLBs match manifest byte-for-byte; golden timing and late/early bounds verified.');
