import * as T from './vendor/three.module.min.js';
import {FARM,CROPS,RICE,CHANNEL,FIELD_PATHS,cropRows,irrigationProgress} from './farm.mjs?v=123';

export function buildFarmWorld(scene,paint){
 const farm=new T.Group();scene.add(farm);
 const b=new T.BoxGeometry(1,1,1),s=new T.SphereGeometry(1,9,6);
 function block(x,y,z,w,h,d,color,anchor=farm,geometry=b){
  const m=new T.Mesh(geometry,paint(color));m.position.set(x,y,z);m.scale.set(w,h,d);anchor.add(m);return m;
 }
 for(const [x,z,w,d] of FIELD_PATHS)block(x,.056,z,w,.09,d,0xceaf86);
 const earth=0xa98567,bank=0xbc986c;
 block(FARM.x+1,.021,FARM.z+2,17.4,.065,23,0xa6af7d);
 for(const c of CROPS)block(c.x,.072,c.z,c.w,.13,c.d,earth);
 const r=RICE;
 for(const k of [-1,1]){
  if(k===1)block(r.x+r.w*.5,.18,r.z,.32,.32,r.d+.30,bank);
  block(r.x-r.w*.5,.18,r.z+k*(r.d+.91)/4,.32,.32,(r.d-.91)/2+.15,bank);
  block(r.x,.18,r.z+k*r.d*.5,r.w,.32,.32,bank);
 }
 const cx=(CHANNEL.x0+CHANNEL.x1)/2,cw=CHANNEL.x1-CHANNEL.x0;
 block(cx,.065,CHANNEL.z,cw,.12,1.05,0x877e61);
 const water=new T.Group();farm.add(water);water.visible=false;
 const flow=block(cx,.16,CHANNEL.z,cw,.13,.65,0x78b9be,water);
 const paddy=block(r.x,.161,r.z,r.w-.34,.10,r.d-.34,0x8abbbb,water);
 const ripples=Array.from({length:9},(_,i)=>block(80,.226,r.z,.62+i%3*.16,.007,.042,0xc7e1ce,water));
 const gate=block(CHANNEL.x0+.65,.44,r.z,.15,.65,.90,0xa97554);
 for(const sign of [-1,1])block(CHANNEL.x0+.65,.39,r.z+sign*.46,.13,.69,.13,0xba8c60);
 for(const x of [80.6,82.9,94.8])block(x,.38,25.5,.15,.75,.16,0x8c6c55);
 for(const x of [81.75,88.85])block(x,.57,25.5,x===81.75?2.5:11.9,.11,.13,0xc09265);
 const crops=CROPS.map(c=>{
  const bed=new T.Group();farm.add(bed);const sprouts=[],produce=[];
  for(const [x,z] of cropRows(c)){
   const sprout=new T.Group();sprout.position.set(x,c===r?.225:.148,z);bed.add(sprout);sprouts.push(sprout);
   if(c===r){
    block(0,.30,0,.063,.60,.055,0x719153,sprout);
    const leaf=block(.12,.23,0,.07,.42,.09,0x92a655,sprout);leaf.rotation.z=-.61;
    produce.push(block(.02,.61,0,.088,.19,.072,c.color,sprout,s));
   }else{
    const size=c.id==='tomato'?.78:1;
    block(0,.11,0,.32*size,.19,.25,0x66894f,sprout,s);
    const leaf=block(.16,.18,.08,.21,.09,.12,0x91a75d,sprout,s);leaf.rotation.z=.27;
    if(c.id==='tomato'){block(0,.38,0,.052,.76,.052,0x97744c,sprout);produce.push(block(.13,.38,.027,.15,.145,.13,c.color,sprout,s),block(-.09,.28,.12,.115,.119,.108,c.color,sprout,s));}
    else if(c.id==='carrot')produce.push(block(0,.106,.09,.092,.14,.09,c.color,sprout,s));
    else {produce.push(block(-.12,.126,.24,.27,.14,.25,c.color,sprout,s));}
   }
  }
  return {c,bed,sprouts,produce};
 });
 block(94.4,.27,30.0,.70,.48,.64,0xad7b55);
 block(94.4,.49,30.0,.76,.09,.7,0xd1a871);
 return (t,cast,calm)=>{
  const {channel,paddy:fill}=irrigationProgress(cast.wet,calm?Infinity:cast.irrigationAge);
  water.visible=cast.wet;gate.position.y=.44+.48*Math.min(1,channel*4);
  flow.visible=channel>0;flow.scale.x=cw*channel;flow.position.x=CHANNEL.x0+flow.scale.x/2;
  paddy.visible=fill>0;paddy.scale.x=(r.w-.34)*fill;paddy.position.x=r.x-(r.w-.34)/2+paddy.scale.x/2;
  for(let i=0;i<ripples.length;i++){
   const l=ripples[i],f=(i*.37+(calm?0:t*.36))%1;
   l.visible=i<3?channel===1:fill===1;
   l.position.x=i<3?CHANNEL.x0+f*cw:r.x+r.w*(f-.5)*.84;
   l.position.z=i<3?r.z+(i-1)*.16:r.z+Math.sin(i*2.1)*2.6;
  }
  for(const {c,bed,sprouts,produce} of crops){
   bed.visible=c===r?fill>0:cast.wet;const ready=cast.ready.includes(c.id);
   for(const a of sprouts)a.scale.y=ready?1:.37;
   for(const a of produce)a.visible=ready;
  }
 };
}
