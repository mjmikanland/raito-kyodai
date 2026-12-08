import {drawResident} from './resident-draw.mjs';

// The story-town character, with a floor-anchored hop and a damped landing wobble.
export function caveMikanPose(time,moving,joinedFor=Infinity,cycle,motion=Number(moving)){
 const rate=moving?2.35:1.55;
 const phase=(((cycle??time*rate)%1)+1)%1;
 const hop=(.21+.13*motion)*Math.sin(Math.PI*phase)**2;
 const landing=-.30*Math.exp(-((Math.min(phase,1-phase)/.101)**2))+.126*Math.exp(-(((phase-.21)/.084)**2));
 const greeting=joinedFor>=0&&joinedFor<1.3
  ?-.29*Math.exp(-joinedFor*3.7)*Math.cos(joinedFor*23):0;
 const sy=1+Math.max(-.40,Math.min(.26,landing+greeting));
 return {hop,sx:1/Math.sqrt(sy),sy};
}
export function drawCaveMikan(ctx,x,y,m,time,moving,joinedFor,front,side,cycle,motion){
 const {hop,sx,sy}=caveMikanPose(time,moving,joinedFor,cycle,motion);
 ctx.save();
 ctx.beginPath();ctx.ellipse(x,y,m*.61,m*.16,0,0,Math.PI*2);
 ctx.fillStyle='#10102566';ctx.fill();
 ctx.translate(x,y-hop*m);ctx.scale(sx,sy);
 drawResident(ctx,{kind:'mikan',size:1,phase:time*9,walking:moving,hop:0},0,0,m*.81,front,side,{shadow:false});
 ctx.restore();
}
