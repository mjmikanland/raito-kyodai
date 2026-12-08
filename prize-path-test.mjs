import assert from 'node:assert/strict';
import {bambooCoins,nearbyCoin,visiblePathCoins} from './dist/bamboo-coins.mjs';
import {newReunion,recruitLeft,leaveAfterReunion} from './dist/first-reunion.mjs';
import {prizes,targetPrize} from './dist/kakukaku-arcade/prizes.mjs';
import {Ledger,KEY,readCollected} from './dist/kakukaku-arcade/ledger.mjs';
import {canStand} from './dist/town-data.mjs';
assert.deepEqual(prizes.slice(4).map(x=>x.name),['らいと','れふと','カクカクShiro']);
for(const p of prizes)assert.equal(targetPrize(p.x,p.z),p.id);
const store=new Map(),storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
let ledger=new Ledger(storage);
const reunion=newReunion(),already=new Set([bambooCoins[0].id]);
assert.deepEqual(visiblePathCoins(reunion,already),[]);
assert.equal(ledger.state.coins.bronze,1);
recruitLeft(reunion);
assert.deepEqual(visiblePathCoins(reunion,new Set()),bambooCoins);
assert.deepEqual(visiblePathCoins(reunion,already),bambooCoins.slice(1));
leaveAfterReunion(reunion);
assert.deepEqual(visiblePathCoins(reunion,already),bambooCoins.slice(1));
for(const coin of bambooCoins){
 assert(canStand(coin.x,coin.z));assert.equal(nearbyCoin({x:0,z:coin.z},readCollected(storage)).id,coin.id);
 assert(ledger.collect(coin.id));assert.equal(ledger.collect(coin.id),false);
}
ledger=new Ledger(storage);assert.equal(ledger.state.coins.bronze,4);assert.equal(readCollected(storage).size,3);
assert.deepEqual(visiblePathCoins(reunion,readCollected(storage)),[]);
assert(!ledger.collect('any-other'));assert.equal(nearbyCoin(bambooCoins[2],readCollected(storage)),undefined);
for(const p of prizes.slice(4)){ledger.exchange('bronze');ledger.begin(p.id);ledger=new Ledger(storage);ledger.finish();ledger.finish();}
assert.deepEqual(ledger.state.collection,[0,0,0,0,1,1,1]);assert.equal(ledger.state.coins.bronze,1);
store.set(KEY,JSON.stringify({version:2,revision:7,coins:{bronze:5,silver:0,gold:0},plays:2,collection:[3,2,1,0],attempts:7,pending:{id:7,prize:3}}));
ledger=new Ledger(storage);assert.equal(ledger.state.coins.bronze,5);assert.equal(ledger.state.plays,2);
assert.deepEqual(ledger.state.collection,[3,2,1,0,0,0,0]);ledger.finish();assert.deepEqual(ledger.state.collection,[3,2,1,1,0,0,0]);
console.log('Seven prizes and rotation selection; three pickups are on foot, permanent and spendable; v2 records and pending grants survive');
