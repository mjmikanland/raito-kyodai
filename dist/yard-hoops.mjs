import {heading} from './walk.mjs?v=10';

export const COURT=Object.freeze({x:-34.25,z:35.15,w:11.8,d:14.6});
export const HOOP=Object.freeze({x:-38.2,y:2.85,z:35.3,back:-39.02,r:.52});
export const BALL=Object.freeze({x:-30.3,y:.29,z:38.65,name:'うらにわの バスケ',reach:2.25});
export const BALL_RADIUS=.29;
export const TIP_POINT=Object.freeze({x:-33.2,z:35.3});
export const RANGE_POINT=Object.freeze({x:-29.7,z:35.3});
export const atCourt=(p,pad=0)=>Math.abs(p.x-COURT.x)<=COURT.w/2+pad&&Math.abs(p.z-COURT.z)<=COURT.d/2+pad;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export const newHoops=()=>({mode:'idle',score:0,made:0,motion:0,celebrate:0,ball:{...BALL},flight:null});
export const ballReady=(s,p)=>s.mode==='idle'&&dist(p,s.ball)<=2.25;
export function pickupBall(s,p){
 if(!ballReady(s,p))return false;
 s.mode='carry';s.motion=0;return true;
}
export function resetBall(s){s.mode='idle';s.flight=null;Object.assign(s.ball,BALL);}
export function aimAtHoop(p){
 const a=heading(p),dx=HOOP.x-p.x,dz=HOOP.z-p.z,d=Math.hypot(dx,dz),dot=d?(Math.sin(a)*dx-Math.cos(a)*dz)/d:1;
 return {d,dot,valid:d>=2.25&&d<=9.7&&dot>=.57,points:d>=6.7?3:2};
}
export function shootBall(s,p){
 if(s.mode!=='carry'||!atCourt(p,1.05))return false;
 const a=aimAtHoop(p),side=p.z<=HOOP.z?-1:1;
 const z=HOOP.z+(a.valid?0:side*(1.1+Math.min(2,Math.max(0,.57-a.dot)*1.4)));
 const x=HOOP.x+(a.d>9.7?1.65:0)+(a.d<2.25?1.05:0);
 s.flight={x:s.ball.x,y:1.72,z:s.ball.z,endX:x,endZ:z,age:0,duration:.80+Math.min(.36,a.d*.041),points:a.valid?a.points:0};
 s.mode='flight';return true;
}
export function hoopStep(s,player,dt){
 s.celebrate=Math.max(0,s.celebrate-dt);
 if(s.mode==='idle')return;
 if(s.mode==='carry'){
  if(!atCourt(player,1.05)){resetBall(s);return 'return';}
  const yaw=heading(player);
  s.motion+=dt*(player.walking?2.9:1.85);
  Object.assign(s.ball,{x:player.x+Math.sin(yaw)*.72+Math.cos(yaw)*.58,z:player.z-Math.cos(yaw)*.72+Math.sin(yaw)*.58,y:BALL_RADIUS+1.00*Math.sin(Math.PI*(s.motion%1))**.8});
  return;
 }
 const f=s.flight;f.age+=dt;
 if(s.mode==='flight'){
  const k=Math.min(1,f.age/f.duration);
  Object.assign(s.ball,{x:f.x+(f.endX-f.x)*k,z:f.z+(f.endZ-f.z)*k,y:f.y+(HOOP.y-f.y)*k+2.45*4*k*(1-k)});
  if(k===1){
   f.age=0;f.x=s.ball.x;f.y=s.ball.y;f.z=s.ball.z;s.mode='bounce';
   if(f.points){s.score+=f.points;s.made++;s.celebrate=.9;return 'score';}
   return 'miss';
  }
  return;
 }
 const t=f.age;
 if(t>=1.35){resetBall(s);return 'return';}
 const b=s.ball,y=HOOP.y-1.9*t-7*t*t;
 b.x=f.x+.36*t;b.z=f.z+(f.points?.40:.95)*t;
 if(y>BALL_RADIUS)b.y=y;
 else if(t<.94)b.y=BALL_RADIUS+.34*Math.sin(Math.PI*Math.min(1,(t-.49)/.45))**2;
 else{const k=Math.min(1,(t-.94)/.41);b.x+=(BALL.x-b.x)*k;b.z+=(BALL.z-b.z)*k;b.y=BALL_RADIUS+.26*Math.sin(Math.PI*k);}
}

export const yardSwipeX=(dx,inCourt)=>inCourt?-dx:dx;
