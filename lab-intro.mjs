import {cue} from './patrol-audio.mjs?v=113';
import {SIBLING_SIZE_FACTOR} from './sibling-size.mjs';
import {bindInlineHint,roomHint} from './next-step.mjs';
import {stickVector} from './stick.mjs';
export const newRoom=()=>({phase:'dark',x:42,y:79,bx:20,by:84});
export function roomAction(state,intent){
 if(intent==='light'&&state.phase==='dark'){state.phase='lit';return 'cleared';}
 if(intent==='door'&&state.phase==='dark')return 'locked';
 if(intent==='door'&&state.phase==='lit'){state.phase='leaving';return 'exit';}
 return 'ignored';
}
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const roomCompanionX=(x,spread=22)=>clamp(x+(x<38?spread:-spread),15,85);
export const roomBeamY=(feet,spritePx,roomPx,ratio,bob)=>roomPx>0?feet*5.6-(spritePx*ratio+bob)*560/roomPx:feet*5.6-102;
const keyMap={KeyW:'up',ArrowUp:'up',KeyS:'down',ArrowDown:'down',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right'};
export function createIntroRoom(dialog,{onClear,onExit,onExperiment,onPickup,onOrange,hasOrange=()=>false,solo=()=>false}){
 const $=id=>dialog.querySelector('#'+id),held=new Set();
 let state=newRoom(),repair=false,visiting=false,knifeReady=false,experimentClear=false,needSpare=false;
 const panel=$('labPowerPanel'),knife=$('labKnife'),fuse=$('labFuse');
 const stick=$('roomStick'),knob=stick.querySelector('.stick-knob'),button=$('labWallSwitch'),door=$('labDoor'),message=$('roomMessage');
 const orange=$('labOrange'),spare=$('labSpare'),bench=$('labBench'),title=$('introRoomTitle'),chapter=$('labChapter');
 bindInlineHint(dialog,'labNextStep',()=>roomHint({phase:state.phase,repair,knifeReady,experimentClear,needSpare,experimentOrange:orange&&!orange.hidden&&hasOrange()}));
 const lead=$('roomLight'),friend=$('roomLeft'),cone=$('roomCone'),cone2=$('roomCone2'),roomFrame=lead.parentElement;
 let pointer=null,axis={x:0,y:0},prior=0,moving=false,frameId=0;
 function point(el,x,y,dir=1,hop=0){el.style.left=x+'%';el.style.top=y+'%';el.style.setProperty('--dir',dir);el.style.setProperty('--bob',hop+'px');}
 function resetInput(){
  held.clear();const id=pointer;pointer=null;axis={x:0,y:0};
  if(id!==null&&stick.hasPointerCapture(id))stick.releasePointerCapture(id);
  stick.classList.remove('engaged');knob.style.removeProperty('translate');
 }
 function light(alreadyLit=false){
  if(roomAction(state,'light')!=='cleared')return;
  dialog.dataset.room=state.phase;button.setAttribute('aria-pressed','true');button.textContent='オン';
  if(repair){
   knife.setAttribute('aria-pressed','true');knife.disabled=true;knife.hidden=false;fuse.hidden=true;
   bench.hidden=false;message.textContent=alreadyLit?'じっけんだいで 竹をつなごう。':'ヒューズを こうかんしたよ！ じっけんだいで 竹をつなごう。';title.textContent='あかりが もどった けんきゅうじょ';
  }else{
   door.setAttribute('aria-disabled','false');door.textContent='まちへ でる';
   message.textContent='でんきがついた！ カギがあいたよ。そとへ でよう。';
  }
  if(!alreadyLit){cue(repair?'fuse_replace':'switch_on');cue('bulb_on');}
  onClear(repair);(repair?bench:door).focus({preventScroll:true});
 }
 const QUOTE='「竹は電気を通すんだね」';
 function showExperimentSpeech(hint){
  const spoken=document.createElement('span'),typed=document.createElement('span'),line=document.createElement('span');
  spoken.className='room-a11y';spoken.textContent=QUOTE+' '+hint;
  typed.className='room-type';typed.setAttribute('aria-hidden','true');
  Array.from(QUOTE).forEach((char,i)=>{
   const node=document.createElement('span');node.textContent=char;node.style.setProperty('--letter',i);
   typed.append(node);
  });
  line.className='room-type-hint';line.setAttribute('aria-hidden','true');line.textContent=hint;
  message.replaceChildren();message.append(spoken);message.append(typed);message.append(line);
  dialog.dataset.speech='true';
 }
 function throwKnife(){
  if(!dialog.open||!repair||state.phase!=='dark'||knifeReady)return;
  cue('knife_off');knifeReady=true;knife.setAttribute('aria-pressed','false');knife.disabled=true;knife.hidden=true;fuse.hidden=false;
  message.textContent='ヒューズを こうかんしよう。';fuse.focus({preventScroll:true});
 }
 function replaceFuse(){if(dialog.open&&repair&&knifeReady&&state.phase==='dark')light();}
 function openDoor(){
  dialog.dataset.speech='false';
  if(repair&&state.phase==='lit'&&!experimentClear){
   message.textContent='竹のじっけんを してから、まちへ でよう。';return;
  }
  if(needSpare&&state.phase==='lit'){message.textContent='まちへ でる前に、よびの 電球を ひろおう。';return;}
  const result=roomAction(state,'door');
  if(result==='locked'){cue('door_locked');message.textContent=repair?(knifeReady?'ヒューズを こうかんしよう。':'ひだりの ナイフスイッチを きろう。'):'カギが かかっているよ。かべのスイッチを さがそう。';return;}
  if(result!=='exit')return;
  cue('door_open');resetInput();dialog.dataset.room=state.phase;
  bench.hidden=true;if(orange)orange.hidden=true;
  message.textContent=repair?'まちの パトロールへ もどろう。':visiting?'まちへ もどろう。':'はかせ、いってきます！';
  setTimeout(()=>{dialog.close();cue('door_close');cancelAnimationFrame(frameId);onExit(repair,visiting);},1180);
 }
 function pickSpare(){
  if(!dialog.open||!needSpare||!experimentClear||state.phase!=='lit')return;
  dialog.dataset.speech='false';needSpare=false;spare.hidden=true;door.setAttribute('aria-disabled','false');door.textContent='まちへ でる';
  message.textContent='よびの電球を ひろった！ とびらから まちへ でよう。';
  cue('bulb_pick');onPickup();door.focus({preventScroll:true});
 }
 spare.onclick=pickSpare;
 if(orange)orange.onclick=()=>{if(dialog.open&&state.phase==='lit'&&hasOrange()&&(visiting||repair&&experimentClear)){resetInput();onOrange?.();}};
 function beginExperiment(){
  if(!dialog.open||!repair||state.phase!=='lit'||experimentClear)return;
  resetInput();onExperiment();
 }
 button.onclick=()=>{if(dialog.open&&!repair)light();};door.onclick=openDoor;bench.onclick=beginExperiment;knife.onclick=throwKnife;fuse.onclick=replaceFuse;
 dialog.addEventListener('cancel',e=>e.preventDefault());
 dialog.addEventListener('keydown',e=>{
  if(!dialog.open)return;
  if(keyMap[e.code]){e.preventDefault();held.add(keyMap[e.code]);}
  else if(e.code==='KeyE'&&!e.repeat){e.preventDefault();state.phase==='dark'?(repair?(knifeReady?replaceFuse():throwKnife()):light()):repair&&!experimentClear?beginExperiment():needSpare?pickSpare():openDoor();}
 });
 dialog.addEventListener('keyup',e=>{if(keyMap[e.code])held.delete(keyMap[e.code]);});
 window.addEventListener('blur',resetInput);document.addEventListener('visibilitychange',resetInput);
 function input(e){
  const r=stick.getBoundingClientRect();
  axis=stickVector(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2,r.width*.29);
  knob.style.translate=axis.knobX+'px '+axis.knobY+'px';
 }
 stick.addEventListener('pointerdown',e=>{
  if(state.phase==='leaving'||pointer!==null||e.button!==0)return;
  e.preventDefault();pointer=e.pointerId;stick.setPointerCapture(pointer);stick.classList.add('engaged');input(e);
 });
 stick.addEventListener('pointermove',e=>{if(e.pointerId===pointer)input(e);});
 for(const name of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(name,e=>{if(e.pointerId===pointer)resetInput();});
 let face=1;
 function draw(t){
  if(!dialog.open)return;
  const step=Math.min(.035,(t-(prior||t))*.001);prior=t;
  let x=Number(held.has('right'))-Number(held.has('left'))||axis.x,y=Number(held.has('down'))-Number(held.has('up'))||-axis.y;
  if(state.phase==='leaving'){
   const dx=64.5-state.x,dy=51-state.y,d=Math.hypot(dx,dy);
   x=d>1.2?dx/d:0;y=d>1.2?dy/d:0;
  }
  const speed=Math.max(1,Math.hypot(x,y));moving=!!(x||y);
  state.x=clamp(state.x+x/speed*step*(state.phase==='leaving'?40:29),14,85);
  state.y=clamp(state.y+y/speed*step*(state.phase==='leaving'?39:27),state.phase==='leaving'?50:53,92);
  const m=1-Math.exp(-step*3.5),roomW=roomFrame?.clientWidth,roomH=roomFrame?.clientHeight;
  const spread=roomW?Math.max(22,(lead.clientWidth/SIBLING_SIZE_FACTOR)/roomW*78):22;
  state.bx+=(roomCompanionX(state.x,spread)-state.bx)*m;state.by+=(clamp(state.y+5,53,93)-state.by)*m;
  if(Math.abs(x)>.12)face=Math.sign(x);
  const hop1=moving?Math.abs(Math.sin(t*.013))*4:0,hop2=moving?Math.abs(Math.sin(t*.013+1.5))*3:0;
  const glow1=roomBeamY(state.y,lead.clientHeight,roomH,.72,hop1),glow2=roomBeamY(state.by,friend.clientHeight,roomH,.67,hop2);
  point(lead,state.x,state.y,face,hop1);
  point(friend,state.bx,state.by,face,hop2);
  if(state.phase==='dark'){
   cone.setAttribute('transform','translate('+(state.x*8)+' '+glow1+')');
   cone2.setAttribute('transform','translate('+(state.bx*8)+' '+glow2+')');
  }
  frameId=requestAnimationFrame(draw);
 }
 const canDepart=()=>dialog.open&&state.phase==='lit'&&(!repair||experimentClear&&!needSpare);
 return {
  canDepart,
  depart(){
   if(!canDepart())return false;
   resetInput();cancelAnimationFrame(frameId);dialog.close();return true;
  },
  visit(arrived=false){this.open(false,true,false,true,arrived);},
  open(repairVisit=false,alreadyLit=false,collectSpare=false,normalVisit=false,arrived=false){
   resetInput();prior=0;face=1;state=newRoom();repair=repairVisit;visiting=normalVisit;knifeReady=false;experimentClear=false;needSpare=collectSpare;
   dialog.dataset.speech='false';dialog.dataset.solo=String(solo());dialog.dataset.room='dark';chapter.textContent=repair?'研究所の 復旧ミッション':'はじまり';title.textContent='まっくらな けんきゅうじょ';
   spare.hidden=true;bench.hidden=true;if(orange)orange.hidden=true;button.textContent='スイッチ';button.setAttribute('aria-pressed','false');
   door.textContent='カギが かかっている';door.setAttribute('aria-disabled','true');
   message.textContent='あたりは まっくら。まるい かべの\nスイッチを さがそう。';
   point(lead,state.x,state.y);point(friend,state.bx,state.by);
   panel.hidden=!(repair);button.hidden=repair;
   knife.hidden=false;knife.disabled=false;knife.setAttribute('aria-pressed','true');fuse.hidden=true;
   if(repair)message.textContent='ひだりの ナイフスイッチを きろう。';
   if(visiting){
    state.phase='lit';dialog.dataset.room='lit';title.textContent='みかん電気研究所';chapter.textContent='じゆうに たちよれるよ';
    if(orange)orange.hidden=!hasOrange();
    button.hidden=true;door.textContent='まちへ でる';door.setAttribute('aria-disabled','false');
    if(arrived){state.x=77;state.y=78;state.bx=roomCompanionX(state.x);state.by=84;point(lead,state.x,state.y);point(friend,state.bx,state.by);}
    message.textContent=arrived?'けんきゅうじょに ついたよ！':'てんそうそうちで じたくに いけるよ。';
   }
   dialog.showModal();
   if(visiting)(arrived?$('labTransfer'):door).focus({preventScroll:true});
   else if(alreadyLit&&repair)light(true);
   else (repair?knife:button).focus({preventScroll:true});
   frameId=requestAnimationFrame(draw);
  },
  experimentDone(){
   if(!dialog.open||!repair||state.phase!=='lit')return;
   experimentClear=true;bench.hidden=true;if(orange)orange.hidden=!hasOrange();
   spare.hidden=!needSpare;door.setAttribute('aria-disabled',String(needSpare));
   door.textContent=needSpare?'電球を ひろおう':'まちへ でる';
   showExperimentSpeech(needSpare?'じっけんだいの 電球を ひろおう。':'とびらから まちへ でよう。');
   (needSpare?spare:door).focus({preventScroll:true});
  }
 };
}
