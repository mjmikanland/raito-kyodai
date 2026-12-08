import {MUSIC,SE} from './patrol-audio-catalog.mjs?v=113';
const root=new URL('./patrol-audio/',import.meta.url);
const PREF='patrol-sound-v1';
const b={music:.55,fx:.8};let ctx,mix,musicBus,fxBus,opened=false,suspended=false,track='',serial=0,current,ambient='',rainNode,ambSerial=0,oldest=0,fxStamp=0;
const buffers=new Map(),active=new Set(),recent=new Map();
let mutedOpening=false,openingUsed=false;
let observer, pickScene,duck=1,interrupted=false;
const traces=[];
const report=(kind,id)=>{if(globalThis.document&&new URLSearchParams(location.search).get('playtest')==='1'){traces.push({kind,id});if(traces.length>80)traces.shift();document.documentElement.dataset.audioLast=kind+':'+id;document.documentElement.dataset.audioTotal=String(++oldest);}};
function gain(to,value){const g=ctx.createGain();g.gain.value=value;g.connect(to);return g;}
function level(name,value){return value*(name==='music'?.48:.7);}
function waitBuffer(id,url){
 if(buffers.has(id))return buffers.get(id);
 const p=fetch(new URL(url,root)).then(r=>{if(!r.ok)throw Error('audio '+r.status);return r.arrayBuffer()}).then(x=>ctx.decodeAudioData(x)).catch(e=>{buffers.delete(id);throw e;});
 buffers.set(id,p);return p;
}
function renderLevels(){
 if(ctx)for(const [k,g] of [['music',musicBus],['fx',fxBus]])g.gain.setTargetAtTime(level(k,b[k])*(k==='music'?duck:1),ctx.currentTime,.035);
 for(const x of document.querySelectorAll('[data-patrol-volume]')){const n=Math.round(b[x.dataset.patrolVolume]*100);x.value=String(n);x.parentElement.querySelector('output').textContent=n+'%';}
}
function stopMusic(fade=.28){
 const last=current;current=null;if(!last||last.ended)return;
 const t=ctx.currentTime;
 last.g.gain.cancelScheduledValues(t);last.g.gain.setTargetAtTime(0,t,fade/4);
 try{last.s.stop(t+fade);}catch{}
}
async function makeTrack(id,token){
 const info=MUSIC[id];
 if(!info||!opened||suspended||!b.music)return;
 const [file,loop]=info;if(id==='opening'&&mutedOpening)return;
 let buf;
 try{buf=await waitBuffer('bg:'+id,file);}
 catch{if(token!==serial)return;try{buf=await waitBuffer('bgmp:'+id,file.replace('BGM/','fallback/').replace(/\.ogg$/,'.mp3'))}catch{return;}}
 if(token!==serial||track!==id||!opened||suspended||!b.music||id==='opening'&&mutedOpening)return;
 const s=ctx.createBufferSource(),g=gain(musicBus,0);s.buffer=buf;s.loop=loop;s.connect(g);
 stopMusic();current={s,g,id,ended:false};
 const own=current;s.onended=()=>{own.ended=true;s.disconnect();g.disconnect();if(id==='opening'&&current===own)paintOpeningMusic(false);};
 g.gain.setTargetAtTime(1,ctx.currentTime,.12);s.start();if(id==='opening'){openingUsed=true;paintOpeningMusic(true);}report('bgm',id);
 for(const key of buffers.keys())if((key.startsWith('bg:')||key.startsWith('bgmp:'))&&!key.endsWith(':'+id))buffers.delete(key);
}
export function music(id){
 if(id===track)return;track=id;const token=++serial;
 if(!id)stopMusic();
 else if(opened)makeTrack(id,token);
}
export function refreshAudio(){if(pickScene)music(pickScene());}
export function unlockAudio(){
 if(suspended)return;
 if(!ctx){
  const C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!C)return;
  try{ctx=new C();mix=ctx.createDynamicsCompressor();mix.threshold.value=-9;mix.ratio.value=5;mix.connect(ctx.destination);musicBus=gain(mix,level('music',b.music));fxBus=gain(mix,level('fx',b.fx));}
  catch{return;}
 }
 if(ctx.state!=='running')ctx.resume().catch(()=>{});
 if(opened)return;opened=true;
 if(track)makeTrack(track,++serial);
 if(ambient)startAmbient(ambient,++ambSerial);
 for(const id of ['button','switch_on','bulb_on','door_open','task_clear','fish_cast','fish_bite','fish_catch','fish_flip','breaker_on','town_restore','reunion_happy'])
  waitBuffer('se:'+id,SE[id]).catch(()=>{});
}
const lastClick=()=>globalThis.performance?.now?.()??Date.now();
export function playSE(id,{volume=1,valid,maxDelay=420}={}){
 const path=SE[id];if(!path||suspended||!opened||!b.fx)return false;
 const now=lastClick();if(now-(recent.get(id)??-Infinity)<(id==='button'?45:65))return false;
 recent.set(id,now);fxStamp++;
 if(buffers.size>63){const drop=[...buffers.keys()].find(k=>k.startsWith('se:')&&k!=='se:'+id);if(drop)buffers.delete(drop);}
 waitBuffer('se:'+id,path).then(buf=>{
  if(suspended||!b.fx||lastClick()-now>maxDelay||valid&&!valid())return;
  if(active.size>=12)return;
  const s=ctx.createBufferSource(),g=gain(fxBus,volume);s.buffer=buf;s.connect(g);active.add(s);s.onended=()=>{active.delete(s);s.disconnect();g.disconnect();};s.start();report('se',id);
 }).catch(()=>{});
 return true;
}
async function startAmbient(id,token){
 if(!opened||suspended||!b.fx||!SE[id])return;
 try{
  const buf=await waitBuffer('se:'+id,SE[id]);if(token!==ambSerial||id!==ambient||suspended||!b.fx)return;
  const s=ctx.createBufferSource(),g=gain(fxBus,.045);s.buffer=buf;s.connect(g);s.loop=true;s.start();g.gain.setTargetAtTime(.28,ctx.currentTime,.18);rainNode={s,g};s.onended=()=>{s.disconnect();g.disconnect();};report('ambience',id);
 }catch{}
}
function endAmbient(){
 if(!rainNode)return;const {s,g}=rainNode;rainNode=null;
 g.gain.setTargetAtTime(0,ctx.currentTime,.045);try{s.stop(ctx.currentTime+.23)}catch{}
}
export function ambience(id=''){
 if(ambient===id)return;ambient=id;const token=++ambSerial;endAmbient();if(id)startAmbient(id,token);
}
const defaults={start:'confirm',clear:'task_clear',miss:'denied',collect:'pickup',hit:'switch_on',drum:'oni_drum',thunder:'thunder_far'};
export const cue=(kind,options)=>playSE(defaults[kind]??kind,options);
export const fxVolume=()=>b.fx;
function paintOpeningMusic(playing){
 const t=document.getElementById('openingMusic');if(!t)return;
 t.setAttribute('aria-pressed',String(playing));t.textContent=playing?'♫ 音楽を とめる':openingUsed?'♫ もういちど きく':'♫ 音楽を きく';
}
export function duckMusic(on){duck=on?.24:1;renderLevels();}
export function initPatrolAudio({scene,test=false}){
 pickScene=scene;
 if(!test){try{const saved=JSON.parse(localStorage.getItem(PREF));for(const k of Object.keys(b))if(Number.isFinite(saved?.[k]))b[k]=Math.min(1,Math.max(0,saved[k]));}catch{}}
 for(const x of document.querySelectorAll('[data-patrol-volume]')){
  const k=x.dataset.patrolVolume;
  x.addEventListener('input',()=>{
   const was=b[k];b[k]=Number(x.value)/100;renderLevels();
   if(k==='music'){if(!b.music){++serial;stopMusic()}else if(!was&&track)makeTrack(track,++serial);}
   if(k==='fx'){if(!b.fx){++ambSerial;endAmbient();}else if(!was&&ambient)startAmbient(ambient,++ambSerial);}
   if(!test){try{localStorage.setItem(PREF,JSON.stringify(b));}catch{}}
  });
 }
 renderLevels();
 const titleButton=document.getElementById('openingMusic');
 titleButton?.addEventListener('click',()=>{
  if(track!=='opening')return;unlockAudio();
  if(current?.id==='opening'&&!current.ended){mutedOpening=true;++serial;stopMusic();paintOpeningMusic(false);return;}
  if(!b.music){b.music=.55;renderLevels();if(!test){try{localStorage.setItem(PREF,JSON.stringify(b));}catch{}}}
  mutedOpening=false;makeTrack('opening',++serial);
 });
 const wake=e=>{if(e.isTrusted&&!e.repeat&&!e.target.closest?.('#openingMusic'))unlockAudio();};
 document.addEventListener('pointerdown',wake,true);document.addEventListener('keydown',wake,true);
 document.addEventListener('click',e=>{
  const button=e.target.closest?.('button, [role=button], a[href], summary');if(!e.isTrusted)return;
  if(button?.id==='openingMusic')return;
  unlockAudio();if(!button||button.disabled||button.matches('[data-sound-own]'))return;
  const seq=fxStamp;queueMicrotask(()=>{
   if(seq!==fxStamp)return;
   const id=button.id;
   playSE(/close|back/i.test(id)?'back':/book|collection(?:Crane|Gacha|Fish)/i.test(id)?'album_open':id==='map'?'map_open':/menu/i.test(id)?'menu_open':'button',{volume:.64});
  });
 },true);
 observer=new MutationObserver(refreshAudio);
 for(const el of document.querySelectorAll('dialog, #homeToastGame, #homeCooking')){
  observer.observe(el,{attributes:true,attributeFilter:['open','data-act','data-room','data-mode','data-battle-mode','data-audio-view','data-step','data-sound-phase','hidden']});
 }
 document.addEventListener('visibilitychange',()=>{
  suspended=document.hidden;
  if(suspended){interrupted=!current||current.id!==track;++serial;++ambSerial;endAmbient();for(const s of active){try{s.stop()}catch{}};if(ctx?.state==='running')ctx.suspend().catch(()=>{});}
  else if(opened){ctx.resume().catch(()=>{});if(track&&(interrupted||(!current||current.ended)&&MUSIC[track]?.[1]))makeTrack(track,++serial);if(ambient)startAmbient(ambient,++ambSerial);}
 });
 globalThis.patrolCraneAudio=id=>{unlockAudio();if(document.getElementById('craneRoom')?.open)playSE(id,{valid:()=>document.getElementById('craneRoom')?.open});};
 if(test)globalThis.patrolAudioTrace=()=>traces.slice();
 refreshAudio();
 renderLevels();
}
