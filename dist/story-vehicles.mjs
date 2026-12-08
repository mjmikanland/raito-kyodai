import * as T from './vendor/three.module.min.js';
import {softBox} from './story-rounding.mjs?v=61';
export const TOY_CARS=[
 {base:0x92ae76,shoulder:0xa8bd83,roof:0xe8d4a2,bodyShadow:0x667f61,seat:0x79979a,edge:0x536f67,h:1.51,jimny:false},
 {base:0x639287,shoulder:0x80a694,roof:0xebd9ac,bodyShadow:0x446c65,seat:0x769094,edge:0x3e6568,h:1.77,jimny:true},
 {base:0xe3bb64,shoulder:0xf1d487,roof:0xf4da9c,bodyShadow:0x9c8254,seat:0x7194a0,edge:0x527583,h:1.51,solar:true}
];
export function setToyCar(root,n,paint){
 const f=TOY_CARS[n],soft=softBox(.19,4),S=new T.SphereGeometry(1,14,10),C=new T.CylinderGeometry(1,1,1,18);
 function part(geo,x,y,z,w,h,d,color){
  const a=new T.Mesh(geo,typeof color==='number'?paint(color):color);
  a.position.set(x,y,z);a.scale.set(w,h,d);root.add(a);return a;
 }
 const block=(...a)=>part(soft,...a);
 const shadow=new T.Mesh(new T.CircleGeometry(1,24),new T.MeshBasicMaterial({color:0x293638,transparent:true,opacity:.29,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.086;shadow.scale.set(1.13,1.98,1);root.add(shadow);
 block(0,.34,0,1.81,.34,3.37,0x4c534d);
 block(0,.65,0,1.78,.67,3.48,f.base);
 block(0,.86,-1.13,1.70,.27,1.19,f.shoulder);
 const cY=f.jimny?1.26:1.162,cz=f.jimny?.22:.17,d=f.jimny?2.04:1.76;
 block(0,cY,cz,1.62,f.jimny?.76:.60,d,f.seat);
 block(0,f.h,cz,1.67,.237,d+.04,f.roof);
 block(0,.78,.13,1.81,.116,2.92,f.bodyShadow);
 for(const x of [-.815,.815]){
  for(const z of [-.34,.68])block(x,cY+.02,z,.035,.36,.70,0x446867);
  block(x,cY-.02,.16,.045,.52,.11,f.roof);
  block(x,.86,.28,.032,.074,.18,f.roof);
 }
 block(0,.43,-1.77,1.8,.21,.18,0x667267);
 block(0,.43,1.77,1.78,.21,.18,0x667267);
 block(0,.69,-1.755,.62,.24,.05,0x445a55);
 for(let j=-2;j<=2;j++)block(j*.091,.69,-1.79,.036,.13,.020,0x8b9e84);
 const lamps=[];
 for(const x of [-.60,.60]){
  part(S,x,.74,-1.72,.21,.211,.114,0x677466);
  lamps.push(part(S,x,.74,-1.79,.155,.158,.076,0xffe4a6));
  part(S,x,.69,1.716,.15,.129,.093,0xd8786b);
 }
 for(const x of [-.83,.83])for(const z of [-1.065,1.05]){
  let tyre=part(C,x,.375,z,.375,.26,.375,0x3a4643);tyre.rotation.z=Math.PI/2;
  let hub=part(C,Math.sign(x)*.969,.375,z,.198,.042,.198,0xc8c6a9);hub.rotation.z=Math.PI/2;
 }
 if(f.solar){
  block(0,1.652,.17,1.39,.059,1.41,0x3d5f81);
  for(const x of [-.33,0,.33])block(x,1.684,.17,.020,.016,1.35,0xb3d0d7);
  for(const z of [-.22,.17,.54])block(0,1.684,z,1.36,.016,.022,0xadcacb);
 }
 if(f.jimny){
  const tyre=part(C,0,1.04,1.76,.39,.20,.39,0x4e5a53);tyre.rotation.x=Math.PI/2;
  const tireCover=part(C,0,1.04,1.88,.28,.059,.28,f.roof);tireCover.rotation.x=Math.PI/2;
 }
 return lamps;
}
