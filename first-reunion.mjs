export const LEFT_GUIDE='じたくの れふとを むかえに いこう';
export const READY_GUIDE='てんそうそうちが ついたよ！';
export const newReunion=()=>({stage:'waiting',outdoorAt:null});
export const leftJoined=s=>s.stage!=='waiting';
export const patrolReady=s=>s.stage==='equipped';
export function recruitLeft(s){
 if(leftJoined(s))return false;
 s.stage='joined';return true;
}
export function leaveAfterReunion(s){
 if(s.stage!=='joined')return false;
 s.stage='equipped';return true;
}
export function patrolAge(s,now){
 if(!patrolReady(s))return 0;
 s.outdoorAt??=now;
 return Math.max(0,(now-s.outdoorAt)*.001);
}
