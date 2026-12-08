export const ARCADE=Object.freeze({name:'ゲームセンター',x:6.8,z:12.6,bx:12.8,bz:12.6,w:9.4,d:9.7,h:4.7,reach:3.15});
export const nearArcade=p=>Math.hypot(p.x-ARCADE.x,p.z-ARCADE.z)<=ARCADE.reach;
