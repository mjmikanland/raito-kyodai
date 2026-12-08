import {CLIMB_POLE,TIE_SPOT} from './wire-emergency.mjs?v=44';

export const POLE_VIEW={x:(CLIMB_POLE.x+TIE_SPOT.x)/2,y:4.25,z:(CLIMB_POLE.z+TIE_SPOT.z)/2};
const phases=new Set(['climbing','lower','tie','lifting','repair','descend','descending']);
export function poleViewWeight(task,lift){
 if(!phases.has(task))return 0;
 const k=Math.min(1,Math.max(0,lift/2.8));
 return k*k*(3-2*k);
}
export function poleEyeDistance(aspect){return Math.max(15,Math.min(30,11.7/aspect));}
