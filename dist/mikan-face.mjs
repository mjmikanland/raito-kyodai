// Outward local X (u) is mirrored for the two eyes; the outer tips sit below the inner tips.
export function mikanEye(side){
 const p=[];
 for(let k=0;k<40;k++){
  const a=k*Math.PI*2/40,u=Math.cos(a),v=Math.sin(a)*(.92+.18*u);
  p.push([side*(.356+.138*u+.040*v),1.61-.072*u+.100*v]);
 }
 return p;
}
export function mikanHeart(x,y,scale){
 const p=[];
 for(let k=0;k<36;k++){const a=k*Math.PI*2/36,s=Math.sin(a);p.push([x+scale*s*s*s,y+scale*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16]);}
 return p;
}
