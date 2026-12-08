import {aim,capture,finishGrab,newCrane,PRIZES} from './crane-game.mjs';

const key='mikan-patrol-crane-prizes-v1';
function read(){
 try{
  const ids=JSON.parse(localStorage.getItem(key));
  return new Set(Array.isArray(ids)?ids.filter(id=>PRIZES.some(p=>p.id===id)):[]);
 }catch{return new Set();}
}
export function bindCrane(el,ping){
 const $=id=>el.querySelector('#'+id), svg=$('cranePlay'), drop=$('craneDrop'), again=$('craneAgain'), claw=$('craneHead'), jaw=$('craneJaw'), cord=$('craneCord'), spot=$('craneSpot'), carried=$('craneHeld');
 const moves=[...el.querySelectorAll('[data-crane-move]')];
 const figures=new Map(PRIZES.map(p=>[p.id,$('crane-'+p.id)])), collection=read();
 let s=newCrane(),anim=0,serial=0;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 // Slight perspective: the back rail is narrower than the front lip.
 const pos=(x,z)=>[180+(x-2)*(46+z*4),144+z*29];
 const translate=(x,y)=>'translate('+x+' '+y+')';
 function render(x=s.x,z=s.z,height=0,closed=false,p=null){
  const [u,v]=pos(x,z), y=54+height*(v-78);
  claw.setAttribute('transform',translate(u,y));
  cord.setAttribute('x1',u);cord.setAttribute('x2',u);cord.setAttribute('y2',y);
  jaw.setAttribute('d',closed?'M-9 2l-3 9 8 9M9 2l3 9-8 9':'M-9 2l-10 9 5 10M9 2l10 9-5 10');
  spot.setAttribute('cx',u);spot.setAttribute('cy',v);
  if(p){carried.setAttribute('href','#toy-'+p.id);carried.setAttribute('transform',translate(u,y+51));}
  else carried.removeAttribute('href');
 }
 function sync(){
  moves.forEach(b=>b.disabled=s.busy||s.tries<=0||s.caught.size===PRIZES.length);
  drop.disabled=moves[0].disabled;
  again.hidden=s.tries!==0&&s.caught.size!==PRIZES.length||s.busy;
  $('craneTries').textContent='あと '+s.tries+' かい';
  $('craneCount').textContent='ぬいぐるみ '+collection.size+' / '+PRIZES.length;
  for(const p of PRIZES)figures.get(p.id).style.visibility=s.caught.has(p.id)?'hidden':'visible';
  for(const b of el.querySelectorAll('[data-crane-collected]'))b.classList.toggle('got',collection.has(b.dataset.craneCollected));
 }
 const say=t=>{$('craneStatus').textContent=t;};
 const reset=()=>{s=newCrane();render();sync();say('ねらいを あわせて、アームを おろそう！');drop.focus();};
 function setAim(x,z){if(drop.disabled)return;[s.x,s.z]=aim(x,z);render();}
 function run(){
  const result=capture(s);if(!result)return;
  const ticket=++serial, prize=result.prize, start=performance.now(), duration=reduced.matches?380:1760;
  sync();say('アームが おりていくよ…');ping('start');
  const tween=(a,b,k)=>a+(b-a)*Math.max(0,Math.min(1,k));
  function frame(now){
   if(ticket!==serial||!el.open)return;
   const t=(now-start)/duration;
   if(prize&&t>=.37)figures.get(prize.id).style.visibility='hidden';
   if(t>=1){
    finishGrab(s,result);
    if(prize){collection.add(prize.id);try{localStorage.setItem(key,JSON.stringify([...collection]));}catch{}}
    render();sync();
    say(prize?'やった！ '+prize.name+'の ぬいぐるみを ゲット！':result.edge?'おしい！ もっと まんなかを ねらおう。':'ざんねん！ まるい しるしを あわせよう。');
    ping(prize?'clear':'miss');
    if(!again.hidden)again.focus();else drop.focus();
    return;
   }
   if(t<.28)render(s.x,s.z,t/.28,false);
   else if(t<.39)render(s.x,s.z,1,true,t>=.37?prize:null);
   else if(t<.62)render(s.x,s.z,1-(t-.39)/.23,true,prize);
   else if(t<.87)render(tween(s.x,0,(t-.62)/.25),tween(s.z,2,(t-.62)/.25),0,true,prize);
   else if(t<.95)render(0,2,prize?(t-.87)/.08:0,false,prize);
   else render(0,2,0,false);
   anim=requestAnimationFrame(frame);
  }
  anim=requestAnimationFrame(frame);
 }
 for(const p of PRIZES){const [x,y]=pos(p.x,p.z);figures.get(p.id).setAttribute('transform',translate(x,y));}
 const deltas={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};
 const move=d=>{const [x,z]=deltas[d];setAim(s.x+x,s.z+z);};
 moves.forEach(b=>b.onclick=()=>move(b.dataset.craneMove));
 el.addEventListener('keydown',e=>{
  const d={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'}[e.key];
  if(d){e.preventDefault();move(d);}
 });
 svg.addEventListener('click',e=>{
  const ctm=svg.getScreenCTM();if(!ctm)return;
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(ctm.inverse());
  if(p.x<53||p.x>308||p.y<125||p.y>223)return;
  const z=Math.max(0,Math.min(2,Math.round((p.y-144)/29)));
  setAim(Math.round(2+(p.x-180)/(46+z*4)),z);
 });
 drop.onclick=run;again.onclick=reset;
 $('craneClose').onclick=()=>el.close();
 el.addEventListener('close',()=>{serial++;cancelAnimationFrame(anim);});
 return ()=>{el.showModal();reset();};
}
