import{isPlaytest,createPlayStorage,storageKey}from'../playtest-save.mjs?v=69';
import{Ledger,KEY}from'./ledger.mjs?v=70';
import{prizes,targetPrize}from'./prizes.mjs?v=70';
import{viewIndex as characterView}from'../walk.mjs?v=10';
const $=s=>document.querySelector(s),canvas=$('#game'),ctx=canvas.getContext('2d');
const names=prizes.map(p=>p.name),colors=prizes.map(p=>p.color);const testRun=isPlaytest(globalThis.location?.search),safeStorage=createPlayStorage(testRun);let ledger=new Ledger(safeStorage),busy=false,blocked=!ledger.state,selected=0,angle=.48,viewIndex=0,anim=null,px=0,pz=0,held=new Set(),last=0;
const modelViews=prizes.map(p=>{
 if(!p.sprite)return null;
 const im=new Image();im.src='../characters/'+(p.asset??p.sprite+'-views.webp')+'?v=70';return im;
});
const sfx=id=>{try{if(parent!==window)parent.patrolCraneAudio?.(id);}catch{}};
function say(s){$('#message').textContent=s}function error(e){blocked=true;$('#save').textContent='⚠ 保存できません・プレイ停止';say(e.message+' 再読み込みかバックアップをご確認ください。');update()}
function update(){const s=ledger.state;if(s){for(const k of['bronze','silver','gold'])$('#'+k).textContent=s.coins[k];$('#plays').textContent=s.plays;$('#total').textContent=s.collection.reduce((a,b)=>a+b,0);$('#items').innerHTML=names.map((n,i)=>`<button data-item="${i}">${n}<br>× ${s.collection[i]}</button>`).join('');$('#items').querySelectorAll('button').forEach(b=>b.onclick=()=>{selected=+b.dataset.item;$('#prizename').textContent=names[selected]+' × '+s.collection[selected]});}document.querySelectorAll('[data-coin],#grab').forEach(b=>b.disabled=busy||blocked);if(!blocked)$('#save').textContent=testRun?'テストプレイ中・いつものセーブは変更しません':'✓ このブラウザに保存済み';}
if(ledger.error)error(new Error(ledger.error));else if(ledger.state.pending){try{const p=ledger.state.pending.prize;ledger.finish();say(p>=0?'中断プレイの獲得を保存しました':'中断したプレイを終了しました');}catch(e){error(e)}}else if(ledger.state.plays>0){say('輪を足元に合わせて「つかむ」')}else if(!Object.values(ledger.state.coins).some(x=>x>0)){say('コインが不足しています。ミッションを クリアしよう！')}update();
for(const b of document.querySelectorAll('[data-coin]'))b.onclick=()=>{try{ledger.exchange(b.dataset.coin);say('交換しました。矢印で狙って「つかむ」');update()}catch(e){if(e.message.includes('不足'))say(e.message);else error(e)}};
function grab(){if(busy||blocked)return;let hit=targetPrize(px,pz);try{ledger.begin(hit)}catch(e){if(e.message.includes('不足')||e.message.includes('交換'))say(e.message.includes('不足')?e.message+' ミッションで げっと！':e.message);else error(e);return}sfx('arc_coin_in');sfx('crane_lower');busy=true;held.clear();anim={start:performance.now(),x:px,z:pz,hit};say('キャッチ！');update()}
$('#grab').onclick=grab;$('#view').onclick=()=>{viewIndex=(viewIndex+1)%3;angle=[.48,0,Math.PI/2][viewIndex];$('#view').textContent=['斜め ↔','正面 ↔','真横 ↔'][viewIndex]};$('#album').onclick=()=>{$('#prizename').textContent=names[selected]+' × '+(ledger.state?.collection[selected]||0);$('#collection').showModal()};$('#help').onclick=()=>$('#info').showModal();document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('#export').onclick=()=>{const raw=safeStorage.getItem(KEY);if(raw===null)return;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}));a.download='kakukaku-claw-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
const keymap={ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',ArrowUp:'up',w:'up',ArrowDown:'down',s:'down'};addEventListener('keydown',e=>{if(document.querySelector('dialog[open]'))return;if(keymap[e.key]){e.preventDefault();held.add(keymap[e.key])}if(e.code==='Space'){e.preventDefault();if(!e.repeat)grab()}});addEventListener('keyup',e=>held.delete(keymap[e.key]));addEventListener('blur',()=>held.clear());document.addEventListener('visibilitychange',()=>held.clear());addEventListener('storage',e=>{if(e.key===storageKey(KEY,testRun)){blocked=true;error(new Error('別のタブで更新されました。'))}});
for(const b of document.querySelectorAll('[data-move]')){b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);held.add(b.dataset.move)};for(const t of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(t,()=>held.delete(b.dataset.move));}
// Genuine software 3D: world-space cuboid vertices, camera rotation, orthographic
// projection and global painter depth sorting. No sprite/photo card characters.
let lastMotor=0;
let faces=[],C,W,H,scale,cam;
function setup(c,w,h,s,a){C=c;W=w;H=h;scale=s;cam=a;faces=[];}
function project(x,y,z){const X=x*Math.cos(cam)-z*Math.sin(cam),Z=x*Math.sin(cam)+z*Math.cos(cam);return[W/2+X*scale,H*.74-y*scale+Z*scale*.32,Z+y*.32];}
function shade(hex,f){const n=parseInt(hex.slice(1),16);return`rgb(${Math.min(255,(n>>16)*f)},${Math.min(255,((n>>8)&255)*f)},${Math.min(255,(n&255)*f)})`}
function box(x,y,z,w,h,d,col,rot=0){let front=null;const pts=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(([a,b,c])=>{a*=w/2;c*=d/2;return project(x+a*Math.cos(rot)-c*Math.sin(rot),y+b*h/2,z+a*Math.sin(rot)+c*Math.cos(rot))});[[0,1,2,3,.67],[4,7,6,5,1],[0,4,5,1,.6],[3,2,6,7,1.2],[1,5,6,2,.86],[0,3,7,4,.78]].forEach(([a,b,c,d,f])=>{let p=[pts[a],pts[b],pts[c],pts[d]];if(p.reduce((s,v,i)=>s+v[0]*p[(i+1)%4][1]-p[(i+1)%4][0]*v[1],0)<=0)return;const face={p,depth:p.reduce((s,v)=>s+v[2],0)/4,col:shade(col,f)};faces.push(face);if(a===4&&b===7)front=face;});return front}
function flush(){faces.sort((a,b)=>a.depth-b.depth);for(const f of faces){if(f.paint){f.paint();continue;}C.beginPath();f.p.forEach((v,i)=>i?C.lineTo(v[0],v[1]):C.moveTo(v[0],v[1]));C.closePath();C.fillStyle=f.col;C.fill();C.strokeStyle='#183d3b25';C.lineWidth=.65;C.stroke();for(const d of f.decals||[]){C.beginPath();d.p.forEach((v,i)=>i?C.lineTo(v[0],v[1]):C.moveTo(v[0],v[1]));C.closePath();C.fillStyle=d.col;C.fill()}}faces=[];}
function character(x,y,z,id,r=0,k=1){
 const view=modelViews[id];
 if(view?.complete&&view.naturalWidth){
  const [u,v,depth]=project(x,y,z),h=1.53*scale*k,frame=characterView(Math.PI+r+cam);
  faces.push({depth:depth+.135,paint:()=>C.drawImage(view,frame*176,0,176,214,u-h*.4112,v-h*.931,h*.8224,h)});
  return;
 }
 const col=colors[id];const point=(a,b,c)=>project(x+(a*Math.cos(r)-c*Math.sin(r))*k,y+b*k,z+(a*Math.sin(r)+c*Math.cos(r))*k);const part=(a,b,c,w,h,d,color)=>{let X=(a*Math.cos(r)-c*Math.sin(r))*k,Z=(a*Math.sin(r)+c*Math.cos(r))*k;return box(x+X,y+b*k,z+Z,w*k,h*k,d*k,color,r)};const head=part(0,.94,0,.64,.46,.48,col);
// Face graphics lie EXACTLY on the head's front plane. They belong to that
// face's draw order and culling, not detached geometry or depth-biased sprites.
if(head){head.decals=[];const decal=(a,b,w,h,color)=>head.decals.push({p:[[a-w/2,b-h/2],[a+w/2,b-h/2],[a+w/2,b+h/2],[a-w/2,b+h/2]].map(([u,v])=>point(u,v,.24)),col:color});for(const a of[-1,1]){decal(a*.13,.98,.055,.13,'#17342d');decal(a*.245,.83,.09,.065,'#ed8cab')}decal(0,.83,.13,.035,'#17342d')}
part(0,1.2,0,.48,.09,.38,col);part(.06,1.31,0,.14,.16,.16,'#449d37');part(-.04,1.37,0,.24,.08,.13,'#69c94c');part(0,.54,0,.27,.32,.23,col);for(const a of[-1,1]){part(a*.13,.23,0,.09,.35,.1,col);part(a*.14,.055,.06,.19,.12,.26,'#a53b23');part(a*.29,.56,0,.08,.37,.09,col);part(a*.3,.37,.04,.12,.1,.13,'#b74727')}}
function line(a,b,col,width=2){let A=project(...a),B=project(...b);C.beginPath();C.moveTo(A[0],A[1]);C.lineTo(B[0],B[1]);C.strokeStyle=col;C.lineWidth=width;C.stroke()}
function draw(now){const dpr=Math.min(devicePixelRatio||1,2),w=canvas.clientWidth,h=canvas.clientHeight;if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=w*dpr;canvas.height=h*dpr}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);setup(ctx,w,h,Math.min(w/6.8,h/5.3),angle);let t=anim?Math.min((now-anim.start)/1000,5):0,x=px,z=pz,y=2.65,carry=false;
if(anim){const beat=t>=3.8?2:t>=1.2?1:0;if(beat>(anim.soundBeat??0)){anim.soundBeat=beat;if(beat===1){sfx('crane_grab');sfx('crane_lift');}else sfx('crane_drop');}if(t<1.2)y=2.65-(t/1.2)*1.2;else if(t<2.6){y=1.45+((t-1.2)/1.4)*1.2;carry=anim.hit>=0}else{carry=anim.hit>=0;x=anim.x+(-1.65-anim.x)*Math.min(1,(t-2.6)/1.2);z=anim.z+(1.1-anim.z)*Math.min(1,(t-2.6)/1.2);if(t>3.8)y=2.65-(t-3.8)*1.5;}if(t>=4.7){try{ledger.finish();sfx(anim.hit>=0?'crane_win':'crane_miss');say(anim.hit>=0?'✦ '+names[anim.hit]+' をゲット！ 図鑑に保存':'惜しい！頭の真上を狙ってみよう')}catch(e){error(e)}anim=null;busy=false;update();carry=false;}}
// Actual opening: four floor slabs surround a recessed dark cavity.
box(0,-.20,0,4.4,.22,3.5,'#244a54');flush();
box(0,.015,-.425,4.15,.03,2.4,'#8abbad');
box(0,.015,1.535,4.15,.03,.18,'#8abbad');
box(-2.025,.015,1.11,.10,.03,.67,'#8abbad');
box(.4375,.015,1.11,3.275,.03,.67,'#8abbad');flush();
box(-1.59,-.07,1.11,.78,.025,.67,'#071a27');
box(-1.59,.055,.76,.88,.11,.10,'#ffb537');box(-1.59,.055,1.46,.88,.11,.10,'#ffb537');
box(-2.03,.055,1.11,.10,.11,.80,'#ffb537');box(-1.15,.055,1.11,.10,.11,.80,'#ffb537');flush();
for(const p of prizes){if(carry&&p.id===anim?.hit)character(x,y-1.42,z,p.id,.15*Math.sin(now/300));else character(p.x,0,p.z,p.id,-.1)}
// Rails and mast stay behind the glass; cuboid claws have real thickness.
box(0,3.02,z,4.3,.1,.12,'#acc1bf');box(x,3.05,z,.43,.18,.4,'#e9e9cc');box(x,(3+y)/2,z,.055,3-y,.055,'#6d9597');box(x,y,z,.28,.13,.28,'#e9bd58');const spread=t>1.2&&t<3.8?.19:.35;for(const a of[-1,1]){box(x+a*spread,y-.2,z,.055,.35,.09,'#dee6d8');box(x+a*(spread-.07),y-.37,z,.19,.06,.09,'#d5dfd8')}flush();
for(const a of[-2.16,2.16])for(const b of[-1.68,1.68])line([a,0,b],[a,3.15,b],'#497d7baa',3);for(const b of[-1.68,1.68])line([-2.16,3.15,b],[2.16,3.15,b],'#d8f7eb',5);for(const a of[-2.16,2.16])line([a,3.15,-1.68],[a,3.15,1.68],'#a8d4c9',4);
if(!busy){const A=project(px,.05,pz);ctx.strokeStyle='#ffed8d';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(A[0],A[1],scale*.24,scale*.09,0,0,Math.PI*2);ctx.stroke();line([px,.06,pz],[px,2.5,pz],'#fff6a545',1)}
if($('#collection').open){const p=$('#preview'),c=p.getContext('2d');c.clearRect(0,0,500,320);setup(c,500,320,145,now/2200);character(0,-.3,0,selected,0,1.35);flush();}
}
function loop(now){const dt=Math.min((now-last)/1000,.04);last=now;if(!busy&&!blocked&&!document.querySelector('dialog[open]')){px=Math.max(-1.8,Math.min(1.8,px+(held.has('right')-held.has('left'))*dt*1.6));pz=Math.max(-1.2,Math.min(1.2,pz+(held.has('down')-held.has('up'))*dt*1.6));if(held.size&&now-lastMotor>430){lastMotor=now;sfx('crane_move');}}draw(now);requestAnimationFrame(loop)}requestAnimationFrame(loop);
