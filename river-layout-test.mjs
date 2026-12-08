import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {FISH_SPOT,GRILL_SPOT,FISH_CHAIR,GRILL_CHAIRS} from './dist/river-fishing.mjs';
import {craneAlbum} from './dist/collection-menu.mjs';
import {KEY,fresh} from './dist/kakukaku-arcade/ledger.mjs';
import {RIVER,riverX,HYDRO} from './dist/renewables.mjs';
import {ROPE} from './dist/tightrope.mjs';
import {canStand} from './dist/town-data.mjs';
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
assert(dist(FISH_SPOT,GRILL_SPOT)>FISH_SPOT.reach+GRILL_SPOT.reach+.9);
for(const p of [HYDRO,ROPE])assert(dist(p,GRILL_SPOT)>p.reach+GRILL_SPOT.reach);
assert.equal(GRILL_CHAIRS.length,5);assert(GRILL_CHAIRS.every((a,i)=>GRILL_CHAIRS.slice(i+1).every(b=>Math.hypot(a.dx-b.dx,a.dz-b.dz)>.85)));
for(const [p,seats] of [[FISH_SPOT,[FISH_CHAIR]],[GRILL_SPOT,GRILL_CHAIRS]])for(const seat of [{dx:0,dz:0},...seats]){
 const x=p.x+seat.dx,z=p.z+seat.dz;assert(canStand(x,z));assert(x<riverX(z)-RIVER.half-.4);
}
const s=fresh();s.collection[4]=2;
assert.equal(craneAlbum({getItem:key=>key===KEY?JSON.stringify(s):null})[4].count,2);
assert.equal(craneAlbum({getItem:()=>null}).filter(p=>p.count).length,0);
const html=readFileSync('dist/index.html','utf8');
for(const id of ['collectionCrane','collectionGacha','collectionFish','fishGrillImg','grateSquare','mapGrill'])assert.equal(html.split('id="'+id+'"').length,2);
console.log('Two independent reachable spots, six seats, grate, 3 read-only menu albums verified.');
