import {STORM_AT,BLACKOUT_AT} from './weather.mjs?v=45';
export const BAMBOO_ID=5;
export const WIRE_OFFSETS=Object.freeze([-.68,0,.68]);
export const BAMBOO={x:7.45,z0:54,z1:80,top:6.7,sag:1.15,entry:{x:3.3,z:55.2},saw:{x:6.55,z:56.7},restore:{id:'restore',name:'復旧スイッチ',kind:'restore',x:6,z:78.4}};
export const wireY=z=>BAMBOO.top-BAMBOO.sag*Math.sin(Math.PI*(z-BAMBOO.z0)/(BAMBOO.z1-BAMBOO.z0));
export const STALKS=[58.8,63.0,67.4,71.9,76.4].map((z,i)=>({id:'bamboo'+i,name:'竹 '+(i+1)+'本目',x:BAMBOO.x,z,h:wireY(z)+.32,kind:'cut'}));
// Put the floating arrow on the open roadside, but keep the ground ring at the stalk.
export const bambooGuideMarker=point=>point.kind==='cut'?{x:point.x-1.55,z:point.z-.35,stop:point}:point;
// Growth shares the rain and blackout clock, never the mission interaction clock.
export const bambooGrowth=t=>Math.max(0,Math.min(1,(t-STORM_AT)/(BLACKOUT_AT-STORM_AT)));
export const replayGrowth=ms=>Math.max(0,Math.min(1,ms/5000));
export const touchesLine=growth=>STALKS.some((b,i)=>stalkHeight(b,i,growth)>=wireY(b.z));
export const bambooCutCount=job=>STALKS.reduce((n,b)=>n+Number(!!job?.hits.has(b.id)),0);
export function stalkHeight(b,index,growth){
 const dt=index*.032,v=Math.max(0,Math.min(1,(growth-dt)/(1-dt)));
 return .43+(b.h-.43)*v*v*(3-2*v);
}
export function bambooState(restoredThisRun,job,growth,t,replayGrowing=false){
 const active=job?.i===BAMBOO_ID,restored=restoredThisRun&&!active&&!replayGrowing,held=active&&job.hits.has('saw');
 return {restored,active,held,switchReady:active&&bambooCutCount(job)===STALKS.length,switchOn:replayGrowing||restored||(active&&job.hits.has(BAMBOO.restore.id)),saw:!replayGrowing&&!restored&&!held,stalks:STALKS.map((b,i)=>{
  const when=active?job.cutAt?.[b.id]:undefined;
  const fall=when!==undefined?Math.min(1,(t-when)/.57):restored?1:0;
  return {...b,index:i,fall,height:stalkHeight(b,i,growth)};
 })};
}
export function wireRun(offset=0){
 return Array.from({length:29},(_,i)=>{
  const z=BAMBOO.z0+(BAMBOO.z1-BAMBOO.z0)*i/28;
  return [BAMBOO.x+offset,wireY(z),z];
 });
}
