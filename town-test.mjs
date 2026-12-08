import assert from 'node:assert/strict';
import {SPOTS,START,GARAGE,canStand,move,nearest} from './dist/town-data.mjs';
function flood(start,r){
 const q=[[Math.round(start.x),Math.round(start.z)]],seen=new Set([q[0].join(',')]);
 for(let i=0;i<q.length;i++){const [x,z]=q[i];for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=[x+a,z+b],id=k.join(',');if(!seen.has(id)&&canStand(...k,r)){seen.add(id);q.push(k);}}}return q;
}
for(const [start,r] of [[START,.55],[GARAGE,1.3]]){const q=flood(start,r);for(const s of SPOTS)assert(q.some(([x,z])=>Math.hypot(x-s.x,z-s.z)<=4),s.name+' unreachable');}
assert.equal(nearest(START).i,0);assert(canStand(START.x,START.z));
assert(!canStand(SPOTS[0].bx,SPOTS[0].bz));
const a={...START};move(a,0,-3,.55);assert.equal(a.z,17);
console.log('All six sites reachable on foot and by vehicle; walk bounds checked');
