// Use the reference map's long horizontal hall, right-hand junction and north wing.
export const PRACTICE_END=-11.1;
export const PRACTICE_ZONES=[[-13,25,3.5,19],[15,25,PRACTICE_END,3.5]];
export const PRACTICE_OUTLINE=[[-13,3.5],[15,3.5],[15,PRACTICE_END],[25,PRACTICE_END],[25,19],[-13,19]];
export const UFO_HOME={x:20,z:-10.2};
export const TURN={x:20,z:10};
export const STAIR_START=3.5, STEP_DEPTH=2.35, STEP_RISE=.76, STEP_COUNT=5;
export const STAIR_X=20, STAIR_W=10;
export const TREADS=Array.from({length:STEP_COUNT},(_,i)=>({n:i+1,h:(i+1)*STEP_RISE,z:STAIR_START-i*STEP_DEPTH}));
export const TOP=STEP_COUNT*STEP_RISE;
export const TRAINING=[{x:5,z:13},{x:19,z:8},{x:20,z:TREADS[2].z-1.12}];
export const LIGHT_TOTAL=TRAINING.length;
export const lightsRemaining=s=>LIGHT_TOTAL-(s?.train?.size??0);
export function practiceLevel(x,z){
 if(x<15||x>25||z>=STAIR_START)return 0;
 return Math.min(STEP_COUNT,1+Math.floor((STAIR_START-z)/STEP_DEPTH));
}
export const practiceFloor=(x,z)=>practiceLevel(x,z)*STEP_RISE;
export const jumpActive=s=>s?.mode==='training'||s?.mode==='trained';
export function requestPracticeJump(s){
 if(!jumpActive(s)||!s.grounded)return false;
 s.grounded=false;s.vy=5.7;s.hopTime=0;
 return true;
}
export function practiceGuide(s){
 const p=s.p,n=Math.min(s.stairReached??0,practiceLevel(p.x,p.z));
 const missing=TRAINING.findIndex((_,i)=>!s.train.has(i)),light=TRAINING[missing];
 if(missing===0)return p.z<STAIR_START+.7?{point:TURN,label:'かどへ もどる'}:{point:light,label:'修行の光'};
 if(missing===1&&n>=2)return {point:light,label:'修行の光'};
 if(n===STEP_COUNT&&!light)return {point:UFO_HOME,label:'地上へ帰る UFO'};
 if(p.x<17.2)return {point:TURN,label:'L字の かど'};
 if(missing===1||(missing===2&&n>=2))return {point:light,label:'修行の光'};
 return {point:{x:STAIR_X,z:TREADS[n].z-.38},label:'ジャンプで のぼる'};
}
export const practiceViewYaw=p=>p.x>15&&p.z<8?0:Math.PI/2;
const A=11.2;
export function movePractice(s,dt,x,z,walkable){
 const p=s.p,norm=Math.max(1,Math.hypot(x,z)),input=Math.hypot(x,z)>.04;
 if(p.y==null)p.y=practiceFloor(p.x,p.z);
 if(dt<=0)return;
 s.hopTime+=dt;
 // At the face of a step, a jump tap alone also nudges forward.
 const floor=practiceFloor(p.x,p.z),next=TREADS[Math.round(floor/STEP_RISE)];
 const assist=!input&&(s.assist||(!s.grounded&&s.hopTime<.08&&next&&p.x>15.5&&p.x<24.5&&p.z>=next.z&&p.z-next.z<1.1));
 s.assist=assist&&!s.grounded;
 if(s.grounded)p.y=floor;
 const y0=p.y;
 if(!s.grounded){
  p.y+=s.vy*dt-.5*A*dt*dt;
  s.vy-=A*dt;
 }
 const rate=6.7*dt/norm,dx=x*rate,dz=s.assist?-3.2*dt:z*rate;
 if(input||s.assist)s.face=Math.atan2(input?x:0,input?-z:1);
 for(const [a,b] of [[dx,0],[0,dz]]){
  const x1=p.x+a,z1=p.z+b;
  if(!walkable(x1,z1,true))continue;
  const support=practiceFloor(x1,z1);
  if(support>(s.vy<0?Math.max(y0,p.y):p.y)+.01)continue;
  p.x=x1;p.z=z1;
 }
 const support=practiceFloor(p.x,p.z);
 if(p.y>support+.025&&s.grounded){s.grounded=false;s.vy=0;}
 if(!s.grounded&&p.y<=support&&s.vy<=0){
  p.y=support;s.grounded=true;s.vy=0;s.assist=false;
 }
 if(s.grounded){p.y=support;s.stairReached=Math.max(s.stairReached,practiceLevel(p.x,p.z));}
 s.moving=input||s.assist;
}
