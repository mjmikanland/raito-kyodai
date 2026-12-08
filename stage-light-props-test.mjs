import assert from 'node:assert/strict';
import {LED,PLASMA,bindLed,plasmaFrame} from './dist/stage-light-props.mjs';
import {walkable,START_CAVE,UFO_HOME,distance} from './dist/underworld.mjs';
assert(walkable(PLASMA.x,PLASMA.z));assert(walkable(LED.x,LED.z,true));
assert(distance(START_CAVE,PLASMA)>45&&distance(LED,UFO_HOME)>15);
assert.deepEqual(plasmaFrame(0,0),[0,0]);assert.deepEqual(plasmaFrame(-Math.PI/2,1/9),[3,1]);
assert.deepEqual(plasmaFrame(Math.PI/2,2/9),[1,2]);assert.deepEqual(plasmaFrame(0,1/3),[0,0]);assert.deepEqual(plasmaFrame(0,2/9,true),[0,0]);
const button={},note={},section={dataset:{},querySelector:q=>q==='button'?button:note};
let cleared=0,clicks=0;
const led=bindLed(section,()=>cleared++,()=>clicks++);
led.reset();assert.equal(section.dataset.step,'0');assert.match(button.textContent,/スイッチ/);
for(let i=1;i<=4;i++){button.onclick();assert.equal(section.dataset.step,String(i));}
assert(button.disabled);assert.equal(clicks,3);assert.equal(cleared,1);assert.match(note.textContent,/放熱板/);
button.onclick();assert.equal(cleared,1);
led.reset();assert.equal(button.disabled,false);assert.equal(section.dataset.step,'0');
console.log('Stage 2 plasma orientations and cadence, Stage 3 fixture placement and optional LED sequence verified.');
