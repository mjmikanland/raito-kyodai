import {BAMBOO_ID} from './bamboo.mjs?v=23';
import {SPOTS,canStand} from './town-data.mjs?v=115';
export const LAB_ID=0;
export const MISSION_ORDER=Object.freeze([BAMBOO_ID,LAB_ID,1,2,3,4]);
export const missionNumber=id=>MISSION_ORDER.indexOf(id)+1;
export const requiredMission=(night,bamboo,lab)=>!night?-1:!bamboo?BAMBOO_ID:!lab?LAB_ID:-1;
const labDistance=p=>Math.hypot(p.x-SPOTS[LAB_ID].x,p.z-SPOTS[LAB_ID].z);
export const atLab=p=>labDistance(p)<=7.7;
export function labYardMove(p,dx,dz){
 let moved=false;
 const limit=11.5;
 const tryMove=(x,z)=>Math.hypot(x-SPOTS[LAB_ID].x,z-SPOTS[LAB_ID].z)<=limit&&canStand(x,z,.55);
 if(dx&&tryMove(p.x+dx,p.z)){p.x+=dx;moved=true;}
 if(dz&&tryMove(p.x,p.z+dz)){p.z+=dz;moved=true;}
 return moved;
}
