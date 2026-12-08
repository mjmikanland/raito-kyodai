import assert from 'node:assert/strict';
import {BOSS,REMATCH_HITS,freshRematch,freshWorld,levelAction,stepWorld,fireState,rematchUnlocked,rematchTrial,victoryLine} from './dist/underworld.mjs';
assert(!rematchUnlocked(false,true));assert(!rematchUnlocked(true,false));assert(rematchUnlocked(true,true));
assert(rematchTrial('?playtest=1&scenario=rematch'));assert(!rematchTrial('?scenario=rematch'));
const s=freshRematch();
assert(s.staff&&s.friend&&s.powered);
let sawWide=false,sawShield=false;
for(let i=0;i<2400;i++){stepWorld(s,.016,0,0);sawWide||=!!fireState(s)?.wide;sawShield||=s.shield>0;assert.equal(s.hp,3);}
assert(sawWide&&sawShield);assert.equal(s.mode,'rematch');
s.p={x:0,z:-33};assert.match(levelAction(s),/まだ遠い/);assert.equal(s.hits,0);stepWorld(s,.55,0,0);
s.p={x:BOSS.x,z:BOSS.z+15};
for(let i=1;i<=REMATCH_HITS;i++){
 const line=levelAction(s);assert.equal(s.hits,i);
 assert.equal(s.mode,i===REMATCH_HITS?'victory':'rematch');
 assert.equal(levelAction(s),'');assert.equal(s.hits,i);
 if(i===REMATCH_HITS)assert.equal(line,victoryLine);
 stepWorld(s,.56,0,0);
}
const p={...s.p};stepWorld(s,1,1,1);assert.deepEqual(s.p,p);
const a=freshWorld();Object.assign(a,{mode:'battle',staff:true,p:{...BOSS}});for(let i=0;i<10;i++){assert.match(levelAction(a),/きかない/);stepWorld(a,.56,0,0);}assert.equal(a.mode,'battle');
console.log('Rematch gate, flame immunity, 17m charge, 10 distinct successful activations and preserved first encounter verified.');
