import assert from 'node:assert/strict';
import fs from 'node:fs';
import {GLTFLoader} from './dist/vendor/jsm/loaders/GLTFLoader.js';
import {Box3,Vector3,Euler,Quaternion} from './dist/vendor/three.module.min.js';
import {canStand,SPOTS} from './dist/town-data.mjs';
import {JOBS,activate,freshJob,triggers,inWindow} from './dist/patrol-jobs.mjs';
for(const [i,job] of JOBS.entries()){
 const run=freshJob(i,100);
 assert(job.points.every(p=>p.indoor||canStand(p.x,p.z)));
 if(i===1){
  assert.equal(triggers(run).length,1);assert.equal(activate(run,job.points[1],100),'none');
  assert.equal(activate(run,job.points[0],100),'collect');
  assert.equal(activate(run,job.points[0],100),'none');
 }else if(i===4){
  for(const t of [0,.3,2,2.5])assert.equal(activate(run,job.points[0],100+t),'miss');
  assert(inWindow(1.2));assert(!inWindow(1.9));
 }else if(i===2||i===3){
  assert.equal(activate(run,job.points[1],100),'hit');
 }else if(i===5){
  assert.equal(triggers(run).length,1);assert.equal(activate(run,job.points[1],100),'none');
  assert.equal(activate(run,job.points[0],100),'hit');
  assert.equal(activate(run,job.points.at(-1),100),'none');
  for(const p of job.points.slice(1,-1)){assert.equal(activate(run,p,100),'hit');assert.equal(activate(run,p,100),'none');}
  assert.deepEqual(triggers(run),[job.points.at(-1)]);
 }
 assert.equal(activate(run,triggers(run)[0],101.2),'clear');
 assert.equal(triggers(run).length,0);assert.equal(run.hits.size,job.points.length);
}
for(const n of ['light','left']){
 const buf=fs.readFileSync('dist/characters/'+n+'.glb');
 const gltf=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'');
 const box=new Box3().setFromObject(gltf.scene),size=box.getSize(new Vector3());
 assert(box.min.y>=-.01&&box.min.y<.055);assert(size.y>1.9&&size.y<2.6);
 let triangles=0;gltf.scene.traverse(o=>{if(o.isMesh)triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;});
 for(const id of ['Head','Bulb','Arm_L','Arm_R','Leg_L','Leg_R'])assert(gltf.scene.getObjectByName(id),id);
 const bulb=gltf.scene.getObjectByName('Single-shell_lightbulb');
 const face=gltf.scene.getObjectByName('Face');
 assert(bulb?.isMesh&&face?.isMesh,'town GLB must contain the shaped bulb and face');
 const glassBox=new Box3().setFromObject(bulb), glass=glassBox.getSize(new Vector3());
 const cheekWidth=new Box3().setFromObject(face).getSize(new Vector3()).x;
 const pos=bulb.geometry.attributes.position,pt=new Vector3(),base=new Box3();
 for(let i=0;i<pos.count;i++){
  pt.fromBufferAttribute(pos,i).applyMatrix4(bulb.matrixWorld);
  if(pt.y<=glassBox.min.y+.02)base.expandByPoint(pt);
 }
 assert(Math.abs(base.getSize(new Vector3()).x/cheekWidth-1)<.04,'bulb base should match cheek-to-cheek width');
 assert(glass.x/cheekWidth>1.60&&glass.x/cheekWidth<1.70,'keep the approved front silhouette');
 assert(glass.z/glass.x>.77&&glass.z/glass.x<.82,'town camera should see a full bulb even in profile');
 const cloth=gltf.scene.getObjectByName(n==='light'?'Seamless_red_tunic':'Seamless_blue_one-piece');
 assert(cloth?.isSkinnedMesh,'seamless cloth must be bound to the rig');
 const arm=gltf.scene.getObjectByName('Arm_R'),attr=cloth.geometry.attributes;
 let index=-1;
 for(let i=0;i<attr.position.count;i++)for(let k=0;k<4;k++)
   if(cloth.skeleton.bones[attr.skinIndex.array[i*4+k]]===arm&&attr.skinWeight.array[i*4+k]>.5)index=i;
 assert(index>=0,'sleeve vertices should follow the arm');
 const before=new Vector3().fromBufferAttribute(attr.position,index),after=before.clone();
 cloth.applyBoneTransform(index,before);
 arm.quaternion.multiply(new Quaternion().setFromEuler(new Euler(.45,0,0)));
 gltf.scene.updateMatrixWorld(true);cloth.applyBoneTransform(index,after);
 assert(before.distanceTo(after)>.015,'walking must deform the fused cloth');
 console.log(n,buf.length,'bytes',triangles,'triangles',size.toArray().map(v=>v.toFixed(2)).join('×'));
}
console.log('6 mission sequences passed; invalid order, branch order, retry and timing boundaries checked');
const {heading,walkStep,viewIndex}=await import('./dist/walk.mjs');
for(const yaw of [0,.5,Math.PI/2,3]){
 const p={yaw};let [x,z]=walkStep(p,-1,0,.1);
 assert(Math.abs(heading(p)-(yaw+Math.PI))<1e-8);
 assert(x*Math.sin(yaw)-z*Math.cos(yaw)<-.59);
 assert(Math.abs(p.yaw-yaw)<1e-8);
 walkStep(p,0,0,.1);assert(p.walkBack&&!p.walking);
 [x,z]=walkStep(p,1,0,.1);assert(!p.walkBack&&p.walking);assert(x*Math.sin(yaw)-z*Math.cos(yaw)>.59);
}
assert.equal((viewIndex(Math.PI)-viewIndex(0)+8)%8,4);
console.log('Down faces the direction of travel; camera heading and vehicle inputs unchanged');
const {dragOrbit,isoAxes,smoothAngle,lookUp}=await import('./dist/orbit.mjs');
const orbit={yaw:0,pitch:0};
dragOrbit(orbit,150,300);assert(orbit.yaw>1.5&&orbit.pitch===.43);
dragOrbit(orbit,0,-400);assert.equal(orbit.pitch,-1.2);assert.equal(lookUp(orbit.pitch),1);assert.equal(lookUp(0),0);
dragOrbit(orbit,-150,0);assert(Math.abs(orbit.yaw)<1e-9);assert.equal(orbit.pitch,-1.2);
const startAxes=isoAxes(0),reverseAxes=isoAxes(Math.PI);
assert(Math.abs(startAxes.side+reverseAxes.side)<1e-9&&Math.abs(startAxes.back+reverseAxes.back)<1e-9);
assert(Math.abs(smoothAngle(3.12,-3.11,.5))>3);
console.log('Swipe sensitivity, pitch stops, shortest-angle smoothing and reverse projection passed');

const {storyRoad,roadColors}=await import('./dist/story-road.mjs');
assert.equal(storyRoad.length,roadColors.length);assert.equal(storyRoad[0].length,6);
for(const layer of storyRoad)for(const [x,z,w,d,r] of layer)
 assert(Number.isFinite(x+z+r)&&w>0&&d>0);
assert(storyRoad[7].some(([x,z])=>x===0&&z===5.45),'central crossing paint missing');
const {stickVector,stickWalk}=await import('./dist/stick.mjs');
const sv=stickVector(40,-40,30);
const eq=(a,b)=>assert(Math.abs(a-b)<1e-9);
eq(stickVector(2,2,30).x,0);eq(stickVector(0,0,30).y,0);
eq(Math.hypot(sv.x,sv.y),1);eq(Math.hypot(sv.knobX,sv.knobY),30);
assert(sv.x>0&&sv.y>0);assert(stickVector(0,-17,30).y<1);
for(const yaw of [0,.8,Math.PI,-2.2])for(const iso of [false,true]){
 const p={yaw:.35};
 const [dx,dz]=stickWalk(p,sv,yaw,.1,iso);
 eq(Math.hypot(dx,dz),.595);eq(p.yaw,.35);eq(heading(p),Math.atan2(dx,-dz));
 if(iso){const {side,back}=isoAxes(yaw);assert(dx*back-dz*side>0);assert(dx*side+dz*back<0);}
 walkStep(p,0,0,.1);eq(heading(p),Math.atan2(dx,-dz));
 walkStep(p,1,0,.1);eq(heading(p),.35);
}
console.log('Touch dead zone, diagonal speed, camera-relative axes and keyboard handoff passed');
