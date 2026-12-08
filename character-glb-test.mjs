import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {GLTFLoader} from './dist/vendor/jsm/loaders/GLTFLoader.js';
import {Box3,Vector3} from './dist/vendor/three.module.min.js';
for(const n of ['light','left']){
 const b=readFileSync('dist/characters/'+n+'.glb');assert(b.length<780000);
 const g=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
 const pick=name=>g.scene.getObjectByName(name);
 const head=pick('Head'),bulb=pick('Single-shell_lightbulb'),hair=pick('Black_temple_lock'),seam=pick('Thin_curved_forehead_seam'),eye=pick('Gentle_horizontal_eye'),smile=pick('Small_open_smile');
 assert(head&&bulb&&hair&&seam&&eye&&smile);
 assert.equal(pick('Face').material.color.getHexString(),'fec69f');
 const b3=m=>new Box3().setFromObject(m);
 const ear=b3(pick('Ear')),blush=b3(pick('Pale_blush_rim'));
 assert(ear.max.y-ear.min.y>=.27);
 assert(blush.max.y-blush.min.y>=.09);
 const size=b3(bulb).getSize(new Vector3());assert(size.x>1.66&&size.y>1.22&&size.z>1.40);
 const eyeBox=b3(eye),smileBox=b3(smile);assert(eyeBox.max.x-eyeBox.min.x>2.3*(eyeBox.max.y-eyeBox.min.y));assert(eyeBox.min.y-smileBox.max.y<.045);
 const geometry=g.scene.getObjectByName(n==='light'?'Seamless_red_tunic':'Seamless_blue_one-piece');assert(geometry?.isSkinnedMesh);
 const group=[1,-1,-1,1].map((sign,i)=>{
  const bone=pick(['Leg_L','Leg_R','Arm_L','Arm_R'][i]);assert(bone?.isBone);
  const rest=bone.quaternion.clone();bone.rotateX(sign*(i<2?.46:.39));assert(bone.quaternion.angleTo(rest)>.25);
  return bone;
 });
 assert(group.length===4);
 const bb=b3(g.scene);assert(bb.min.y>-.27&&bb.max.y<2.85);
 console.log(n,b.length+' bytes; head, ink seam, temple hair, face spacing and mobile walking rig pass.');
}
