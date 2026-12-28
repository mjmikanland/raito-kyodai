import {isPlaytest} from './playtest-save.mjs?v=69';

export const SOUP_VEG=Object.freeze([
 Object.freeze({id:'carrot',name:'にんじん',sign:'🥕'}),
 Object.freeze({id:'pumpkin',name:'かぼちゃ',sign:'🎃'}),
]);
export function spendSoupVeg(farm,picks,power){
 if(!power||!farm?.since||!Array.isArray(picks)||!picks.length||new Set(picks).size!==picks.length)return null;
 if(!picks.every(id=>SOUP_VEG.some(v=>v.id===id)&&Number.isSafeInteger(farm.counts[id])&&farm.counts[id]>0))return null;
 const counts={...farm.counts};
 for(const id of picks)counts[id]--;
 return {...farm,counts};
}
export const kitchenTrial=search=>isPlaytest(search)&&['kitchen','kitchen-farm','onigiri','onigiri-farm'].includes(new URLSearchParams(search).get('scenario'));
const POUR_MS=1400;
export function bindKitchenSoup(panel,{state,snapshot,isFridgeOpen,showFridge,beginKettle,hasHotWater,cook,onMeal,onReset,ping}){
 const $=id=>panel.querySelector('#'+id), note=$('soupHint'), picksEl=$('soupPicks'), start=$('soupStart'), boil=$('soupBoil'),
 pour=$('soupPour'), meter=$('soupMeter'), back=$('soupBack'), plate=$('soupPlate');
 let active=false,picks=new Set(),amount=0,frame=0,held=null,last=0,busy=false,serial=0;
 const toggleVeg=id=>{
  const s=snapshot();
  if(!active||busy||!isFridgeOpen()||!s.counts[id])return;
  if(picks.has(id))picks.delete(id);else picks.add(id);
  amount=0;ping('start');sync();
 };
 const options=SOUP_VEG.map(v=>{
  const b=document.createElement('button');b.type='button';b.dataset.veg=v.id;b.onclick=()=>toggleVeg(v.id);
  picksEl.append(b);return b;
 });
 function stop(){
  cancelAnimationFrame(frame);frame=0;last=0;
  const pointer=held;held=null;
  if(typeof pointer==='number'&&pour.hasPointerCapture(pointer))pour.releasePointerCapture(pointer);
  panel.dataset.pouring='false';
 }
 function reset(){
  serial++;stop();active=false;picks.clear();amount=0;busy=false;onReset();
 }
 function sync(){
  const {ready,counts}=snapshot(), powered=state().power, open=isFridgeOpen();
  panel.hidden=!ready;
  panel.dataset.step=!active?'idle':busy?'simmer':hasHotWater()&&picks.size?'pour':picks.size?'heat':'pick';
  meter.value=amount;start.hidden=active;
  picksEl.hidden=!active||!open||busy;
  back.hidden=!active;back.disabled=busy;
  plate.hidden=!active||(!picks.size&&!busy);
  plate.dataset.carrot=String(picks.has('carrot'));plate.dataset.pumpkin=String(picks.has('pumpkin'));
  for(const [i,{id,name,sign}] of SOUP_VEG.entries()){
   const b=options[i],n=counts[id]||0;
   b.textContent=sign+' '+name+' '+n+'こ';
   b.setAttribute('aria-pressed',String(picks.has(id)));b.disabled=!n||busy;
  }
  boil.hidden=!active||!picks.size||hasHotWater()||busy;
  boil.disabled=!powered||!hasHotWater()&&state().heating;
  pour.hidden=!active||!picks.size||!hasHotWater()||busy;
  pour.disabled=!powered;meter.hidden=pour.hidden;
  if(!powered&&active){
   stop();amount=0;meter.value=0;
   if(busy){busy=false;serial++;sync();return;}
  }
  const line=busy?'ことこと…… やさいの スープを にているよ。':
   !active?'はたけの やさいで、あったかい スープを つくろう。':
   !picks.size&&!SOUP_VEG.some(v=>counts[v.id])?'川むこうの はたけで、にんじんか かぼちゃを とってこよう。':
   !open&&!picks.size?'れいぞうこを あけて、やさいを えらぼう。':
   !picks.size?'いれたい やさいを えらぼう。ひとつでも、ふたつでも いいよ。':
   !powered?'でんきが きえているよ。あかりが もどったら りょうりを つづけよう。':
   !hasHotWater()?'やさいを いれたよ。ポットで おゆを わかそう。':
   'ボタンを おしつづけて、なべに おゆを そそごう。';
  if(note.textContent!==line)note.textContent=line;
 }
 function finish(){
  stop();
  if(!state().power||!hasHotWater()){amount=0;sync();return;}
  busy=true;sync();ping('soup_stir');
  const token=++serial;
  setTimeout(()=>{
   if(token!==serial)return;
   if(!state().power||!hasHotWater()||!cook([...picks])){busy=false;amount=0;sync();return;}
   onMeal();reset();
  },1250);
 }
 function tick(t){
  if(held===null)return;
  if(!active||!state().power||!hasHotWater()||!picks.size){stop();sync();return;}
  amount=Math.min(1,amount+(last?Math.min(50,t-last)/POUR_MS:0));last=t;meter.value=amount;
  if(amount>=1){finish();return;}
  frame=requestAnimationFrame(tick);
 }
 function begin(input){
  if(held!==null||pour.hidden||pour.disabled)return;
  held=input;panel.dataset.pouring='true';ping('pour',{valid:()=>held!==null});frame=requestAnimationFrame(tick);
 }
 start.onclick=()=>{active=true;onReset();if(!isFridgeOpen())showFridge();const b=options.find(b=>!b.disabled);(b??note).focus({preventScroll:true});};
 boil.onclick=beginKettle;
 back.onclick=()=>{reset();start.focus({preventScroll:true});};
 pour.addEventListener('pointerdown',e=>{
  if(e.button!==0||held!==null||pour.disabled||pour.hidden)return;
  pour.focus({preventScroll:true});pour.setPointerCapture(e.pointerId);begin(e.pointerId);
 });
 for(const event of ['pointerup','pointercancel','lostpointercapture'])pour.addEventListener(event,e=>{if(e.pointerId===held)stop();});
 // An explicit keyboard/assistive activation plays the same pour animation.
 pour.addEventListener('click',e=>{if(e.detail===0)begin('keyboard');});
 panel.ownerDocument.addEventListener('visibilitychange',()=>{if(panel.ownerDocument.hidden)stop();});
 return {sync,reset,active:()=>active,busy:()=>busy};
}
