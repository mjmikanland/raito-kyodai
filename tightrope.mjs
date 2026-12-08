export const ROPE={x:71.9,toX:79.15,z:17.3,reach:1.85};
export const ropeEndAt=p=>[ROPE.x,ROPE.toX].find(x=>Math.hypot(x-p.x,ROPE.z-p.z)<ROPE.reach);
export const ropeHeight=u=>.53-.17*4*u*(1-u);
export const beginTightrope=x=>({from:x,to:x===ROPE.x?ROPE.toX:ROPE.x,u:0,lean:0,t:0});
export function tightropePose(s){
 const d=Math.sign(s.to-s.from);
 return {x:s.from+(s.to-s.from)*s.u,z:ROPE.z+s.lean*.15*d,lift:ropeHeight(s.u),yaw:d*Math.PI/2,walkBack:false,stickHeading:undefined};
}
export function tightropeStep(s,dt,steer,forward){
 s.t+=dt;
 s.u=Math.max(0,Math.min(1,s.u+dt*.365*forward));
 if(Math.abs(forward)>.08 || s.u>0)s.lean+=dt*(.48*Math.sin(s.t*3.25)+.32*Math.sin(s.t*1.62+.70)+s.lean*.71+1.78*steer);
 if(Math.abs(s.lean)>=1)return 'fall';
 return s.u>=1?'clear':null;
}
