import assert from 'node:assert/strict';
import {BAKERY_JOB,BAKERY_DOOR,bakerySwitch,outdoorJobPoints,bakeryTrial,BREAD_THANKS} from './dist/bakery-power.mjs';
import {freshJob,triggers} from './dist/patrol-jobs.mjs';
import {canStand,SPOTS} from './dist/town-data.mjs';
import {entranceSide} from './dist/story-town.mjs';
const shop=SPOTS[BAKERY_JOB];
assert.equal(entranceSide(shop.bx,shop.bz,shop.w,shop.d,shop),'west');
assert(canStand(BAKERY_DOOR.x,BAKERY_DOOR.z));assert(Math.abs(shop.bx-shop.w/2-BAKERY_DOOR.x)<2);
for(const [first,second] of [['a','b'],['b','a']]){
 const j=freshJob(BAKERY_JOB,0);
 assert(triggers(j).every(p=>p.indoor));assert.deepEqual(outdoorJobPoints(j,triggers(j)),[]);
 assert.equal(bakerySwitch(j,first,1),'hit');assert.equal(bakerySwitch(j,first,2),'none');assert.equal(bakerySwitch(j,second,3),'clear');assert.equal(bakerySwitch(j,second,4),'none');
}
assert.equal(BREAD_THANKS,'らいとさん\nれふとさん\nありがとう！');
assert(bakeryTrial('?playtest=1&scenario=bakery'));assert(!bakeryTrial('?scenario=bakery'));
console.log('Bakery doorway reachable; no outdoor switches; both lighting orders and reward gating verified.');
