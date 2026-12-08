export const MAX_TRIES=3;
export const PRIZES=[
 {id:'mikan',name:'みかん',x:1.13,z:1.11,reach:.52},
 {id:'rabbit',name:'うさぎ',x:2.87,z:.15,reach:.49},
 {id:'frog',name:'かえる',x:3.90,z:2.02,reach:.46},
];
export const aim=(x,z)=>[Math.max(0,Math.min(4,x)),Math.max(0,Math.min(2,z))];
export function newCrane(){return {x:2,z:2,tries:MAX_TRIES,caught:new Set(),busy:false};}
export function capture(s){
 if(s.busy||s.tries<=0||s.caught.size===PRIZES.length)return null;
 s.busy=true;s.tries--;
 const near=PRIZES.filter(p=>!s.caught.has(p.id)).map(p=>({p,d:Math.hypot(s.x-p.x,s.z-p.z)})).sort((a,b)=>a.d-b.d)[0];
 return {prize:near?.d<=near?.p.reach?near.p:null,edge:near?.d<.93};
}
export function finishGrab(s,result){
 if(!s.busy)return false;
 s.busy=false;
 if(result.prize)s.caught.add(result.prize.id);
 return true;
}
