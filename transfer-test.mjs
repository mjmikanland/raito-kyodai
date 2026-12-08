import assert from 'node:assert/strict';
import {transferStatus} from './dist/transfer.mjs';
const good={started:true,storyLock:false,labPower:true,homePower:true};
assert.equal(transferStatus(good),'');
assert.match(transferStatus({...good,started:false}),/さいしょ/);
assert.match(transferStatus({...good,storyLock:true}),/ミッション/);
for(const k of ['labPower','homePower'])assert.match(transferStatus({...good,[k]:false}),/でんき/);
