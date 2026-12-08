export const SUBSTATION_JOB=2;
export const handoffLine='ぼくがあっちをおすね';
export const otherSibling=id=>id===0?1:0;
export function bindPatrolEnding(dialog,ping,calm,onNext){
 const $=id=>dialog.querySelector('#'+id);
 let timer=0;
 function earth(){
  clearTimeout(timer);dialog.dataset.act='space';$('ufoNext').hidden=false;
  $('ufoTitle').textContent='停電パトロール クリア！';
  $('ufoStory').textContent='宇宙から見た地球は\n明るくかがやいていた';
  $('ufoNext').focus();ping('ufo_launch');
 }
 $('ufoNext').onclick=()=>{dialog.close();onNext();};
 dialog.addEventListener('cancel',e=>{if(dialog.dataset.act!=='space'){e.preventDefault();earth();}});
 dialog.addEventListener('close',()=>clearTimeout(timer));
 return hasMikan=>{
  clearTimeout(timer);
  $('ufoMikan').hidden=!hasMikan;
  dialog.dataset.act='town';$('ufoTitle').textContent='あれ？ そらから なにか きたよ！';
  $('ufoStory').textContent='ふわっ！ ふたりが UFOに すいこまれていく！';
  $('ufoNext').hidden=true;
  dialog.showModal();ping('ufo_arrive');$('ufoTitle').focus();
  timer=setTimeout(earth,calm?3200:7600);
 };
}
