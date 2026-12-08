export const CAVE_BULB=Object.freeze({x:-2.8,z:9.4});
export const CAVE_SOCKET=Object.freeze({x:4.2,z:3.6});
export const PLASMA={x:-3.7,z:-40.5};
export const PLASMA_CORNER=Object.freeze({x:-9.8,z:-50.8});
export const PLASMA_MAX=10;
export const LED={x:-4,z:7.4};
const TAU=Math.PI*2;
const ledSteps=[
 ['スイッチを いれる','交流が とどいたよ。波は ＋ と − を くり返す。'],
 ['電源回路を とおす','電源回路で 直流に かえて、LEDに ながれる 電流を ととのえたよ。'],
 ['チップを ひからせる','チップの中で 電子と正孔が 出会うと、光が 出るよ。'],
 ['カバーを つける','LEDが ついた！ 下の 放熱板が 熱を 逃がして、カバーが 光を やわらかく 広げるよ。']
];
export function bindLed(section,done,click){
 const button=section.querySelector('button'),note=section.querySelector('[role="status"]');
 let step=0;
 function paint(){
  section.dataset.step=String(step);button.disabled=step===ledSteps.length;
  button.textContent=ledSteps[step]?.[0]??'てんとう かんりょう！';
  note.textContent=step?ledSteps[step-1][1]:'あかりが つくまでの 道すじを 見てみよう。';
 }
 button.onclick=()=>{if(step>=ledSteps.length)return;step++;paint();if(step===ledSteps.length)done();else click();};
 return {reset(){step=0;paint();}};
}
export function plasmaFrame(yaw,time,still=false){
 return [((Math.round(yaw/TAU*4)%4)+4)%4,still?0:Math.floor(Math.max(0,time)*9)%3];
}
