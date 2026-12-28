import {canStand} from './town-data.mjs?v=132';
import {heading} from './walk.mjs?v=10';
import {kawakichiPose,KAWAKICHI_WALK_PERIOD,KAWAKICHI_WALK_FRAMES} from './kawakichi-route.mjs?v=137';
export const kawakichiInReach=(p,clock)=>{const k=kawakichiPose(clock);return Math.hypot(k.x-p.x,k.z-p.z)<=3.05;};
export const kawakichiRecruit=clock=>({...kawakichiPose(clock),kind:'kawakichi',key:'kawakichi',name:'かわきち',say:'福の おてつだいを するよ！'});
export function followKawakichi(p,leader,dt,safeMove,other){
 const a=heading(leader),c=Math.cos(a),s=Math.sin(a);
 const at=(u,back)=>({x:leader.x+c*u-s*back,z:leader.z+s*u+c*back});
 const target=[[-2.5,4.6],[2.5,4.6],[-3.7,2.8],[3.7,2.8],[0,5.9]]
  .map(([u,b])=>at(u,b)).find(q=>canStand(q.x,q.z,.57)&&(!other||Math.hypot(q.x-other.x,q.z-other.z)>1.6));
 p.walking=false;p.step=0;
 if(!target)return;
 const dx=target.x-p.x,dz=target.z-p.z,d=Math.hypot(dx,dz);
 if(!Number.isFinite(d)||d>13){Object.assign(p,target,{yaw:Math.PI-a,phase:0});return;}
 if(d<.40)return;
 const step=Math.min(7.3,d*3.6)*dt/d,ox=p.x,oz=p.z;
 safeMove(p,dx*step,dz*step,.55);
 const mx=p.x-ox,mz=p.z-oz;
 if(Math.hypot(mx,mz)>1e-5){
  p.walking=true;p.yaw=Math.atan2(mx,mz);p.phase=((p.phase||0)+dt/KAWAKICHI_WALK_PERIOD)%1;
  p.step=1+Math.floor(p.phase*KAWAKICHI_WALK_FRAMES);
 }
}
