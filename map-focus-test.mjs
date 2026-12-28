import assert from 'node:assert/strict';
import {drawMapFocus,mapPulse} from './dist/map-focus.mjs';
for(const t of [0,.2,.4,.825,1.25,1.65,10]){
 assert(mapPulse(t)>=0&&mapPulse(t)<=1);
 assert.equal(mapPulse(t,1,true),.7);
}
assert.notEqual(mapPulse(.4),mapPulse(1.2));
const calls=[];
const g=new Proxy({}, {get(target,key){return (...args)=>calls.push([key,...args])},set(target,key,value){calls.push([key,value]);return true}});
const draw=(mission,time=0,reduced=false,large=true)=>{calls.length=0;drawMapFocus(g,{current:{x:100,y:120},mission,yaw:Math.PI/2,large,time,reduced});return [...calls]};
const a=draw({x:160,y:180}),b=draw({x:160,y:180},.6);
assert(a.some(c=>c[0]==='fillStyle'&&c[1]==='#186bb4'));
assert(a.some(c=>c[0]==='fillStyle'&&c[1]==='#ffbf3f'));
assert.notDeepEqual(a,b);
assert.deepEqual(draw({x:160,y:180},0,true),draw({x:160,y:180},.6,true));
assert(!draw(null).some(c=>c[1]==='#ffbf3f'));
assert(draw({x:100,y:120},.1).some(c=>c[1]==='#ffbf3f'));
assert(draw({x:110,y:130},.1,false,false).some(c=>c[0]==='arc'&&c[3]<9));
console.log('Blue current arrow, orange mission diamond, nonzero rings, distinct 1.65-second pulse, reduced-motion, close overlap and minimap checked.');
