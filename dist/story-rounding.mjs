import * as T from './vendor/three.module.min.js';

// Unit rounded boxes, shared by the batched town and the two toy-like cars.
export function softBox(r=.12,steps=4){
 const values=[...Array.from({length:steps+1},(_,i)=>-.5+r*i/steps),...Array.from({length:steps+1},(_,i)=>.5-r+r*i/steps)];
 const pos=[],normal=[],uv=[],idx=[],inner=.5-r;
 const clamp=v=>Math.max(-inner,Math.min(v,inner));
 const n=values.length;
 for(const [a,b,c,sign] of [[0,1,2,1],[0,2,1,-1],[1,2,0,1],[1,0,2,-1],[2,0,1,1],[2,1,0,-1]]){
  const start=pos.length/3;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const v=[0,0,0];v[a]=sign*.5;v[b]=values[i];v[c]=values[j];
   const q=v.map(clamp),d=v.map((x,k)=>x-q[k]),mag=Math.hypot(...d);
   pos.push(...q.map((x,k)=>x+d[k]*r/mag));normal.push(...d.map(x=>x/mag));uv.push(values[i]+.5,values[j]+.5);
  }
  for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){
   const p=start+j*n+i;idx.push(p,p+1,p+n+1,p,p+n+1,p+n);
  }
 }
 const g=new T.BufferGeometry();
 g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(normal,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));return g;
}
export function roundedRectPoints(x,z,w,d,r,steps=4){
 r=Math.min(w*.38,d*.38,r);
 const pts=[];
 for(let k=0;k<4;k++){
  const base=k*Math.PI/2,a=base+Math.PI/4,X=x+Math.sign(Math.cos(a))*(w/2-r),Z=z+Math.sign(Math.sin(a))*(d/2-r);
  for(let j=0;j<=steps;j++){const a=base+j*Math.PI/2/steps;pts.push([X+Math.cos(a)*r,Z+Math.sin(a)*r]);}
 }
 return pts;
}
