import {showKissBeam} from './kiss-hearts.mjs?v=117';
import {visitorCard} from './visitor-visual.mjs?v=63';
const food={
 croissant:['クロワッサン','<path d="M10 48q3-18 15-22 7-11 18-10 11-1 17 10 13 4 16 22l-5 12-11-10q-17-16-34 0L15 60z" fill="#ebad63"/><path d="M26 26q-3 9 1 24m8-31q-3 12 0 22m15-22q4 12 0 22m11-15q3 9-1 24" fill="none" stroke="#b87443"/><path d="M36 25q7-4 13 0" fill="none" stroke="#fff2b9"/>'],
 cream:['クリームパン','<path d="M10 51q0-9 9-13 3-11 13-12 6-9 16-5 13 0 14 11 12 2 12 15 0 12-12 13H23q-11-1-13-9Z" fill="#edbc74"/><path d="M39 31q6 8 2 16m10-15q6 7 3 14M30 34l-4 11" stroke="#b87941" fill="none"/><path d="m17 51 49 1" stroke="#ffe3a1" fill="none"/>'],
 rice:['おにぎり','<path d="M42 12q4 0 9 8l22 32q7 13-8 16H23q-17-1-10-16l22-32q4-8 7-8Z" fill="#fff3d2"/><path d="M30 43h25v25H30z" fill="#355b4b"/><path d="m24 37 4-6m21-7 5 6m8 17 2 5" stroke="#d6baa4" fill="none"/>'],
 tea:['おちゃ','<rect x="29" y="20" width="26" height="49" rx="8" fill="#a6b771"/><path d="M36 12h12v8H36z" fill="#588268"/><path d="M29 38h26v16H29z" fill="#f7e5bd"/><path d="M39 51q-5-8 9-10 0 8-9 10Z" fill="#82a667"/>'],
 bread:['メロンパン','<path d="M12 53q1-34 30-35 31 0 31 35-7 14-31 14T12 53Z" fill="#f5cc79"/><path d="m23 29 37 29M36 20l31 25M17 43l28 22m17-35L28 61m20-41L18 52m53-8L48 66" stroke="#bd853f" fill="none"/>'],
 burger:['ハンバーガー','<path d="M12 36q4-22 30-22 26 0 31 22z" fill="#eea860"/><path d="M12 40q9 10 17 0 8 10 15 0 8 10 15 0 7 9 14 0" fill="none" stroke="#74a96d" stroke-width="5"/><path d="M12 47h61v7H12z" fill="#805040"/><path d="M12 56h61q0 12-12 12H24q-12 0-12-12Z" fill="#f1b565"/><path d="m33 22 2 3m9-5 3 4m9 1 2 3" stroke="#fff1be" fill="none"/>'],
 fries:['ポテト','<path d="m27 52-7-34 7-2 9 36m1 0-2-41 7-1 2 41m2 1 4-37 7 1-3 37m3 0 8-30 6 2-6 31" fill="#f4c561"/><path d="M19 38q23 10 46 0l-8 29H28Z" fill="#cc795f"/><circle cx="42" cy="54" r="4" fill="#ffe18c"/>'],
 shake:['シェイク','<path d="M23 31h38l-7 37H31Z" fill="#e9b9b1"/><path d="M21 31q12-25 43 0Z" fill="#fff0cf"/><path d="m44 25 5-18 9-3" stroke="#a96976" fill="none" stroke-width="3"/><path d="M29 47h26" stroke="#fff0cf" stroke-width="6"/>']
};
export const breadName=key=>food[key]?.[0]??'パン';
const panel='<svg viewBox="0 0 160 108" aria-hidden="true"><path d="M39 95h92l-14-10H54z" fill="#65868b"/><g transform="translate(19 8) skewX(-13)"><rect width="108" height="76" rx="5" fill="#345a83" stroke="#e9ecd2" stroke-width="6"/><path d="M27 0v76M54 0v76M81 0v76M0 25h108M0 50h108" stroke="#a9cddd" stroke-width="2"/><path d="M19 0l29 76M27 0l29 76" stroke="#b5dbe0" opacity=".46" stroke-width="3"/></g></svg>';
export function bindCentralShop(dialog,{phase,take,install,visiting=()=>[],sheltered=()=>false,treat,onBuy=()=>{},onKiss=()=>{}}){
 const $=id=>dialog.querySelector('#'+id), title=$('centralTitle'),tag=$('centralTag'),body=$('centralBody'), act=$('centralAction'),output=$('centralNote');
 let mode='',demo='day',selectedFood='',gifted=false;
 function speak(text){output.textContent=text;}
 function roof(){
  const ready=phase()==='done';
  body.innerHTML='<div class="solar-roof'+(ready?' installed':'')+'"><div class="sunball"></div><div class="roof-outline"></div><div class="roof-panel">'+panel+'</div><div class="roof-wall"><span>コンビニ</span></div></div>';
  act.hidden=ready;act.textContent='屋根に パネルを おく';
  if(ready){
   const row=document.createElement('div');row.className='solar-demo';
   row.innerHTML='<div class="solar-flow" aria-hidden="true"><span>☀</span><i></i><span class="solar-cell">＋</span><i></i><span class="solar-bulb">●</span></div><div class="solar-switch"><button type="button" data-light="day" aria-pressed="true">ひる</button><button type="button" data-light="night" aria-pressed="false">よる</button></div>';
   body.append(row);
   for(const b of row.querySelectorAll('button'))b.onclick=()=>{
    demo=b.dataset.light;row.classList.toggle('dark',demo==='night');
    for(const c of row.querySelectorAll('button'))c.setAttribute('aria-pressed',String(c===b));
    speak(demo==='day'?'ひるは 太陽の光で、でんきを ためるよ。':'よるは ためておいた でんきで、あかりが つくよ。');
   };
  }
 }
 function bakeryNote(){
  const owned=treat.bread;
  if(owned){
   const where=visiting().some(p=>p.key==='ai')?'あいちゃんに はなしかけよう。':sheltered()?'あめが やんだら、あいちゃんを さがそう。':'そとで あいちゃんを みつけて はなしかけよう。';
   speak(breadName(owned)+'を もっているよ。 '+where);
  }else if(selectedFood)speak(breadName(selectedFood)+'を えらんだよ。「パンを かう」を おしてね。');
  else speak('いらっしゃい！ すきな パンを えらんでね。');
 }
 function renderGuests(){
   body.querySelector('.bakery-visitors')?.remove();
   const guests=visiting();
   if(guests.length){
    const row=document.createElement('div');row.className='bakery-visitors';row.setAttribute('aria-label','パンやさんの おきゃくさん');
    row.innerHTML=guests.map(person=>'<button type="button" data-guest="'+person.key+'"><i aria-hidden="true" style="background-image:url('+visitorCard(person.key)+')"></i><span>'+person.name+(person.key==='ai'?'に はなす':'')+'</span></button>').join('');
    for(const b of row.querySelectorAll('button'))b.onclick=()=>{
     if(gifted)return;
     const gift=treat.offerTo(b.dataset.guest);
     if(gift){
      gifted=true;act.hidden=true;onKiss(dialog);
      for(const button of body.querySelectorAll('button'))button.disabled=true;
      const effect=document.createElement('div');effect.className='bakery-effect';showKissBeam(effect);row.after(effect);
      speak('あいちゃん：'+breadName(gift)+' ありがとう！');$('centralClose').focus();return;
     }
     speak(b.dataset.guest==='ai'?'あいちゃん：やきたての パン、いい におい！':'くらり：どの パンに しようかな。');
    };
    body.append(row);
   }
   bakeryNote();
 }
 function open(value){
  mode=value;act.hidden=true;demo='day';selectedFood='';gifted=false;body.className='';
  if(value==='electric'){
   title.textContent='でんきやさん';tag.textContent='ちゅうおうどおり';
   body.innerHTML='<div class="solar-display">'+panel+'<b>ソーラーパネル</b></div>';
   act.textContent='ソーラーパネルを うけとる';act.hidden=phase()!=='pickup';
   speak(phase()==='pickup'?'コンビニの 屋根まで はこんでね。':phase()==='wait'?'この パネルは、太陽の 光で でんきを つくるよ。':phase()==='carry'?'パネルは もっているよ。コンビニの 屋根へ！':'コンビニへ とどけてくれて ありがとう。');
  }else if(value==='cars'){
   title.textContent='くるまやさん';tag.textContent='ソーラーカー';
   body.innerHTML='<div class="solar-display"><svg viewBox="0 0 200 115" aria-hidden="true"><rect x="30" y="54" width="140" height="37" rx="17" fill="#dcc07b" stroke="#877468" stroke-width="3"/><path d="M55 56q12-24 28-28h61q11 10 15 28Z" fill="#72919b" stroke="#687779" stroke-width="4"/><path d="m82 28 8-9h54l8 9Z" fill="#355776" stroke="#9ac1d5" stroke-width="3"/><path d="M104 19v9m16-9v9m12-9v9" stroke="#9bc1d1" stroke-width="2"/><circle cx="63" cy="92" r="15" fill="#53616a"/><circle cx="145" cy="92" r="15" fill="#53616a"/><circle cx="63" cy="92" r="6" fill="#fff1c8"/><circle cx="145" cy="92" r="6" fill="#fff1c8"/></svg><b>ソーラーカー</b></div>';
   speak('おみせの まえに とまっているよ。ちかづいて「のる」で ドライブ！');
  }else if(value==='roof'){
   title.textContent='コンビニの 屋根';tag.textContent='おひさまミッション';roof();
   speak(phase()==='done'?'ひる・よるを きりかえて みよう。':'おひさまが あたる 屋根に、パネルを おこう。');
  }else{
   const bakery=value==='bakery';
   title.textContent=value==='burger'?'バーガーショップ':bakery?'パンやさん':'コンビニ';tag.textContent='ちゅうおうどおり';
   const menu=value==='burger'?['burger','fries','shake']:bakery?['croissant','bread','cream']:['rice','tea','bread'];
   body.className='shop-shelf';
   body.innerHTML=menu.map(key=>{const [name,art]=food[key];return '<button type="button" data-food="'+key+'"><svg viewBox="0 0 84 78" aria-hidden="true" stroke="#856454" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+art+'</svg><span>'+name+'</span></button>';}).join('');
   for(const b of body.querySelectorAll('button'))b.onclick=()=>{
    if(gifted||bakery&&treat.bread)return;
    selectedFood=b.dataset.food;
    for(const tile of body.querySelectorAll('[data-food]'))tile.setAttribute('aria-pressed',String(tile===b));
    if(bakery){act.textContent='パンを かう';act.hidden=false;bakeryNote();}
    else speak(food[selectedFood][0]+'を みつけたよ。');
   };
   if(bakery){if(treat.bread)for(const tile of body.querySelectorAll('[data-food]'))tile.disabled=true;renderGuests();}
   else speak('いらっしゃい！ なにが ならんでいるかな？');
  }
  dialog.showModal();
  (act.hidden?$('centralClose'):act).focus({preventScroll:true});
 }
 act.onclick=()=>{
  if(mode==='bakery'&&!gifted&&treat.buy(selectedFood)){
   onBuy();act.hidden=true;for(const tile of body.querySelectorAll('[data-food]'))tile.disabled=true;
   bakeryNote();(body.querySelector('[data-guest="ai"]')??$('centralClose')).focus();return;
  }
  if(mode==='electric'&&phase()==='pickup'&&take()){act.hidden=true;speak('パネルを うけとった！ ななめむかいの コンビニへ。');$('centralClose').focus();}
  if(mode==='roof'&&phase()==='carry'&&install()){roof();speak('パネルを おいたよ！ ひる・よるで でんきの ながれを みてみよう。');$('centralClose').focus();}
 };
 $('centralClose').onclick=()=>dialog.close();
 return {open,syncVisitors(){if(dialog.open&&mode==='bakery'&&!gifted){renderGuests();}}};
}
