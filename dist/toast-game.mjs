export const GOLD_FROM=2500,GOLD_TO=4250,BURN_AT=5350;
export const toastStage=ms=>ms<GOLD_FROM?'pale':ms<GOLD_TO?'gold':'dark';
const empty=()=>({step:'bread',quality:null,time:0,jump:0});

export function bindToastGame(room,{power,afterClose,ping}){
 const $=id=>room.querySelector('#'+id), stage=$('toastStage'), primary=$('toastAction'), guide=$('toastGuide'), title=$('toastTitle');
 const meter=$('toastMeter'), timer=$('toastTimer'), result=$('toastResult'), hint=$('toastHeatKey'), retry=$('toastRetry');
 let current=empty(),active=false,frame=0,epoch=0,scene=null,loading=null,sceneMode='fallback';
 const m=()=>performance.now();
 const wording={
  bread:['まな板の パンを えらんで、トースターに いれよう。','パンを いれる'],
  ready:['レバーを おすと、パンが やけるよ。','レバーを おす'],
  heating:['「こんがり」の あいだに、レバーを おして とりだそう！','パンを とりだす'],
  done:['','']
 };
 const outcomes={pale:'まだ ちょっと しろいね。もうすこし やいてみよう！',gold:'チン！ ふたりぶんの こんがりトースト！',dark:'すこし やきすぎたね。もういちど やってみよう！'};
 function text(el,value){if(el.textContent!==value)el.textContent=value;}
 function draw(now=m()){
  const {step,quality,time}=current,hasPower=power();
  const stageColor=step==='done'?quality:step==='heating'?toastStage(time):'pale';
  const line=!hasPower&&step!=='done'?'でんきが きえているよ。パンは いれられるけど、やくのは でんきが もどってから。':wording[step][0];
  text(guide,line);text(result,outcomes[quality]||'');result.hidden=step!=='done';
  room.dataset.toastStep=step;room.dataset.toastColor=stageColor;room.dataset.toastPower=hasPower?'on':'off';
  primary.hidden=step==='done';primary.disabled=!hasPower&&step!=='bread';text(primary,wording[step][1]);retry.hidden=step!=='done';
  const heat=step==='heating';
  timer.hidden=hint.hidden=!heat;meter.style.setProperty('--toast-fill',Math.min(1,time/BURN_AT)*100+'%');
  text(hint,stageColor==='gold'?'いま！ こんがり':stageColor==='dark'?'やきすぎ！':'まだ もうすこし');
  scene?.update({...current,jump:Math.min(1,(now-current.jump)/760),power:hasPower});
 }
 function pop(now){
  current={...current,step:'done',quality:toastStage(current.time),jump:now};
  ping(current.quality==='dark'?'toast_burn':'toast_pop');
  draw(now);retry.focus({preventScroll:true});
 }
 function tick(now){
  if(!active)return;
  if(current.step==='heating'){
   if(!power()){current={...empty(),step:'ready'};}
   else {current.time=now-epoch;if(current.time>=BURN_AT)pop(now);}
  }
  draw(now);
  if(current.step==='heating'||current.step==='done'&&now-current.jump<800)frame=requestAnimationFrame(tick);
 }
 function animate(){cancelAnimationFrame(frame);frame=requestAnimationFrame(tick);}
 function push(){
  if(!active||primary.disabled)return;
  const now=m();
  if(current.step==='bread'){current={...empty(),step:'ready'};ping('start');}
  else if(current.step==='ready'){current={...empty(),step:'heating'};epoch=now;ping('toast_lever');animate();}
  else if(current.step==='heating'&&power()){current.time=now-epoch;pop(now);}
  draw(now);
 }
 function hit(kind){
  if(kind==='bread'&&current.step==='bread'||kind==='toaster'&&['ready','heating'].includes(current.step))push();
 }
 primary.onclick=push;
 retry.onclick=()=>{cancelAnimationFrame(frame);current=empty();draw();primary.focus({preventScroll:true});};
 $('toastBack').onclick=()=>close(true);
 $('toastFallbackBread').onclick=()=>hit('bread');$('toastFallbackAppliance').onclick=()=>hit('toaster');
 function close(notify=false){
  if(!active)return false;
  active=false;cancelAnimationFrame(frame);room.hidden=true;current=empty();
  if(notify)afterClose();
  return true;
 }
 function open(){
  if(active)return;
  active=true;room.hidden=false;current=empty();draw();title.focus({preventScroll:true});
  if(!loading){
   loading=(async ()=>{
    if(typeof window.WebGL2RenderingContext==='function'){
     try{
      const {toastScene}=await import('./toast-scene.mjs?v=109');
      scene=await toastScene($('toastCanvas'),hit,flag=>{stage.dataset.gl=flag?'ready':'fallback';});
     }catch{}
    }
    if(scene){sceneMode='ready';}
    else {
     const {softToastScene}=await import('./toast-soft.mjs?v=109');
     scene=await softToastScene($('toastSoftCanvas'),hit);
     if(scene)sceneMode='soft';
    }
    if(active&&scene){stage.dataset.gl=sceneMode;draw();}
   })().catch(()=>{stage.dataset.gl='fallback';});
  }else if(scene){stage.dataset.gl=sceneMode;draw();}
 }
 return {open,close,active:()=>active,sync:()=>{if(active)draw();}};
}
