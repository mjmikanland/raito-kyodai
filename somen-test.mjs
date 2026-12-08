import assert from 'node:assert/strict';
import {SOMEN_SPOT,SERVINGS,SOMEN_WINDOW,SOMEN_END,freshSomen,tickSomen,catchSomen,streamSomen,somenAvailable,somenTrial,perfectSomen,momotaroSomen,PEACH_LINE} from './dist/somen.mjs';
import {HYDRO,riverBlocks} from './dist/renewables.mjs';
import {canStand} from './dist/town-data.mjs';
assert(canStand(SOMEN_SPOT.x,SOMEN_SPOT.z,1.25));
assert(!riverBlocks(SOMEN_SPOT.x,SOMEN_SPOT.z));
assert(Math.hypot(SOMEN_SPOT.x-HYDRO.x,SOMEN_SPOT.z-HYDRO.z)>SOMEN_SPOT.reach+HYDRO.reach);
assert(!somenAvailable('locked'));assert(!somenAvailable('seed'));assert(somenAvailable('born'));assert(somenAvailable('cleared'));
assert(somenTrial('?playtest=1&scenario=somen'));assert(!somenTrial('?scenario=somen'));
let s=freshSomen();tickSomen(s,1);assert.equal(s.t,0);assert.equal(catchSomen(s),null);
s.phase='play';assert.equal(catchSomen(s),false);
while(s.phase==='play'){
 tickSomen(s,.02);
 if(streamSomen(s).some(n=>n.along>SOMEN_WINDOW[0]&&n.along<SOMEN_WINDOW[1])){
  assert(catchSomen(s));assert.equal(catchSomen(s),s.phase==='done'?null:false);
 }
}
assert.equal(s.caught.size,SERVINGS);assert(perfectSomen(s));assert.equal(PEACH_LINE,'どんぶらこ～');
assert(!perfectSomen({...s,phase:'play'}));
s.caught.delete(7);assert(!perfectSomen(s));
s=freshSomen();s.phase='play';tickSomen(s,SOMEN_END+1);assert.equal(s.phase,'done');assert.equal(s.caught.size,0);
console.log('Reachable riverside prop, birth gating, all eight catches, repeated input and miss/end timing verified.');

assert.equal(s.misses,0);
for(const earlyTap of [false,true]){
 let clean=freshSomen();clean.phase='play';
 if(earlyTap)assert.equal(catchSomen(clean),false);
 while(clean.phase==='play'){
  tickSomen(clean,.01);
  if(streamSomen(clean).some(n=>n.along>=SOMEN_WINDOW[0]&&n.along<=SOMEN_WINDOW[1]))assert.equal(catchSomen(clean),true);
 }
 assert(perfectSomen(clean));assert.equal(momotaroSomen(clean),!earlyTap);
}
assert(!momotaroSomen(s));
console.log('Momotaro appears for 8/8 with zero missed scoop inputs; peach still appears at 8/8 even with an early scoop.');
