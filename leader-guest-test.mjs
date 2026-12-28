import assert from 'node:assert/strict';
import {leaderAvailable,coreOrder,readParty,characterNames} from './dist/party.mjs';
assert.deepEqual(characterNames,['らいと','れふと','みかんくん','ゆーじーびーつくん','かわきち']);
for(let n=0;n<5;n++){assert(leaderAvailable(n,true,true,true));assert.equal(readParty({hero:n,mikanJoined:true,ugbeatsJoined:true,kawakichiJoined:true}).hero,n);}
assert(!leaderAvailable(3,true,false,true));assert(!leaderAvailable(4,true,true,false));assert.equal(readParty({hero:4,kawakichiJoined:false}).hero,0);
assert.deepEqual(coreOrder(3,true),[0,1,2]);assert.deepEqual(coreOrder(4,false),[0,1]);assert.deepEqual(coreOrder(2,true),[2,0,1]);
console.log('Five selectable names, joined-only guests, save validation and unique core follower ordering checked.');
