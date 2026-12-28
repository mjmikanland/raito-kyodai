import {HOME} from './home-state.mjs';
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

// Bob only the home destination pointer. Keep its ground target fixed.
export function homeArrowLift(guide,t,reducedMotion=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false){
 if(reducedMotion||!guide||guide.porch||Math.hypot(guide.x-HOME.x,guide.z-HOME.z)>.01||!Number.isFinite(t))return 0;
 return .88*(1-Math.cos(2*Math.PI*t/1.45))/2;
}
