import assert from 'node:assert/strict';
import {newCell,orangeCell,cellActive,ORANGE_TREE,ORANGE_PICK,ORANGE_NOTE,orangeNearby} from './dist/orange-cell.mjs';
import {canStand,ROADS_X,ROADS_Z} from './dist/town-data.mjs';
import {BAMBOO,STALKS} from './dist/bamboo.mjs';
assert(!canStand(ORANGE_TREE.x,ORANGE_TREE.z));
assert(canStand(ORANGE_PICK.x,ORANGE_PICK.z));
assert(ORANGE_TREE.z<STALKS[0].z&&Math.hypot(ORANGE_TREE.x-BAMBOO.entry.x,ORANGE_TREE.z-BAMBOO.entry.z)<14);
assert(!orangeNearby(BAMBOO.saw));
for(const [p,w,h] of [[ORANGE_TREE,ORANGE_TREE.soilX,ORANGE_TREE.soilZ],[ORANGE_PICK,0,0]]){
 assert(ROADS_X.every(x=>Math.abs(x-p.x)-w>5.52));
 assert(ROADS_Z.every(z=>Math.abs(z-p.z)-h>5.52));
}
assert.match(ORANGE_NOTE,/あとで じっけんしつで じっけんしよう/);
assert(orangeNearby(ORANGE_PICK));
let s=newCell();
for(const op of ['extra','wire','zinc','copper'])s=orangeCell(s,op);
assert.deepEqual(s,newCell());
s=orangeCell(s,'fruit');s=orangeCell(s,'zinc');s=orangeCell(s,'wire');assert(!s.wired);
s=orangeCell(s,'copper');s=orangeCell(s,'wire');assert(s.wired&&!cellActive(s));
s=orangeCell(s,'extra');assert(s.fruit===4&&cellActive(s));assert.equal(orangeCell(s,'extra').fruit,4);
s=orangeCell(s,'tone');assert(s.device==='tone'&&cellActive(s));
console.log('Pickup is accessible; circuit requires both metals and wires, LEDs and melody work in the simulated multi-cell circuit.');
