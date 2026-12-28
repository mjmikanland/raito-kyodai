import {LIVE_STAGE,LIVE_GENERATOR} from './live-generator.mjs?v=132';
import {riverBlocks} from './renewables.mjs?v=66';
import {ORANGE_HOUSE} from './orange-house.mjs?v=64';
import {ORANGE_TREE} from './orange-cell.mjs?v=63';
import {CENTRAL_SHOPS} from './solar-mission.mjs?v=115';
import {ARCADE} from "./arcade-location.mjs";
import {BAMBOO} from './bamboo.mjs?v=23';
import {HOME} from "./home-state.mjs";
export const X=78,X_EAST=100,Z=82;
// Background mesh uses unit-sphere radii. Keep its near edge clear of both
// the play area and the third-person camera when facing back toward town.
export const SOUTH_HILL=[2,Z+24+46,91,20,46,0xa1c094];
export const ROADS_X=[-55,0,55],ROADS_Z=[-48,0,48];
export const SPOTS=[
 {name:'研究所',kind:'スイッチで点灯',x:-4,z:14,bx:-16,bz:16,w:16,d:16,h:7,color:0x567f7a},
 {name:'商店街',kind:'ヒューズを探そう',x:29,z:5,bx:29,bz:16,w:23,d:13,h:6,color:0xab7863},
 {name:'変電所',kind:'2つのスイッチ',x:55,z:-33,bx:67,bz:-33,w:12,d:13,h:9,color:0x718292},
 {name:'パン屋',kind:'2つの明かり',x:2,z:-64,bx:15,bz:-63,w:16,d:13,h:6,color:0xa67255},
 {name:'灯台広場',kind:'タイミング点灯',x:-55,z:-27,bx:-66,bz:-27,w:11,d:13,h:7,color:0x838c7c},
 {name:'南の竹やぶ',kind:'竹を5本切って復旧',...BAMBOO.entry}
];
// Only the decorative electric box moves; lab entry and mission-logic coordinates remain unchanged.
export const LAB_POWER_BOX=Object.freeze({x:-14,z:26.4});
const sceneryPlots=[
 [-33,19,10,15,6,0x657678],null, // Former pink cottage: keep the original style slots for other buildings.
 [24,34,16,11,6,0x647e8d],[40,30,8,17,7,0xa58866],
 [-16,-27,15,20,9,0x7e7a9a],[-34,-30,13,13,6,0x9c7368],[-38.7,-13,15,10,5,0x557c76],
 [22,-26,16,12,10,0x657d99],[39,-25,9,20,7,0x8e7986],[19,-10,16,5,5,0x65968a],
 [-30,-63,14,13,8,0x86755f],[34,-64,15,12,6,0x8a829f],[-28,63,23,11,5,0x7c7895],[22,65,14,10,7,0x766a70]
];
export const SCENERY=sceneryPlots.filter(Boolean);
export const sceneryStyle=plot=>sceneryPlots.indexOf(plot);
export const OBSTACLES=[...SPOTS.filter(s=>s.bx!==undefined).map(s=>[s.bx,s.bz,s.w,s.d]),...SCENERY,[LIVE_STAGE.x,LIVE_STAGE.z,LIVE_STAGE.w,LIVE_STAGE.d],[LIVE_GENERATOR.x,LIVE_GENERATOR.z,1.35,.84],[ARCADE.bx,ARCADE.bz,ARCADE.w,ARCADE.d],[HOME.bx,HOME.bz,HOME.w,HOME.d],...CENTRAL_SHOPS.map(o=>[o.bx,o.bz,o.w,o.d]),[ORANGE_TREE.x,ORANGE_TREE.z,.75,.75],[ORANGE_HOUSE.bx,ORANGE_HOUSE.bz,ORANGE_HOUSE.w,ORANGE_HOUSE.d]];
export const START={x:0,z:20,yaw:0};export const GARAGE={x:2.0,z:15.0,yaw:0,speed:0};
export function canStand(x,z,r=.56){
 return Number.isFinite(x)&&Number.isFinite(z)&&x>=-X+r&&x<=X_EAST-r&&Math.abs(z)<=Z-r&&!riverBlocks(x,z,r)&&!OBSTACLES.some(([u,v,w,d])=>Math.abs(x-u)<w/2+r&&Math.abs(z-v)<d/2+r);
}
export function move(p,dx,dz,r){
 let moved=false;
 if(canStand(p.x+dx,p.z,r)){p.x+=dx;moved=true;}
 if(canStand(p.x,p.z+dz,r)){p.z+=dz;moved=true;}
 return moved;
}
export function nearest(p,list=SPOTS){
 return list.reduce((a,s,i)=>{const d=Math.hypot(s.x-p.x,s.z-p.z);return d<a.d?{i,d}:a},{i:-1,d:Infinity});
}
