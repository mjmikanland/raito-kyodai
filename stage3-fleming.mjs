import {cue} from './patrol-audio.mjs?v=113';
import {cameraModel,judgeFleming,holdPose} from './fleming-camera.mjs?v=92';
export const challenges=[
 {kind:'motor',field:1,given:1},
 {kind:'motor',field:-1,given:1},
 {kind:'generator',field:1,given:1},
 {kind:'generator',field:1,given:-1}
];
export const flemingAnswer=({kind,field,given})=>kind==='motor'?field*given:-field*given;
const hands=[
 {side:'Left',name:'左手',lesson:'モーター'},
 {side:'Right',name:'右手',lesson:'発電機'}
];
const strings={
 left:'ひだり手をうつして、お手本をまねしよう。',
 right:'みぎ手をうつして、お手本をまねしよう。',
 missing:'手を ひとつ、画面の まんなかに うつそう。',
 hand:'いまは お手本と おなじ 手を うつそう。',
 shape:'中指を 手のひらから 手前へ。３本を べつべつの 方向に。',
 match:'その形のまま、ちょっとだけ キープ！',
 skip:'うまく読めないようだね'
};
const links=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[0,9],[9,10],[10,11],[11,12],[0,13],[13,14],[14,15],[15,16],[0,17],[17,18],[18,19],[19,20],[5,9],[9,13],[13,17]];
const requestCamera=()=>{
 const canvas=document.createElement('canvas'),gl=canvas.getContext('webgl2')||canvas.getContext('webgl');
 if(!gl||!navigator.mediaDevices?.getUserMedia)throw new Error('Camera inference unavailable');
 gl.getExtension('WEBGL_lose_context')?.loseContext();
 return navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'user'},width:{ideal:480},height:{ideal:360}}});
};
export function bindFleming(root,complete,{load=cameraModel,openCamera=requestCamera}={}){
 const $=id=>root.querySelector('#'+id),v=$('flemingVideo'),canvas=$('flemingPoints'),ctx=canvas.getContext('2d');
 const status=$('flemingResult'),start=$('flemingStart'),skip=$('flemingSkip'),empty=$('flemingCameraEmpty'),meter=$('flemingHold'),demo=$('flemingScene');
 let step=0,stream=null,frame=0,timer=0,turn=0,phase='idle',hold={since:null,at:0},lastFrame=-1,streak=0;
 const say=t=>{if(status.textContent!==t)status.textContent=t;};
 function stopFeed(){
  turn++;cancelAnimationFrame(frame);frame=0;clearTimeout(timer);timer=0;
  stream?.getTracks().forEach(t=>t.stop());stream=null;v.pause();v.srcObject=null;v.hidden=true;canvas.hidden=true;empty.hidden=false;
 }
 function showHand(){
  const h=hands[step];root.dataset.hand=h.side;root.dataset.kind=h.side==='Left'?'motor':'generator';
  $('flemingHand').textContent=h.name+'の法則：'+h.lesson;
  $('flemingSide').textContent=h.name;
  $('flemingRound').textContent=(step+1)+' / 2';
  demo.hidden=true;demo.dataset.action='';demo.dataset.flow='';
 }
 function clearHold(){hold={since:null,at:0};meter.value=0;lastFrame=-1;streak=0;}
 function reset(){
  stopFeed();phase='idle';step=0;root.dataset.demo='false';showHand();clearHold();
  empty.textContent='カメラは オフ';start.hidden=false;start.disabled=false;start.textContent='カメラで あそぶ';
  skip.hidden=false;say('まずは 左手。つぎに 右手で やってみよう。');
 }
 function showEffect(){
  const motor=step===0;demo.hidden=false;demo.dataset.field=motor?'1':'-1';
  $('flemingN').textContent=motor?'N':'S';$('flemingS').textContent=motor?'S':'N';
  $('flemingField').textContent=motor?'磁界 →':'← 磁界';
  $('flemingGiven').textContent=motor?'電流 ⊙ 手前':'導線の動き ↑';
  $('flemingCoil').textContent=motor?'⊙':'↑';
  $('flemingOutcome').textContent=motor?'親指の向きに 動いた！':'中指の向きに 電流が流れて 点灯！';
  demo.dataset.action='';demo.dataset.flow='';const token=turn;
  requestAnimationFrame(()=>{if(token!==turn)return;demo.dataset.action='1';demo.dataset.flow=motor?'':'1';});
 }
 function win(fallback=false){
  cue(fallback?'fleming_demo':'fleming_lock');stopFeed();phase='won';root.dataset.demo=fallback?'true':'false';meter.value=1;
  empty.textContent='カメラは オフ';start.hidden=true;skip.hidden=true;
  say(fallback?'うまく読めないようだね。お手本を見て クリア！':'左右の手が そろったよ。クリア！');showEffect();complete();
 }
 function draw(result){
  if(!ctx)return;
  const p=result?.landmarks?.[0],w=canvas.width,h=canvas.height;
  ctx.clearRect(0,0,w,h);if(!p)return;
  ctx.beginPath();ctx.lineWidth=3;ctx.strokeStyle='#def9dd';
  for(const [a,b] of links){ctx.moveTo(p[a].x*w,p[a].y*h);ctx.lineTo(p[b].x*w,p[b].y*h);}ctx.stroke();
  for(const [i,c] of [[4,'#ffce73'],[8,'#7ce6cf'],[12,'#c8a3fc']]){ctx.fillStyle=c;ctx.beginPath();ctx.arc(p[i].x*w,p[i].y*h,6,0,Math.PI*2);ctx.fill();}
 }
 function loop(model,token,now){
  if(token!==turn||phase!=='live')return;
  if(now-lastFrame>=75&&v.readyState>=2){
   lastFrame=now;
   try{
    if(v.videoWidth&&v.videoHeight&&(canvas.width!==v.videoWidth||canvas.height!==v.videoHeight)){canvas.width=v.videoWidth;canvas.height=v.videoHeight;}
    const result=model.detectForVideo(v,now),state=judgeFleming(result,hands[step].side);
    draw(result);hold=holdPose(hold,state,now);meter.value=hold.progress;streak=state==='match'?streak+1:0;
    say(strings[state]);
    if(hold.progress===1&&streak>=4){
     if(step===1){win();return;}
     phase='between';cue('fleming_lock');showEffect();say('左手 ぴったり！ つぎは 右手。');
     timer=setTimeout(()=>{if(token!==turn)return;step=1;cue('fleming_next');showHand();clearHold();phase='live';say(strings.right);frame=requestAnimationFrame(t=>loop(model,token,t));},1750);
     return;
    }
   }catch{failed(token);return;}
  }
  frame=requestAnimationFrame(t=>loop(model,token,t));
 }
 function failed(token){
  if(token!==turn)return;
  stopFeed();phase='idle';clearHold();empty.textContent='カメラは オフ';
  start.hidden=false;start.disabled=false;start.textContent='もういちど';
  say('カメラを使えないようだね。「読み取りできない」で お手本を見られるよ。');
 }
 start.onclick=async()=>{
  if(phase!=='idle')return;
  const token=++turn;phase='loading';start.disabled=true;clearHold();
  say('カメラの使用を 許可してね。');
  let loadTimeout;
  try{
   const media=await openCamera();
   if(token!==turn){media.getTracks().forEach(t=>t.stop());return;}
   stream=media;v.srcObject=stream;
   stream.getVideoTracks()[0]?.addEventListener('ended',()=>failed(token),{once:true});
   say('手を読み取る 準備をしているよ。');
   const model=await Promise.race([load(),new Promise((_,reject)=>{loadTimeout=setTimeout(()=>reject(new Error('Model timeout')),14000);})]);
   if(token!==turn)return;
   await v.play();if(token!==turn)return;
   empty.hidden=true;v.hidden=false;canvas.hidden=false;start.hidden=true;start.disabled=false;
   phase='live';say(step===0?strings.left:strings.right);
   frame=requestAnimationFrame(t=>loop(model,token,t));
  }catch{failed(token);}finally{clearTimeout(loadTimeout);}
 };
 skip.onclick=()=>{
  if(phase==='demo'||phase==='won')return;
  stopFeed();const token=turn;phase='demo';clearHold();empty.textContent='お手本を みよう';
  root.dataset.demo='true';start.hidden=true;skip.hidden=true;say(strings.skip);showEffect();
  if(step===0)timer=setTimeout(()=>{if(token!==turn)return;step=1;showHand();showEffect();timer=setTimeout(()=>{if(token===turn)win(true);},2900);},2900);
  else timer=setTimeout(()=>{if(token===turn)win(true);},2900);
 };
 function suspend(){if(!['idle','won'].includes(phase)){stopFeed();phase='idle';root.dataset.demo='false';showHand();clearHold();start.hidden=false;start.disabled=false;skip.hidden=false;empty.textContent='カメラは オフ';say('「カメラで あそぶ」で つづけよう。');}}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();});
 window.addEventListener('pagehide',stopFeed);
 return {reset,stop(){stopFeed();phase='idle';}};
}
