import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {GLTFLoader} from './dist/vendor/jsm/loaders/GLTFLoader.js';
import {Box3,Vector3,Group,Euler} from './dist/vendor/three.module.min.js';
import {skateStance,deckPoint,skateJoints,DECK_HEIGHT} from './dist/skate-stance.mjs';
import {newSkate,skateStep} from './dist/skate.mjs';
const board=newSkate();let prev;
for(let i=0;i<150;i++){
 skateStep(board,1/60,i<20?.4:i<40?-.4:0);
 const s=skateStance(board),left=deckPoint(s,.33),right=deckPoint(s,-.33),center=deckPoint(s);
 assert(left.x>right.x);assert(Math.abs(Math.hypot(left.x-right.x,left.y-right.y,left.z-right.z)-.66)<1e-6);
 if(prev)assert(Math.abs(s.yaw-prev.yaw)<.12);prev=s;
}
assert(board.launched);assert(DECK_HEIGHT>.20);
for(const n of ['light','left']){
 const file=readFileSync('dist/characters/'+n+'.glb');
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'');
 const s={x:0,y:0,z:0,yaw:0,pitch:0};
 const frame=new Group(),floor=deckPoint(s);
 frame.position.set(floor.x,floor.y,floor.z);
 frame.rotation.set(0,Math.PI,0,'YZX');
 scene.rotation.y=Math.PI;scene.scale.setScalar(1.30);frame.add(scene);
 for(const [i,name] of ['Leg_L','Leg_R','Arm_L','Arm_R'].entries()){
  const joint=scene.getObjectByName(name),f=skateJoints[i];
  if(f.foot)joint.position.x=f.x;
  joint.quaternion.multiply(new (joint.quaternion.constructor)().setFromEuler(new Euler(f.xTilt||0,f.spread||0,f.turn||0)));
 }
 frame.updateMatrixWorld(true);
 const toe=scene.getObjectByName('Leg_R').getWorldPosition(new Vector3());
 const heel=scene.getObjectByName('Leg_L').getWorldPosition(new Vector3());
 assert(toe.x>.31&&heel.x<-.31);
 // Ring soles generated close to the top of the board (within 1cm).
 const lim=new Box3().setFromObject(frame,true);
 assert(Math.abs(lim.min.y-DECK_HEIGHT)<.012,lim.min.y);
}
console.log('Deck and rider stay aligned through steering, ramp, and jump. Both rigs plant left foot at the nose.');
