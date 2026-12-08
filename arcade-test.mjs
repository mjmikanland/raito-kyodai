import assert from 'node:assert/strict';
import {aim,capture,finishGrab,newCrane,PRIZES} from './dist/crane-game.mjs';
import {ARCADE,nearArcade} from './dist/arcade-location.mjs';
import {canStand,START,SPOTS,move} from './dist/town-data.mjs';
assert.equal(SPOTS.length,6);
assert(!nearArcade(START));assert(nearArcade(ARCADE));assert(canStand(ARCADE.x,ARCADE.z));
assert(!canStand(ARCADE.bx,ARCADE.bz));assert(Math.hypot(ARCADE.x+6.6,ARCADE.z-16)<15);
const p={...START};
while(p.z>ARCADE.z+.25)assert(move(p,0,-.1,.55));
while(p.x<ARCADE.x-.25)assert(move(p,.1,0,.55));
assert(nearArcade(p));
assert.deepEqual(aim(-1,8),[0,2]);
const s=newCrane();
const miss=capture(s);assert(!miss.prize);assert.equal(capture(s),null);assert(finishGrab(s,miss));
assert.equal(s.tries,2);assert.equal(s.caught.size,0);
let won=newCrane();
for(const prize of PRIZES){
 [won.x,won.z]=aim(Math.round(prize.x),Math.round(prize.z));
 const result=capture(won);assert.equal(result.prize.id,prize.id);assert(finishGrab(won,result));
}
assert.equal(won.caught.size,3);assert.equal(won.tries,0);assert.equal(capture(won),null);
assert.equal(newCrane().tries,3);
const repeat=newCrane();[repeat.x,repeat.z]=[1,1];finishGrab(repeat,capture(repeat));assert.equal(capture(repeat).prize,null);
console.log('Arcade reachable on foot, six missions unchanged; aim, three distinct prizes, misses, retry and re-entry validated');
