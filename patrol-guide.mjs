import {isoAxes} from './orbit.mjs';
// Screen-relative direction: zero is up, increasing angles turn clockwise.
export function guideAngle(from,to,orbitYaw,iso){
 const dx=to.x-from.x,dz=to.z-from.z;
 if(iso){
  const {side,back}=isoAxes(orbitYaw);
  return Math.atan2(dx*back-dz*side,-(dx*side+dz*back));
 }
 const a=from.yaw+orbitYaw,c=Math.cos(a),s=Math.sin(a);
 return Math.atan2(dx*c+dz*s,dx*s-dz*c);
}
