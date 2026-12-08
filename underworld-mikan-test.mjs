import assert from 'node:assert/strict';
import {caveMikanPose,drawCaveMikan} from './dist/underworld-mikan.mjs';
import {readFileSync} from 'node:fs';
const flat=caveMikanPose(0,false),air=caveMikanPose(.32,false);
assert(flat.sx>1.17&&flat.sy<.74&&flat.hop===0);
assert(air.hop>.20&&Math.abs(air.sy-1)<.02);
assert(caveMikanPose(0,false,0).sy<flat.sy);
assert(caveMikanPose(.21,true).hop>.30);
assert(Math.abs(air.sx**2*air.sy-1)<1e-6);
const colored=[],translations=[];
const c=new Proxy({
 translate(...xy){translations.push(xy)},fill(){colored.push(this.fillStyle)},
 createLinearGradient(){return {addColorStop(){}}},
},{get:(o,k)=>o[k]??(()=>{})});
drawCaveMikan(c,24,120,36,.32,false,Infinity,1,0);
assert(colored.includes('#ff3b3b'));
assert(colored.includes('#77b05a'));
assert(translations[0][1]<120);
const view=readFileSync(new URL('./dist/underworld-view.mjs',import.meta.url),'utf8');
assert(view.includes('drawCaveMikan(ctx,'));
assert(!view.includes('purupuru-cave.webp'));
console.log('Same town character preserves red shoes and leaf, hops, flattens and rebounds; active cave view uses it.');
