import assert from 'node:assert/strict';
import {PerspectiveCamera,Vector3} from './dist/vendor/three.module.min.js';
import {CLIMB_POLE,TIE_SPOT,WIRE_TIP} from './dist/wire-emergency.mjs';
import {POLE_VIEW,poleViewWeight,poleEyeDistance} from './dist/pole-view.mjs';
const top=6.58;
for(const task of ['lower','tie','lifting','repair','descend'])assert.equal(poleViewWeight(task,top),1);
assert.equal(poleViewWeight('climbing',0),0);
assert.equal(poleViewWeight('climbing',1.4),.5);
assert.equal(poleViewWeight('descending',1.4),.5);
assert.equal(poleViewWeight('descending',0),0);
for(const task of ['','pickup','climb','energize','restored'])assert.equal(poleViewWeight(task,top),0);
for(const [w,h] of [[320,720],[390,780],[430,932],[740,360],[1363,936]]){
 const a=w/h,d=poleEyeDistance(a),{x,y,z}=POLE_VIEW;
 const cam=new PerspectiveCamera(w<h?66:58,a,.18,280);
 cam.position.set(x-d,11.6,z+d*.37);cam.lookAt(x,y,z);cam.updateMatrixWorld();
 for(const [p,y] of [[CLIMB_POLE,0],[CLIMB_POLE,top+2.43],[TIE_SPOT,0],[TIE_SPOT,2.43],[WIRE_TIP,WIRE_TIP.y]]){
  const v=new Vector3(p.x,y,p.z).project(cam);
  assert(Math.abs(v.x)<.78 && Math.abs(v.y)<.65 && v.z<1,[w,h,v.x,v.y,v.z].join(' '));
 }
}
console.log('Pole camera frames the leader, rope, partner and ground; regular camera resumes on descent');
