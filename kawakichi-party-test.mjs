import assert from 'node:assert/strict';
import {kawakichiInReach,kawakichiRecruit,followKawakichi} from './dist/kawakichi-party.mjs';
import {KAWAKICHI_START} from './dist/kawakichi-route.mjs';
import {move,canStand} from './dist/town-data.mjs';
const p={x:KAWAKICHI_START.x+1.2,z:KAWAKICHI_START.z+1.2,yaw:0};
assert(kawakichiInReach(p,0));assert(!kawakichiInReach({x:50,z:-50},0));assert.equal(kawakichiRecruit(0).kind,'kawakichi');
let actor={...KAWAKICHI_START,phase:0,step:0},walked=false,frames=new Set();
for(let i=0;i<80;i++){followKawakichi(actor,p,.03,move,null);if(actor.walking){walked=true;frames.add(actor.step);assert(canStand(actor.x,actor.z,.55));}}
assert(walked);assert(frames.size>1);assert(Math.hypot(actor.x-p.x,actor.z-p.z)<7);
const prior={...actor};followKawakichi(actor,p,.03,move,null);assert.equal(actor.walking,false);
assert.equal(actor.step,0);assert(Math.hypot(actor.x-prior.x,actor.z-prior.z)<.01);
console.log('Kawakichi reach, follower steps, valid terrain, idle and separate recruit type checked.');
