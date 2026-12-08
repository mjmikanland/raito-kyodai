import assert from 'node:assert/strict';
import {SKY_SEED,SKY_CLIMB,SKY_SWITCHES,skyTrial,skyStory,newSky,nearSky,switchSky,skyTick} from './dist/sky-stage.mjs';
import {canStand} from './dist/town-data.mjs';
import {TOWERS,TRANSMISSION} from './dist/pylons.mjs';
assert(TRANSMISSION.some(path=>path.some(([x,y,z])=>x===SKY_SEED.x&&y===SKY_SEED.height&&z===SKY_SEED.z)));
for(const p of [SKY_SEED,SKY_CLIMB])assert(canStand(p.x,p.z));
const clearance=Math.min(...TRANSMISSION.flat().concat(TOWERS.map(t=>[t.x,t.y,t.z])).map(([x,,z])=>Math.hypot(SKY_CLIMB.x-x,SKY_CLIMB.z-z)));
assert(clearance>9);
assert.equal(skyStory(undefined,false),'locked');assert.equal(skyStory(undefined,true),'seed');assert.equal(skyStory('born',true),'born');assert.equal(skyStory('cleared',true),'cleared');
assert(skyTrial('?playtest=1&scenario=sky'));assert(!skyTrial('?scenario=sky'));
let s=newSky();assert.equal(nearSky(s),-1);assert.equal(switchSky(s,0),'');
s.p={...SKY_SWITCHES[3]};assert.equal(switchSky(s),'on');assert.equal(switchSky(s),'');
assert.equal(skyTick(s,4.6,0,0),'drum');assert(s.warning);
assert.equal(skyTick(s,1,0,0),'dropped');assert.equal(s.bolt,3);assert.equal(s.on.size,0);
for(const i of [3,0,1,2]){
 s.p={...SKY_SWITCHES[i]};assert.equal(switchSky(s),i===2?'clear':'on');
}
assert(s.won);const old={...s.p};assert.equal(skyTick(s,10,-1,-1),'');assert.deepEqual(s.p,old);assert.equal(s.on.size,4);
console.log('Bamboo placement, saved story progression, strike resets, and all four switches tested.');
