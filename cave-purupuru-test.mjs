import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {bindCave, purupuruPose} from './dist/cave-stage.mjs';

const data=readFileSync(new URL('./dist/characters/purupuru-cave.webp',import.meta.url));
assert.equal(data.toString('ascii',8,12),'WEBP');
assert(data.length<35000);
assert(purupuruPose(.105,0).sx>purupuruPose(.105).sx+.06);
assert.equal(purupuruPose(10,0).sy.toFixed(4),purupuruPose(10).sy.toFixed(4));

let runFrame, fakeImage;
globalThis.Image=class {constructor(){fakeImage=this;this.complete=true;this.naturalWidth=110;this.naturalHeight=146;}};
globalThis.requestAnimationFrame=cb=>(runFrame=cb,1);
globalThis.cancelAnimationFrame=()=>{};
globalThis.window=globalThis.document={addEventListener(){}};
const drawn=[];
const g=new Proxy({drawImage(...args){drawn.push(args)}},{get:(obj,key)=>obj[key]??(()=>{})});
const ui=new Map();
const dialog={
 querySelector(id){if(!ui.has(id))ui.set(id,{focus(){},getContext(){return g}});return ui.get(id)},
 querySelectorAll(){return []},addEventListener(){},showModal(){},dataset:{},
};
bindCave(dialog);
ui.get('#caveStart').onclick();
runFrame(1000);
assert(fakeImage.src.endsWith('/characters/purupuru-cave.webp'));
assert.equal(drawn.length,1);
assert.equal(drawn[0][0],fakeImage);
assert(Math.abs(drawn[0][1]+drawn[0][3]/2-10.5)<.001);
assert(Math.abs(drawn[0][2]+drawn[0][4]-7.83)<.001);
runFrame(1030);
assert.notEqual(drawn[1][3],drawn[0][3]);
console.log('Original model sprite loads through the cave renderer, is centered on the companion tile, and visibly changes width each step.');
