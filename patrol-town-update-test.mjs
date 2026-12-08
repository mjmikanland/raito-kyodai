import assert from 'node:assert/strict';
import {ROPE,ropeEndAt,beginTightrope,tightropeStep,tightropePose} from './dist/tightrope.mjs';
import {isCroissantGift,kissEnd,kissActive} from './dist/kiss-hearts.mjs';
import {TOWERS,TRANSMISSION,SUBSTATION_TERMINAL} from './dist/pylons.mjs';
import {SPOTS,OBSTACLES,canStand} from './dist/town-data.mjs';
import {entranceSide} from './dist/story-town.mjs';
import {Ledger,KEY,readCollected} from './dist/kakukaku-arcade/ledger.mjs';
import {prizes,targetPrize} from './dist/kakukaku-arcade/prizes.mjs';
import {bambooCoins} from './dist/bamboo-coins.mjs';
assert(isCroissantGift('croissant','ai'));assert(!isCroissantGift('bread','ai'));assert(!isCroissantGift('croissant','kurari'));
assert(kissActive(kissEnd(50),60049));assert(!kissActive(kissEnd(50),60050));
for(const a of [ROPE.x,ROPE.toX]){
 const p={x:a,z:ROPE.z};assert(canStand(p.x,p.z));assert.equal(ropeEndAt(p),a);
 let s=beginTightrope(a),r;for(let i=0;i<300&&!r;i++)r=tightropeStep(s,1/60,-.8*s.lean,1);assert.equal(r,'clear');assert.equal(tightropePose(s).x,s.to);
 s=beginTightrope(a);for(let i=0;i<300;i++)if((r=tightropeStep(s,1/60,1,1)))break;assert.equal(r,'fall');
}
const pre=SPOTS[2];assert.equal(entranceSide(pre.bx,pre.bz,pre.w,pre.d,pre),'west');assert.equal(entranceSide(-16,16,16,16,SPOTS[0]),'east');
assert(TOWERS[2].z>pre.bz+pre.d/2+3);assert(SUBSTATION_TERMINAL.z>pre.bz+pre.d/2);
for(const track of TRANSMISSION)for(const [x,,z] of track)assert(!OBSTACLES.some(([a,b,w,d])=>Math.abs(x-a)<w/2&&Math.abs(z-b)<d/2));
const orig={version:3,revision:8,coins:{bronze:2,silver:1,gold:3},plays:2,collection:[1,2,3,4,5,6],pending:{id:9,prize:5},attempts:9,collected:[bambooCoins[0].id]};
let raw=JSON.stringify(orig);
const storage={getItem:k=>k===KEY?raw:null,setItem(k,v){assert.equal(k,KEY);raw=v;}};
assert.equal(readCollected(storage).size,1);
const ledger=new Ledger(storage);assert.equal(ledger.error,'');assert.deepEqual(ledger.state.collection,[...orig.collection,0]);assert.deepEqual(ledger.state.coins,orig.coins);
assert.deepEqual(ledger.state.pending,orig.pending);ledger.finish();
const x=prizes.at(-1);assert.equal(targetPrize(x.x,x.z),x.id);ledger.begin(x.id);ledger.finish();assert.equal(ledger.state.collection[x.id],1);assert.equal(ledger.state.collection[5],7);
console.log('Tower routing and entrances, both rope directions and fall, 60s reward, and Shiro prize/legacy save pass.');
const {CAVE,createCave,caveStep,cavePoint,cavePulse}=await import('./dist/cave-stage.mjs');
const seen=new Set(['1,1']),queue=[[1,1]],types=new Set();
while(queue.length){
 const [x,y]=queue.shift();types.add(CAVE[y][x]);
 for(const [i,j] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]){
  const key=i+','+j;if(CAVE[j]?.[i]&&CAVE[j][i]!=='#'&&!seen.has(key)){seen.add(key);queue.push([i,j]);}
 }
}
for(const mark of ['w','h','a','b','c','P','E'])assert(types.has(mark));
const game=createCave(),collect=c=>{const row=CAVE.findIndex(x=>x.includes(c));game.p=cavePoint(CAVE[row].indexOf(c),row);return caveStep(game,0,0,0);};
assert.match(collect('E'),/ひつよう/);game.hp=2;assert.match(collect('h'),/かいふく/);assert.equal(game.hp,3);assert.match(collect('w'),/つえ/);
game.monsters[0].x=game.p.x;game.monsters[0].y=game.p.y;assert.match(cavePulse(game),/ひるんだ/);assert(game.monsters[0].stun>0);
for(const item of ['a','b','c','P'])collect(item);
assert.match(collect('E'),/ステージ2 クリア/);assert.equal(game.status,'clear');
console.log('Cave reachability, health recovery, weapon stun, companion and exit verified.');
