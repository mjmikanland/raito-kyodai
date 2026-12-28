import {RIVER,riverX} from './renewables.mjs?v=66';

export const FARM=Object.freeze({x:87.6,z:26.5,w:17,d:21,name:'川むこうの たんぼ'});
export const GROW_MS=12000;
export const RICE=Object.freeze({id:'rice',name:'おこめ',x:86.1,z:21.0,w:12.6,d:6.5,reach:4.5,color:0xdfbd64});
export const CROPS=Object.freeze([
 RICE,
 {id:'carrot',name:'にんじん',x:83.1,z:32.0,w:5.4,d:4.8,reach:3.35,color:0xec9051},
 {id:'tomato',name:'トマト',x:89.8,z:32.0,w:5.4,d:4.8,reach:3.35,color:0xd66552},
 {id:'pumpkin',name:'かぼちゃ',x:90.7,z:37.1,w:5.4,d:3.5,reach:3.35,color:0xe9a145},
].map(Object.freeze));
export const FIELD_BRIDGE=27;
export const CHANNEL=Object.freeze({x0:riverX(RICE.z)+RIVER.half-.13,x1:RICE.x-RICE.w/2+.24,z:RICE.z});
export const FIELD_PATHS=Object.freeze([[84.6,FIELD_BRIDGE,16.0,2.30],[84.0,30.6,2.1,6.6],[90.7,36,2.0,5.8]]);
export const cropRows=({id,x,z,w,d})=>Array.from({length:id==='rice'?15:6},(_,i)=>{
 const col=id==='rice'?5:3,n=id==='rice'?3:2;
 return [x+w*((i%col+.5)/col-.5)*.83,z+d*((Math.floor(i/col)+.5)/n-.5)*.77];
});
export const renewableOpen=({started,reunited,lineRestored,storyBlocked})=>
 !!(started&&reunited&&lineRestored&&!storyBlocked);
export function readFarm(raw,hydroOn,now=Date.now()){
 if(!hydroOn)return {since:0,picked:{},counts:{}};
 const since=Number.isFinite(raw?.since)&&raw.since>0?Math.min(raw.since,now):now;
 const picked={},counts={};
 for(const {id} of CROPS){
  const q=raw?.picked?.[id];
  if(Number.isFinite(q)&&q>=since)picked[id]=Math.min(q,now);
  const n=raw?.counts?.[id];
  if(Number.isSafeInteger(n)&&n>0)counts[id]=n;
 }
 return {since,picked,counts,...(raw?.onigiriMade===true?{onigiriMade:true}:{})};
}
export const cropReady=(farm,id,now)=>farm.since>0&&now-(farm.picked[id]??farm.since)>=GROW_MS;
export const riceHarvested=farm=>!!(farm?.onigiriMade||farm?.picked?.rice!==undefined||farm?.counts?.rice>0);
export const onigiriPending=farm=>farm?.counts?.rice>0&&farm.onigiriMade!==true;
export function cookOnigiri(farm,power){
 if(!power||!farm?.since||!Number.isSafeInteger(farm.counts?.rice)||farm.counts.rice<1)return null;
 return {...farm,onigiriMade:true,counts:{...farm.counts,rice:farm.counts.rice-1}};
}
export function irrigationProgress(wet,age=Infinity){
 if(!wet)return {channel:0,paddy:0};
 const clamp=x=>Math.min(1,Math.max(0,x));
 return {channel:clamp(age/1.75),paddy:clamp((age-1.5)/1.7)};
}
export const farmAt=p=>CROPS.filter(c=>Math.hypot(p.x-c.x,p.z-c.z)<=c.reach).sort((a,b)=>Math.hypot(p.x-a.x,p.z-a.z)-Math.hypot(p.x-b.x,p.z-b.z))[0]??null;
export function harvestCrop(farm,id,now){
 if(!CROPS.some(c=>c.id===id)||!cropReady(farm,id,now))return farm;
 return {...farm,picked:{...farm.picked,[id]:now},counts:{...farm.counts,[id]:(farm.counts[id]??0)+1}};
}
export function fieldExitWaypoint(p,target){
 const x=riverX(FIELD_BRIDGE),near=Math.abs(p.z-FIELD_BRIDGE)<1.15;
 if(p.x<=riverX(p.z)-RIVER.half-.6)return target;
 if(!near&&p.x<=riverX(p.z))return target;
 return {x:x+(near?-1:1)*(RIVER.half+1.5),z:FIELD_BRIDGE,name:'川を わたる はし',reach:.8};
}
export function fieldWaypoint(p,target){
 const x=riverX(FIELD_BRIDGE);
 if(Math.abs(p.z-FIELD_BRIDGE)<1.15&&p.x>x+RIVER.half+.6)return target;
 if(p.x>riverX(p.z)+RIVER.half+.6)return target;
 const bx=x+(Math.abs(p.z-FIELD_BRIDGE)<1.15?RIVER.half+1.5:-RIVER.half-1.5);
 return {x:bx,z:FIELD_BRIDGE,name:'川を わたる はし',reach:.8};
}
