import {cue} from './patrol-audio.mjs?v=113';
import {bindInlineHint} from './next-step.mjs';
import {stickVector} from './stick.mjs';
import {BOSS,STAFF,canTakeCaveBulb,canInstallCaveBulb,takeCaveBulb,installCaveBulb,CAGE_DOOR,nearMikanCage,canFreeMikan,freeMikan,canTakePlasma,canPlacePlasma,takePlasma,placePlasma,UFO_HOME,isPractice,nearHomeUfo,canBoardUfo,boardUfo,freshWorld,stepWorld,levelAction,distance,fireState,resolveLine,retreatLine,canEnterStage3,freshRematch,isCombat,REMATCH_HITS} from './underworld.mjs?v=125';
import {underworldView} from './underworld-view.mjs?v=125';
import {LED,CAVE_BULB,CAVE_SOCKET,PLASMA,PLASMA_CORNER,PLASMA_MAX} from './stage-light-props.mjs?v=122';

import {jumpActive,requestPracticeJump,practiceGuide,practiceViewYaw,STEP_COUNT,TURN,LIGHT_TOTAL,lightsRemaining} from './stage3-route.mjs?v=125';
const cageApproach={x:CAGE_DOOR.x,z:CAGE_DOOR.z+1.35};
const keyMap={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
export function defeatBeat(ms,reduced){
 if(ms>=(reduced?5600:7200))return 'resolve';
 if(ms>=(reduced?2400:4350))return 'discovery';
 if(ms>=(reduced?2100:3420))return 'fall';
 return 'tear';
}
export function bindUnderworld(dialog,lab,onVictory=()=>{}){
 const $=id=>dialog.querySelector('#'+id),board=$('caveBoard'),inside=$('caveInside'),intro=$('caveIntro'),start=$('caveStart'),note=$('caveNote'),title=$('caveTitle'),overlay=$('underworldPrompt');
 const ledButton=$('stage3Led'),plasmaButton=$('plasmaAction'),power=$('plasmaPower'),bulbButton=$('caveBulbAction');
 let propHit=null;
 const canUseBulb=()=>canTakeCaveBulb(s)||canInstallCaveBulb(s);
 const draw=underworldView(board),pad=$('underworldStick'),knob=pad.querySelector('i'),keys=new Set();
 const cageCaption=$('mikanCageCaption'),cageButton=$('freeMikanCage'),labButton=$('stage3Arcade'),boardButton=$('boardHomeUfo'),returnArt=$('ufoReturnScene');
 const jumpButton=$('stage3Jump'),stageMap=$('stage3RouteMap'),mapDot=$('stage3MapDot');
 const lockNote=$('stage3UfoLock'),lightDots=[...stageMap.querySelectorAll('.stage3-light-mark')];
 const victory=$('bossVictory'),victoryTitle=$('bossVictoryTitle');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let s,frame=0,prev=0,a=0,axis={x:0,y:0},sid=null,drag=null,noteUntil=0,lastMode='',defeatSince=0,depart=0,returning=false;
 const say=(line,ms=2800)=>{if(!line)return;if(note.textContent!==line)note.textContent=line;noteUntil=performance.now()+ms;};
 const nearLed=()=>['training','trained'].includes(s?.mode)&&distance(s.p,LED)<3;
 function resetControls(){keys.clear();axis={x:0,y:0};sid=null;drag=null;knob.style.transform='';}
 function next(){
  if(inside.hidden||!s)return '「地下へ すすむ」が出たら押そう。';
  if(s.mode==='rematch')return '依頼を やりとげた力で、炎は へっちゃら！ 魔王に近づいて、光のつえを 10回 とどけよう。';
  if(s.mode==='battle')return '赤い床から横へ逃げて炎をよけよう。近づいたら「ひかりのつえ」で反撃！';
  if(s.mode==='defeat')return s.friend?'みかんバリアで たすかったよ。':'地下の いりぐちから、みかんを なかまに しよう。';
  if(isPractice(s))return canBoardUfo(s)?'「UFOに のる」で 地上へ かえろう。':nearHomeUfo(s)?'修行の光が あと '+lightsRemaining(s)+'こ。地図の 光を さがそう。':practiceGuide(s).label==='修行の光'?'地図の 光に ちかづいて、修行の光を あつめよう。3つ そろうと UFOに のれるよ。':practiceGuide(s).point===TURN?'かどを まがって、修行の光を さがそう。':'階段の そばで「ジャンプ」。光を あつめて、UFOを めざそう。';
  if(s.bulb==='floor')return 'ふたりの あたまの ライトを たよりに、床の でんきゅうを ひろおう。';
  if(s.bulb==='held')return '矢印の さきの ソケットに、ひろった でんきゅうを さそう。';
  if(!s.staff)return '黄色い光をたどって「ひかりのつえ」を拾おう。';
  if(!s.friend&&s.plasma==='stand')return '青く ひかる プラズマベルに 近づき、ベルを おして もとう。';
  if(!s.friend&&s.plasma==='carry')return '矢印を たどって 部屋の すみへ。青い 台に プラズマベルを おこう。';
  if(!s.friend)return 'おりの かぎが あいたよ！ 正面から ぷるぷるみかんを たすけよう。';
  return '奥へ進んで、炎のたいまつがある「魔王の間」へ。♥の代わりに、みかんゼリーで体力が戻るよ。';
 }
 const update=bindInlineHint(dialog,'caveNextStep',next);
 const write=(el,msg)=>{if(el.textContent!==msg)el.textContent=msg;};
 function resolveDefeat(){
  if(s?.mode!=='defeat'||overlay.dataset.beat==='resolve')return;
  overlay.dataset.beat='resolve';
  write($('underworldCaption'),retreatLine);
  const canAdvance=canEnterStage3(s);
  $('stage3Gate').hidden=canAdvance;
  write($('underworldQuote'),resolveLine.replace('魔王','\n魔王'));
  $('defeatArt').setAttribute('hidden','');$('escapeArt').removeAttribute('hidden');
  $('defeatSkip').hidden=true;$('startStage3').hidden=!canAdvance;$('underworldEnd').hidden=canAdvance;
  (canAdvance?$('startStage3'):$('underworldEnd')).focus({preventScroll:true});
 }
 function sync(now=performance.now()){
  const practice=isPractice(s),combat=isCombat(s),won=s.mode==='victory';
  const taking=canTakePlasma(s),placing=canPlacePlasma(s),rescuing=canFreeMikan(s);
  const bulbPending=s.mode==='explore'&&s.bulb!=='installed';
  const bellQuest=s.mode==='explore'&&!s.powered&&s.staff&&distance(s.p,PLASMA)<18;
  bulbButton.hidden=!canUseBulb();
  write(bulbButton,s.bulb==='held'?'ソケットに さす':'でんきゅうを ひろう');
  cageButton.hidden=!rescuing;
  plasmaButton.hidden=!(taking||placing)||rescuing;
  write(plasmaButton,placing?'プラズマベルを おく':'プラズマベルを おす');
  power.hidden=!bellQuest;
  if(bellQuest){
   power.classList.toggle('charged',s.plasmaPower===PLASMA_MAX);
   const meter=power.querySelector('progress');if(meter.value!==s.plasmaPower)meter.value=s.plasmaPower;
   write(power.querySelector('span'),s.plasmaPower+' / '+PLASMA_MAX);
  }
  dialog.dataset.mikanCage=practice||s.powered?'none':s.friend?'open':s.plasma==='placed'?'unlocked':'locked';
  ledButton.hidden=!nearLed();
  jumpButton.hidden=!jumpActive(s);stageMap.toggleAttribute('hidden',!jumpActive(s));
  jumpButton.classList.toggle('airborne',!s.grounded);
  if(jumpActive(s)){mapDot.setAttribute('cx',s.p.x);mapDot.setAttribute('cy',s.p.z);lightDots.forEach((dot,i)=>dot.classList.toggle('collected',s.train.has(i)));}
  lockNote.hidden=!nearHomeUfo(s)||canBoardUfo(s);
  if(!lockNote.hidden)write(lockNote,'UFOに のるには 修行の光が あと '+lightsRemaining(s)+'こ');
  boardButton.hidden=!canBoardUfo(s);$('caveExit').hidden=practice||won;
  const covered=won||s.mode==='defeat'||s.mode==='boarding';
  $('caveNextStep').hidden=covered;$('underworldViewReset').hidden=covered;
  write($('caveHP'),'♥'.repeat(s.hp)+'♡'.repeat(3-s.hp));
  write($('caveParts'),practice?'修行の光 '+s.train.size+' / '+LIGHT_TOTAL:s.powered?'光のつえ '+s.hits+' / '+REMATCH_HITS:combat?'鬼まいしー　◆◆◆':s.mode==='defeat'?'魔王の間':'地下を たんけん');
  $('cavePulse').hidden=practice||won||bulbPending||taking||placing||rescuing;$('cavePulse').disabled=!s.staff||s.mode==='defeat';pad.hidden=['defeat','boarding','victory'].includes(s.mode);
  write($('cavePulse'),s.powered?'強くなった 光のつえ':'ひかりのつえ');
  const route=practice?practiceGuide(s):null;
  const [goal,name]=practice?[route.point,route.label]:s.bulb==='floor'?[CAVE_BULB,'でんきゅう']:s.bulb==='held'?[CAVE_SOCKET,'ソケット']:!s.staff?[STAFF,'ひかりのつえ']:s.friend?[BOSS,'魔王の間']:s.plasma==='stand'?[PLASMA,'プラズマベル']:s.plasma==='carry'?[PLASMA_CORNER,'部屋の すみの 台']:[cageApproach,'ぷるぷるみかんの おり'];
  const marker=$('underworldWay');
  if(goal&&!canUseBulb()&&!taking&&!placing&&!rescuing&&!won&&!combat&&s.mode!=='defeat'&&!canBoardUfo(s)&&s.mode!=='boarding'){
   const yaw=Math.atan2(goal.x-s.p.x,s.p.z-goal.z)-a;
   marker.hidden=false;marker.querySelector('b').style.rotate=yaw+'rad';
   write(marker.querySelector('span'),name+' '+Math.max(1,Math.round(distance(s.p,goal)))+' m');
  }else marker.hidden=true;
  dialog.classList.toggle('underworld-fire',!!fireState(s)?.live&&!motion.matches);
  if(s.mode!==lastMode){lastMode=s.mode;dialog.dataset.battleMode=s.mode;
   if(s.mode==='battle')cue('enemy_appear');
   if(won)cue('boss_defeated');
   if(won){resetControls();$('caveNextStep').open=false;onVictory();}
   labButton.hidden=!practice||s.mode==='boarding';
   overlay.hidden=s.mode!=='defeat';
   overlay.dataset.beat='';$('stage3Gate').hidden=true;
   $('escapeArt').setAttribute('hidden','');$('defeatArt').toggleAttribute('hidden',s.mode!=='defeat');$('defeatSkip').hidden=true;$('underworldEnd').hidden=false;
   if(s.mode==='defeat'){
    defeatSince=now;overlay.dataset.beat='tear';resetControls();
    $('defeatArt').querySelector('title').textContent='悔し涙を流し、肩を寄せ合うらいととれふと';
    write($('underworldCaption'),'くやしいよ…\nふたりのほほに\nなみだが　ながれる');
    write($('underworldQuote'),'');
    $('startStage3').hidden=true;$('underworldEnd').hidden=true;$('defeatSkip').hidden=false;
    $('defeatSkip').focus({preventScroll:true});
   }
  }
  if(s.mode==='defeat'&&overlay.dataset.beat!=='resolve'){
   const beat=defeatBeat(now-defeatSince,motion.matches);
   if(beat==='resolve')resolveDefeat();
   else if(overlay.dataset.beat!==beat){
    overlay.dataset.beat=beat;if(beat==='fall')cue('tear_drop');
    if(beat==='discovery'){cue('passage_glow');
     $('defeatArtTitle').textContent='涙が床に落ち、抜け道が照らされた';
     write($('underworldCaption'),'あれ？あそこから逃げられるんじゃ？');
    }
   }
  }
  const bossHP=$('bossHealth');bossHP.hidden=!s.powered||(won&&!victory.hidden);
  if(s.powered){
   const hp=REMATCH_HITS-s.hits;bossHP.style.setProperty('--boss-hp',hp/REMATCH_HITS*100+'%');
   bossHP.classList.toggle('boss-hit',(s.impact??0)>.34);
   write(bossHP.querySelector('span'),hp+' / '+REMATCH_HITS);
  }
  if(won&&victory.hidden&&(s.impact??0)<=.19){
   victory.hidden=false;bossHP.hidden=true;victoryTitle.focus({preventScroll:true});
  }
  update();
 }
 function tick(now){
  const dt=prev?Math.max(0,Math.min(.045,(now-prev)/1000)):0;prev=now;
  if(lab.active||returning){frame=requestAnimationFrame(tick);return;}
  const x=axis.x+Number(keys.has('right'))-Number(keys.has('left')),f=axis.y+Number(keys.has('up'))-Number(keys.has('down'));
  const wasFire=fireState(s),before={hp:s.hp,staff:s.staff,friend:s.friend,wave:s.wave,shield:s.shieldWave,train:s.train.size,stairs:s.stairReached};
  const line=stepWorld(s,dt,x*Math.cos(a)+f*Math.sin(a),x*Math.sin(a)-f*Math.cos(a));
  const fire=fireState(s);
  if(s.wave!==before.wave)cue('boss_fire_warn');
  if(fire?.live&&(!wasFire?.live||wasFire.wave!==fire.wave))cue('boss_flame');
  if(s.shieldWave!==before.shield&&s.shield>0)cue(s.powered?'barrier_hit':'mikan_barrier');
  if(s.hp>before.hp)cue('heal_jelly');else if(s.hp<before.hp)cue('barrier_hit',{volume:.55});
  if(s.staff&&!before.staff)cue('pickup');
  if(s.stairReached>before.stairs&&s.stairReached===STEP_COUNT){cue('task_clear');say(lightsRemaining(s)?'階段を のぼれた！ のこりの 光を さがそう。':'階段を のぼれた！ すぐ先の UFOへ。',2100);}
  if(s.train.size>before.train)cue(s.train.size===LIGHT_TOTAL?'task_clear':'pickup');
  if(s.mode!=='defeat'&&s.mode!=='victory')say(line,3100);else write(note,'');
  if(now>noteUntil&&note.textContent)write(note,'');
  const showCage=nearMikanCage(s)&&!$('caveNextStep').open;
  if(showCage&&note.textContent.startsWith('左下のスティックで歩こう。'))write(note,'');
  if(!showCage)cageCaption.hidden=true;
  propHit=null;draw(s,a,dt,showCage?(point,rect)=>{
   if(!point||point[0]<0||point[0]>rect.width||point[1]<65||point[1]>rect.height){cageCaption.hidden=true;return;}
   write(cageCaption.querySelector('span'),s.plasma==='placed'?'かぎが あいたよ！ 「おりを あける」で たすけよう。':s.plasma==='carry'?'ベルを 部屋の すみの 台に おこう。':'かぎが かかっている。プラズマベルを さがそう。');
   cageCaption.hidden=false;
   const inner=inside.getBoundingClientRect(),x=point[0]+rect.left-inner.left;
   const w=cageCaption.offsetWidth,rim=w*.5+12;
   const boxX=Math.max(rim,Math.min(inner.width-rim,x));
   cageCaption.style.left=boxX+'px';
   cageCaption.style.top=Math.max(cageCaption.offsetHeight+72,point[1]+rect.top-inner.top-13)+'px';
   cageCaption.style.setProperty('--tail-x',Math.max(15,Math.min(w-15,x-boxX+w/2))+'px');
  }:null,(hit,kind='plasma')=>{propHit={hit,kind};});sync(now);frame=requestAnimationFrame(tick);
 }
 function run(practice=false,rematch=false,nearCage=false){
  cancelAnimationFrame(frame);prev=0;lastMode='';a=0;resetControls();returning=false;returnArt.hidden=true;victory.hidden=true;s=rematch?freshRematch():freshWorld(practice);if(practice)a=practiceViewYaw(s.p);
  if(nearCage){s.staff=true;s.bulb='installed';}
  if(nearCage==='plasma'){s.p={x:PLASMA.x,z:PLASMA.z+2};s.buddy={x:s.p.x+1.6,z:s.p.z+.8};}
  else if(nearCage){s.staff=true;s.p={x:CAGE_DOOR.x,z:CAGE_DOOR.z+1.7};s.buddy={x:s.p.x-1.8,z:s.p.z+.8};}
  intro.hidden=true;inside.hidden=false;dialog.classList.add('underworld-full');
  write(title,rematch?'魔王に 再挑戦！':practice?'ステージ3：L字のダンジョン':'ステージ2：地下の世界');
  say(rematch?'依頼を やりとげた力が みなぎる！ 光のつえが 強くなった！':practice?'修行の光を 3つ あつめよう。かどを まがった先は ジャンプ！':nearCage?'プラズマベルで おりの かぎを あけよう。':'くらいね…。あたまの ライトで 床の でんきゅうを さがそう。',5200);
  sync();(rematch?$('cavePulse'):practice?board:$('caveExit')).focus({preventScroll:true});frame=requestAnimationFrame(tick);
 }
 function rescue(){const line=freeMikan(s);if(!line)return;cageCaption.hidden=true;say(line,4500);cue('door_open');cue('friend_join',{maxDelay:1000});sync();board.focus({preventScroll:true});}
 cageButton.onclick=rescue;
 function usePlasma(){
  if(takePlasma(s)){cue('pickup');say('プラズマベルを もったよ。部屋の すみの 台に おこう！',4000);sync();board.focus({preventScroll:true});return;}
  if(placePlasma(s)){cue('task_clear');say('パワーゲージが 10！ おりの かぎが あいた！',4500);sync();board.focus({preventScroll:true});}
 }
 plasmaButton.onclick=usePlasma;
 function useBulb(){
  if(takeCaveBulb(s)){cue('pickup');say('でんきゅうを ひろった！ ソケットを さがそう。',4200);}
  else if(installCaveBulb(s)){cue('task_clear');say('ピカッ！ 部屋に あかりが ついたよ。奥へ すすもう！',4800);}
  else return;
  sync();board.focus({preventScroll:true});
 }
 bulbButton.onclick=useBulb;
 function pulse(){if(!s)return;const hits=s.hits,note=levelAction(s);if(!note)return;say(note);cue(s.powered?'staff_power':'staff_normal');if(s.hits>hits&&s.powered)cue('boss_damage');}
 function moveStick(e){const r=pad.getBoundingClientRect(),v=stickVector(e.clientX-r.x-r.width*.5,e.clientY-r.y-r.height*.5,r.width*.36);axis=v;knob.style.transform='translate('+v.knobX+'px,'+v.knobY+'px)';}
 pad.onpointerdown=e=>{if(sid!==null)return;e.preventDefault();sid=e.pointerId;pad.setPointerCapture(sid);moveStick(e);};
 pad.onpointermove=e=>{if(e.pointerId===sid)moveStick(e);};
 for(const key of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(key,e=>{if(e.pointerId===sid){sid=null;axis={x:0,y:0};knob.style.transform='';}});
 board.onpointerdown=e=>{if(drag)return;e.preventDefault();drag={id:e.pointerId,x:e.clientX,travel:0};board.setPointerCapture(e.pointerId);};
 board.onpointermove=e=>{if(drag?.id===e.pointerId){drag.travel+=Math.hypot(e.clientX-drag.x,e.movementY||0);a=(a+(e.clientX-drag.x)*.008)%(Math.PI*2);drag.x=e.clientX;}};
 for(const key of ['pointerup','pointercancel','lostpointercapture'])board.addEventListener(key,e=>{
  if(drag?.id!==e.pointerId)return;
  const tap=key==='pointerup'&&drag.travel<7;drag=null;
  if(tap&&propHit){
   const [x,y,w,h]=propHit.hit,r=board.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;
   if(px>=x&&px<=x+w&&py>=y&&py<=y+h)(propHit.kind==='bulb'?useBulb:usePlasma)();
  }
 });
 function doJump(){if(!lab.active&&requestPracticeJump(s))cue('pickup',{volume:.45});}
 jumpButton.onclick=()=>{doJump();board.focus({preventScroll:true});};
 dialog.addEventListener('keydown',e=>{if(inside.hidden)return;
 if(e.code==='Space'&&jumpActive(s)&&!e.target.closest('button,summary')){e.preventDefault();if(!e.repeat)doJump();return;}
 if(e.code==='KeyE'&&!e.repeat&&canBoardUfo(s)){e.preventDefault();acceptReturn();return;}const k=keyMap[e.code];if(k){e.preventDefault();keys.add(k);}else if(e.code==='KeyE'&&!e.repeat&&canUseBulb()){e.preventDefault();useBulb();}else if(e.code==='KeyE'&&!e.repeat&&canFreeMikan(s)){e.preventDefault();rescue();}else if(e.code==='KeyE'&&!e.repeat&&(canTakePlasma(s)||canPlacePlasma(s))){e.preventDefault();usePlasma();}else if(e.code==='KeyE'&&!e.repeat&&nearLed()){e.preventDefault();openLed();}else if(e.code==='KeyX'&&!e.repeat){e.preventDefault();pulse();}else if(e.code==='KeyV')a=isPractice(s)?practiceViewYaw(s.p):0;});
 dialog.addEventListener('keyup',e=>keys.delete(keyMap[e.code]));
 window.addEventListener('blur',resetControls);document.addEventListener('visibilitychange',resetControls);
 $('defeatSkip').onclick=resolveDefeat;start.onclick=()=>run();$('cavePulse').onclick=pulse;$('startStage3').onclick=()=>{if(canEnterStage3(s))run(true);};
 function openLed(){if(!nearLed())return;resetControls();lab.open('led');}
 ledButton.onclick=openLed;
 labButton.onclick=()=>{if(!['training','trained'].includes(s?.mode))return;resetControls();lab.open();};
 function acceptReturn(){
  if(!boardUfo(s)||returning)return;
  returning=true;cue('ufo_lift');resetControls();sync();returnArt.hidden=false;
  returnArt.dataset.trip='board';
  write($('ufoReturnText'),'ふたりと みかんが UFOに のりこんだ！');$('ufoReturnText').focus({preventScroll:true});
  depart=setTimeout(()=>{
   returnArt.dataset.trip='rise';cue('ufo_launch');write($('ufoReturnText'),'UFOで 地上へ あがっていく…');
   depart=setTimeout(()=>{
    returnArt.dataset.trip='surface';write($('ufoReturnText'),'みかん町に ただいま！');
    depart=setTimeout(()=>dialog.close('stage3-ufo'),motion.matches?650:1100);
   },motion.matches?650:1750);
  },motion.matches?650:1200);
 }
 boardButton.onclick=acceptReturn;
 $('bossVictoryClose').onclick=()=>dialog.close('boss-victory');
 dialog.addEventListener('cancel',e=>{if(s?.mode==='victory'){e.preventDefault();if(!victory.hidden)dialog.close('boss-victory');}else if(isPractice(s)||s?.mode==='defeat')e.preventDefault();});
 $('underworldViewReset').onclick=()=>{a=isPractice(s)?practiceViewYaw(s.p):0;board.focus({preventScroll:true});};
 $('caveExit').onclick=()=>dialog.close();
 $('underworldEnd').onclick=()=>run();
 dialog.addEventListener('close',()=>{cancelAnimationFrame(frame);clearTimeout(depart);returning=false;returnArt.hidden=true;victory.hidden=true;resetControls();dialog.classList.remove('underworld-full','underworld-fire');});
 return (practice=false)=>{
  intro.hidden=false;inside.hidden=true;cageCaption.hidden=true;s=null;dialog.dataset.battleMode='';
  write(title,'ステージ2：地下の世界');dialog.showModal();if(practice===true)run(true);else if(practice==='rematch')run(false,true);else if(practice==='cage-test')run(false,false,true);else if(practice==='plasma-test')run(false,false,'plasma');else if(practice==='cave-light-test')run();else start.focus({preventScroll:true});
 };
}
