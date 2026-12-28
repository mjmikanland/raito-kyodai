export const LIVE_STAGE=Object.freeze({x:-43,z:7.4,w:10,d:4});
// The stage backdrop is on −Z. The sign and audience opening face +Z.
export const LIVE_STAGE_FRONT=LIVE_STAGE.z+LIVE_STAGE.d/2;
export const LIVE_AUDIENCE_Z=LIVE_STAGE_FRONT+3.25;
export const LIVE_GENERATOR=Object.freeze({x:-36,z:6.6,reach:3,name:'ブロリーズの ライブ会場'});
export const LIVE_READY='発電機ミッション：ライブに あかりを！';
export const LIVE_START='はつでんきを うごかす';
export const liveOpen=({energy,day,done})=>!!(energy&&day&&!done);
export const liveReach=p=>Math.hypot(p.x-LIVE_GENERATOR.x,p.z-LIVE_GENERATOR.z)<=LIVE_GENERATOR.reach;
export const liveStep=(step,on)=>on?Math.min(step+1,2):step;
export const liveTrial=search=>new URLSearchParams(search).get('scenario')==='live';
const notes=[
 '雨は やんだけど、ステージの あかりが つかないよ。発電機を うごかそう！',
 '発電機が まわって、でんきが できたよ。ステージに でんきを とどけよう！',
 'やったー！ ステージに あかりが ついた！'
];
export function bindLiveGenerator(dialog,{complete,powered,sound=()=>{},next=()=>''}){
 let step=0;
 const stepBtn=dialog.querySelector('#liveStep'),close=dialog.querySelector('#liveClose'),note=dialog.querySelector('#liveNote'),status=dialog.querySelector('#liveCircuitState');
 function paint(){
  dialog.dataset.step=step;
  stepBtn.hidden=step===2;stepBtn.textContent=step===0?LIVE_START:'ステージに でんきを おくる';
  close.textContent=step===2?'まちへ もどる':'あとで やる';
  status.textContent=['発電機：とまっている','発電機：うんてん中','ステージ：点灯'][step];
  note.textContent=notes[step]+(step===2?' '+next():'');
 }
 stepBtn.addEventListener('click',()=>{
  const advanced=liveStep(step,dialog.open&&!stepBtn.disabled);
  if(step===advanced)return;
  step=advanced;
  if(step===2)complete();else sound();
  paint();if(step===2)close.focus();
 });
 close.addEventListener('click',()=>dialog.close());
 return ()=>{step=powered()?2:0;paint();dialog.showModal();(step===2?close:stepBtn).focus();};
}
