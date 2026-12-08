import {BAMBOO,STALKS} from './bamboo.mjs?v=23';

export function bambooLampLevel(p,bamboo,weather,driving=false,skating=false){
 if(!bamboo?.active||!bamboo.held||bamboo.switchOn||driving||skating)return 0;
 if(!Number.isFinite(p?.x)||!Number.isFinite(p?.z))return 0;
 const dx=p.x-BAMBOO.x,dz=p.z-Math.max(STALKS[0].z,Math.min(STALKS.at(-1).z,p.z));
 const f=Math.max(0,Math.min(1,(8-Math.hypot(dx,dz))/3.6));
 return f*f*(3-2*f)*(.68+.32*Math.max(0,Math.min(1,weather?.night??0)));
}
