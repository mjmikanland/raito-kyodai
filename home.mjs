import {nextKitchenVisit,kitchenOptions} from './home-state.mjs?v=84';
import {bindKitchenSoup} from './kitchen-soup.mjs?v=123';
import {bindToastGame} from './toast-game.mjs?v=112';
export function bindHome(dialog,{state,toggle,ping,reunion,recruit,rainSeen,showBreaker,soupSnapshot,makeSoup,riceSnapshot=()=>({ready:false,count:0}),makeOnigiri=()=>false}){
 const $=id=>dialog.querySelector('#'+id), fridge=$('homeFridge'), breaker=$('homeBreaker'),
  microwave=$('homeMicro'), kettle=$('homeKettle'), drinks=$('homeDrinks'), status=$('homeStatus');
 const joinedScene=dialog.ownerDocument.getElementById('leftJoinedScene'), joinedNext=dialog.ownerDocument.getElementById('leftJoinedNext');
 const ricePanel=$('homeOnigiri'),riceButton=$('onigiriCook'),riceHint=$('onigiriHint');
 const kitchen=$('homeKitchen'),choices=$('homeHotChoices'),mealScene=$('homeMealScene'),mealHeading=$('homeMealTitle');
 let visit=0,open=false,job='',timer=0,model=null,loading=false,hotWater=false,meal='',lastMeal='';
 const meals={
  onigiri:['ふたりで おにぎり','らいととれふとが、畑のおこめで作ったおにぎりを食べている。','「いただきます！」 ほかほかの おにぎりを ふたりで ぱくっ。'],
  vegetable:['ふたりで やさいスープ','らいととれふとが、はたけのやさいで つくったスープを のんでいる。','「おいしい！」 はたけの やさいで つくった スープを、ふたりで いただきます。'],
  soup:['ふたりで スープ','らいととれふとが マグカップで スープを のむところ。','ふーっ。あったかい スープを ふたりで のんだよ。'],
  noodles:['ふたりで ラーメン','カップめんに おゆを そそぎ、らいととれふとが ラーメンを たべるところ。','おゆを そそいで、できあがり。ふたりで ラーメンを いただきます！']
 };
 function showMeal(kind){
  if(!dialog.open||(!hotWater&&kind!=='onigiri')||!state().power||job||meal||!meals[kind])return;
  meal=lastMeal=kind;kitchen.hidden=true;
  const [title,alt,note]=meals[kind];
  mealHeading.textContent=title;$('homeMealArtTitle').textContent=alt;$('homeMealWords').textContent=note;
  mealScene.dataset.meal=kind==='vegetable'?'soup':kind;mealScene.hidden=false;
  mealHeading.focus({preventScroll:true});ping(kind==='noodles'?'noodle_slurp':kind==='vegetable'||kind==='onigiri'?'soup_ready':'drink');
 }
 function backToKitchen(){
  if(!meal)return;
  meal='';mealScene.hidden=true;mealScene.dataset.meal='';kitchen.hidden=false;
  if(lastMeal==='onigiri'){speak('ごちそうさま！');fridge.focus({preventScroll:true});}
  else if(lastMeal==='vegetable'){speak('ごちそうさま！');$('soupStart').focus({preventScroll:true});}
  else{speak('おゆが あるよ。なにを つくる？');$(lastMeal==='soup'?'homeSoup':'homeNoodles').focus({preventScroll:true});}
 }
 function resetMeal(){
  hotWater=false;meal=lastMeal='';choices.hidden=true;kitchen.hidden=false;mealScene.hidden=true;mealScene.dataset.meal='';
 }
 function maybeLoadModel(){
  if(loading)return;loading=true;
  if(typeof window.WebGL2RenderingContext!=='function')return;
  import('./fridge-3d.mjs?v=50').then(({fridgeScene})=>{
   model=fridgeScene($('homeFridgeCanvas'),ok=>{dialog.dataset.gl=ok?'ready':'fallback';});
   model?.setOpen(open);
  }).catch(()=>{dialog.dataset.gl='fallback';});
 }
 const soup=bindKitchenSoup($('homeCooking'),{
  state:()=>({...state(),heating:!!job}),snapshot:soupSnapshot,isFridgeOpen:()=>open,showFridge:()=>{if(!open)setFridge();},beginKettle:()=>start('kettle',true),
  hasHotWater:()=>hotWater,cook:picks=>dialog.open&&makeSoup(picks),
  onMeal:()=>{showMeal('vegetable');hotWater=false;},onReset:()=>sync(),ping
 });
 const toastButton=$('openToastGame'),toastGame=bindToastGame($('homeToastGame'),{
  power:()=>state().power,ping,
  afterClose:()=>{kitchen.hidden=false;sync();toastButton.focus({preventScroll:true});}
 });
 toastButton.onclick=()=>{if(job||meal||soup.active())return;kitchen.hidden=true;toastGame.open();};
 const speak=s=>{status.textContent=s;};
 const alertPower=()=>state().supply?'ブレーカーを あげると でんきが つくよ。':'まだ まちの でんきが きえているよ。';
 function sync(){
  const {power,supply,tripped}=state(),step=reunion();
  dialog.dataset.reunion=step;
  $('homeRecruit').hidden=step!=='waiting';
  if(step==='equipped')$('homeWaitingLeft').setAttribute('hidden','');
  else $('homeWaitingLeft').removeAttribute?.('hidden');
  $('homeWaitingLeft').style.display=step==='equipped'?'none':'';

  dialog.dataset.power=power?'on':'off';
  model?.setOpen(open);
  dialog.dataset.fridge=open?'open':'closed';
  dialog.dataset.job=job;
  dialog.dataset.breaker=tripped?'off':'on';
  $('homePowerState').textContent=power?'あかりが ついているよ':supply?'ブレーカーが おちているよ':'まちが ていでんちゅう';
  fridge.textContent=open?'れいぞうこを しめる':'れいぞうこを あける';
  fridge.setAttribute('aria-expanded',String(open));
  breaker.textContent=tripped?'ブレーカーを あげる':'ブレーカーを さげる';
  breaker.setAttribute('aria-pressed',String(!tripped));
  dialog.dataset.kitchen=String(visit);
  breaker.hidden=!showBreaker();
  const unlocked=kitchenOptions(visit);
  kettle.hidden=!unlocked.kettle;microwave.hidden=!unlocked.micro;
  if(!power){hotWater=false;if(job){clearTimeout(timer);job='';dialog.dataset.job='';speak(alertPower());}}
  drinks.hidden=!open;choices.hidden=!power||!hotWater||!!job||soup.active();
  microwave.disabled=!!job||soup.active();kettle.disabled=!!job||soup.busy();
  toastButton.hidden=step!=='equipped'||(!soupSnapshot().ready&&visit<2);
  toastButton.disabled=!!job||soup.active();
  const rice=riceSnapshot();ricePanel.hidden=!rice.ready||soup.active();ricePanel.dataset.cooking=String(job==='rice');
  riceButton.disabled=!power||!rice.count||!!job||!!meal||soup.active();
  riceButton.textContent=job==='rice'?'おこめを たいているよ…':'おこめを たく';
  const riceLine=job==='rice'?'ことこと…… すいはんきで おこめを たいているよ。':!power?alertPower():rice.count?'かごの おこめ：'+rice.count+'こ。 おにぎりを ふたつ つくろう。':'また たんぼで おこめを とってこよう。';
  if(riceHint.textContent!==riceLine)riceHint.textContent=riceLine;
  toastGame.sync();soup.sync();$('soupStart').disabled=job==='rice';
 }
 function flip(){
  const {supply}=state();
  if(!showBreaker())return;
  if(!supply){speak(alertPower());ping('miss');return;}
  const won=toggle();sync();
  const {power}=state();
  speak(power?'ピカッ！ じたくの でんきが ついたよ！'+(won?'　コイン ＋1！':''):'ブレーカーを さげたよ。じたくの でんきが きえた。');
  ping(power?'breaker_on':'breaker_off');if(power){ping('bulb_on',{volume:.62});if(won)ping('town_restore',{volume:.7});}
 }
 riceButton.onclick=()=>{
  if(!dialog.open||job||meal||soup.active()||!state().power||!riceSnapshot().count)return;
  job='rice';sync();ping('confirm');speak('ピッ！ すいはんきの スイッチを いれたよ。');
  timer=setTimeout(()=>{
   if(job!=='rice')return;
   job='';
   if(!dialog.open||!state().power||!makeOnigiri()){sync();return;}
   sync();showMeal('onigiri');
  },2600);
 };
 function setFridge(){open=!open;sync();speak(open?'':'れいぞうこを しめたよ。');ping(open?'fridge_open':'fridge_close');}
 function start(kind,recipe=false){
  if(job||meal||soup.busy()||kind==='micro'&&soup.active()||(!kitchenOptions(visit)[kind]&&!(recipe&&kind==='kettle')))return;
  if(!state().power){speak(alertPower());ping('miss');return;}
  if(kind==='kettle')hotWater=false;
  job=kind;sync();ping(kind==='micro'?'microwave_on':'boil',{valid:()=>dialog.open&&job===kind});
  speak(kind==='micro'?'おやつを あたためているよ…':'おゆを わかしているよ…');
  timer=setTimeout(()=>{
   job='';if(kind==='kettle')hotWater=true;sync();
   speak(kind==='micro'?'チン！ あつあつの おやつが できたよ。':soup.active()?'コポコポ。おゆが わいたよ！':'コポコポ。おゆが わいたよ。なにを つくる？');
   ping(kind==='micro'?'microwave_done':'confirm');
  },kind==='micro'?2000:2700);
 }
 $('homeRecruit').onclick=()=>{
  if(reunion()!=='waiting'||!recruit())return;
  sync();speak('れふとが なかまに なった！ いっしょに そとへ でよう。');joinedScene.showModal();ping('reunion_happy',{volume:1.22,maxDelay:1500,valid:()=>joinedScene.open});
 };
 joinedNext.onclick=()=>joinedScene.close();
 joinedScene.addEventListener('close',()=>{if(dialog.open)$('homeClose').focus({preventScroll:true});});
 fridge.onclick=setFridge;breaker.onclick=flip;
 microwave.onclick=()=>start('micro');kettle.onclick=()=>start('kettle');
 $('homeWater').onclick=()=>{if(open){speak('ごくごく。つめたい おみずを のんだよ。');ping('drink');}};
 $('homeJuice').onclick=()=>{if(open){speak('ごくごく。みかんジュースを のんだよ！');ping('drink');}};
 $('homeTea').onclick=()=>{if(open){speak('ごくごく。おちゃを のんだよ。');ping('drink');}};
 $('homeScene').addEventListener('click',e=>{
  const part=e.target.closest('[data-home-appliance]')?.dataset.homeAppliance;
  if(part==='fridge')setFridge();else if(part==='breaker')flip();else if(part==='micro'||part==='kettle')start(part);
  else if(part==='recruit')$('homeRecruit').click();
  else if(part==='water')$('homeWater').click();else if(part==='juice')$('homeJuice').click();else if(part==='tea')$('homeTea').click();
 });
 $('homeSoup').onclick=()=>showMeal('soup');
 $('homeNoodles').onclick=()=>showMeal('noodles');
 $('homeMealBack').onclick=backToKitchen;
 dialog.addEventListener('cancel',e=>{if(toastGame.close(true)){e.preventDefault();}else if(meal){e.preventDefault();backToKitchen();}else if(soup.active()){e.preventDefault();soup.reset();$('soupStart').focus({preventScroll:true});}});
 $('homeClose').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{if(joinedScene.open)joinedScene.close();ping('door_close');toastGame.close();clearTimeout(timer);job='';open=false;resetMeal();soup.reset();});
 return {sync,open(arrived=false){
  visit=nextKitchenVisit(visit,rainSeen());
  open=false;job='';resetMeal();soup.reset();
  speak(arrived?'じたくに ついたよ！':reunion()==='waiting'?'れふと「らいと！ いっしょに いこう！」':state().power?'ただいま！ キッチンで ひとやすみ。':alertPower());
  dialog.showModal();if(!arrived)ping('door_open');maybeLoadModel();
  (arrived?$('homeTransfer'):reunion()==='waiting'?$('homeRecruit'):showBreaker()&&state().tripped&&state().supply?breaker:fridge).focus({preventScroll:true});
 }};
}
