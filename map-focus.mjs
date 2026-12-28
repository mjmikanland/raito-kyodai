// Continuous, low-frequency pulse. A solid symbol remains at minimum brightness.
export function mapPulse(time,phase=0,reduced=false){
 return reduced?.7:.5+.5*Math.sin(2*Math.PI*time/1.65+phase);
}
export function drawMapFocus(g,{current,mission,yaw=0,large=false,fit=false,time=0,reduced=false}){
 const scale=large?1:fit?.76:.55;
 const now=mapPulse(time,0,reduced),dest=mapPulse(time,Math.PI*.55,reduced);
 const r=15*scale,d=11*scale;
 function ring(x,y,r,p,color){
  g.save();g.beginPath();g.arc(x,y,r+5*scale*p,0,Math.PI*2);
  g.lineWidth=(3.2+2.1*p)*scale;g.strokeStyle=color;g.globalAlpha=.48+.50*p;g.stroke();
  g.restore();
 }
 if(mission){
  const {x,y}=mission;
  if(Math.hypot(x-current.x,y-current.y)>3){
   g.save();g.lineCap='round';g.setLineDash([7*scale,5*scale]);g.lineWidth=3*scale;
   g.strokeStyle='#7d391d';g.beginPath();g.moveTo(current.x,current.y);g.lineTo(x,y);g.stroke();g.restore();
  }
  ring(x,y,r+2*scale,dest,'#e87516');
  g.save();g.translate(x,y);g.beginPath();g.moveTo(0,-d);g.lineTo(d,0);g.lineTo(0,d);g.lineTo(-d,0);g.closePath();
  g.fillStyle='#ffbf3f';g.fill();g.lineJoin='round';g.lineWidth=2.5*scale;g.strokeStyle='#713710';g.stroke();
  g.beginPath();g.arc(0,0,3.1*scale,0,2*Math.PI);g.fillStyle='#8d3619';g.fill();g.restore();
 }
 // Blue circle with a white directional arrow: still distinct when the two points meet.
 ring(current.x,current.y,r,now,'#146fc1');
 g.save();g.translate(current.x,current.y);
 g.beginPath();g.arc(0,0,10.5*scale,0,2*Math.PI);g.fillStyle='#186bb4';g.fill();g.lineWidth=2.2*scale;g.strokeStyle='#fffdf0';g.stroke();
 g.rotate(yaw);g.beginPath();g.moveTo(0,-8*scale);g.lineTo(6*scale,5.5*scale);g.lineTo(0,3.3*scale);g.lineTo(-6*scale,5.5*scale);g.closePath();
 g.fillStyle='#fffdf2';g.fill();g.restore();
}
