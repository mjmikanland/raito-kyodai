export const SOMEN_SPOT=Object.freeze({x:72,z:32.3,reach:2.85, name:'流しそうめん'});
export const somenAvailable=s=>s==='born'||s==='cleared';
export const SERVINGS=8;
export const perfectSomen=s=>s.phase==='done'&&s.caught.size===SERVINGS;
export const momotaroSomen=s=>perfectSomen(s)&&s.misses===0;
export const PEACH_LINE='どんぶらこ～';
export const SOMEN_WINDOW=[.59,.81],SOMEN_FLOW=3.35;
export const SOMEN_PRIME=.95;
export const noodlePoint=(along,i)=>({x:47+325*along,y:76+109*along+Math.sin(along*30+i)*2});
export const primed=t=>t>=SOMEN_PRIME;
const schedule=Array.from({length:SERVINGS},(_,i)=>.32+i*1.32+(i%3===2?.13:0));
export const SOMEN_END=schedule.at(-1)+SOMEN_FLOW+.4;
export function somenTrial(search=''){const q=new URLSearchParams(search);return q.get('playtest')==='1'&&q.get('scenario')==='somen';}
export const freshSomen=()=>({t:0,phase:'ready',caught:new Set(),misses:0});
export const streamSomen=s=>schedule.flatMap((at,i)=>{const along=(s.t-at)/SOMEN_FLOW;return along>=0&&along<=1&&!s.caught.has(i)?[{i,along}]:[];});
export function tickSomen(s,dt){if(s.phase==='play'){s.t+=dt;if(s.t>=SOMEN_END)s.phase='done';}}
export function catchSomen(s){
 if(s.phase!=='play')return null;
 const n=streamSomen(s).filter(n=>n.along>=SOMEN_WINDOW[0]&&n.along<=SOMEN_WINDOW[1]).sort((a,b)=>b.along-a.along)[0];
 if(!n){s.misses++;return false;}
 s.caught.add(n.i);if(s.caught.size===SERVINGS)s.phase='done';return true;
}
export function bindSomen(dialog,{best=()=>0,saveBest=()=>{},ping=()=>{},onSky=()=>{}}={}){
 const $=id=>dialog.querySelector('#'+id),svg=$('somenStream'),node=$('somenAction'),note=$('somenNote'),bestLabel=$('somenBest'),count=$('somenCount'),zone=$('somenWindow'),chop=$('somenChop'),held=$('somenHeld'),wheel=$('somenWheel'),grip=$('somenGrip');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const peachScene=$('somenPeachScene'),momotaro=$('somenMomotaro'),bamboo=$('somenSkyBridge'),climb=$('somenClimb'),streamLabel=svg.getAttribute('aria-label');
 const pieces=[...svg.querySelectorAll('[data-noodle]')];let session,raf=0,last=0,feedbackUntil=0,prime=0,wheelAngle=0,grab=null,sceneTimers=[];
 function label(e,s){if(e.textContent!==s)e.textContent=s;}
 function paint(){
  const flows=streamSomen(session),inWindow=flows.some(n=>n.along>=SOMEN_WINDOW[0]&&n.along<=SOMEN_WINDOW[1]);
  for(const [i,p] of pieces.entries()){
   const f=flows.find(n=>n.i===i);
   p.style.display=f?'':'none';
   if(f){const a=noodlePoint(f.along,i);p.setAttribute('transform','translate('+a.x+' '+a.y+') rotate(17)');}
  }
  zone.classList.toggle('somen-ready',inWindow&&session.phase==='play');
  label(count,session.caught.size+' / '+SERVINGS);
  label(bestLabel,'きろく '+best()+' / '+SERVINGS);
 }
 function moveChop(now){
  const rest={x:285,y:119};
  let x=rest.x,y=rest.y,pinch=false,carry=false;
  if(grab){
   const a=(now-grab.at)/1000,h=grab.point;
   const lerp=(u,v,f)=>u+(v-u)*f;
   if(a>=.72)grab=null;
   else if(!reduced){
    if(a<.17){const f=Math.min(1,Math.max(0,a/.17));x=lerp(rest.x,h.x,f);y=lerp(rest.y,h.y,f);}
    else if(a<.58&&grab.ok){
     const f=(a-.17)/.41;x=lerp(h.x,103,f);y=lerp(h.y,181,f)-Math.sin(f*Math.PI)*64;pinch=true;carry=true;
    }else{
     const from=grab.ok?{x:103,y:181}:h,f=Math.min(1,Math.max(0,(a-(grab.ok?.58:.17))/(grab.ok?.14:.30)));
     x=lerp(from.x,rest.x,f);y=lerp(from.y,rest.y,f);
    }
   }else if(grab.ok&&a<.3){x=h.x;y=h.y;pinch=carry=true;}
  }
  chop.setAttribute('transform','translate('+x+' '+y+')');
  grip.setAttribute('d',pinch?'M4 2L79-63':'M12 3L79-63');
  held.style.display=carry?'':'none';
  if(carry)held.setAttribute('transform','translate('+(x+2)+' '+(y+5)+') scale(.68)');
 }
 function clearPeach(){
  for(const timer of sceneTimers)clearTimeout(timer);
  sceneTimers=[];svg.dataset.peach='false';svg.dataset.momotaro='false';svg.dataset.somenAscent='false';
  peachScene.setAttribute('aria-hidden','true');momotaro.setAttribute('aria-hidden','true');bamboo.setAttribute('aria-hidden','true');climb.hidden=true;
  svg.setAttribute('aria-label',streamLabel);
 }
 function later(delay,fn){
  const current=session;sceneTimers.push(setTimeout(()=>{if(dialog.open&&session===current)fn();},delay));
 }
 function showBamboo(){
  svg.dataset.peach='false';svg.dataset.somenAscent='true';
  peachScene.setAttribute('aria-hidden','true');bamboo.setAttribute('aria-hidden','false');
  svg.setAttribute('aria-label','大きな竹が雲の上まで伸び、のぼれるようになる');
  label(note,'鬼退治に行こう！');
  later(reduced?120:940,()=>{climb.hidden=false;node.disabled=false;});
 }
 function finish(){
  const total=session.caught.size;
  if(total>best())saveBest(total);
  label(note,perfectSomen(session)?'ぜんぶ とれた！ ごちそうさま！':total+'つ とれたよ。ごちそうさま！');
  label(node,'もういちど');node.disabled=true;paint();ping(perfectSomen(session)?'somen_perfect':'task_clear');
  if(!perfectSomen(session)){later(reduced?420:960,showBamboo);return;}
  later(reduced?410:800,()=>{
   svg.dataset.peach='true';peachScene.setAttribute('aria-hidden','false');
   svg.setAttribute('aria-label','川上から大きな桃がぷかぷか流れ、岸辺に近づく');
   label(note,PEACH_LINE);ping('peach_float');
   later(reduced?650:1170,()=>label(note,PEACH_LINE+'\n'+PEACH_LINE));
   later(reduced?1450:3270,()=>{
    if(!momotaroSomen(session)){showBamboo();return;}
    svg.dataset.momotaro='true';momotaro.setAttribute('aria-hidden','false');
    svg.setAttribute('aria-label','桃がふたつに割れて、桃太郎が飛び出す');
    label(note,'ポンっ！ 桃太郎が とびだした！');ping('momotaro_pop');
    later(reduced?1250:2320,showBamboo);
   });
  });
 }
 function run(now){
  const dt=last?Math.min(.05,(now-last)/1000):0;last=now;
  if(session.phase==='priming'||session.phase==='play'){
   wheelAngle=(wheelAngle+dt*135)%360;
   if(!reduced)wheel.setAttribute('transform','rotate('+wheelAngle+')');
  }
  if(session.phase==='priming'){
   prime+=dt;
   if(primed(prime)){
    session.phase='play';label(node,'おはしで すくう');node.disabled=false;
   }
  }else if(session.phase==='play'){
   tickSomen(session,dt);
   if(session.phase==='done')finish();
  }
  svg.dataset.flow=String(session.phase==='priming'||session.phase==='play');
  if(session.phase==='play'&&session.t>=feedbackUntil)label(note,'麺が 金色の まるに 入ったら、おはしで すくおう！');
  moveChop(now);paint();if(session.phase!=='done'||grab)raf=requestAnimationFrame(run);
 }
 function action(){
  if(session.phase==='priming')return;
  if(session.phase==='play'){
   if(grab) return;
   const f=streamSomen(session).filter(n=>n.along>=SOMEN_WINDOW[0]&&n.along<=SOMEN_WINDOW[1]).sort((a,b)=>b.along-a.along)[0];
   const ok=catchSomen(session);grab={at:performance.now(),point:f?noodlePoint(f.along,f.i):{x:274,y:151},ok};
   feedbackUntil=session.t+.78;
   label(note,ok?'とれた！':'おっと！ つぎの 麺を ねらおう。');
   ping(ok?'somen_scoop':'somen_miss');
   if(session.phase==='done')finish();
   else paint();
   return;
  }
  clearPeach();cancelAnimationFrame(raf);session=freshSomen();session.phase='priming';last=0;feedbackUntil=0;prime=0;grab=null;
  label(note,'水車が まわって、くみ上げた 水が 竹へ ながれていくよ。');label(node,'水を おくっているよ');node.disabled=true;
  svg.dataset.flow='true';ping('somen_water');paint();raf=requestAnimationFrame(run);
 }
 node.onclick=action;zone.addEventListener('click',()=>{if(session.phase==='play')action();});
 $('somenClose').onclick=()=>dialog.close();
 climb.onclick=()=>{if(!climb.hidden)dialog.close('somen-sky');};
 dialog.addEventListener('close',()=>{
  const next=dialog.returnValue==='somen-sky';dialog.returnValue='';cancelAnimationFrame(raf);clearPeach();
  if(next)onSky();
 });
 return ()=>{clearPeach();cancelAnimationFrame(raf);session=freshSomen();grab=null;wheelAngle=0;wheel.setAttribute('transform','rotate(0)');svg.dataset.flow='false';node.disabled=false;moveChop(performance.now());paint();label(node,'水車を まわす');label(note,'水車で 川の 水を くみ上げて、竹の といに ながそう！');dialog.showModal();node.focus({preventScroll:true});};
}

