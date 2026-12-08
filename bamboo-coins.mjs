import {leftJoined} from "./first-reunion.mjs";

export const bambooCoins=Object.freeze([
 Object.freeze({id:'bamboo-path-1',x:.25,z:29.2}),
 Object.freeze({id:'bamboo-path-2',x:.55,z:40.1}),
 Object.freeze({id:'bamboo-path-3',x:1.20,z:51.0})
]);
export const isBambooCoin=id=>bambooCoins.some(c=>c.id===id);
export const nearbyCoin=(p,collected)=>bambooCoins.find(c=>!collected.has(c.id)&&Math.hypot(p.x-c.x,p.z-c.z)<=2.05);
const noCoins=Object.freeze([]);
export const visiblePathCoins=(reunion,collected)=>leftJoined(reunion)?bambooCoins.filter(c=>!collected.has(c.id)):noCoins;
