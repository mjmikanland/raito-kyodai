import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {GLTFLoader} from './dist/vendor/jsm/loaders/GLTFLoader.js';
import {Box3,Vector3} from './dist/vendor/three.module.min.js';
import {stickWalk,facingCamera} from './dist/stick.mjs';
import {Ledger,KEY} from './dist/kakukaku-arcade/ledger.mjs';
const b=readFileSync('dist/props/kitchen-fridge.glb');
assert(b.length<120_000);
const g=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
const hinge=g.scene.getObjectByName('Fridge_Door_Hinge');assert(hinge?.children.length>=5);
const handle=g.scene.getObjectByName('Curved_pull_handle');assert(handle);
const v=()=>{g.scene.updateMatrixWorld(true);return handle.getWorldPosition(new Vector3());};
const closed=v();hinge.rotation.y=-1.92;const opened=v();assert(opened.x<closed.x-.7&&opened.z>closed.z+.6);
const bounds=new Box3().setFromObject(g.scene);assert(bounds.max.y>2.2&&bounds.max.y<2.4);
const status=new Map(),storage={setItem:(k,v)=>status.set(k,v),getItem:k=>status.has(k)?status.get(k):null};
let ledger=new Ledger(storage);
assert.equal(KEY,'mikan-patrol-kakukaku-claw-v1');
assert.deepEqual(ledger.state.coins,{bronze:1,silver:0,gold:0});
ledger.exchange('bronze');ledger.begin(2);ledger=new Ledger(storage);ledger.finish();ledger.finish();
assert.equal(ledger.state.collection[2],1);assert.equal(ledger.state.plays,0);
ledger.award();assert.equal(ledger.state.coins.bronze,1);
const v1={version:1,coins:{bronze:2,silver:3,gold:1},plays:31,collection:[0,3,2,0],pending:{id:6,prize:3},attempts:6,revision:8};
storage.setItem(KEY,JSON.stringify(v1));ledger=new Ledger(storage);
assert.deepEqual(ledger.state.coins,{bronze:1,silver:0,gold:0});assert.equal(ledger.state.plays,0);assert.deepEqual(ledger.state.collection,[0,3,2,0,0,0,0]);
ledger.finish();assert.deepEqual(ledger.state.collection,[0,3,2,1,0,0,0]);
const old={x:1.6,z:0},look={x:0,z:0};
for(const fraction of [0,.25,.5,.75,1]){
 const eye={x:old.x*(1-fraction)+1.2*fraction,z:12*fraction};
 const angle=facingCamera(eye,look);
 const avatar={yaw:Math.PI};
 for(const [stick,r,f] of [[{x:1,y:0},1,0],[{x:-1,y:0},-1,0],[{x:0,y:1},0,1],[{x:0,y:-1},0,-1]]){
  const [x,z]=stickWalk(avatar,stick,Math.PI*1.3,1/5.95,false,angle);
  assert(Math.abs(x*Math.cos(angle)+z*Math.sin(angle)-r)<1e-9);
  assert(Math.abs(x*Math.sin(angle)-z*Math.cos(angle)-f)<1e-9);
 }
}
console.log('GLB and hinge verified in Three.js; legacy crane coins/pending/catches save separately; movement follows actual camera through court transition');
