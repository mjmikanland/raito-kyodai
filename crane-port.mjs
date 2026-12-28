export function bindCranePort(dialog,testRun=false){
 const host=dialog.querySelector('#craneHost'),close=dialog.querySelector('#craneClose');
 let view=null, generation=0;
 function cleanup(){generation++;view?.dispose();view=null;host.replaceChildren();}
 function add(parent,tag,text,cls){
  const e=document.createElement(tag);
  if(text)e.textContent=text;if(cls)e.className=cls;
  if(tag==='button')e.type='button';
  parent.append(e);return e;
 }
 function play(){
  if(!dialog.open || host.querySelector('iframe'))return;
  cleanup();
  const back=add(host,'button','ゲームセンターへ もどる','arcadeRoomBack');
  back.onclick=()=>showRoom(true);
  const frame=document.createElement('iframe');
  frame.title='カクカクキャッチャー3D';
  frame.src='./kakukaku-arcade/index.html?v=112'+(testRun?'&playtest=1':'');
  host.append(frame);back.focus({preventScroll:true});
 }
 function showRoom(focus=false){
  cleanup();const token=generation;
  const room=add(host,'div',null,'arcadeRoom3D');
  const stage=add(room,'div',null,'arcadeRoomStage');
  const hint=add(stage,'p','3Dの店内を じゅんび中…','arcadeRoomFallback');
  const panel=add(room,'div',null,'arcadeRoomPanel');
  const description=add(panel,'div',null,'arcadeRoomCopy');
  add(description,'strong','カクカクキャッチャー');
  const guide=add(description,'span','スワイプ・ドラッグで 店内を みわたす');
  const buttons=add(panel,'div',null,'arcadeRoomActions');
  const reset=add(buttons,'button','視点を もどす','arcadeRoomReset');
  reset.hidden=true;reset.onclick=()=>view?.reset();
  const go=add(buttons,'button','クレーンで あそぶ','arcadeRoomPlay');
  go.onclick=play;
  if(focus)go.focus({preventScroll:true});
  import('./arcade-room-3d.mjs?v=126').then(({mountArcadeRoom})=>{
   if(token!==generation || !dialog.open)return;
   view=mountArcadeRoom(stage,play);
   reset.hidden=false;
  }).catch(()=>{
   if(token!==generation)return;
   hint.textContent='この端末では 3Dの店内を 表示できません。';
   guide.textContent='下のボタンから クレーンで あそべるよ。';
  });
 }
 close.onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{if(!dialog.open)cleanup();});
 return ()=>{
  if(dialog.open)return;
  dialog.showModal();showRoom();close.focus({preventScroll:true});
 };
}
