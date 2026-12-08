import assert from 'node:assert/strict';
import {HOME,atHome,homeOn,breakerAction} from './dist/home-state.mjs';
import {hasPower} from './dist/weather.mjs';
import {canStand,move,SPOTS} from './dist/town-data.mjs';
import {readFileSync} from 'node:fs';
assert.equal(SPOTS.length,6);
assert(!canStand(HOME.bx,HOME.bz));assert(canStand(HOME.x,HOME.z));
const p={x:-6.6,z:16}, entryGap=Math.hypot(p.x-HOME.x,p.z-HOME.z);
assert(entryGap<20&&!atHome(p));
while(p.z<HOME.z)assert(move(p,0,.2,.55));
assert(atHome(p));
const supply=mode=>hasPower(mode,-1,HOME.bx);
for(const grid of ['all-dark','second-out','east-only']){
 assert(!supply(grid));assert.equal(homeOn(supply(grid),true),false);
 assert.deepEqual(breakerAction(supply(grid),true),{tripped:true,changed:false});
}
assert(supply('all-lit')); assert(hasPower('all-lit',0,SPOTS[0].bx));
assert(!homeOn(supply('all-lit'),true));
assert(homeOn(supply('all-lit'),breakerAction(true,true).tripped));
assert(!homeOn(true,breakerAction(true,false).tripped));
const html=readFileSync('dist/index.html','utf8');
assert(!html.includes('id="labBreaker"'));assert(html.includes('id="labKnife"'));assert(html.includes('id="homeBreaker"'));
console.log('Home reachable, separate breaker, lab lamp unaffected by home outage, no restoration before supply');

const {nextKitchenVisit,kitchenOptions}=await import('./dist/home-state.mjs');
let visit=nextKitchenVisit(0,false);
assert.deepEqual(kitchenOptions(visit),{kettle:false,micro:false});
assert.equal(nextKitchenVisit(visit,false),0);
visit=nextKitchenVisit(visit,true);
assert.deepEqual(kitchenOptions(visit),{kettle:true,micro:false});
visit=nextKitchenVisit(visit,true);
assert.deepEqual(kitchenOptions(visit),{kettle:true,micro:true});
assert.equal(nextKitchenVisit(visit,true),2);
for(const part of ['なにをのむ？','>みず<','>ジュース<','>おちゃ<','>スープをのむ<','>カップ麺を食べる<','>電子レンジであたためる<'])assert(html.includes(part));
console.log('Kitchen unlocks only in order after rain; all requested choices present.');
