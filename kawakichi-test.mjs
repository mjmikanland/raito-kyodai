import assert from 'node:assert/strict';
import {kawakichiPose,KAWAKICHI_PERIOD,KAWAKICHI_LEG,KAWAKICHI_START,KAWAKICHI_POLE} from './dist/kawakichi-route.mjs';
import {canStand} from './dist/town-data.mjs';
import {BAMBOO} from './dist/bamboo.mjs';
import {wireDangerAt} from './dist/wire-emergency.mjs';
const near=(p,q,delta=1e-8)=>Math.hypot(p.x-q.x,p.z-q.z)<delta;
assert(Math.hypot(KAWAKICHI_POLE.x-BAMBOO.x,KAWAKICHI_POLE.z-BAMBOO.z0)<2.5);
assert(near(kawakichiPose(0),KAWAKICHI_START));
assert(near(kawakichiPose(KAWAKICHI_LEG+.2),KAWAKICHI_POLE));
assert(near(kawakichiPose(KAWAKICHI_PERIOD-.25),KAWAKICHI_START));
assert(near(kawakichiPose(KAWAKICHI_PERIOD*4),KAWAKICHI_START));
assert.equal(kawakichiPose(KAWAKICHI_LEG+.2).walking,false);
assert.equal(kawakichiPose(KAWAKICHI_LEG+1).walking,true);
for(let t=0;t<KAWAKICHI_PERIOD*4;t+=.02){
 const p=kawakichiPose(t),q=kawakichiPose(t+.02);
 assert(canStand(p.x,p.z,.65),JSON.stringify(p));
 assert(!wireDangerAt(p.x,p.z,.65));
 assert(near(p,q,.046));
 if(p.walking&&q.walking&&Math.hypot(p.x-q.x,p.z-q.z)>.044){
  const dx=q.x-p.x,dz=q.z-p.z;
  assert(dx*Math.sin(p.yaw)+dz*Math.cos(p.yaw)>.0437);
 }
}
console.log('Four route loops: north pole and lab stops, facing, walkable terrain, fallen-wire clearance');
// Walk fallback has 8 actual phases; turn stops on the neutral frame.
const frames=new Set(Array.from({length:80},(_,i)=>kawakichiPose(i/100).step));
assert.deepEqual([...frames].sort((a,b)=>a-b),[1,2,3,4,5,6,7,8]);
assert.equal(kawakichiPose(KAWAKICHI_LEG+.2).step,undefined);
const fs=await import('node:fs');
const glb=fs.readFileSync(new URL('./dist/characters/kawakichi.glb',import.meta.url));
const json=JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)).toString());
const hand=json.nodes.findIndex(n=>n.name==='Kozuchi_RightHand');
assert(hand>=0&&json.nodes.find(n=>n.name==='Arm_L').children.includes(hand));
assert(json.nodes.some(n=>n.name==='Kozuchi 福'));
assert(json.nodes.some(n=>n.name==='Happi back to waist'));
const walk=json.animations.find(a=>a.name==='Walk');
for(const name of ['Leg_L','Leg_R']){
 assert(walk.channels.some(c=>json.nodes[c.target.node].name===name&&c.target.path==='translation'));
}
console.log('Eight walking phases, right-hand mallet, rear happi and alternating animated legs verified');
