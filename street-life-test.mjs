import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {GLTFLoader} from './dist/vendor/jsm/loaders/GLTFLoader.js';
import {Box3,Group,MeshLambertMaterial,Vector3} from './dist/vendor/three.module.min.js';
import {softBox,roundedRectPoints} from './dist/story-rounding.mjs';
import {setToyCar} from './dist/story-vehicles.mjs';
import {canStand} from './dist/town-data.mjs';
import {HOME} from './dist/home-state.mjs';
import {BAKERY,ELECTRIC,shopAt} from './dist/solar-mission.mjs';
import {visitorPoses,bakeryVisitors,bakeryDoorOpen,VISITOR_HEIGHTS,walkersSheltered} from './dist/town-visitors.mjs';
import {weatherAt} from './dist/weather.mjs';
import {sunriseWeather} from './dist/solar-mission.mjs';
import {jimnyAt,JIMNY_SPEED,JIMNY_LOOP} from './dist/outer-jimny.mjs';
globalThis.self=globalThis;
globalThis.createImageBitmap=async blob=>{assert(blob.size>0);return {width:16,height:16,close(){}};};
assert.equal(shopAt(BAKERY)?.id,'bakery');
assert.equal(shopAt(ELECTRIC)?.id,'electric');
let hidden=walkersSheltered(false,weatherAt(19.99));assert(!hidden);
hidden=walkersSheltered(hidden,weatherAt(20));assert(hidden);
assert(visitorPoses(2,hidden).every(a=>a.hidden));
assert.equal(bakeryVisitors(visitorPoses(31,hidden)).length,0);
assert.equal(bakeryDoorOpen(visitorPoses(5.3,hidden)),false);
const dry={...weatherAt(85),rain:0};assert(walkersSheltered(hidden,dry));
assert(walkersSheltered(hidden,sunriseWeather(dry,.5,false)));
hidden=walkersSheltered(hidden,sunriseWeather(dry,1,false));assert(!hidden);
assert(visitorPoses(25,hidden).every(a=>!a.hidden));
assert(!walkersSheltered(hidden,dry));
for(const p of visitorPoses(0).slice(0,2))assert(p.x>-6.6&&Math.abs(p.z-16)<2&&!p.walking);
for(const p of visitorPoses(8).slice(0,2))assert(p.x>2&&p.z>19);
const firstHome={},firstBakery={};
const count={kurari:0,ai:0}, seen=new Set();
for(let t=0;t<240;t+=.075){
 const p=visitorPoses(t);if(bakeryDoorOpen(p))seen.add('opens');
 for(const a of p){
  if(a.key!=='maisy'&&a.walking&&Math.hypot(a.x-HOME.x,a.z-HOME.z)<2.25)firstHome[a.key]??=t;
  if(a.inside){
   firstBakery[a.key]??=t;
   assert(a.hidden && a.key!=='maisy');count[a.key]++;
   assert(Math.abs(a.z-BAKERY.z)<.01 && Math.abs(a.x-(BAKERY.bx+BAKERY.w/2))<.12);
  }else assert(canStand(a.x,a.z,a.door?0:.24),JSON.stringify(a));
 }
}
for(const who of ['kurari','ai'])assert(firstHome[who]>0&&firstHome[who]<firstBakery[who]);
assert(Math.abs(firstHome.kurari-firstHome.ai)<3);
assert(bakeryVisitors(visitorPoses(firstBakery.ai+.12)).some(p=>p.key==='kurari'));
assert(BAKERY.bz+BAKERY.d/2+.58 < -5.5,'bakery and awnings must remain off the east-west road');
assert(ELECTRIC.bx-ELECTRIC.w/2-(BAKERY.bx+BAKERY.w/2)>2,'leave a walkable aisle between the shops');
assert(canStand(BAKERY.x,BAKERY.z) && canStand(BAKERY.x,-6.4));
assert(count.kurari>300&&count.ai>300&&seen.has('opens'));
for(let t=0;t<JIMNY_LOOP;t+=.03){
 const p=jimnyAt(t),next=jimnyAt(t+.01);
 assert(Math.abs(Math.hypot(p.x-next.x,p.z-next.z)/.01-JIMNY_SPEED)<.003);
 for(const a of [-.88,.88])for(const b of [-1.83,1.83]){
  const x=p.x+a*Math.cos(p.yaw)-b*Math.sin(p.yaw),z=p.z+a*Math.sin(p.yaw)+b*Math.cos(p.yaw);
  assert(canStand(x,z,.1));
  assert(Math.min(Math.abs(Math.abs(x)-55),Math.abs(Math.abs(z)-48))<4.9);
 }
}
let kurariShoulder;
for(const person of ['kurari','ai','maisy']){
 const b=readFileSync('dist/characters/visitors/'+person+'.glb');
 const g=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
 assert(b.length<960_000);
 for(const joint of ['Leg_L','Arm_L','Leg_R','Arm_R'])assert(g.scene.getObjectByName(joint)?.children.length>0);
 const bb=new Box3().setFromObject(g.scene), y=bb.getSize(new Vector3()).y;
 assert(y>1.6&&y<2.15);
 assert(g.scene.getObjectByName('Forehead-covering_bangs'));
 if(person!=='maisy'){
  const tongs=g.scene.getObjectByName('Litter_tongs');
  assert(new Box3().setFromObject(tongs).getSize(new Vector3()).y>.36);
 }
 if(person==='kurari'){
  const shoulder=g.scene.getObjectByName('Shoulder_height').getWorldPosition(new Vector3()).y;
  kurariShoulder=(shoulder-bb.min.y)*VISITOR_HEIGHTS.kurari/y;
  const bottom=new Box3().setFromObject(g.scene.getObjectByName('Shoulder-length_hair')).min.y;
  assert(Math.abs(bottom-shoulder)<.06);
 }
}
assert(Math.abs(kurariShoulder-VISITOR_HEIGHTS.ai)<.045,[kurariShoulder,VISITOR_HEIGHTS.ai]);
const rounded=softBox(),geo=rounded.attributes;
assert(geo.position.count>150&&geo.position.count<700);
const p=(arr,i)=>new Vector3().fromBufferAttribute(arr,i);
const idx=rounded.index.array;
for(let i=0;i<idx.length;i+=3){
 const [a,b,c]=[idx[i],idx[i+1],idx[i+2]],A=p(geo.position,a);
 assert(p(geo.position,b).sub(A).cross(p(geo.position,c).sub(A)).dot(p(geo.normal,a))>0);
}
const xy=roundedRectPoints(0,0,4,3,.4);
assert(xy.length>=16 && xy.every(([x,z])=>Math.abs(x)<=2&&Math.abs(z)<=1.5));
for(const i of [0,1]){
 const g=new Group();const lamps=setToyCar(g,i,color=>new MeshLambertMaterial({color}));
 assert.equal(lamps.length,2);
 const a=new Box3().setFromObject(g),size=a.getSize(new Vector3());assert(size.x>1.8&&size.x<2.4&&size.z>3.7&&size.z<4.1);
}
console.log('Three GLB rigs, house curves, two rounded cars, repeat bakery visits and smooth outer loop pass.');
