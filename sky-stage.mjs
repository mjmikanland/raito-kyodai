import {stickVector} from './stick.mjs?v=50';
import {TRANSMISSION} from './pylons.mjs?v=70';
const seed=TRANSMISSION[4].find(p=>p[2]===11.5);
export const SKY_SEED=Object.freeze({x:seed[0],z:seed[2],height:seed[1],reach:3.4,name:'ひかる 竹'});
export const SKY_CLIMB=Object.freeze({x:45,z:16.5,height:25,reach:3.4,name:'空まで のびた 竹'});
export const SKY_SWITCHES=Object.freeze([[24,28],[76,28],[76,71],[24,71]].map(([x,y])=>Object.freeze({x,y})));
export const SKY_START=Object.freeze({x:50,y:86});
export const SKY_REACH=11;
export const skyStory=(saved,won)=>!won?'locked':['born','cleared'].includes(saved)?saved:'seed';
export const skyTrial=(search='')=>{const q=new URLSearchParams(search);return q.get('playtest')==='1'&&q.get('scenario')==='sky';};
export const newSky=()=>({p:{...SKY_START},on:new Set(),history:[],until:5.5,time:0,warning:false,won:false,flash:0,bolt:null});
export function nearSky(s){
 let index=-1,best=SKY_REACH;
 SKY_SWITCHES.forEach((a,i)=>{const d=Math.hypot(s.p.x-a.x,s.p.y-a.y);if(d<=best){index=i;best=d;}});
 return index;
}
export function switchSky(s,i=nearSky(s)){
 if(s.won||i<0||i!==nearSky(s)||s.on.has(i))return '';
 s.on.add(i);s.history.push(i);
 if(s.on.size===SKY_SWITCHES.length){s.won=true;s.warning=false;s.flash=0;s.bolt=null;return 'clear';}
 return 'on';
}
export function skyTick(s,dt,x,y){
 if(s.won)return '';
 s.time+=dt;
 const stride=31*dt/Math.max(1,Math.hypot(x,y));
 s.p.x=Math.min(92,Math.max(8,s.p.x+x*stride));s.p.y=Math.min(91,Math.max(13,s.p.y+y*stride));
 s.flash=Math.max(0,s.flash-dt);
 if(s.until<=s.time){
  s.until=s.time+8.3;s.warning=false;s.flash=.53;
  const lost=s.history.shift();s.bolt=lost??null;
  if(lost!==undefined){s.on.delete(lost);return 'dropped';}
  return 'thunder';
 }
 if(!s.warning&&s.until-s.time<=1.25){s.warning=true;return 'drum';}
 return '';
}

const keysByCode={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};
const notes={
 drum:'ドンドン！ 雷鬼が 太鼓を たたくよ！',
 thunder:'ゴロゴロ！ 雷が 落ちた！',
 dropped:'ゴロゴロ！ 雷で スイッチが ひとつ 落ちた！',
 on:'カチッ！ スイッチが 入ったよ。'
};
export function bindSky(dialog,{advance=()=>{},finish=()=>{},ping=()=>{}}={}){
 const $=id=>dialog.querySelector('#'+id),intro=$('skyIntro'),field=$('skyField'),outro=$('skyOutro'),act=$('skyAct'),pad=$('skyStick'),knob=pad.querySelector('i'),stat=$('skyCount'),notice=$('skyNotice');
 const actors=[$('skyLight'),$('skyLeft')],btn=$('skyFlip'),keys=new Set(),spots=[...field.querySelectorAll('[data-sky-switch]')];
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let phase='',s,timer=0,raf=0,last=0,pointer=null,axis={x:0,y:0},target=-1,mate={...SKY_START},noteUntil=0;
 function reset(){keys.clear();pointer=null;axis={x:0,y:0};target=-1;knob.style.transform='';}
 function narrate(text,seconds=2.1){notice.textContent=text;noteUntil=s.time+seconds;}
 function paint(){
  const n=nearSky(s),count=s.on.size+' / 4';if(stat.textContent!==count)stat.textContent=count;
  for(let i=0;i<actors.length;i++){const p=i?mate:s.p;actors[i].setAttribute('transform','translate('+p.x+' '+p.y+')');}
  for(const [i,b] of spots.entries()){
   b.toggleAttribute('data-on',s.on.has(i));b.toggleAttribute('data-near',n===i);
   b.setAttribute('aria-label','スイッチ '+(i+1)+(s.on.has(i)?'、オン':'、オフ'));
  }
  field.dataset.drum=String(s.warning);field.dataset.flash=String(s.flash>0);
  const q=SKY_SWITCHES[s.bolt]??{x:50,y:57};
  $('skyBolt').setAttribute('d','M50 21 L'+(q.x-5)+' '+(q.y*.49+9)+' l7 3 L'+q.x+' '+q.y);
  btn.disabled=n<0||s.on.has(n);const label=n<0?'スイッチに ちかづこう':s.on.has(n)?'この スイッチは オン':'スイッチを いれる';
  if(btn.textContent!==label)btn.textContent=label;
 }
 function win(){
  cancelAnimationFrame(raf);reset();field.hidden=true;outro.hidden=false;outro.dataset.act='fall';phase='ending';dialog.dataset.soundPhase=phase;finish();ping('switch_on');ping('oni_fall_splash');
  $('skyEndingTitle').textContent='雷鬼が 海へ おちていく！';$('skyReturn').hidden=true;$('skyEndingTitle').focus({preventScroll:true});
  timer=setTimeout(()=>{
   outro.dataset.act='electric';$('skyEndingTitle').textContent='ビリビリ！ 雷鬼の 電気が 海に ひろがった！';ping('sea_shockwave');
   timer=setTimeout(()=>{
    outro.dataset.act='sea';$('skyEndingTitle').textContent='天空ステージ クリア！';$('skyReturn').hidden=false;$('skyReturn').focus({preventScroll:true});
   },calm?1200:2200);
  },calm?600:2150);
 }
 function flip(){
  const e=switchSky(s);
  if(e==='clear'){win();return;}
  if(e==='on'){narrate(notes.on);ping('switch_on');paint();}
 }
 function frame(now){
  const dt=last?Math.min(.04,(now-last)/1000):0;last=now;
  let x=axis.x,y=-axis.y;
  for(const k of keys){const d=keysByCode[k];x+=d[0];y+=d[1];}
  if(Math.hypot(x,y)>.03)target=-1;
  if(target>=0){
   const p=SKY_SWITCHES[target],dx=p.x-s.p.x,dy=p.y-s.p.y,d=Math.hypot(dx,dy);
   if(d>3){x=dx/d;y=dy/d;}else target=-1;
  }
  const e=skyTick(s,dt,x,y);
  if(e){narrate(notes[e],e==='drum'?1.3:2.4);ping(e==='drum'?'oni_drum':'lightning_strike');if(e==='dropped')ping('oni_switch_drop');}
  else if(s.time>noteUntil){const t='スイッチを ４つ ともそう。雷が 落ちたら 入れなおそう！';if(notice.textContent!==t)notice.textContent=t;}
  mate.x+=(s.p.x+4.8-mate.x)*Math.min(1,dt*6);mate.y+=(s.p.y+2-mate.y)*Math.min(1,dt*6);
  paint();raf=requestAnimationFrame(frame);
 }
 function run(){
  clearTimeout(timer);reset();phase='play';dialog.dataset.soundPhase=phase;intro.hidden=true;outro.hidden=true;field.hidden=false;s=newSky();mate={x:s.p.x+4.8,y:s.p.y+2};last=0;
  narrate('雷鬼が あばれている！ スイッチを ４つ ともそう。',4);paint();$('skyFieldTitle').focus({preventScroll:true});raf=requestAnimationFrame(frame);
 }
 function beginClimb(){
  if(phase!=='born'&&phase!=='cleared')return;
  phase='ascent';dialog.dataset.soundPhase=phase;ping('sky_bamboo_grow');intro.dataset.act='ascent';$('skyStoryText').textContent='らいとと れふとが、くもの 上まで のぼっていく……';
  act.disabled=true;timer=setTimeout(run,calm?260:1550);
 }
 function open(mode,climbNow=false){
  clearTimeout(timer);cancelAnimationFrame(raf);reset();phase=mode;dialog.dataset.soundPhase=phase;intro.hidden=false;field.hidden=outro.hidden=true;
  intro.dataset.act=mode==='seed'?'grow':'climb';
  $('skyIntroTitle').textContent=mode==='seed'?'鉄塔の 下の ひかる竹':'竹を のぼって 天空へ';
  $('skyStoryText').textContent=mode==='seed'?'鉄塔の 電気が 竹に つたわって、なかに だれかが 光っている！':'電線から はなれた ところに、空まで とどく 竹が のびた！';
  act.textContent=mode==='seed'?'まほうの 竹を きる':'竹を のぼる';act.disabled=true;
  dialog.showModal();if(mode==='seed')ping('bamboo_grow');$('skyIntroTitle').focus({preventScroll:true});
  if(climbNow&&(phase==='born'||phase==='cleared')){beginClimb();return;}
  timer=setTimeout(()=>{act.disabled=false;},calm?100:mode==='seed'?940:420);
 }
 act.onclick=()=>{
  if(phase==='seed'){phase='birth';advance();intro.dataset.act='birth';$('skyIntroTitle').textContent='かぐや姫が うまれた！';$('skyStoryText').textContent='「ありがとう！ あっちの 竹を のぼれば、天空へ いけるよ。切った 竹は、水車の そばで 流しそうめんに しよう！」';act.textContent='まちへ もどる';ping('kaguya_birth');return;}
  if(phase==='birth'){dialog.close();return;}
  beginClimb();
 };
 $('skyReturn').onclick=()=>dialog.close('sky-clear');
 $('skyExit').onclick=()=>dialog.close();
 const move=e=>{const r=pad.getBoundingClientRect();axis=stickVector(e.clientX-r.x-r.width*.5,e.clientY-r.y-r.height*.5,r.width*.36);knob.style.transform='translate('+axis.knobX+'px,'+axis.knobY+'px)';};
 pad.onpointerdown=e=>{if(pointer!==null)return;e.preventDefault();pointer=e.pointerId;pad.setPointerCapture(pointer);move(e);};
 pad.onpointermove=e=>{if(pointer===e.pointerId)move(e);};
 for(const k of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(k,e=>{if(pointer===e.pointerId){pointer=null;axis={x:0,y:0};knob.style.transform='';}});
 for(const [i,el] of spots.entries()){
  const approach=()=>{if(!s||s.won)return;if(i===nearSky(s))flip();else target=i;};
  el.addEventListener('click',approach);
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();approach();}});
 }
 btn.onclick=flip;
 dialog.addEventListener('keydown',e=>{if(phase!=='play')return;if(keysByCode[e.code]){keys.add(e.code);e.preventDefault();}else if(e.code==='KeyE'&&!e.repeat){e.preventDefault();flip();}});
 dialog.addEventListener('keyup',e=>keys.delete(e.code));
 window.addEventListener('blur',reset);document.addEventListener('visibilitychange',reset);
 dialog.addEventListener('cancel',e=>{if(phase==='birth'||phase==='ascent'||phase==='ending')e.preventDefault();});
 dialog.addEventListener('close',()=>{phase='';clearTimeout(timer);cancelAnimationFrame(raf);reset();dialog.returnValue='';});
 return open;
}
