import {PORCH_STOP} from './lab-porch.mjs';
import {LIVE_STAGE,LIVE_AUDIENCE_Z} from './live-generator.mjs?v=132';
export const PIRO=Object.freeze({name:'Piro',height:2.12,speed:1.88,delay:1.5});
export const PIRO_START=Object.freeze({x:PORCH_STOP.x,z:PORCH_STOP.z+1});
export const PIRO_ARRIVAL=Object.freeze({x:LIVE_STAGE.x-1.3,z:LIVE_AUDIENCE_Z});

// Go around the east of the electrical equipment, then along the stage's
// front edge. Rounded corners keep steps and body heading aligned.
const stops=[[PIRO_START.x,PIRO_START.z],[PIRO_START.x,3.15],[-33.7,3.15],[-33.7,10.48],[PIRO_ARRIVAL.x,10.48],[PIRO_ARRIVAL.x,PIRO_ARRIVAL.z]];
const route=[stops[0]];
const toward=([x,z],[u,v],r)=>{
 const d=Math.hypot(u-x,v-z);
 return [x+(u-x)*r/d,z+(v-z)*r/d];
};
for(let i=1;i<stops.length-1;i++){
 const [x,z]=stops[i],corner=stops[i],r=i===4?.78:1.12;
 const [ax,az]=toward(corner,stops[i-1],r),[bx,bz]=toward(corner,stops[i+1],r);
 for(let j=0;j<=20;j++){
  const t=j/20,s=1-t;
  route.push([s*s*ax+2*s*t*x+t*t*bx,s*s*az+2*s*t*z+t*t*bz]);
 }
}
route.push(stops.at(-1));
const legs=route.slice(1).map(([x,z],i)=>[x-route[i][0],z-route[i][1]]).map(([dx,dz])=>({dx,dz,d:Math.hypot(dx,dz),yaw:Math.atan2(dx,dz)}));
const distance=legs.reduce((length,l)=>length+l.d,0);
export const PIRO_TRIP=PIRO.delay+distance/PIRO.speed;
export const piroAtlas=new URL('./characters/piro-walk.webp?v=132',import.meta.url);
export const piroModel=new URL('./characters/piro.glb?v=132',import.meta.url);
export function piroPose(seconds){
 const walkTime=Math.max(0,(Number.isFinite(seconds)?seconds:0)-PIRO.delay);
 let remaining=walkTime*PIRO.speed;
 if(remaining>=distance)return {...PIRO_ARRIVAL,yaw:Math.PI*Math.min(1,Math.max(0,(seconds-PIRO_TRIP)/.65)),walking:false,walkTime:0};
 for(let i=0;i<legs.length;i++){
  const {dx,dz,d,yaw}=legs[i];
  if(remaining<=d){
   const f=remaining/d;
   // Interpolate turn headings around the rounded corner rather than snapping.
   const next=legs[i+1];
   const turn=next?Math.atan2(Math.sin(next.yaw-yaw),Math.cos(next.yaw-yaw)):0;
   return {x:route[i][0]+dx*f,z:route[i][1]+dz*f,yaw:yaw+turn*f,walking:walkTime>0,walkTime};
  }
  remaining-=d;
 }
 return {...PIRO_ARRIVAL,yaw:Math.PI,walking:false,walkTime:0};
}
