import assert from 'node:assert/strict';
import {SIGN_PAD,signTextureWidth,visibleSignBox} from './dist/roof-sign.mjs';
import {ORANGE_HOUSE} from './dist/orange-house.mjs';
import fs from 'node:fs';
const fallback=[...ORANGE_HOUSE.name].reduce((n,c)=>n+(c===' '?15:45),0);
assert(fallback>384-2*SIGN_PAD);
assert(signTextureWidth(fallback)-2*SIGN_PAD>=fallback);
for(const [w,h] of [[320,667],[390,844],[838,1760],[1360,900]]){
 for(const y of [1,h*.28,h*.6,h-1])for(const x of [1,w*.4,w-1]){
  const b=visibleSignBox({x,y,w,h,width:550,height:100});
  assert(b.x-b.width/2>=7-1e-6);
  assert(b.x+b.width/2<=((w<h&&y<h*.36)?w*.70:w-7)+1e-6);
  assert(b.y-b.height/2>=7-1e-6&&b.y+b.height/2<=h-7+1e-6);
 }
 assert.equal(visibleSignBox({x:w+1,y:44,w,h,width:100,height:20}),null);
}
const world=fs.readFileSync('dist/town-world.mjs','utf8');
assert.match(world,/fillText\(s\.name,w\*\.5,49,w-2\*SIGN_PAD\)/);
assert.equal(world.match(/r\.render\(scene,camera\)/g).length,1);
console.log('Full orchard label fits its texture; all signs stay inside viewport on mobile and desktop.');
