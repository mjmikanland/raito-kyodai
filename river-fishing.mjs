import {isPlaytest} from './playtest-save.mjs?v=69';
export const FISH_SPOT=Object.freeze({x:72.55,z:15.45,reach:3.1,name:'川の つりば'});
export const GRILL_SPOT=Object.freeze({x:66.65,z:12.15,reach:2.55,name:'川べの やきば'});
export const FISH_CHAIR=Object.freeze({dx:.41,dz:-1.55,yaw:Math.PI/2});
export const GRILL_CHAIRS=Object.freeze([-158,-103,-48,10,165].map(deg=>{
 const a=deg*Math.PI/180;return Object.freeze({dx:Math.cos(a)*1.97,dz:Math.sin(a)*1.97,yaw:Math.atan2(-Math.cos(a),-Math.sin(a))});
}));
// Reserve the front (south) approach so the player can walk directly to the grill.
export const SPECIES=Object.freeze([
 Object.freeze({id:'ayu',name:'アユ',range:[16,25],note:'すらっとした からだと、ほおの 黄色が 目じるし。'}),
 Object.freeze({id:'yamame',name:'ヤマメ',range:[15,28],note:'からだの よこに ある、こい だ円の もようが 目じるし。'})
]);
const species=id=>SPECIES.find(f=>f.id===id);
const count=n=>Number.isSafeInteger(n)&&n>0?Math.min(n,99999):0;
export function readFishLog(raw){
 const out={};
 for(const f of SPECIES){
  const a=raw?.[f.id],caught=count(a?.caught),grilled=Math.min(caught,count(a?.grilled));
  out[f.id]={caught,grilled,best:caught?Math.max(f.range[0],Math.min(f.range[1],count(a?.best))):0};
 }
 return out;
}
export function recordFish(log,id,cm){
 const f=species(id);
 if(!f||!Number.isInteger(cm)||cm<f.range[0]||cm>f.range[1])return null;
 const a=log[id];return {...log,[id]:{...a,caught:Math.min(99999,a.caught+1),best:Math.max(a.best,cm)}};
}
export const stock=(log,id)=>log[id]?log[id].caught-log[id].grilled:0;
export function grillFish(log,id){
 if(!species(id)||stock(log,id)<=0)return null;
 return {...log,[id]:{...log[id],grilled:log[id].grilled+1}};
}
export const FISH_BITE_WINDOW=1800;
export const reaction=(now,bite)=>now<bite?'early':now<bite+FISH_BITE_WINDOW?'caught':'late';
export const fishTrial=search=>isPlaytest(search)&&new URLSearchParams(search).get('scenario')==='river-fish';
export const fishingOpen=({started,reunited,lineRestored,storyBlocked})=>!!(started&&reunited&&lineRestored&&!storyBlocked);

export function bindRiverFishing(dialog,{log,catchOne,grillOne,ping,goTo=()=>{},testRun=false}){
 const $=id=>dialog.querySelector('#'+id), play=$('fishPlay'),book=$('fishBook'),cook=$('fishCook');
 const art=$('fishRiverArt'),main=$('fishAction'),note=$('fishStatus'),card=$('fishCatch'),caughtImg=$('fishCaughtImg');
 const cookChoices=$('fishChoices'),cookAction=$('fishCookAction'),cookStatus=$('fishCookStatus'),cookArt=$('fishCookArt'),cookImg=$('fishCookImg');
 let stage='idle',castAt=0,biteAt=0,frame=0,display='',caught=null,sequence=0,logOnly=false;
 let prep='',selected='',timer=0,token=0,fishModel=null,modelToken=0;
 const asset=id=>'props/river-fish/'+id+'.webp';
 const text=(e,t)=>{if(e.textContent!==t)e.textContent=t;};
 const lines={idle:'さおを なげて、ウキが しずむのを まとう。',wait:'ウキを よく みてね。まだ ひかないよ。',bite:'いまだ！ ウキが しずんだ！',early:'ちょっと はやかった。もういちど なげよう。',late:'にげちゃった！ つぎは ウキが しずんだら ひこう。',caught:''};
 const percent=(e,n)=>e.style.setProperty('--fish-t',Math.max(0,Math.min(1,n))*100+'%');
 function stopModel(){
  modelToken++;fishModel?.dispose();fishModel=null;
  $('fishModelSlot').replaceChildren();caughtImg.hidden=false;
  $('fishView3d').disabled=false;$('fishModelMessage').textContent='';
 }
 $('fishView3d').onclick=async()=>{
  if(display!=='fish'||stage!=='caught'||!caught)return;
  stopModel();const ready=++modelToken,id=caught.id,b=$('fishView3d');
  b.disabled=true;text($('fishModelMessage'),'よみこみちゅう…');
  const canvas=document.createElement('canvas');canvas.setAttribute('aria-label',species(id).name+'の 3Dモデル');
  try{
   const m=await import('./river-model-view.mjs?v=110').then(x=>x.fishModelView(canvas,id));
   if(ready!==modelToken||!dialog.open){m?.dispose();return;}
   if(!m){b.disabled=false;text($('fishModelMessage'),'この かんきょうでは 3Dの かわりに えを ひょうじするよ。');return;}
   fishModel=m;caughtImg.hidden=true;$('fishModelSlot').append(canvas);text($('fishModelMessage'),'');m.start();
  }catch{if(ready===modelToken){b.disabled=false;text($('fishModelMessage'),'3Dが ひらけないので、えを みてね。');}}
 };
 function view(which){
  if(which!=='fish'){stopModel();cancelAnimationFrame(frame);if(stage==='wait'||stage==='bite'){stage='idle';paintFish();}}
  if(which!=='cook'){stopCook();}
  display=which;dialog.dataset.audioView=which;
  play.hidden=which!=='fish';book.hidden=which!=='book';cook.hidden=which!=='cook';
  if(which==='book'){paintBook();$('fishLogTitle').focus({preventScroll:true});}
  else if(which==='cook'){paintCook();$('fishCookTitle').focus({preventScroll:true});}
  else {paintFish();$('fishTitle').focus({preventScroll:true});}
 }
 function paintFish(){
  art.dataset.cast=stage;
  main.textContent=['wait','bite'].includes(stage)?'さおを ひく':'さおを なげる';
  text(note,lines[stage]);card.hidden=stage!=='caught';$('fishGoCook').hidden=stage!=='caught';
  if(caught&&stage==='caught'){
   caughtImg.src=asset(caught.id);caughtImg.alt=species(caught.id).name;
   text($('fishCaughtText'),species(caught.id).name+' '+caught.cm+' cm！ '+(caught.best?'さいこう きろく！':'ずかんに きろくしたよ。'));
  }
 }
 function tick(now){
  if(!dialog.open||display!=='fish')return;
  const state=reaction(now,biteAt);
  if(state==='late'){stage='late';paintFish();ping('fish_escape');return;}
  if(state==='caught'&&stage!=='bite'){stage='bite';paintFish();ping('fish_bite',{valid:()=>dialog.open&&stage==='bite'});}
  frame=requestAnimationFrame(tick);
 }
 main.onclick=()=>{
  if(display!=='fish'||!dialog.open)return;
  const now=performance.now();
  if(stage==='wait'||stage==='bite'){
   cancelAnimationFrame(frame);
   const result=reaction(now,biteAt);
   if(result!=='caught'){stage=result;paintFish();ping('fish_escape');return;}
   const rand=testRun?sequence%2:Math.random()<.57?0:1;
   const fish=SPECIES[rand],cm=fish.range[0]+Math.floor(Math.random()*(fish.range[1]-fish.range[0]+1));
   caught={id:fish.id,cm,best:cm>log()[fish.id].best};
   if(!catchOne(fish.id,cm)){stage='late';paintFish();return;}
   sequence++;stage='caught';paintFish();ping('fish_reel');ping(caught.best?'fish_best':'fish_catch',{valid:()=>dialog.open&&stage==='caught'});return;
  }
  stopModel();caught=null;stage='wait';castAt=now;biteAt=castAt+(testRun?1450:1750+Math.floor(Math.random()*1850));paintFish();ping('fish_cast');frame=requestAnimationFrame(tick);
 };
 function paintBook(){
  const ul=$('fishRecords');ul.replaceChildren();
  for(const fish of SPECIES){
   const a=log()[fish.id],row=document.createElement('li'),name=document.createElement('b'),details=document.createElement('p');
   row.dataset.fish=fish.id;name.textContent=a.caught?fish.name:'？？？';
   if(a.caught){
    const im=document.createElement('img');im.alt=fish.name;im.src=asset(fish.id);row.append(im);
    details.textContent='つった '+a.caught+'ひき ／ さいこう '+a.best+' cm ／ やいた '+a.grilled+'ひき';
    const description=document.createElement('small');description.textContent=fish.note;row.append(name,details,description);
   }else{details.textContent='まだ つっていないよ。';row.append(name,details);}
   ul.append(row);
  }
  $('fishBookBack').hidden=logOnly;
 }
 function stopCook(){
  clearTimeout(timer);token++;prep='';selected='';
 }
 function cookStep(ms){
  const t=performance.now(),thisToken=++token;
  const advance=()=>{
   if(thisToken!==token||!dialog.open||display!=='cook')return;
   const progress=(performance.now()-t)/ms;
   percent(cookArt,progress);
   if(progress>=1){prep=prep==='front'?'turn':'serve';paintCook();cookAction.focus({preventScroll:true});}
   else timer=setTimeout(advance,44);
  };
  advance();
 }
 function paintCook(){
  const ready=SPECIES.filter(f=>stock(log(),f.id)>0);
  cookArt.dataset.cook=prep; cookChoices.hidden=!!prep; cookChoices.replaceChildren();
  for(const f of ready){
   const b=document.createElement('button');b.type='button';b.textContent=f.name+' '+stock(log(),f.id)+'ひき';
   b.onclick=()=>{if(!stock(log(),f.id))return;selected=f.id;prep='load';paintCook();cookAction.focus({preventScroll:true});};cookChoices.append(b);
  }
  cookImg.hidden=!selected||prep==='load';if(selected){cookImg.src=asset(selected);cookImg.alt=species(selected).name;}
  const msg={load:'石の かまどに のせよう。',front:'ジュウジュウ。 おもてを やいているよ。',turn:'おもてが やけた！ ひっくりかえそう。',back:'ジュウジュウ。 うらも やいているよ。',serve:'うらも やけた！ おさらに のせよう。',done:'こんがり やけたよ！ いただきます。'};
  text(cookStatus,msg[prep]||(!ready.length?'まだ さかなが いないよ。川で つってこよう。':'やきたい さかなを えらぼう。'));
  const choices={load:'あみに のせる',turn:'ひっくりかえす',serve:'おさらに のせる',done:'べつの さかなを やく'};
  cookAction.hidden=!choices[prep];if(choices[prep])text(cookAction,choices[prep]);
  if(prep==='front'||prep==='back')percent(cookArt,0);
 }
 cookAction.onclick=()=>{
  if(!dialog.open||display!=='cook')return;
  if(prep==='load'){prep='front';paintCook();ping('fish_place');ping('fish_sizzle');cookStep(1450);}
  else if(prep==='turn'){prep='back';paintCook();ping('fish_flip');ping('fish_sizzle');cookStep(1450);}
  else if(prep==='serve'){
   if(!grillOne(selected)){stopCook();paintCook();return;}
   prep='done';paintCook();cookAction.focus({preventScroll:true});ping('fish_plate');
  }else if(prep==='done'){stopCook();paintCook();}
 };
 $('fishToBook').onclick=()=>view('book');$('fishBookBack').onclick=()=>view('fish');$('fishCookBack').onclick=()=>{dialog.close();goTo('fish');};
 $('fishToCook').onclick=$('fishGoCook').onclick=()=>{dialog.close();goTo('cook');};
 $('fishClose').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{cancelAnimationFrame(frame);stopCook();stopModel();stage='idle';caught=null;});
 return (which='fish',{fromMenu=false}={})=>{if(dialog.open)return;$('fishClose').textContent=fromMenu?'メニューに もどる':'まちへ もどる';logOnly=which==='book';$('fishTabs').hidden=which!=='fish';stage='idle';caught=null;dialog.showModal();view(which);};
}
