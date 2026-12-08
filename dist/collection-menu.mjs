import {KEY,valid} from './kakukaku-arcade/ledger.mjs?v=70';
import {prizes} from './kakukaku-arcade/prizes.mjs?v=70';

export function craneAlbum(storage){
 let saved=null;
 try{saved=JSON.parse(storage.getItem(KEY));}catch{}
 const counts=valid(saved)?saved.collection:[];
 return prizes.map(p=>({...p,count:counts[p.id]??0}));
}

export function bindCollectionMenu({dialog,buttons,storage,stop,openFish,fishDialog}){
 const pane=dialog.querySelector('#collectionList'),detail=dialog.querySelector('#collectionDetail'),sound=dialog.querySelector('#patrolSound'),
 preview=dialog.querySelector('#collectionPreview'),previewPic=dialog.querySelector('#collectionPreviewPic'),previewName=dialog.querySelector('#collectionPreviewName'),previewBack=dialog.querySelector('#collectionPreviewBack'),
 heading=dialog.querySelector('#collectionTitle'),rows=dialog.querySelector('#collectionRows'),
 summary=dialog.querySelector('#collectionSummary'),back=dialog.querySelector('#collectionBack'),
 close=dialog.querySelector('#collectionClose');
 let fishReturn=false,focusBack=null,cardBack=null;
 function hidePreview(restore=false){
  preview.hidden=true;rows.hidden=false;previewPic.removeAttribute('src');previewPic.alt='';
  if(restore)cardBack?.focus({preventScroll:true});cardBack=null;
 }
 previewBack.onclick=()=>hidePreview(true);
 dialog.addEventListener('cancel',e=>{if(!preview.hidden){e.preventDefault();hidePreview(true);}});
 dialog.addEventListener('close',()=>hidePreview());
 function imageFor(prize){
  const picture=document.createElement('img');picture.className='collection-prize-img';
  picture.src='./characters/prize-album/'+prize.id+'.webp';picture.alt=prize.name;picture.decoding='async';
  return picture;
 }
 const showList=()=>{
  hidePreview();heading.textContent='メニュー';pane.hidden=false;detail.hidden=true;back.hidden=true;sound.hidden=false;
 };
 const open=()=>{if(dialog.open)return;stop();showList();dialog.showModal();};
 for(const button of buttons)button.onclick=open;
 close.onclick=()=>dialog.close();
 function showDetail(title,caption){
  hidePreview();heading.textContent=title;summary.textContent=caption;pane.hidden=true;detail.hidden=false;back.hidden=false;sound.hidden=true;
  rows.replaceChildren();back.focus({preventScroll:true});
 }
 back.onclick=()=>{showList();focusBack?.focus({preventScroll:true});};
 dialog.querySelector('#collectionCrane').onclick=e=>{
  focusBack=e.currentTarget;
  const entries=craneAlbum(storage),found=entries.filter(p=>p.count>0).length;
  showDetail('クレーンゲーム図鑑','みつけた 景品 '+found+' / '+entries.length+'しゅるい');
  for(const prize of entries){
   const li=document.createElement('li'),icon=document.createElement('span'),name=document.createElement('b'),amount=document.createElement('small');
   li.dataset.prize=prize.id;icon.className='collection-token';icon.textContent=prize.count?'●':'？';icon.style.setProperty('--token',prize.count?prize.color:'#e1cda7');icon.setAttribute('aria-hidden','true');
   name.textContent=prize.count?prize.name:'？？？';amount.textContent=prize.count?'× '+prize.count:'まだ とっていないよ';
   if(prize.count){
    const b=document.createElement('button');b.type='button';b.className='collection-prize';
    b.setAttribute('aria-label',prize.name+'の画像を おおきくみる');b.append(imageFor(prize),name,amount);
    b.onclick=()=>{cardBack=b;previewPic.src=imageFor(prize).src;previewPic.alt=prize.name;previewName.textContent=prize.name+' × '+prize.count;rows.hidden=true;preview.hidden=false;previewBack.focus({preventScroll:true});};
    li.classList.add('has-picture');li.append(b);
   }else li.append(icon,name,amount);
   rows.append(li);
  }
 };
 dialog.querySelector('#collectionGacha').onclick=e=>{
  focusBack=e.currentTarget;showDetail('ガチャガチャ図鑑','まだ ガチャガチャの 景品は きろくされていないよ。');
 };
 dialog.querySelector('#collectionFish').onclick=()=>{
  fishReturn=true;dialog.close();openFish('book',{fromMenu:true});
 };
 fishDialog.addEventListener('close',()=>{
  if(!fishReturn)return;fishReturn=false;open();dialog.querySelector('#collectionFish').focus({preventScroll:true});
 });
}
