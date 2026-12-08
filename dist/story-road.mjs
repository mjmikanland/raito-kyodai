import {ROADS_X,ROADS_Z} from './town-data.mjs?v=115';
// Paint layers are shared by both renderers. No road or collision geometry changes.
export const roadColors=[0xb4978d,0xd2ab91,0xf3cfac,0xe9b9a2,0xc7a59a,0xa8847f,0xbb9aa1,0xffe6bd];
const layers=roadColors.map(()=>[]);
const mark=(paint,x,z,w,d,a=0)=>layers[paint].push([x,z,w,d,a]);
function segments(end,cross,fn){
 let from=-end;
 for(const c of cross){fn(from,c-5.6);from=c+5.6;}fn(from,end);
}
let seed=7121;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
function lane(axis,c,end,cross){
 const put=(paint,u,v,w,d,a=0)=>axis?mark(paint,v,c+u,d,w,-a):mark(paint,c+u,v,w,d,a);
 put(0,0,0,9.8,end*2);
 segments(end,cross,(a,b)=>{
  for(const sign of [-1,1]){
   put(1,sign*5.18,(a+b)/2,.63,b-a);
   for(let v=Math.ceil(a/1.6)*1.6;v<b-.8;v+=1.6){
    put(rand()>.5?2:3,sign*(5.14+(rand()-.5)*.10),v,.50+rand()*.22,1.28+rand()*.21,(rand()-.5)*.10);
   }
  }
  for(let v=Math.ceil((a+1.4)/6)*6;v<b-1.4;v+=6)put(7,(rand()-.5)*.18,v,.16+rand()*.09,1.75+rand()*.5,(rand()-.5)*.12);
 });
 for(let v=-end+.5;v<end-.5;v+=1.14){
  if(axis&&cross.some(c=>Math.abs(c-v)<5))continue;
  const n=Math.floor(rand()*3)+4,u=(rand()-.5)*8.9;
  put(n,u,v,.17+rand()*.60,.17+rand()*.42,(rand()-.5)*1.4);
  if(rand()>.40)put(n,u+.4,v+.26,.11+rand()*.25,.14+rand()*.21,(rand()-.5)*1.6);
 }
}
ROADS_X.forEach(c=>lane(0,c,89,ROADS_Z));ROADS_Z.forEach(c=>lane(1,c,83.5,ROADS_X));
for(const x of ROADS_X)for(const z of ROADS_Z)for(let j=-3;j<=3;j++)
 mark(7,x+j*.92,z+5.45,.49+(rand()-.5)*.09,1.47+(rand()-.5)*.2,(rand()-.5)*.07);
export const storyRoad=layers;
