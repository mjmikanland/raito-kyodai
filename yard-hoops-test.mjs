import assert from 'node:assert/strict';
import {BALL,COURT,HOOP,TIP_POINT,RANGE_POINT,atCourt,aimAtHoop,newHoops,pickupBall,shootBall,hoopStep,yardSwipeX} from './dist/yard-hoops.mjs';
import {canStand,move} from './dist/town-data.mjs';
import {HOME} from './dist/home-state.mjs';
assert(HOME.bx-HOME.w/2>COURT.x+COURT.w/2);
for(const p of [BALL,HOOP,TIP_POINT,RANGE_POINT,COURT])assert(atCourt(p)&&canStand(p.x,p.z,.55));
const path={x:HOME.x,z:HOME.z};
while(path.z<41)assert(move(path,0,.1,.55));
while(path.x>BALL.x)assert(move(path,-.1,0,.55));
while(path.z>BALL.z)assert(move(path,0,-.1,.55));
const toward={yaw:-Math.PI/2};
const s=newHoops();
assert(!pickupBall(s,HOME));
assert(pickupBall(s,{...BALL,...toward}));
const p={...BALL,...toward,walking:true};
let max=0,min=2;
for(let i=0;i<64;i++){p.x-=.025;hoopStep(s,p,.016);max=Math.max(max,s.ball.y);min=Math.min(min,s.ball.y);}
assert(max-min>.95);assert(Math.abs(s.ball.x-p.x)<1);
const wait=d=>{const seen=[];for(let i=0;i<3/d;i++){const e=hoopStep(s,p,d);if(e)seen.push(e);}return seen;};
for(const [mark,score] of [[TIP_POINT,2],[RANGE_POINT,3]]){
 Object.assign(p,mark,toward);
 if(s.mode==='idle')assert(pickupBall(s,BALL));
 assert.equal(aimAtHoop(p).points,score);
 assert(shootBall(s,p));
 assert(!shootBall(s,p));
 assert.deepEqual(wait(score===2?.016:.04),['score','return']);
}
assert.equal(s.score,5);assert.deepEqual(s.ball,BALL);
assert(pickupBall(s,BALL));
Object.assign(p,TIP_POINT,{yaw:Math.PI/2});
assert(shootBall(s,p));assert.deepEqual(wait(1/120),['miss','return']);
assert.equal(s.score,5);
assert(pickupBall(s,BALL));assert.equal(hoopStep(s,HOME,.016),'return');
console.log('Backyard has a walkable entrance, ball follows and bounces, 2- and 3-point shots score, misses recycle');

assert.equal(yardSwipeX(28,true),-28);
assert.equal(yardSwipeX(-28,true),28);
assert.equal(yardSwipeX(28,false),28);
