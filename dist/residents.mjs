import {ORANGE_TREE} from './orange-cell.mjs?v=63';
// The placement and animation are shared by the perspective and illustrated renderers.
export const RESIDENTS=[
 {kind:'mikan',name:'みかんくん',x:ORANGE_TREE.x+1.35,z:ORANGE_TREE.z+1.36,dx:.24,dz:.30,size:1.04,say:'おさんぽしていたら、カエルさんたちとおともだちになったよ。'},
 {kind:'frog',name:'きいちゃん',x:-6.8,z:8,dx:.68,dz:1.0,size:.73,color:0xfffd5c,say:'ケロケロ。けんきゅうじょのまえで、ひなたぼっこ！'},
 {kind:'frog',name:'みどりくん',x:16.5,z:-2.6,dx:1.0,dz:.7,size:.62,color:0x47d63e,say:'ケロッ。おさんぽ、きもちいいね。'},
 {kind:'frog',name:'ぴんくちゃん',x:36,z:5,dx:1.2,dz:.95,size:.83,color:0xff9ed5,say:'ケロケロ。しょうてんがいは、にぎやかだね。'},
 {kind:'frog',name:'あかくん',x:4.8,z:-57,dx:.6,dz:1.05,size:.73,color:0xff3b3b,say:'ケロッ。パンのいいにおいがするよ。'},
 {kind:'frog',name:'あおくん',x:-47.5,z:-27,dx:.7,dz:1.25,size:.76,color:0x8bd9ff,say:'ケロケロ。とうだいのひかり、きれいだね。'},
 {kind:'frog',name:'オレンジのカエル',x:-1.4,z:25,dx:.9,dz:.75,size:.72,color:0xfa9141,say:'ケロッ。またいっしょに おさんぽしよう。'},
];
export function residentPoses(t){
 return RESIDENTS.map((r,i)=>{
  const a=t*(i?.88:1.17)+i*1.5,x=r.x+Math.sin(a)*r.dx,z=r.z+Math.cos(a)*r.dz;
  const yaw=Math.atan2(Math.cos(a)*r.dx,Math.sin(a)*r.dz),phase=t*(i?4.7:8.7)+i*.67;
  return {...r,id:i,x,z,yaw,phase,hop:i?Math.max(0,Math.sin(phase))**1.4*.34:Math.abs(Math.sin(phase))*.08};
 });
}
export function nearbyResident(pos,list,r=4.35){
 let best=null;for(const a of list){if(a.hidden||a.party)continue;const d=Math.hypot(a.x-pos.x,a.z-pos.z);if(d<=r){r=d;best=a;}}
 return best;
}
