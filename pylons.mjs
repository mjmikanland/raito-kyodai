export const TOWERS=[
 {x:-48,z:75,y:2.3,h:11.5,hill:true},
 {x:40,z:75.5,y:2.9,h:12,hill:true},
 {x:68.3,z:-20.5,y:0,h:9.1}
];
export const SUBSTATION_TERMINAL={x:68.3,z:-26.38,y:4.8};
const end=SUBSTATION_TERMINAL;
export function towerBars(a){
 const w=1.22,t=.47,y=a.y,h=a.h,s=a.pylons||1;
 const q=(dx,dy,dz)=>[a.x+dx,a.y+dy,a.z+dz],out=[];
 for(const dx of [-1,1])for(const dz of [-1,1]){
  out.push([q(dx*w,0,dz*w),q(dx*t,h*.84,dz*t)], [q(dx*t,h*.84,dz*t),q(0,h,0)]);
 }
 for(const f of [.19,.40,.60,.82]){
  const r=w+(t-w)*f/.84;
  for(const d of [-1,1]){
   out.push([q(-r,h*f,d*r),q(r,h*f,d*r)], [q(d*r,h*f,-r),q(d*r,h*f,r)]);
   if(f<.65){const hi=f+.20,next=w+(t-w)*hi/.84;
    out.push([q(-r,h*f,d*r),q(next,h*hi,d*next)], [q(r,h*f,d*r),q(-next,h*hi,d*next)]);
   }
  }
 }
 for(const k of [.82,.98])out.push([q(-2.01,h*k,0),q(2.01,h*k,0)], [q(-2.01,h*k,0),q(0,h*.66,0)], [q(2.01,h*k,0),q(0,h*.66,0)]);
 return out;
}
export const TRANSMISSION=Array.from({length:3},(_,k)=>{
 const offset=[-1.74,0,1.74][k];
 const joint=a=>[a.x+offset,a.y+a.h*(k===1?.955:.807),a.z];
 const points=[...TOWERS.map(joint),[end.x+offset*.52,end.y,end.z]],out=[];
 for(let j=0;j<3;j++){const a=points[j],b=points[j+1],sag=j===2?.53:j===0?1.68:2.12;
  out.push(Array.from({length:25},(_,i)=>{const t=i/24;return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-sag*4*t*(1-t),a[2]+(b[2]-a[2])*t];}));
 }
 return out;
}).flat();
