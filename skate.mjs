export const SKATE=Object.freeze({x:14.8,z:-.9,rampStart:19.5,lip:22.0,finish:34.3,rampHeight:.82,fuseX:27.1,fuseY:2.48,width:2.8});
export const SKATE_JOB=1;
export const skateAvailable=({porchReplaced,storyBlocked,job,completed})=>
 !!porchReplaced&&!storyBlocked&&(job===SKATE_JOB||completed===true);
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const newSkate=()=>({x:SKATE.x,z:SKATE.z,lift:0,vel:0,deckYaw:0,air:false,launched:false,got:false});
export function skateStep(a,dt,steer=0,brake=false,hasFuse=true){
 const oldX=a.x,oldZ=a.z,speed=brake?4.7:8.1;
 a.x+=dt*speed;a.z=clamp(a.z+steer*dt*3.4,SKATE.z-3.6,SKATE.z+3.6);
 if(dt>0){
  const target=-Math.atan2(a.z-oldZ,a.x-oldX);
  a.deckYaw=(a.deckYaw||0)+(target-(a.deckYaw||0))*(1-Math.exp(-dt*12));
 }
 const aligned=Math.abs(a.z-SKATE.z)<=SKATE.width*.5;
 if(!a.launched&&a.x>=SKATE.rampStart&&a.x<SKATE.lip)
  a.lift=aligned?(a.x-SKATE.rampStart)/(SKATE.lip-SKATE.rampStart)*SKATE.rampHeight:0;
 let event='';
 if(!a.launched&&oldX<SKATE.lip&&a.x>=SKATE.lip){
  a.launched=true;
  if(aligned){a.air=true;a.lift=SKATE.rampHeight;a.vel=5.45;event='jump';}
  else a.lift=0;
 }else if(a.air){
  a.vel-=dt*8.9;a.lift=Math.max(0,a.lift+a.vel*dt);
  if(a.lift<=0)a.air=false;
 }
 if(hasFuse&&!a.got&&a.air&&Math.abs(a.x-SKATE.fuseX)<.64&&Math.abs(a.z-SKATE.z)<.94&&Math.abs(a.lift+.37-SKATE.fuseY)<1.02){
  a.got=true;event='fuse';
 }
 if(a.x>=SKATE.finish)return a.got?'finish':'miss';
 return event;
}
