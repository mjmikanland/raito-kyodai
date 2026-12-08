export function bindCranePort(dialog,testRun=false){
 const host=dialog.querySelector('#craneHost'),close=dialog.querySelector('#craneClose');
 close.onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{if(!dialog.open)host.replaceChildren();});
 return ()=>{
  const frame=document.createElement('iframe');
  frame.title='カクカクキャッチャー3D';
  frame.src='./kakukaku-arcade/index.html?v=112'+(testRun?'&playtest=1':'');
  host.replaceChildren(frame);
  dialog.showModal();close.focus({preventScroll:true});
 };
}
