import assert from 'node:assert/strict';
import {CENTRAL_SHOPS,ELECTRIC,CONVENIENCE,BURGER,shopAt,solarAdvance,solarTarget,sunriseWeather} from './dist/solar-mission.mjs';
import {canStand,OBSTACLES,START} from './dist/town-data.mjs';
for(const s of CENTRAL_SHOPS){
 assert(canStand(s.x,s.z,.55));assert(!canStand(s.bx,s.bz,.55));assert.equal(shopAt(s),s);
 const overlap=OBSTACLES.filter(([x,z,w,d])=>Math.abs(x-s.bx)<(w+s.w)/2&&Math.abs(z-s.bz)<(d+s.d)/2);
 assert.equal(overlap.length,1,s.name);
}
let stage='wait';assert.equal(solarAdvance(stage,'take'),'wait');stage=solarAdvance(stage,'day');assert.equal(solarTarget(stage),ELECTRIC);
stage=solarAdvance(stage,'take');assert.equal(solarTarget(stage),CONVENIENCE);stage=solarAdvance(stage,'install');assert.equal(stage,'done');assert.equal(solarAdvance(stage,'install'),'done');
assert.equal(solarTarget(stage),null);
const w={phase:'night',night:1,cloud:1,rain:1,flash:1,dark:true,ready:true};
assert.equal(sunriseWeather(w,null,false),w);assert.equal(sunriseWeather(w,1,true),w);
assert.equal(sunriseWeather(w,0,false).rain,0);assert.equal(sunriseWeather(w,.5,false).night,.5);
assert.deepEqual(sunriseWeather(w,1,false),{phase:'day',cloud:0,night:0,rain:0,flash:0,dark:false,ready:true});
console.log('Three walkable and non-overlapping storefronts, ordered solar sequence, and daylight after restoration');
