// Keep the camera/steering heading independent of the character's facing.
// Moving down turns only the actor, so holding down does not flip the camera.
export const heading=(p)=>p.stickHeading??(p.yaw+(p.walkBack?Math.PI:0));
export function walkStep(p,axis,turn,dt){
 if(axis||turn)p.stickHeading=undefined;
 p.yaw+=turn*2.3*dt;p.walking=axis!==0;
 if(axis)p.walkBack=axis<0;
 const yaw=heading(p),stride=Math.abs(axis)*dt*5.95;
 return [Math.sin(yaw)*stride,-Math.cos(yaw)*stride];
}
export function viewIndex(yaw){
 // Isometric camera sees the stage from +X and +Z, about 22° east of south.
 return (Math.round((yaw-Math.PI+Math.atan2(.36,.93))/(Math.PI/4))+800)%8;
}
