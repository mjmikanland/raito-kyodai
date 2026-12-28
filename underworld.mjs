import {PRACTICE_ZONES,UFO_HOME,TOP,STEP_COUNT,TRAINING,LIGHT_TOTAL,lightsRemaining,practiceFloor,movePractice} from './stage3-route.mjs?v=125';
export {UFO_HOME,TRAINING};
import {CAVE_BULB,CAVE_SOCKET,PLASMA,PLASMA_CORNER,PLASMA_MAX} from './stage-light-props.mjs?v=122';
export const OLD_BOSS={x:0,z:-52};
export const BOSS={x:0,z:-117};
export const BOSS_ENTRY=-98;
export const LIGHT_GATE=-4,RESCUE_GATE=-61;
export const START_CAVE={x:0,z:13};
export const STAFF={x:-2,z:2},FRIEND={...OLD_BOSS},JELLIES=[{x:6,z:1},{x:-8,z:-15},{x:9,z:-40}];
export const MIKAN_CAGE={w:2.45,d:2.0,h:3.23};
export const CAGE_DOOR={x:FRIEND.x,z:FRIEND.z+MIKAN_CAGE.d/2};
const lightQuest=s=>s?.mode==='explore'&&!s.powered;
export const canTakeCaveBulb=s=>lightQuest(s)&&s.bulb==='floor'&&distance(s.p,CAVE_BULB)<2.45;
export const canInstallCaveBulb=s=>lightQuest(s)&&s.bulb==='held'&&distance(s.p,CAVE_SOCKET)<2.6;
export function takeCaveBulb(s){if(!canTakeCaveBulb(s))return false;s.bulb='held';return true;}
export function installCaveBulb(s){
 if(!canInstallCaveBulb(s))return false;
 s.bulb='installed';s.caveLitAt=s.t;return true;
}
const plasmaQuest=s=>s?.mode==='explore'&&!s.friend&&s.bulb==='installed';
export const canTakePlasma=s=>plasmaQuest(s)&&s.plasma==='stand'&&distance(s.p,PLASMA)<2.65;
export const canPlacePlasma=s=>plasmaQuest(s)&&s.plasma==='carry'&&distance(s.p,PLASMA_CORNER)<2.45;
export const nearMikanCage=s=>plasmaQuest(s)&&s.p.z>=CAGE_DOOR.z-.17&&distance(s.p,CAGE_DOOR)<2.25;
export const canFreeMikan=s=>nearMikanCage(s)&&s.plasma==='placed'&&s.plasmaPower===PLASMA_MAX;
export function takePlasma(s){if(!canTakePlasma(s))return false;s.plasma='carry';return true;}
export function placePlasma(s){
 if(!canPlacePlasma(s))return false;
 s.plasma='placed';s.plasmaPower=PLASMA_MAX;s.plasmaSetAt=s.t;
 return true;
}
export const mikanRescueLine='ガチャッ！ たすけてくれて ありがとう！ ぷるぷるみかんが なかまに なった！';
export function freeMikan(s){
 if(!canFreeMikan(s))return '';
 s.friend=true;s.cageOpenedAt=s.t;
 return mikanRescueLine;
}
function cageBlocks(s,x,z){
 return !s.friend&&!isPractice(s)&&Math.abs(x-FRIEND.x)<MIKAN_CAGE.w/2+.32&&Math.abs(z-FRIEND.z)<MIKAN_CAGE.d/2+.32;
}
export const REMATCH_HITS=10, REMATCH_RANGE=17;
export const victoryLine='やったー！魔王をやっつけたぞー';
export const isCombat=s=>s?.mode==='battle'||s?.mode==='rematch';
export const rematchUnlocked=(returned,requestsDone)=>returned===true&&requestsDone===true;
export function rematchTrial(search=''){const q=new URLSearchParams(search);return q.get('playtest')==='1'&&q.get('scenario')==='rematch';}
export const isPractice=s=>['training','trained','boarding'].includes(s?.mode);
export const nearHomeUfo=s=>['training','trained'].includes(s?.mode)&&s.stairReached===STEP_COUNT&&s.grounded&&Math.abs((s.p.y??0)-TOP)<.06&&distance(s.p,UFO_HOME)<=3.2;
export const canBoardUfo=s=>nearHomeUfo(s)&&lightsRemaining(s)===0;
export function boardUfo(s){if(!canBoardUfo(s))return false;s.mode='boarding';s.moving=false;return true;}
const zones=[[-12,12,-4,20],[-5,5,-11,-4],[-16,16,-25,-11],[-6,6,-32,-25],[-15,15,-60,-32],[-6,6,-70,-60],[-13,13,-90,-70],[-6,6,-97,-90],[-15,15,-126,-97]];
const practice=PRACTICE_ZONES;
export const ROCKS=[[-9,10,2.1], [8,8,1.55], [-13,-16,2.0], [11,-18,2.15], [-8,-22,1.55], [10,-44,2.2],[-10,-45,2.5],[-8,-76,2.3],[9,-83,1.8],[10,-109,2.2],[-10,-112,2.5]];
export const COURSES=[zones,practice];
export const retreatLine='なんと命は無事だった。急いで町に逃げよう';
export const canEnterStage3=s=>s?.mode==='defeat'&&s.friend===true;
export const resolveLine='もっと強くなって魔王をやっつけるぞ';
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export function walkable(x,z,training=false){
 const box=training?practice:zones;
 for(const a of [-.34,.34])for(const b of [-.34,.34])
  if(!box.some(([l,r,n,s])=>x+a>=l&&x+a<=r&&z+b>=n&&z+b<=s))return false;
 return training||ROCKS.every(([rx,rz,r])=>Math.hypot(x-rx,z-rz)>r*.75+.34);
}
export function freshWorld(training=false){
 return {mode:training?'training':'explore',p:{...START_CAVE,...(training?{y:0}:{})},buddy:{x:-1.8,z:15},t:0,face:training?Math.PI/2:0,grounded:true,vy:0,hopTime:0,stairReached:0,assist:false,moving:false,staff:false,friend:training,bulb:training?'installed':'floor',caveLitAt:null,plasma:'stand',plasmaPower:0,plasmaSetAt:null,cageOpenedAt:null,hp:3,used:new Set(),inv:0,pulse:0,hits:0,train:new Set(),monsters:[{x:-9,z:-17,home:-9,stun:0},{x:10,z:-21,home:10,stun:0}],battle:0,shield:0,shieldWave:-1,fireYaw:0,wave:-1};
}
export function freshRematch(){
 const s=freshWorld();
 return Object.assign(s,{mode:'rematch',powered:true,staff:true,friend:true,bulb:'installed',p:{x:0,z:BOSS.z+9},buddy:{x:-2,z:BOSS.z+10.8}});
}
export function levelAction(s){
 if(!s.staff||!['explore','battle','rematch'].includes(s.mode)||s.pulse>.12)return '';
 s.pulse=.55;
 if(s.mode==='rematch'){
  if(distance(s.p,BOSS)>REMATCH_RANGE)return 'まだ遠いよ。魔王に すこし近づこう！';
  s.impact=.66;s.impactFrom={...s.p};
  if(++s.hits===REMATCH_HITS){s.mode='victory';s.moving=false;return victoryLine;}
  return '強くなった光が とどいた！ '+s.hits+' / '+REMATCH_HITS;
 }
 if(s.mode==='battle'){const d=distance(s.p,BOSS);if(d<12){s.hits++;return '光が届いた！ でも、魔王にはきかない…！';}return '光が魔王まで届かない。すこし近づこう。';}
 let hit=false;for(const m of s.monsters)if(distance(m,s.p)<5.3){m.stun=3.3;hit=true;}
 return hit?'モンスターが ひるんだ！':'ひかりのつえを 使ったよ。';
}
export function fireState(s){
 if(!isCombat(s))return null;
 const elapsed=s.battle-1.4,wave=Math.floor(elapsed/4),phase=elapsed-wave*4;
 if(wave<0||(!s.powered&&wave>2)||phase>=2.85)return null;
 return {wave,phase,live:phase>=1.12,yaw:s.fireYaw,wide:wave%3===2};
}
export function stepWorld(s,dt,x,z){
 s.t+=dt;if(s.impact)s.impact=Math.max(0,s.impact-dt);s.shield=Math.max(0,s.shield-dt);s.pulse=Math.max(0,s.pulse-dt);s.inv=Math.max(0,s.inv-dt);
 if(s.mode==='defeat'||s.mode==='boarding'||s.mode==='victory')return '';
 const training=isPractice(s),p=s.p,v=6.7*dt/Math.max(1,Math.hypot(x,z));
 s.moving=Math.hypot(x,z)>.04;
 if(training)movePractice(s,Math.max(0,Math.min(.045,dt)),x,z,walkable);
 else if(s.moving){
  s.face=Math.atan2(x,-z);
  for(const [dx,dz] of [[x*v,0],[0,z*v]]){
   const nx=p.x+dx,nz=p.z+dz;
   if(!walkable(nx,nz,training)||cageBlocks(s,nx,nz))continue;
   if(!training&&((s.bulb!=='installed'&&nz<LIGHT_GATE+.36)||(!s.staff&&nz< -28)||(!s.friend&&nz<RESCUE_GATE+.36)||(isCombat(s)&&nz>BOSS_ENTRY+.7)))continue;
   p.x=nx;p.z=nz;
  }
 }
 const q=s.buddy,tx=p.x-Math.sin(s.face)*1.65-.9,tz=p.z+Math.cos(s.face)*1.65;
 const k=Math.min(1,dt*5);
 if(training){
  const fx=(walkable(tx,tz,true)?tx:p.x),fz=(walkable(tx,tz,true)?tz:p.z);
  const qx=q.x+(fx-q.x)*k,qz=q.z+(fz-q.z)*k;
  if(walkable(qx,q.z,true))q.x=qx;
  if(walkable(q.x,qz,true))q.z=qz;
  const floor=practiceFloor(q.x,q.z);
  q.y=floor+Math.max(0,(p.y??0)-practiceFloor(p.x,p.z))*.56;
 }else{q.x+=(tx-q.x)*k;q.z+=(tz-q.z)*k;}
 if(training){
  let newShard=false;
  TRAINING.forEach((a,i)=>{if(distance(a,p)<1.55&&!s.train.has(i)){s.train.add(i);newShard=true;}});
  if(s.train.size===LIGHT_TOTAL&&s.mode==='training'){s.mode='trained';return '3つの修行の光を 集めたよ！';}
  return newShard?'修行の光を あつめた！':'';
 }
 let note='';
 if(!s.staff&&distance(STAFF,p)<1.55){s.staff=true;note='ひかりのつえを ひろった！';}
 for(const [i,a] of JELLIES.entries())if(!s.used.has(i)&&s.hp<3&&distance(a,p)<1.45){s.used.add(i);s.hp++;note='みかんゼリーで 体力が回復！';}
 for(const [i,m] of s.monsters.entries()){
  if(m.stun>0)m.stun=Math.max(0,m.stun-dt);
  else{
   m.x=m.home+Math.sin(s.t*(.8+i*.15)+i*2)*3.7;
   if(s.mode==='explore'&&s.inv===0&&distance(m,p)<1.35){s.hp=Math.max(1,s.hp-1);s.inv=1.25;note='モンスターに ぶつかった！';}
  }
 }
 if(s.mode==='explore'&&s.friend&&p.z<=BOSS_ENTRY){s.mode='battle';return '魔王の間に入った。鬼まいしーが あらわれた！';}
 if(!isCombat(s))return note;
 s.battle+=dt;
 const fire=fireState(s);
 if(fire){
  if(fire.wave!==s.wave){
   s.wave=fire.wave;s.fireYaw=Math.atan2(p.x-BOSS.x,p.z-BOSS.z);
   note=s.powered?'魔王の炎が くるよ！':fire.wide?'逃げきれない！ 魔王が 大きく息をすった！':'魔王が 息をすった！ 赤い床から はなれよう。';
  }
  const aim=Math.atan2(p.x-BOSS.x,p.z-BOSS.z)-s.fireYaw;
  const caught=fire.wide||Math.abs(Math.atan2(Math.sin(aim),Math.cos(aim)))<.34;
  if(fire.live&&caught&&s.shieldWave!==fire.wave){
   if(s.powered){
    s.shield=1.8;s.shieldWave=fire.wave;
    note='ふたりの ひかりが 炎を はね返した！';
   }else if(s.friend){
    s.shield=1.8;s.shieldWave=fire.wave;
    note='みかんバリアが 炎を ふせいだ！';
   }else if(!fire.wide&&s.inv===0){
    s.shieldWave=fire.wave;s.hp=Math.max(1,s.hp-1);s.inv=1.85;note='炎に あたった！';
   }
  }
  // The final blast forces a retreat even if the barrier protects the party.
  if(!s.powered&&fire.wide&&fire.live&&fire.phase>=2.6){s.mode='defeat';return resolveLine;}
 }
 return note;
}
