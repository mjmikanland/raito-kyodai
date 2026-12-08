export const STORM_AT=20, BLACKOUT_AT=30, MISSIONS_READY_AT=32;
const cap=x=>Math.min(1,Math.max(0,x));
const blend=x=>{const f=cap(x);return f*f*(3-2*f);};
function pulse(t,at,w){const f=Math.abs(t-at)/w;return f<1?(1-f)**2:0;}
export function weatherAt(t,bambooRestored=false){
 const phase=t<STORM_AT?'clouding':t<BLACKOUT_AT?'storm':'night';
 return {phase,cloud:blend(t/STORM_AT),rain:t>=STORM_AT?(.08+.92*blend((t-STORM_AT)*2))*(1-.6*blend((t-MISSIONS_READY_AT)/11)):0,
  flash:Math.max(pulse(t,STORM_AT+.5,.23),pulse(t,STORM_AT+6.8,.21)),night:blend((t-BLACKOUT_AT)*1.45),
  dark:t>=BLACKOUT_AT&&!bambooRestored,ready:t>=MISSIONS_READY_AT};
}
// Prior clears are recorded, but the town cannot use them until its main line is restored.
export function gridMode(t,bambooRestored=false,labRestored=false){
 return t<BLACKOUT_AT?'all-lit':!bambooRestored?'all-dark':labRestored?'all-lit':'lab-out';
}
export function hasPower(mode,area,x=0){
 if(mode==='second-out')return false;
 if(mode==='east-only')return x>0;
 return mode==='all-lit'||(mode==='all-dark'?area===0:area!==0);
}

export const SECOND_STRIKE_DELAY_MS=5000;
export function secondStorm(now,due){
 if(due===null||now<due)return {out:false,flash:0,rainNote:false};
 const elapsed=(now-due)/1000;
 return {out:true,flash:Math.max(0,1-elapsed/.62)**1.5,rainNote:elapsed>=2.2&&elapsed<5.4};
}

export function weatherMessage(phase,age,secondOut=false,rainNote=false){
 if(secondOut)return rainNote?'あめが やんだよ！':'';
 if(phase==='storm')return 'あめと かみなり！';
 if(phase==='night'&&age<BLACKOUT_AT+7)return 'ていでん はっせい！';
 return '';
}
