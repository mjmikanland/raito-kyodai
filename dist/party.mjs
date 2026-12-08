import {SIBLING_SIZE_FACTOR} from './sibling-size.mjs';
import {canStand,move} from './town-data.mjs?v=115';
import {heading} from './walk.mjs?v=10';
export const characterNames=['らいと','れふと','みかんくん'];
export const OUTSIDE_SIBLING_SCALE=.92*SIBLING_SIZE_FACTOR;
export const ORANGE_RIDER=6;
export function readParty(save){
 const joined=save.mikanJoined===true;
 const hero=Number.isInteger(save.hero)&&save.hero>=0&&save.hero<=(joined?2:1)?save.hero:0;
 const rider=Number.isInteger(save.frogRider)&&save.frogRider>=1&&save.frogRider<=6?save.frogRider:ORANGE_RIDER;
 return {joined,hero,rider};
}
export function partyOrder(hero,joined){return [hero,...(joined?[0,1,2]:[0,1]).filter(i=>i!==hero)];}
export function followParty(follower,leader,slot,count,dt){
 const angle=heading(leader),s=Math.sin(angle),c=Math.cos(angle);
 const offset=count===1?-1.65:(slot===0?-1.30:1.30),back=count===1?1.28:2.05;
 const at=(u,v)=>({x:leader.x+c*u+s*v,z:leader.z+s*u-c*v});
 const tries=[at(offset,-back),at(offset,-1.25),at(-offset,-back-slot*.65),at(offset,1.1),at(0,-back-slot*.95)];
 const target=tries.find(p=>canStand(p.x,p.z,.53))||leader;
 const x=target.x-follower.x,z=target.z-follower.z,d=Math.hypot(x,z);
 follower.walking=false;
 if(d>13&&target!==leader){Object.assign(follower,target,{yaw:angle});return;}
 if(d<.48||target===leader&&d<1.1)return;
 const step=Math.min(7.4,d*3.2)*dt/d;
 follower.walking=move(follower,x*step,z*step,.49);if(follower.walking){follower.yaw=Math.atan2(x,-z);follower.stickHeading=undefined;}
}
