import assert from 'node:assert/strict';
import {LIVE_GENERATOR as g,LIVE_STAGE as stage,liveOpen,liveReach,liveStep,liveTrial,bindLiveGenerator} from './dist/live-generator.mjs';
import {canStand,move} from './dist/town-data.mjs';
for(const [energy,day,done,want] of [[false,true,false,false],[true,false,false,false],[true,true,true,false],[true,true,false,true]]){
 assert.equal(liveOpen({energy,day,done}),want);
}
assert.equal(liveReach({x:g.x+4.4,z:g.z}),false);
assert.equal(liveReach({x:g.x+2,z:g.z}),true);
assert.equal(liveTrial('?playtest=1&scenario=live'),true);
assert.equal(liveTrial('?playtest=1&scenario=stage3'),false);
assert.equal(liveStep(2,true),2);
assert.equal(liveStep(0,false),0);
assert.equal(canStand(stage.x,stage.z),false);
assert.equal(canStand(g.x,g.z),false);
const p={x:g.x+4.4,z:g.z};
assert.equal(canStand(p.x,p.z),true);
for(let i=0;i<20;i++)move(p,-.12,0,.56);
assert.equal(liveReach(p),true);
class El extends EventTarget { focus(){} click(){this.dispatchEvent(new Event('click'));} }
const els=Object.fromEntries(['liveStep','liveClose','liveNote','liveCircuitState'].map(k=>['#'+k,new El()]));
let completed=0;const dialog={open:false,dataset:{},querySelector:k=>els[k],showModal(){this.open=true},close(){this.open=false}};
const open=bindLiveGenerator(dialog,{complete:()=>completed++,powered:()=>completed>0,next:()=>'つぎは でんきやさんへ。'});
const step=els['#liveStep'],close=els['#liveClose'];
open();assert.equal(dialog.dataset.step,0);step.click();assert.equal(dialog.dataset.step,1);close.click();step.click();assert.equal(completed,0);
open();assert.equal(dialog.dataset.step,0);step.click();step.click();step.click();assert.equal(completed,1);assert.equal(step.hidden,true);assert.match(els['#liveNote'].textContent,/あかりが ついた.*でんきやさん/);
close.click();open();assert.equal(dialog.dataset.step,2);assert.equal(completed,1);
console.log('Generator gate, walking access, steps, cancel, completion and lit revisit pass.');
