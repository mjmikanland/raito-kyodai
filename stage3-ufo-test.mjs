import assert from 'node:assert/strict';
import {freshWorld,stepWorld,nearHomeUfo,canBoardUfo,boardUfo,UFO_HOME,TRAINING,walkable} from './dist/underworld.mjs';
import {requestPracticeJump,practiceGuide,practiceFloor,PRACTICE_END,TOP} from './dist/stage3-route.mjs';
function walk(s,x,z,seconds){for(let t=0;t<seconds;t+=.016)stepWorld(s,.016,x,z);}
const s=freshWorld(true);
assert(s.friend);assert(!canBoardUfo(s));assert(!boardUfo(s));
assert(!walkable(0,0,true));assert(walkable(20,0,true));assert(walkable(0,13,true));
assert.equal(practiceGuide(s).label,'修行の光');
assert(!walkable(UFO_HOME.x,PRACTICE_END-.1,true));
walk(s,1,0,2.98);
walk(s,0,-1,2.1);
assert(Math.abs(s.p.z-3.5)<.12);
assert.equal(s.p.y,0);
assert.equal(s.stairReached,0);
const jumping=[];
for(let i=1;i<=5;i++){
 walk(s,0,-1,.65); // No bypass by walking into the next riser.
 assert.equal(s.stairReached,i-1);
 assert(requestPracticeJump(s));
 assert(!requestPracticeJump(s)); // No double jump / skipping a tread.
 walk(s,0,0,1.12); // Accessible tap-to-hop at a riser.
 jumping.push(s.stairReached);
 assert.equal(s.stairReached,i);
 assert.equal(s.p.y,practiceFloor(s.p.x,s.p.z));
}
assert.deepEqual(jumping,[1,2,3,4,5]);
walk(s,0,-1,1.1);
assert(s.p.z>PRACTICE_END);assert.equal(s.train.size,3);assert(canBoardUfo(s));assert(boardUfo(s));assert.equal(s.mode,'boarding');assert(!boardUfo(s));
const old={...s.p};walk(s,-1,0,2);assert.deepEqual(s.p,old);
for(let n=0;n<3;n++){
 const locked=freshWorld(true);locked.p={...UFO_HOME,y:TOP};locked.stairReached=5;
 for(let i=0;i<n;i++)locked.train.add(i);
 assert(nearHomeUfo(locked));assert(!canBoardUfo(locked));assert(!boardUfo(locked));assert.equal(locked.mode,'training');
}
const all=freshWorld(true);
for(const a of TRAINING){all.p={...a};stepWorld(all,0,0,0);}
assert.equal(all.mode,'trained');assert(!canBoardUfo(all));assert(requestPracticeJump(all));
assert(!requestPracticeJump(freshWorld()));
const cave=freshWorld();cave.p={...UFO_HOME};assert(!canBoardUfo(cave));
console.log('Stage 3: L-shaped boundaries, five physical risers, no double jump, all three lights required and UFO return passed.');
