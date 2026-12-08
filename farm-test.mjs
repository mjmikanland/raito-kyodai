import assert from 'node:assert/strict';
import {CROPS,RICE,FIELD_BRIDGE,CHANNEL,GROW_MS,readFarm,cropReady,harvestCrop,farmAt,renewableOpen,fieldWaypoint} from './dist/farm.mjs';
import {canStand,X_EAST} from './dist/town-data.mjs';
import {HYDRO,RIVER,riverX} from './dist/renewables.mjs';
import * as THREE from './dist/vendor/three.module.min.js';
import {buildFarmWorld} from './dist/farm-world.mjs';
const before={started:true,reunited:true,lineRestored:false,storyBlocked:false};
assert(!renewableOpen(before));
assert(!renewableOpen({...before,lineRestored:true,storyBlocked:true}));
assert(renewableOpen({...before,lineRestored:true}));
const now=23000;
let farm=readFarm({},false,now);
assert(!cropReady(farm,'rice',now+GROW_MS));
farm=readFarm(farm,true,now);
assert.equal(farm.since,now);
assert.equal(harvestCrop(farm,'rice',now+GROW_MS-1),farm);
for(const c of CROPS){
 assert.equal(farmAt(c),c);
 assert(canStand(c.x,c.z)&&c.x>riverX(c.z)+RIVER.half&&c.x<X_EAST);
 farm=harvestCrop(farm,c.id,now+GROW_MS);
 assert.equal(farm.counts[c.id],1);
 assert(!cropReady(farm,c.id,now+GROW_MS+1));
 assert(cropReady(farm,c.id,now+GROW_MS*2));
}
assert.deepEqual(readFarm(JSON.parse(JSON.stringify(farm)),true,now+GROW_MS*2),farm);
assert(cropReady(readFarm({},true,now),'rice',now+GROW_MS),'hydro-completed saves start irrigated');
const west=fieldWaypoint(HYDRO,RICE),east=fieldWaypoint(west,RICE);
assert.equal(west.z,FIELD_BRIDGE);
assert(canStand(west.x,west.z)&&canStand(east.x,east.z)&&canStand(riverX(FIELD_BRIDGE),FIELD_BRIDGE));
assert(east.x>riverX(east.z));assert.equal(fieldWaypoint(east,RICE),RICE);
assert(CHANNEL.x0<riverX(RICE.z)+RIVER.half && CHANNEL.x1>RICE.x-RICE.w/2);
const scene=new THREE.Scene(),paint=color=>new THREE.MeshLambertMaterial({color}),draw=buildFarmWorld(scene,paint);
for(const wet of [false,true]){draw(1,{wet,ready:wet?['rice']:[]},false);let water;
 scene.traverse(o=>{if(o.material?.color?.getHex()===0x8abbbb)water=o;});
 assert.equal(water.parent.visible,wet);}
console.log('Wire mission gate, new bridge and crop access, irrigation meshes and all four crop harvest/save/regrow paths pass.');
