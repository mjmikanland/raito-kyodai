import assert from 'node:assert/strict';
import {coreOrder,setSiblingPresence} from './dist/party.mjs';
import {newReunion,leftJoined,recruitLeft,leaveAfterReunion} from './dist/first-reunion.mjs';
import fs from 'node:fs';
const mk=()=>({pivot:{visible:true},point:{intensity:3},glow:{visible:true},hearts:[{visible:true}]});
const light=mk(),left=mk(),r=newReunion();
const player={x:2,z:5},buddy={x:4,z:9};
function update(driving=false){
 const ids=leftJoined(r)?coreOrder(0,false):[0];
 const views=[light,left],poses=[player,buddy];
 views.forEach((a,id)=>setSiblingPresence(a,ids.includes(id)?poses[id]:undefined,driving));
}
update();assert(light.pivot.visible);assert(!left.pivot.visible);assert.equal(left.point.intensity,0);assert(!left.glow.visible&&!left.hearts[0].visible);
recruitLeft(r);leaveAfterReunion(r);update();assert(light.pivot.visible&&left.pivot.visible);
update(true);assert(!light.pivot.visible&&!left.pivot.visible);
update();assert(light.pivot.visible&&left.pivot.visible);
const world=fs.readFileSync('dist/town-world.mjs','utf8');
assert(world.includes('pivot.visible=false;pivot.scale.setScalar(OUTSIDE_SIBLING_SCALE)'));
assert(world.includes('setSiblingPresence(a,actor,driving)'));
console.log('Before reunion only Light is visible; after reunion both, hidden in vehicle, both return on foot.');
