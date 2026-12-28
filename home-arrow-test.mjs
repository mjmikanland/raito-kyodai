import assert from 'node:assert/strict';
import {HOME} from './dist/home-state.mjs';
import {homeArrowLift} from './dist/patrol-guide.mjs';
const eq=(a,b)=>assert(Math.abs(a-b)<1e-7);
eq(homeArrowLift(HOME,0),0);eq(homeArrowLift(HOME,.725),.88);
eq(homeArrowLift(HOME,1.45),0);
for(let t=0;t<10;t+=.02){
 const s=homeArrowLift(HOME,t,false);assert(s>=0&&s<=.88);
 assert.equal(homeArrowLift(HOME,t,true),0);
 assert.equal(homeArrowLift({x:HOME.x+1,z:HOME.z},t),0);
 assert.equal(homeArrowLift({x:HOME.x,z:HOME.z,porch:true},t),0);
 assert.equal(homeArrowLift(null,t),0);
}
console.log('Home arrow smooth 1.45-second cycle, 0.88 excursion, reduced motion and non-home markers verified.');
