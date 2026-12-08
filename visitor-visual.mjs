const root='characters/visitors/';
export const visitorCard=key=>root+key+'.webp?v=63';
export function visitorView(yaw,view){
 const angle=Math.atan2(Math.sin(view+yaw-Math.PI),Math.cos(view+yaw-Math.PI));
 // Blender camera was advanced from the front towards the model's left.
 return (Math.round(-angle/(Math.PI/4))+8)%8;
}
export const visitorRow=p=>!p.walking?0:Math.sin(p.phase)<0?1:2;
export function visitorCanvas(){
 const atlas=Object.fromEntries(['kurari','ai','maisy'].map(n=>{const i=new Image();i.src=visitorCard(n);return [n,i];}));
 return function draw(g,p,x,y,h,view){
  const im=atlas[p.key];if(!im?.complete||!im.naturalWidth)return;
  const w=h*128/156;
  g.drawImage(im,visitorView(p.yaw,view)*128,visitorRow(p)*156,128,156,x-w/2,y-h*.875,w,h);
 };
}
