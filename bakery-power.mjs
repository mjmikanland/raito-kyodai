import {JOBS,activate} from './patrol-jobs.mjs?v=101';
export const BAKERY_JOB=3;
export const BAKERY_DOOR=Object.freeze({x:5.65,z:-63,reach:3.15,name:'パン屋の 入り口'});
export const BREAD_THANKS='らいとさん\nれふとさん\nありがとう！';
export const outdoorJobPoints=(job,points)=>job?.i===BAKERY_JOB?[]:points;
export const bakeryTrial=(search='')=>{const q=new URLSearchParams(search);return q.get('playtest')==='1'&&q.get('scenario')==='bakery';};
export function bakerySwitch(job,id,t){
 if(job?.i!==BAKERY_JOB)return 'none';
 const point=JOBS[BAKERY_JOB].points.find(p=>p.id===id);
 return point?activate(job,point,t):'none';
}
export function bindBakeryPower(dialog,{job,flip}){
 const $=id=>dialog.querySelector('#'+id),gift=$('bakeryBreadGift'),note=$('bakeryPowerNote'),buttons=[...dialog.querySelectorAll('[data-bakery-switch]')];
 gift.querySelector('strong').textContent=BREAD_THANKS;
 function update(){
  const state=job(),a=state?.hits.has('a'),b=state?.hits.has('b'),done=a&&b;
  dialog.dataset.shopLight=String(!!a);dialog.dataset.signLight=String(!!b);
  for(const button of buttons){
   const on=!!state?.hits.has(button.dataset.bakerySwitch);
   button.disabled=on;button.setAttribute('aria-pressed',String(on));button.querySelector('small').textContent=on?'オン':'オフ';
  }
  gift.hidden=!done;
  note.textContent=done?'やきたての おいしいパンを もらったよ！':a||b?'ピカッ！ もうひとつも つけよう。':'部屋の かべに、スイッチが ふたつ あるよ。';
  if(done)gift.querySelector('strong').focus({preventScroll:true});
 }
 for(const button of buttons)button.onclick=()=>{if(flip(button.dataset.bakerySwitch))update();};
 $('bakeryPowerClose').onclick=()=>dialog.close();
 return ()=>{update();dialog.showModal();(buttons.find(b=>!b.disabled)||$('bakeryPowerClose')).focus({preventScroll:true});};
}
