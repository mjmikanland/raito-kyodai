import assert from 'node:assert/strict';
import {freshWorld,stepWorld,canBoardUfo,boardUfo,UFO_HOME,TRAINING} from './dist/underworld.mjs';
function walk(s,x,z,seconds){for(let t=0;t<seconds;t+=.016)stepWorld(s,.016,x,z);}
let s=freshWorld(true);
assert(s.friend);assert(!canBoardUfo(s));assert(!boardUfo(s));
walk(s,1,0,.6);
walk(s,0,-1,3.6);
assert.deepEqual([...s.train],[]);assert(canBoardUfo(s));assert(boardUfo(s));assert.equal(s.mode,'boarding');assert(!boardUfo(s));
const old={...s.p};walk(s,-1,0,2);assert.deepEqual(s.p,old);
s=freshWorld(true);
for(const a of TRAINING){s.p={...a};stepWorld(s,0,0,0);}
assert.equal(s.mode,'trained');
const x=s.p.x;walk(s,1,0,.55);assert(s.p.x>x);
assert(canBoardUfo(s));assert(boardUfo(s));
const cave=freshWorld();cave.p={...UFO_HOME};assert(!canBoardUfo(cave));
console.log('Stage 3: reach UFO with zero pickups or after optional shards; boarding locks movement and never applies in Stage 2.');
