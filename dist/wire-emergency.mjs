import {BAMBOO,WIRE_OFFSETS,wireY} from './bamboo.mjs?v=23';
export const FALLEN_INDEX=2;
export const WIRE_TIP=Object.freeze({x:9.1,y:.19,z:67.9});
export const SAFE_SWITCH=BAMBOO.restore;
export const WIRE_DANGER='でんせんは さわると あぶない！ ちかづかないで。';
export const SWITCH_FIRST='まずは スイッチを きろう';
export const POWER_CUT='スイッチを きったよ。まちの あかりが ぜんぶ きえた。';
export const PARTIAL_AT=5400, WARNING_AT=7400, CONTROL_AT=10500;
export function emergencyStage(now,due,cut){
 if(cut)return 'isolated';
 if(due===null||now<due)return '';
 const t=now-due;
 return t<PARTIAL_AT?'blackout':t<WARNING_AT?'partial':t<CONTROL_AT?'warning':'switch';
}
export const wireDangerAt=(x,z,r=0)=>Math.hypot(x-WIRE_TIP.x,z-WIRE_TIP.z)<6+r;
export const wireSwitchReady=(p,r=3.15)=>Math.hypot(p.x-SAFE_SWITCH.x,p.z-SAFE_SWITCH.z)<=r;
const x=BAMBOO.x+WIRE_OFFSETS[FALLEN_INDEX];
const prev=(z)=>[x,wireY(z),z];
export const BROKEN_WIRE=Object.freeze([
 [[x,BAMBOO.top,BAMBOO.z0],prev(57),[x+.07,5.43,60],[x+.28,3.75,63],[x+.76,.64,66.2],[WIRE_TIP.x,WIRE_TIP.y,WIRE_TIP.z]],
 [[x,BAMBOO.top,BAMBOO.z1],prev(78.1),[x-.12,5.18,76.4],[x+.17,3.95,75.1]]
]);
export function sparkFan(t,calm=false){
 if(calm)return [[.34,.4,.16],[-.42,.47,-.21],[.05,.65,-.42]];
 const beat=Math.floor(t*5);
 return Array.from({length:3},(_,i)=>{
  const a=beat*2.21+i*2.094,r=.53+.23*Math.sin(beat*2.7+i*5);
  return [Math.cos(a)*r,.53+.21*Math.cos(beat*1.7+i*4),Math.sin(a)*r];
 });
}
export const ROPE_PICKUP=Object.freeze({x:4.15,z:77.0,name:'ロープ'});
export const CLIMB_POLE=Object.freeze({x:BAMBOO.x-.45,z:BAMBOO.z1-.38,name:'でんちゅう'});
export const TIE_SPOT=Object.freeze({x:WIRE_TIP.x+.85,z:WIRE_TIP.z-.38});
export function liftedWire(progress,gap=0){
 return BROKEN_WIRE.map((branch,k)=>branch.map(([a,b,c],i)=>{
  const z=k===1?c+(WIRE_TIP.z+gap-c)*progress*i/(branch.length-1):c;
  return [a+(x-a)*progress,b+(wireY(z)-b)*progress,z];
 }));
}
export const ROPE_TASKS={
 pickup:{point:ROPE_PICKUP,text:'ロープを ひろおう',button:'ロープを ひろう',reach:2.4},
 climb:{point:CLIMB_POLE,text:'でんちゅうに のぼろう',button:'のぼる',reach:2.7},
 lower:{text:'うえから ロープを なげおろそう',button:'ロープを なげおろす'},
 tie:{text:'したの なかまが ロープを むすぶよ',button:'ロープを むすぶ'},
 repair:{text:'でんせんを しゅうりしよう',button:'しゅうりする'},
 descend:{text:'でんちゅうを おりよう',button:'おりる'},
 energize:{point:SAFE_SWITCH,text:'スイッチを いれよう',button:'スイッチを いれる',reach:3.15}
};
