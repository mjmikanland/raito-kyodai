import {UGBEATS} from './ugbeats.mjs?v=140';
import {canStand} from './town-data.mjs?v=132';
import {heading} from './walk.mjs?v=10';

export const ugbeatsRecruit=Object.freeze({
 ...UGBEATS,kind:'ugbeats',key:'ugbeats',
 say:'いっしょに まちを パトロールしよう！'
});
export const ugbeatsInReach=p=>Math.hypot(p.x-UGBEATS.x,p.z-UGBEATS.z)<=3.05;

export function followUgbeats(p,leader,dt,safeMove){
 const a=heading(leader);
 const at=(side,back)=>({
  x:leader.x+Math.cos(a)*side-Math.sin(a)*back,
  z:leader.z+Math.sin(a)*side+Math.cos(a)*back
 });
 const target=[[0,3.65],[-2.75,2.65],[2.75,2.65],[-2.65,0],[2.65,0]]
  .map(([side,back])=>at(side,back)).find(q=>canStand(q.x,q.z,.53));
 p.walking=false;
 if(!target)return;
 const dx=target.x-p.x,dz=target.z-p.z,d=Math.hypot(dx,dz);
 if(!Number.isFinite(d)||d>12){Object.assign(p,target,{yaw:a});return;}
 if(d<.35)return;
 const step=Math.min(7.1,d*3.8)*dt/d,ox=p.x,oz=p.z;
 safeMove(p,dx*step,dz*step,.48);
 const mx=p.x-ox,mz=p.z-oz;
 if(Math.hypot(mx,mz)>1e-5){p.walking=true;p.yaw=Math.atan2(mx,-mz);}
}
