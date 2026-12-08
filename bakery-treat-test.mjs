import assert from 'node:assert/strict';
import {createBakeryTreat,kissEnd,kissActive,siblingKiss,heartMotion} from './dist/kiss-hearts.mjs';
const treat=createBakeryTreat();
assert.equal(treat.offerTo('ai'),null,'selection or conversation alone does not count as purchase');
assert.equal(treat.buy('rice'),false);
for(const id of ['croissant','bread','cream']){
 assert(treat.buy(id));assert(!treat.buy('croissant'));
 assert.equal(treat.offerTo('kurari'),null);
 assert.equal(treat.bread,id,'a conversation with another guest does not consume the bread');
 assert.equal(treat.offerTo('ai'),id);assert.equal(treat.offerTo('ai'),null);
}
const start=2817,end=kissEnd(start);
for(const id of [0,1]){
 assert(siblingKiss(kissActive(end,start+59_999),id));
 assert(!siblingKiss(kissActive(end,start+60_000),id));
}
assert(!siblingKiss(true,2));assert.equal(heartMotion(0,0,true).alpha,1);
console.log('Three bread purchases, Ai-only redemption, both sibling targets and 60-second expiry pass.');
