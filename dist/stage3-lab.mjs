import {cue} from './patrol-audio.mjs?v=113';
import {SIBLING_SIZE_FACTOR} from './sibling-size.mjs';
import {bindConverter} from './stage3-converter.mjs?v=113';
import {bindFleming} from './stage3-fleming.mjs?v=113';
import {stations,radioLocked,demoSignal,radioSound} from './stage3-radio.mjs?v=113';
import {bindLed} from './stage-light-props.mjs?v=118';
export const STATION={x:4,z:4.8};
const TAU=Math.PI*2;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const sine=(u,amplitude=1,cycles=1.5,phase=0)=>amplitude*Math.sin(TAU*u*cycles+phase);
export const labTrial=q=>new URLSearchParams(q).get('playtest')==='1'&&new URLSearchParams(q).get('scenario')==='stage3';
export const freshRide=()=>({progress:0,lean:0,checkpoint:0,falls:0,pause:0,time:0,won:false});
export function stepRide(s,seconds,input){
 if(s.won)return;
 const dt=clamp(seconds,0,.05);
 s.time+=dt;
 if(s.pause>0){s.pause=Math.max(0,s.pause-dt);return;}
 const track=sine(s.progress+.155,1,1.5);
 s.lean=clamp(s.lean+(track*.92+input*1.52-s.lean*.54)*dt,-1.25,1.25);
 if(Math.abs(s.lean)>1){
  s.falls++;s.progress=s.checkpoint;s.lean=0;s.pause=.72;return 'fall';
 }
 s.progress=Math.min(1,s.progress+dt*(.087-.017*Math.abs(s.lean)));
 if(s.progress>=.66)s.checkpoint=.66;
 else if(s.progress>=.34)s.checkpoint=.34;
 if(s.progress===1){s.won=true;return 'win';}
}
export const matchWave=(a,f,b,g)=>a===b&&f===g;
export const circuitClosed=angles=>angles.length===3&&angles.every(x=>x===0);
const games={
 led:['LEDを つけよう','スイッチを入れて、丸いLED照明が光るまでを見てみよう。'],
 ride:['波の一輪車','自動で進むよ。かたむいたら、反対側を長押ししてバランスを取ろう。','交流の正弦波は、＋と−をくり返すよ。'],
 match:['波形あわせ','上が見本、下がきみの波。高さと、1秒にくり返す回数を合わせよう。','振幅は波の高さ。周波数は1秒あたりのくり返しの数だよ。'],
 converter:['交流→直流 へんかん','部品をタップすると下の波形が変わるよ。ランプが安定して光る組み合わせを見つけよう。'],
 fleming:['フレミングのチャレンジ','左手と右手で、お手本と おなじ形を とろう。','モーターは左手、発電機は右手の法則だよ。'],
 radio:['みかんラジオ','音を電波にのせると、波がどう変わるか見てみよう。'],
 circuit:['回路つなぎ','3つの線をタップして横向きに。電池の直流でランプをつけよう。','電池からランプを通って電池に戻る道ができると、電気が流れるよ。']
};
function drawWave(ctx, fn, color, width, dashed=false, baseline=135){
 ctx.beginPath();for(let i=0;i<=300;i++){const x=36+448*i/300,y=baseline-fn(i/300);i?ctx.lineTo(x,y):ctx.moveTo(x,y);}
 ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dashed?[6,6]:[]);if(!dashed){ctx.shadowColor=color;ctx.shadowBlur=8;}ctx.stroke();ctx.shadowBlur=0;ctx.setLineDash([]);
}
export function bindStage3Lab(dialog){
 const $=id=>dialog.querySelector('#'+id), canvas=$('elecDisplay'),ctx=canvas.getContext('2d');
 const avatar=new Image();avatar.src='./characters/light.png';
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let mode='',frame=0,last=0,ride=freshRide(),riding=false,left=false,right=false,pressed={},target=0,amplitude=1,frequency=1,tiles=[];
 const cleared=new Set(),sound=radioSound();
 let band='AM',tuned=stations.AM.from;
 const converter=bindConverter($('elecConverter'),()=>award(false));
 const fleming=bindFleming($('elecFleming'),()=>award(false));
 const led=bindLed($('elecLed'),()=>award(false),()=>cue('switch_on'));
 const targets=[[2,3],[3,1],[1,2]];
 function status(s){if($('elecStatus').textContent!==s)$('elecStatus').textContent=s;}
 function release(){left=false;right=false;pressed={};}
 function stop(){cancelAnimationFrame(frame);frame=0;last=0;release();sound.stop();fleming.stop();}
 function award(showStatus=true){
  if(!cleared.has(mode)&&!['fleming','converter'].includes(mode))cue('task_clear');
  cleared.add(mode);
  const badge=dialog.querySelector('[data-game="'+mode+'"] b');
  badge.textContent='✓';badge.setAttribute('aria-label','クリア');
  $('elecCount').textContent=cleared.size+' / 6 クリア';
  if(showStatus)status('クリア！ '+games[mode][2]);
 }
 function draw(t=0){
  if(!ctx)return;
  ctx.clearRect(0,0,520,240);const grd=ctx.createLinearGradient(0,0,0,240);grd.addColorStop(0,'#0b2031');grd.addColorStop(1,'#14263e');ctx.fillStyle=grd;ctx.fillRect(0,0,520,240);
  ctx.strokeStyle='#294a63';ctx.lineWidth=.8;ctx.beginPath();for(let x=36;x<=484;x+=28){ctx.moveTo(x,19);ctx.lineTo(x,219);}for(let y=23;y<=219;y+=14){ctx.moveTo(36,y);ctx.lineTo(484,y);}ctx.stroke();
  ctx.strokeStyle='#6c8192';ctx.beginPath();ctx.moveTo(36,135);ctx.lineTo(486,135);ctx.stroke();
  ctx.font='700 14px sans-serif';ctx.fillStyle='#b7c9d6';
  if(mode==='ride'){
   ctx.fillText('＋',14,83);ctx.fillText('0',17,140);ctx.fillText('−',15,191);ctx.fillStyle='#ffe4a0';ctx.fillText('GOAL',440,29);
   const wave=x=>sine(x,57);drawWave(ctx,wave,'#67f1e1',4);
   [0,.34,.66,1].forEach((u,i)=>{ctx.beginPath();ctx.arc(36+448*u,135-wave(u),5,0,TAU);ctx.fillStyle=ride.progress>=u?'#fff0a5':i===3?'#f3ad67':'#b4bccd';ctx.fill();});
   const x=36+448*ride.progress,y=135-wave(ride.progress)-12;
   ctx.save();ctx.translate(x,y);ctx.rotate(ride.lean*.65);
   ctx.beginPath();ctx.arc(0,0,12,0,TAU);ctx.fillStyle='#a54a43';ctx.fill();ctx.strokeStyle='#ffcc84';ctx.lineWidth=2.6;ctx.stroke();
   ctx.save();ctx.rotate(ride.progress*75);ctx.strokeStyle='#ffe9b5';ctx.lineWidth=1.6;for(let i=0;i<8;i++){ctx.rotate(TAU/8);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(10,0);ctx.stroke();}ctx.restore();
   ctx.strokeStyle='#f7c57b';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-22);ctx.stroke();
   if(avatar.complete&&avatar.naturalWidth)ctx.drawImage(avatar,-21*SIBLING_SIZE_FACTOR,-12-51*SIBLING_SIZE_FACTOR,42*SIBLING_SIZE_FACTOR,51*SIBLING_SIZE_FACTOR);
   ctx.restore();
  }else if(mode==='match'){
   ctx.fillStyle='#11273b';ctx.fillRect(0,0,520,240);
   const [a,f]=targets[target];
   for(const [top,base,label,color,amp,cycles] of [[6,73,'上：見本の波','#ffe0a0',a,f],[118,185,'下：きみの波','#72f8e7',amplitude,frequency]]){
    ctx.fillStyle='#152f46';ctx.fillRect(15,top,490,106);
    ctx.strokeStyle='#476077';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(36,base);ctx.lineTo(484,base);
    for(let i=0;i<=8;i++){const x=36+i*56;ctx.moveTo(x,top+31);ctx.lineTo(x,top+102);}
    ctx.stroke();
    ctx.font='700 20px sans-serif';ctx.fillStyle=color;ctx.fillText(label,35,top+24);
    drawWave(ctx,x=>sine(x,amp*10,cycles),color,4,false,base);
   }
   ctx.font='700 16px sans-serif';ctx.fillStyle='#d0dce2';ctx.fillText('0秒',35,238);ctx.fillText('1秒',452,238);
  }else if(mode==='radio'){
   ctx.fillStyle='#11273b';ctx.fillRect(0,0,520,240);
   for(const [y,label,color,fn] of [[66,'音の信号','#ffda92',u=>sine(u,23,1.5)],[177,'音をのせた電波：'+band,'#72f8e7',u=>demoSignal(band,u)*37]]){
    ctx.fillStyle='#152f46';ctx.fillRect(15,y-57,490,106);ctx.strokeStyle='#476077';ctx.beginPath();ctx.moveTo(36,y);ctx.lineTo(484,y);ctx.stroke();
    ctx.font='700 19px sans-serif';ctx.fillStyle=color;ctx.fillText(label,36,y-34);
    drawWave(ctx,fn,color,2.9,false,y);
   }
  }else{
   ctx.fillText('電圧',42,41);ctx.fillText('時間 →',428,208);
   const phase=motion.matches?0:-t*2.1;
   ctx.fillStyle='#ffe0a0';ctx.fillText('＋',15,83);ctx.fillText('−',15,191);ctx.fillText('0',17,140);
   drawWave(ctx,x=>sine(x,57,1.6,phase),'#72f8e7',3.7);
  }
 }
 function paintCircuit(){
  const lit=circuitClosed(tiles);
  dialog.dataset.lit=String(lit);
  dialog.querySelectorAll('[data-tile]').forEach((b,i)=>{b.dataset.turn=tiles[i];b.setAttribute('aria-label','線 '+(i+1)+'：'+['よこ','ななめ右','たて','ななめ左'][tiles[i]]+'。押して回す');});
  if(lit)award();
 }
 function paintMatch(){
  const [a,f]=targets[target],heightOK=amplitude===a,countOK=frequency===f;
  for(const [id,ok] of [['waveHeightCheck',heightOK],['waveCountCheck',countOK]]){
   const label=$(id);label.textContent=ok?'✓ おなじ':'ちがう';label.dataset.ok=String(ok);
  }
  dialog.querySelectorAll('[data-wave]').forEach(btn=>{
   btn.setAttribute('aria-pressed',String(Number(btn.dataset.choice)===(btn.dataset.wave==='amplitude'?amplitude:frequency)));
  });
  if(matchWave(amplitude,frequency,a,f)){
   award();status('ぴったり！ 高さも回数もおなじだよ。');
  }else status(!heightOK?'① まず「波の高さ」を合わせよう。':'② つぎに「1秒の波の数」を合わせよう。');
  draw();
 }
 function paintRadio(){
  const d=stations[band],dial=$('radioDial');
  $('radioTuner').hidden=!d;
  dialog.querySelectorAll('[data-radio-band]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.radioBand===band)));
  if(!d){
   $('radioTuned').textContent='PM・波形の見本';
   $('radioNote').textContent='PMは 波のずれ（位相）が 変わるよ。このモードは波形を見るだけ。';
  }else{
   dial.min=d.from;dial.max=d.to;dial.step=d.step;dial.value=tuned;
   const format=n=>(band==='FM'?n.toFixed(1):String(n))+' '+d.units;
   $('radioTuned').textContent=format(tuned);$('radioTarget').textContent=format(d.station);
   const lock=radioLocked(band,tuned);$('radioPlay').disabled=!lock;
   $('radioNote').textContent=d.hint+(lock?' 受信できた！ 音をきいてみよう。':'');
  }
  draw();
 }
 function select(m,focus=true,retry=false){
  stop();mode=m;dialog.dataset.mode=m||'menu';dialog.dataset.lit='false';
  $('elecName').textContent=games[m]?.[0]??'でんきの修行台';
  $('elecGuide').textContent=games[m]?.[1]??'光るモニターで、でんきのミニゲームをえらぼう。';
  $('elecMenu').hidden=!!m;$('elecMenuBack').hidden=!m;$('elecRetry').hidden=!m||m==='radio';$('elecRadio').hidden=m!=='radio';
  canvas.hidden=m==='circuit';dialog.querySelector('.elec-monitor').hidden=m==='fleming'||m==='converter'||m==='led';$('elecLed').hidden=m!=='led';$('elecConverter').hidden=m!=='converter';$('elecFleming').hidden=m!=='fleming';$('elecCompare').hidden=m!=='circuit';canvas.setAttribute('aria-label', m==='radio'?'上は音の信号、下は音をのせた電波。':m==='match'?'上に黄色い見本の波、下に青い自分の波。どちらも同じ時間と高さの目盛り。':'正弦波を描く波形モニター。上がプラス、下がマイナス。');$('elecRide').hidden=m!=='ride';$('elecMatch').hidden=m!=='match';$('elecCircuit').hidden=m!=='circuit';$('elecLabels').hidden=!!m;
  status('');
  if(m==='ride'){ride=freshRide();riding=false;$('elecRideStart').hidden=false;$('elecBalance').value=50;$('elecDistance').textContent='0%';draw();}
  if(m==='match'){if(retry)target=(target+1)%targets.length;amplitude=1;frequency=1;paintMatch();}
  if(m==='circuit'){tiles=[1,2,3];paintCircuit();}
  if(m==='radio')paintRadio();
  if(m==='fleming')fleming.reset();
  if(m==='converter')converter.reset();
  if(m==='led')led.reset();
  if(!m){draw();frame=requestAnimationFrame(tick);}
  if(focus)(m?$('elecName'):dialog.querySelector('[data-game="ride"]')).focus({preventScroll:true});
 }
 function tick(now){
  if(!dialog.open)return;
  const dt=last?Math.min(.05,(now-last)/1000):0;last=now;
  if(!mode){draw(now/1000);frame=requestAnimationFrame(tick);return;}
  if(mode!=='ride'||!riding)return;
  const event=stepRide(ride,dt,Number(right||Object.values(pressed).includes(1))-Number(left||Object.values(pressed).includes(-1)));
  $('elecBalance').value=50+ride.lean*45;$('elecDistance').textContent=Math.floor(ride.progress*100)+'%';
  if(event==='fall'){cue('wave_fall');status('おっとっと！ 近くの目印からつづけよう。');}
  else if(event==='win'){riding=false;award();if(ride.falls===0)status('ノーミスクリア！ '+games.ride[2]);}
  else if(!ride.pause){
   if(Math.abs(ride.lean)>.59)status(ride.lean>0?'右にかたむいた！ 左をおしてもどそう。':'左にかたむいた！ 右をおしてもどそう。');
   else status('バランスよし。まんなかをキープ！');
  }
  draw();if(riding)frame=requestAnimationFrame(tick);
 }
 function tapLean(n){if(!riding||ride.pause)return;ride.lean=clamp(ride.lean+n*.15,-.95,.95);cue('wave_tick',{volume:.56});draw();}
 dialog.querySelectorAll('[data-lean]').forEach(b=>{
  const n=Number(b.dataset.lean);
  b.addEventListener('pointerdown',e=>{if(!riding)return;b.setPointerCapture(e.pointerId);pressed[e.pointerId]=n;tapLean(n);});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,e=>{delete pressed[e.pointerId];});
  b.addEventListener('click',e=>{if(e.detail===0)tapLean(n);});
 });
 dialog.addEventListener('keydown',e=>{if(mode!=='ride'||!riding||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();if(e.key==='ArrowLeft')left=true;else right=true;});
 window.addEventListener('keyup',e=>{if(e.key==='ArrowLeft')left=false;if(e.key==='ArrowRight')right=false;});
 window.addEventListener('blur',release);document.addEventListener('visibilitychange',()=>{release();if(document.hidden)sound.stop();});
 dialog.querySelectorAll('[data-game]').forEach(b=>{b.onclick=()=>select(b.dataset.game);});
 dialog.querySelectorAll('[data-wave]').forEach(b=>{b.onclick=()=>{const choice=Number(b.dataset.choice);if(b.dataset.wave==='amplitude')amplitude=choice;else frequency=choice;paintMatch();};});
 dialog.querySelectorAll('[data-tile]').forEach((b,i)=>{b.onclick=()=>{tiles[i]=(tiles[i]+1)%4;paintCircuit();};});
 $('elecRideStart').onclick=()=>{riding=true;$('elecRideStart').hidden=true;$('elecLeanLeft').focus({preventScroll:true});status('スタート！');last=0;frame=requestAnimationFrame(tick);};
 $('elecRadioOpen').onclick=()=>select('radio');
 dialog.querySelectorAll('[data-radio-band]').forEach(b=>{b.onclick=()=>{
  sound.stop();band=b.dataset.radioBand;if(stations[band])tuned=stations[band].from;paintRadio();
 };});
 $('radioDial').oninput=e=>{const oldLock=radioLocked(band,tuned);sound.stop();tuned=Number(e.target.value);paintRadio();cue(!oldLock&&radioLocked(band,tuned)?'radio_lock':'radio_tune',{volume:.6});};
 $('radioPlay').onclick=async ()=>{
  const current=band, value=tuned;
  if(!stations[current]||!radioLocked(current,value))return;
  const valid=()=>dialog.open&&mode==='radio'&&band===current&&tuned===value;
  const ok=await sound.play(current,valid);
  if(valid())$('radioNote').textContent=ok?'♪ みかん放送局の メロディー（受信のシミュレーション）':'このブラウザでは音を再生できませんでした。';
 };
 $('elecMenuBack').onclick=()=>select('');$('elecRetry').onclick=()=>select(mode,true,true);$('elecClose').onclick=()=>dialog.close();
 dialog.addEventListener('close',stop);
 return {open(mode=''){if(dialog.open)return;dialog.showModal();select(mode);}, get active(){return dialog.open;}};
}
