import {bindInlineHint,caveHint} from './next-step.mjs';
export const CAVE=[
 '#############',
 '#S..#....h..#',
 '#.#.#.###.#.#',
 '#.#w..#...#.#',
 '#.###.#.###.#',
 '#..a..#..b..#',
 '###.###.#.#.#',
 '#...M...#.P.#',
 '#.#######...#',
 '#..h.c..M.#E#',
 '#############'
];
export const cavePoint=(x,y)=>({x:x+.5,y:y+.5});
const at=(x,y)=>CAVE[y]?.[x]??'#',find=c=>{const y=CAVE.findIndex(s=>s.includes(c));return cavePoint(CAVE[y].indexOf(c),y);};
const icons={h:'♥',w:'✦',a:'◆',b:'◆',c:'◆',P:'●',E:'◎'};
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function createCave(){
 return {p:find('S'),hp:3,tool:false,friend:false,parts:0,used:new Set(),inv:0,flash:0,t:0,status:'play',monsters:[{...cavePoint(4,7),dir:1,axis:'x',stun:0},{...cavePoint(8,9),dir:-1,axis:'x',stun:0}]};
}
function clearAt(x,y,r=.20){return [-r,r].every(a=>[-r,r].every(b=>at(Math.floor(x+a),Math.floor(y+b))!=='#'));}
export function cavePulse(s){
 if(s.status!=='play')return '';
 if(!s.tool)return 'ひかりの つえを さがそう。';
 if(s.flash>.08)return '';
 s.flash=.54;for(const m of s.monsters)if(distance(s.p,m)<1.85)m.stun=3.2;
 return 'ぴかっ！ ひかりで モンスターが ひるんだ。';
}
export function caveStep(s,dt,dx,dy){
 if(s.status!=='play')return '';
 s.t+=dt;s.inv=Math.max(0,s.inv-dt);s.flash=Math.max(0,s.flash-dt);
 const norm=Math.max(1,Math.hypot(dx,dy)),p=s.p,v=2.68*dt/norm;
 if(clearAt(p.x+dx*v,p.y))p.x+=dx*v;if(clearAt(p.x,p.y+dy*v))p.y+=dy*v;
 let note='';
 for(const m of s.monsters){
  if(m.stun>0){m.stun=Math.max(0,m.stun-dt);continue;}
  const nx=m.x+m.dir*1.22*dt;
  if(clearAt(nx,m.y,.27))m.x=nx;else m.dir*=-1;
  if(s.inv<=0&&distance(m,p)<.61){s.hp--;s.inv=1.7;note='モンスターに ぶつかった！';if(s.hp<=0){s.status='retry';return 'ひとやすみ。もういちど ちょうせん！';}}
 }
 const x=Math.floor(p.x),y=Math.floor(p.y),tile=at(x,y),k=x+','+y;
 if(!icons[tile]||s.used.has(k))return note;
 if(tile==='E'){
  if(s.parts===3&&s.friend){s.status='clear';return '出口が ひらいた！ ステージ2 クリア！';}
  return note||'ぷるぷるみかんと ひかりのかけら3つが ひつよう。';
 }
 if(tile==='h'&&s.hp>=3)return note;
 s.used.add(k);
 if(tile==='h'){s.hp=Math.min(3,s.hp+1);return 'みかんゼリーで たいりょくが かいふく！';}
 if(tile==='w'){s.tool=true;return 'ひかりの つえを てにいれた！';}
 if(tile==='P'){s.friend=true;return 'ぷるぷるみかんが なかまに なった！';}
 s.parts++;return 'ひかりの かけら '+s.parts+' / 3';
}
// Anchor the sprite at the floor while it squashes and springs back.
export function purupuruPose(t, joinedAt = null) {
 const age = joinedAt === null ? 0 : Math.max(0,t-joinedAt);
 const bounce = joinedAt === null ? 0 : Math.exp(-3.1*age)*Math.sin(15*age);
 const wobble = .028*Math.sin(7*t)+.135*bounce;
 return {sx:1+wobble,sy:1-wobble*.93,lift:.025*Math.sin(7*t)+.09*Math.max(0,bounce)};
}
export function bindCave(dialog){
 const $=id=>dialog.querySelector('#'+id),board=$('caveBoard'),g=board.getContext('2d'),note=$('caveNote'),inside=$('caveInside'),keys=new Set(),held=new Set();
 const updateHint=bindInlineHint(dialog,'caveNextStep',()=>caveHint(state,!inside.hidden));
 let state,frame=0,last=0,lift=0,joinedAt=null;
 const purupuru=new Image();
 purupuru.src=new URL('./characters/purupuru-cave.webp',import.meta.url).href;
 const keyFor={ArrowUp:'up',w:'up',ArrowDown:'down',s:'down',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'};
 const announce=t=>{if(t&&note.textContent!==t)note.textContent=t;};
 function draw(){
  const unit=32;g.setTransform(unit,0,0,unit,0,0);g.fillStyle='#101c2d';g.fillRect(0,0,13,11);
  for(const [y,line] of CAVE.entries())for(const [x,c] of [...line].entries()){
   g.fillStyle=c==='#'?(x+y)%2?'#506373':'#46586f':(x+y)%2?'#273e49':'#2d4550';
   g.fillRect(x+.023,y+.023,.954,.954);
   if(c==='#'){g.fillStyle='#79909480';g.fillRect(x+.13,y+.13,.61,.05);}
   if(icons[c]&&!state.used.has(x+','+y)){
    if(c==='P')jelly(x+.5,y+.52,state.t);else{g.font='.61px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c==='h'?'#ff9aae':c==='E'?'#a8f2d5':'#ffdc82';g.fillText(icons[c],x+.5,y+.52);}
   }
  }
  for(const m of state.monsters){
   const h=.26+Math.sin(state.t*7+m.x)*.035;g.fillStyle=m.stun>0?'#8896bb':'#b680b6';
   g.beginPath();g.ellipse(m.x,m.y,.35,h,0,0,Math.PI*2);g.fill();
   for(const d of [-.12,.12]){g.fillStyle='#fff2cc';g.beginPath();g.arc(m.x+d,m.y-.01,.041,0,7);g.fill();}
  }
  const p=state.p;
  if(state.friend)jelly(p.x-.42,p.y+.30,state.t,joinedAt);
  if(state.flash){g.strokeStyle='#ffeb9c';g.lineWidth=.05;g.globalAlpha=state.flash*1.7;g.beginPath();g.arc(p.x,p.y,1.85*(1-state.flash/.54),0,7);g.stroke();g.globalAlpha=1;}
  if(state.inv>0)g.globalAlpha=.44+Math.cos(state.t*26)**2*.56;
  g.fillStyle='#eb625b';g.fillRect(p.x-.17,p.y+.12,.34,.24);g.fillStyle='#ffe37b';g.strokeStyle='#594c43';g.lineWidth=.051;
  g.beginPath();g.ellipse(p.x,p.y-.06,.31,.34,0,0,7);g.fill();g.stroke();g.globalAlpha=1;
  function jelly(x,y,t,joined=null){
  if(purupuru.complete&&purupuru.naturalWidth){
   const {sx,sy,lift}=purupuruPose(t,joined),h=(joined===null?1.08:.92)*sy,w=h/sy*purupuru.naturalWidth/purupuru.naturalHeight*sx;
   g.drawImage(purupuru,x-w/2,y+.31-h-lift,w,h);
   return;
  }
  const r=.26+.035*Math.sin(t*6);g.fillStyle='#f7a455';g.strokeStyle='#713d43';g.lineWidth=.034;g.beginPath();g.ellipse(x,y,r+.035,.23-.015*Math.sin(t*6),0,0,7);g.fill();g.stroke();g.fillStyle='#9ad078';g.fillRect(x-.025,y-.28,.16,.073);for(const a of [-.09,.09]){g.fillStyle='#684047';g.beginPath();g.arc(x+a,y,.025,0,7);g.fill();}}
 }
 const active=k=>keys.has(k)||held.has(k);
 function loop(now){
  const dt=Math.min(.035,Math.max(0,(now-(last||now))*.001));last=now;
  const hadFriend=state.friend;
  announce(caveStep(state,dt,Number(active('right'))-Number(active('left')),Number(active('down'))-Number(active('up'))));
  if(!hadFriend&&state.friend)joinedAt=state.t;
  draw();updateHint();
  $('caveHP').textContent='♥'.repeat(state.hp)+'♡'.repeat(3-state.hp);
  $('caveParts').textContent='かけら '+state.parts+' / 3';
  $('cavePulse').disabled=!state.tool||state.status!=='play';
  $('caveRetry').hidden=state.status!=='retry';
  if(state.status==='clear')$('caveExit').textContent='まちへ もどる';
  frame=requestAnimationFrame(loop);
 }
 function start(){
  clearTimeout(lift);cancelAnimationFrame(frame);keys.clear();held.clear();last=0;joinedAt=null;state=createCave();
  $('caveIntro').hidden=true;inside.hidden=false;$('caveExit').textContent='まちへ もどる';
  announce('モンスターを よけて、かけらを3つ あつめよう。');$('caveExit').focus();frame=requestAnimationFrame(loop);
 }
 $('caveStart').onclick=start;$('caveRetry').onclick=start;
 $('cavePulse').onclick=()=>announce(cavePulse(state));$('caveExit').onclick=$('caveIntroExit').onclick=()=>dialog.close();
 for(const b of dialog.querySelectorAll('[data-cave]')){
  const key=b.dataset.cave;
  b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);held.add(key);};
  for(const name of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(name,()=>held.delete(key));
 }
 dialog.addEventListener('keydown',e=>{
  if(inside.hidden)return;
  const k=keyFor[e.key];if(k){e.preventDefault();keys.add(k);}
  if(e.key==='x'){e.preventDefault();if(!e.repeat)announce(cavePulse(state));}
 });
 dialog.addEventListener('keyup',e=>keys.delete(keyFor[e.key]));
 const release=()=>{keys.clear();held.clear();};
 window.addEventListener('blur',release);document.addEventListener('visibilitychange',release);
 dialog.addEventListener('close',()=>{clearTimeout(lift);cancelAnimationFrame(frame);release();});
 return ()=>{
  dialog.dataset.landed='false';$('caveIntro').hidden=false;inside.hidden=true;$('caveStart').hidden=true;
  dialog.showModal();$('caveIntroExit').focus();lift=setTimeout(()=>{dialog.dataset.landed='true';$('caveStart').hidden=false;},1800);
 };
}
