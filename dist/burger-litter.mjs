import {BURGER} from './solar-mission.mjs?v=115';

// On the pavement, offset from the shop door so it never blocks the entrance.
export const BURGER_CUP=Object.freeze({x:BURGER.x+1.7,z:BURGER.bz-BURGER.d/2-.69,yaw:.64,reach:1.45});
export const CUP_ACTION='ゴミを拾う';
export const CUP_REWARD='運気上昇！';
export const cupInReach=(p,picked)=>!picked&&Math.hypot(p.x-BURGER_CUP.x,p.z-BURGER_CUP.z)<=BURGER_CUP.reach;
