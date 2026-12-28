// かわきち walks along the west sidewalk, then crosses at the south junction.
import {BAMBOO} from './bamboo.mjs?v=23';
export const KAWAKICHI_HEIGHT=2.05;
export const KAWAKICHI_WALK_PERIOD=.8;
export const KAWAKICHI_WALK_FRAMES=8;
export const KAWAKICHI_START=Object.freeze({x:-5.18,z:16.8});
export const KAWAKICHI_POLE=Object.freeze({x:BAMBOO.x-1.5,z:BAMBOO.z0-1.75});
const speed=2.25, turnTime=.64, radius=2.6;
const x0=KAWAKICHI_START.x,z0=KAWAKICHI_START.z,zCross=48;
const x1=KAWAKICHI_POLE.x,z1=KAWAKICHI_POLE.z;
const straight=zCross-radius-z0,arc=radius*Math.PI/2,east=x1-x0-2*radius,south=z1-zCross-radius;
const length=straight+arc+east+arc+south;
export const KAWAKICHI_LEG=length/speed;
export const KAWAKICHI_PERIOD=2*(KAWAKICHI_LEG+turnTime);

function outbound(d){
 if(d<=straight)return {x:x0,z:z0+d,yaw:0};
 d-=straight;
 if(d<=arc){const a=d/radius;return {x:x0+radius*(1-Math.cos(a)),z:zCross-radius+radius*Math.sin(a),yaw:a};}
 d-=arc;
 if(d<=east)return {x:x0+radius+d,z:zCross,yaw:Math.PI/2};
 d-=east;
 if(d<=arc){const a=d/radius;return {x:x1-radius+radius*Math.sin(a),z:zCross+radius*(1-Math.cos(a)),yaw:Math.PI/2-a};}
 return {x:x1,z:zCross+radius+Math.min(south,d-arc),yaw:0};
}
export function kawakichiPose(seconds){
 const t=((seconds%KAWAKICHI_PERIOD)+KAWAKICHI_PERIOD)%KAWAKICHI_PERIOD;
 const back=t>=KAWAKICHI_LEG+turnTime;
 const leg=t-(back?KAWAKICHI_LEG+turnTime:0);
 if(leg<KAWAKICHI_LEG){
  const p=outbound(back?length-leg*speed:leg*speed);
  const phase=(leg%KAWAKICHI_WALK_PERIOD)/KAWAKICHI_WALK_PERIOD;
  return {...p,yaw:p.yaw+(back?Math.PI:0),walking:true,phase,step:1+Math.floor(phase*KAWAKICHI_WALK_FRAMES)};
 }
 const u=Math.min(1,(leg-KAWAKICHI_LEG)/turnTime),a=Math.PI*u*u*(3-2*u);
 return {...(back?KAWAKICHI_START:KAWAKICHI_POLE),yaw:(back?Math.PI:0)+a,walking:false};
}
