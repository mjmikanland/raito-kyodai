// Clockwise loop on the left side of the outer roads. Arc-length sampling keeps
// speed constant, including the four rounded turns and the wrap back to start.
export const JIMNY_SPEED=6.75;
const x=56.6,z=49.6,r=4.35,arc=Math.PI*r/2;
const sections=[
 [2*(x-r),u=>[-x+r+u,-z,Math.PI/2]],
 [arc,u=>[x-r+r*Math.sin(u/r),-z+r-r*Math.cos(u/r),Math.PI/2+u/r]],
 [2*(z-r),u=>[x,-z+r+u,Math.PI]],
 [arc,u=>[x-r+r*Math.cos(u/r),z-r+r*Math.sin(u/r),Math.PI+u/r]],
 [2*(x-r),u=>[x-r-u,z,Math.PI*1.5]],
 [arc,u=>[-x+r-r*Math.sin(u/r),z-r+r*Math.cos(u/r),Math.PI*1.5+u/r]],
 [2*(z-r),u=>[-x,z-r-u,2*Math.PI]],
 [arc,u=>[-x+r-r*Math.cos(u/r),-z+r-r*Math.sin(u/r),u/r]]
];
export const JIMNY_LOOP=sections.reduce((sum,[len])=>sum+len,0)/JIMNY_SPEED;
export function jimnyAt(t){
 let d=((((t+31)%JIMNY_LOOP)+JIMNY_LOOP)%JIMNY_LOOP)*JIMNY_SPEED;
 for(const [len,sample] of sections){
  if(d<len){const [x,z,yaw]=sample(d);return {x,z,yaw};}
  d-=len;
 }
 return {x:-x+r,z:-z,yaw:Math.PI/2};
}
// 0 faces the camera, indices then orbit clockwise as in the original car atlas.
export function jimnyView(heading,eye){
 const c=Math.cos(heading),s=Math.sin(heading);
 return (Math.round(Math.atan2(c*eye.x+s*eye.z,s*eye.x-c*eye.z)*8/Math.PI)+16)%16;
}
