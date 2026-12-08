import {HOME} from "./home-state.mjs";
import {BAKERY} from './solar-mission.mjs?v=115';

export const VISITOR_HEIGHTS=Object.freeze({kurari:2.36,ai:1.64,maisy:2.23});
const entrance=[BAKERY.bx+BAKERY.w/2+.09,BAKERY.bz];
const aisle=[BAKERY.x,BAKERY.z];
const loop=(points,speed,offset)=>({
 offset,segments:points.map(([a,b,here,inside=false],i)=>{
  const [x,z]=points[(i+1)%points.length];
  return {x:a,z:b,toX:x,toZ:z,inside,stay:here,travel:Math.hypot(x-a,z-b)/speed};
 })
});
// The west-side footpath takes both walkers past the home entrance before the bakery.
const homeFront=(xOffset,zOffset)=>[HOME.x+xOffset,HOME.z+zOffset,0];
const specs=[
 {key:'kurari',name:'くらり',id:7,size:VISITOR_HEIGHTS.kurari,kind:'visitor',say:'パンやさんから いい におい。あいちゃんと おさんぽの とちゅうだよ。',
 route:loop([[-2.90,15.20,1.0],[.3,17.7,0],[3.55,20.37,0],[5.18,21.25,0],[4.40,29.9,0],[1.1,35.8,0],homeFront(1.05,1.30),homeFront(1.20,-1.35),[-6.1,27.8,0],[-5.9,22.0,0],[-5.75,17.25,0],[-5.10,9.12,0],[3.70,2.06,0],[-2.7,.11,0],[BAKERY.x,-3.75,0],[...aisle,0],[...entrance,12,true],[...aisle,0],[BAKERY.x,-3.75,0],[-5.2,.42,0],[-3.64,5.66,0],[-2.76,11.0,0]],1.65,0)},
 {key:'ai',name:'あいちゃん',id:8,size:VISITOR_HEIGHTS.ai,kind:'visitor',say:'わたしは クロワッサンが すき！ また パンやさんに いこうっと。',
 route:loop([[-3.65,16.85,1.45],[-.35,18.8,0],[3.05,21.15,0],[4.91,22.07,0],[3.86,30.3,0],[.55,36.45,0],homeFront(1.71,1.70),homeFront(1.83,-.92),[-5.40,28.35,0],[-5.19,22.6,0],[-5.12,17.9,0],[-4.48,9.70,0],[3.25,2.69,0],[-3.0,.76,0],[BAKERY.x,-3.55,0],[...aisle,0],[...entrance,11.5,true],[...aisle,0],[BAKERY.x,-3.55,0],[-4.91,1.06,0],[-2.72,5.79,0],[-2.23,11.6,0]],1.55,0)},
 {key:'maisy',name:'まいしー',id:9,size:VISITOR_HEIGHTS.maisy,kind:'visitor',say:'まちを ぶらぶら してるよ。きみも いっしょに おさんぽ？',
 route:loop([[6.9,9.2,0],[2.4,8.2,0],[-3.7,5.5,0],[-2.5,-5.8,0],[4.2,-11.2,0],[7.3,-22.8,1],[8.7,-18.3,0],[8.4,-7,0],[6.2,-1.5,0],[5,7.8,0]],1.95,11.2)}
];
function position({offset,segments},time){
 const period=segments.reduce((d,s)=>d+s.stay+s.travel,0);
 let t=((time+offset)%period+period)%period;
 for(const s of segments){
  if(t<s.stay+s.travel){
   const walking=t>=s.stay,f=walking?(t-s.stay)/s.travel:0;
   const yaw=Math.atan2(s.toX-s.x,s.z-s.toZ);
   const x=s.x+(s.toX-s.x)*f,z=s.z+(s.toZ-s.z)*f;
   return {x,z,yaw,walking,inside:s.inside&&!walking,door:s.inside?walking&&f<.88:Math.hypot(x-entrance[0],z-entrance[1])<.95};
  }
  t-=s.stay+s.travel;
 }
}
// Keep walkers sheltered through the dry-but-dark phase after the second lightning.
export const walkersSheltered=(was,w)=>w.rain>0 || (was&&!(w.phase==='day'&&w.cloud<=.10));
export function visitorPoses(time,sheltered=false){
 return specs.map(({route,...a},i)=>{
  const p=position(route,time);return {...a,...p,phase:time*(i===1?10.3:8.3)+i,sheltered,hidden:p.inside||sheltered};
 });
}
export const bakeryVisitors=poses=>poses.filter(a=>a.kind==='visitor'&&a.inside&&!a.sheltered);
export const bakeryDoorOpen=poses=>poses.some(a=>a.kind==='visitor'&&!a.hidden&&a.door);
