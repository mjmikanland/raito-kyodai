import {SKATE} from './skate.mjs?v=64';
// Positive local x is the nose of the board. Model +x is the character's
// anatomical left; the historical Blender bone labels refer to the front view.
export const DECK_HEIGHT=.239;
export const SKATE_HIP=.275;
export const skateJoints=Object.freeze([
 {foot:true,x:-SKATE_HIP,turn:-.15},
 {foot:true,x: SKATE_HIP,turn:.20},
 {xTilt:-.27,spread:.74},
 {xTilt:-.17,spread:-.68}
]);
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function skateStance(b,active=true){
 const yaw=active?(b.deckYaw||0):0;
 const ramp=active&&!b.launched&&b.x>=SKATE.rampStart&&b.x<SKATE.lip&&Math.abs(b.z-SKATE.z)<=SKATE.width*.5;
 const pitch=active&&b.air?clamp((b.vel||0)*.041,-.28,.24):ramp?Math.atan2(SKATE.rampHeight,SKATE.lip-SKATE.rampStart):0;
 return {yaw,pitch,x:b.x,y:b.lift||0,z:b.z};
}
export function deckPoint(s,u=0,v=0,height=DECK_HEIGHT){
 const c=Math.cos(s.yaw),si=Math.sin(s.yaw),a=Math.cos(s.pitch),b=Math.sin(s.pitch);
 const x=u*a-height*b;
 return {x:s.x+x*c+v*si,y:s.y+u*b+height*a,z:s.z-x*si+v*c};
}
