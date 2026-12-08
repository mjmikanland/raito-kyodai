import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {FISH_SPOT,SPECIES,readFishLog,recordFish,stock,grillFish,fishTrial,reaction,fishingOpen,FISH_BITE_WINDOW} from './dist/river-fishing.mjs';
import {canStand} from './dist/town-data.mjs';
import {HYDRO,RIVER,riverX} from './dist/renewables.mjs';
import {SOMEN_SPOT} from './dist/somen.mjs';
assert(canStand(FISH_SPOT.x,FISH_SPOT.z));assert(FISH_SPOT.x<riverX(FISH_SPOT.z)-RIVER.half);
for(const p of [SOMEN_SPOT,HYDRO])assert(Math.hypot(p.x-FISH_SPOT.x,p.z-FISH_SPOT.z)>p.reach+FISH_SPOT.reach);
assert(fishTrial('?playtest=1&scenario=river-fish'));assert(!fishTrial('?scenario=river-fish'));
for(const [t,r] of [[100,'early'],[200,'caught'],[199+FISH_BITE_WINDOW,'caught'],[200+FISH_BITE_WINDOW,'late']])assert.equal(reaction(t,200),r);
assert.equal(fishingOpen({started:true,reunited:true,lineRestored:true,storyBlocked:false}),true);
assert.equal(fishingOpen({started:true,reunited:true,lineRestored:true,storyBlocked:true}),false);
let log=readFishLog(null);assert.equal(grillFish(log,'ayu'),null);
assert.equal(recordFish(log,'tuna',20),null);assert.equal(recordFish(log,'ayu',82),null);
log=recordFish(log,'ayu',22);log=recordFish(log,'ayu',18);log=recordFish(log,'yamame',25);
assert.equal(stock(log,'ayu'),2);log=grillFish(log,'ayu');
assert.deepEqual(readFishLog(JSON.parse(JSON.stringify(log))),log);
assert.deepEqual(log,{ayu:{caught:2,best:22,grilled:1},yamame:{caught:1,best:25,grilled:0}});
log=grillFish(log,'ayu');assert.equal(grillFish(log,'ayu'),null);assert.equal(stock(log,'yamame'),1);
const path='dist/props/river-fish/',catalog=JSON.parse(readFileSync(path+'source.json','utf8'));
for(const [key,row] of Object.entries(catalog)){
 const bytes=readFileSync(path+key+'.glb');assert.equal(bytes.toString('ascii',0,4),'glTF');
 assert.equal(bytes.length,row.size);assert.equal(createHash('sha256').update(bytes).digest('hex'),row.sha256);
 if(SPECIES.some(f=>f.id===key)){const j=JSON.parse(bytes.toString('utf8',20,20+bytes.readUInt32LE(12)));assert(j.animations.some(x=>x.name==='Tail_Idle'));}
}
console.log('River access, bite window, persistent catch records and independent grill counts, four original GLBs verified.');
