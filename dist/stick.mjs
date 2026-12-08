import {isoAxes} from './orbit.mjs';

export function stickVector(dx,dy,radius,dead=.15){
 const d=Math.hypot(dx,dy),travel=Math.min(1,d/radius);
 if(!d||travel<=dead)return {x:0,y:0,knobX:d?dx/d*radius*travel:0,knobY:d?dy/d*radius*travel:0};
 const scale=(travel-dead)/(1-dead);
 return {x:dx/d*scale,y:-dy/d*scale,knobX:dx/d*radius*travel,knobY:dy/d*radius*travel};
}
export function stickWalk(p,stick,cameraYaw,dt,iso=false,viewHeading=null){
 const {x,y}=stick;
 let u,v;
 if(iso){
  const {side,back}=isoAxes(cameraYaw);
  const norm=Math.hypot(side,back);u=(x*back-y*side)/norm;v=(-x*side-y*back)/norm;
 }else{
  const a=viewHeading??(p.yaw+cameraYaw),s=Math.sin(a),c=Math.cos(a);
  u=x*c+y*s;v=x*s-y*c;
 }
 p.walking=!!(u||v);
 if(p.walking)p.stickHeading=Math.atan2(u,-v);
 return [u*(5.95*dt),v*(5.95*dt)];
}

// World-facing bearing of the actual, smoothed render camera.
export const facingCamera=(eye,target)=>Math.atan2(target.x-eye.x,eye.z-target.z);
