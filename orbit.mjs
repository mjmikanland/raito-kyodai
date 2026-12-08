export const TAU=Math.PI*2;
export const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const clamp=(a,min,max)=>Math.min(max,Math.max(min,a));
export const smoothAngle=(current,next,k)=>wrap(current+wrap(next-current)*k);
export function lookUp(pitch){return Math.max(0,-pitch)/1.20;}
export function dragOrbit(target,dx,dy){
 target.yaw=wrap(target.yaw+dx*.0105);target.pitch=clamp(target.pitch+dy*.0064,-1.20,.43);
}
export function isoAxes(angle){
 const c=Math.cos(angle),s=Math.sin(angle);
 return {side:.36*c+.93*s,back:.93*c-.36*s};
}
