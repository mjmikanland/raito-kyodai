import {duckMusic,fxVolume} from './patrol-audio.mjs?v=113';
export const RADIO={x:7.2,z:5};
const TAU=2*Math.PI;
export const stations={
 AM:{from:630,to:750,step:10,station:710,units:'kHz',hint:'AMは 波の高さが 変わるよ。'},
 FM:{from:79,to:82,step:.1,station:80.6,units:'MHz',hint:'FMは 波の間隔が せまくなったり、広くなったりするよ。'}
};
export function radioLocked(band,tuned){return Math.abs(tuned-stations[band].station)<stations[band].step*.4;}
export function demoSignal(mode,t){
 const message=Math.sin(TAU*t*1.5);
 const carrier=TAU*t*22;
 if(mode==='AM')return (1+.63*message)*Math.sin(carrier)/1.63;
 if(mode==='FM')return Math.sin(carrier-2.65*Math.cos(TAU*t*1.5));
 return Math.sin(carrier+2.1*message);
}
export function radioSound(){
 let ctx=null,active=null;
 return {
  stop(){active?.forEach(o=>{try{o.stop();}catch{}});active=null;duckMusic(false);},
  async play(mode,valid){
   this.stop();
   const Audio=window.AudioContext||window.webkitAudioContext;
   if(!Audio)return false;
   try{
    ctx??=new Audio();await ctx.resume();if(!valid())return false;if(!fxVolume())return true;duckMusic(true);
    const now=ctx.currentTime+.025;
    active=(mode==='AM'?[60,64,67,72,67,64,62,60]:[67,69,72,76,74,72,69,67]).map((n,i)=>{
     const o=ctx.createOscillator(),g=ctx.createGain(),t=now+i*.16;
     o.type=mode==='AM'?'triangle':'sine';o.frequency.value=440*2**((n-69)/12);
     g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.075*fxVolume(),t+.021);g.gain.exponentialRampToValueAtTime(.0001,t+.22);
     o.connect(g);g.connect(ctx.destination);o.onended=()=>{o.disconnect();g.disconnect();if(i===7&&active?.includes(o))duckMusic(false);};o.start(t);o.stop(t+.23);
     return o;
    });
    return true;
   }catch{duckMusic(false);return false;}
  }
 };
}
