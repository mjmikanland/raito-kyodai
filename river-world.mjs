import * as T from './vendor/three.module.min.js';
import {RIVER,riverX,HYDRO,WIND,poweredRenewable} from './renewables.mjs?v=66';
export function buildRiverWorld(scene,paint){
 function strip(color,half,y){
  const v=[],j=[],uv=[];
  for(let i=0;i<=84;i++){const z=RIVER.z0+(RIVER.z1-RIVER.z0)*i/84,x=riverX(z);v.push(x-half,y,z,x+half,y,z);uv.push(0,i/84,1,i/84);if(i){const a=i*2;j.push(a-2,a,a-1,a-1,a,a+1);}}
  const g=new T.BufferGeometry();g.setIndex(j);g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
  scene.add(new T.Mesh(g,paint(color)));
 }
 strip(0x8b9f7d,RIVER.half+.23,.085);strip(0x6da7ab,RIVER.half,.094);
 const c=new T.BoxGeometry(1,1,1),C=new T.CylinderGeometry(1,1,1,16),S=new T.SphereGeometry(1,12,8);
 const piece=(geo,parent,x,y,z,a,b,d,col)=>{
  const o=new T.Mesh(geo,typeof col==='number'?paint(col):col);o.position.set(x,y,z);o.scale.set(a,b,d);parent.add(o);return o;
 };
 const lines=Array.from({length:29},(_,i)=>piece(c,scene,0,.109,0,.10,.012,.77+(i%4)*.25,0xc0d8c7));
 for(const z of RIVER.bridges){
  const x=riverX(z);
  piece(c,scene,x,.125,z,4.7,.11,4.69,0xa16b52);
  for(let i=0;i<9;i++)piece(c,scene,x,.196,z+(i-4)*.49,4.67,.044,.48,i%2?0xc89e78:0xd6b18b);
  for(const s of [-1,1]){
   piece(c,scene,x,.62,z+s*2.27,4.71,.13,.20,0xae7e62);
   for(const j of [-1,0,1])piece(c,scene,x+j*2.14,.37,z+s*2.27,.16,.69,.20,0x9d7259);
  }
 }
 const hydro=new T.Group();scene.add(hydro);const wx=riverX(HYDRO.z)-1.57;
 piece(c,hydro,wx-.58,.45,HYDRO.z,.59,.9,2.6,0xae8362);
 const wheel=new T.Group();wheel.position.set(wx,1.43,HYDRO.z);hydro.add(wheel);
 for(const delta of [-.30,.30]){
  const r=piece(C,wheel,delta,0,0,1.25,.080,1.25,0xa07455);r.rotation.z=Math.PI/2;
 }
 for(let i=0;i<8;i++){
  const part=new T.Group();wheel.add(part);part.rotation.x=i*Math.PI/4;
  piece(c,part,0,.74,0,.30,1.03,.16,0xcc9969);piece(c,part,0,1.26,0,.77,.27,.22,0xa87652);
 }
 const hub=piece(C,wheel,0,0,0,.23,.83,.23,0x736857);hub.rotation.z=Math.PI/2;
 const pylon=piece(c,scene,HYDRO.x+.85,.89,HYDRO.z,1.02,1.74,.90,0xc1a17d);
 const off=paint(0x5c7172),on=new T.MeshStandardMaterial({color:0xffd777,emissive:0xffb14f,emissiveIntensity:1.15});
 const waterLight=piece(S,scene,HYDRO.x+.85,1.67,HYDRO.z+.46,.20,.21,.074,off);
 const windBase=new T.Group();scene.add(windBase);windBase.position.set(WIND.bx,0,WIND.bz);
 piece(S,windBase,-1.7,.03,.45,5.2,.77,4.55,0x9eb184);
 piece(C,windBase,0,.24,0,1.06,.43,1.06,0xbb9979);
 const stand=new T.Group();windBase.add(stand);
 piece(new T.CylinderGeometry(.19,.37,1,12),stand,0,3.0,0,1,5.5,1,0xf2e4be);
 piece(S,stand,0,5.78,-.25,.39,.31,.58,0xe7d3a3);
 const fan=new T.Group();stand.add(fan);fan.position.set(0,5.78,-.77);
 for(let i=0;i<3;i++){
  const blade=new T.Group();fan.add(blade);blade.rotation.z=i*2*Math.PI/3;
  piece(S,blade,.09,1.38,0,.30,1.31,.114,0xfcf0d2);
 }
 piece(S,fan,0,0,-.16,.32,.32,.23,0xb28967);
 const windLight=piece(S,windBase,.55,.86,-.22,.15,.15,.15,off);
 return (t,state,calm)=>{
  for(const [i,l] of lines.entries()){
   const z=RIVER.z0+((i*7.43+(calm?0:t*2.7))%(RIVER.z1-RIVER.z0));
   l.position.x=riverX(z)+Math.sin(i*2.26)*1.18;l.position.z=z;
   l.visible=!RIVER.bridges.some(k=>Math.abs(k-z)<2.3);
  }
  const waterOn=poweredRenewable(state,'hydro'),windOn=poweredRenewable(state,'wind');
  wheel.rotation.x=waterOn&&!calm?t*1.85:.12;waterLight.material=waterOn?on:off;
  stand.visible=windOn;windLight.material=windOn?on:off;
  fan.rotation.z=windOn&&!calm?-t*1.7:.25;
 };
}
