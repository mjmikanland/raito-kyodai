import {PRIZE_COUNT} from './prizes.mjs?v=70';
import {isBambooCoin} from '../bamboo-coins.mjs';
export const KEY='mikan-patrol-kakukaku-claw-v1';
export const rates={bronze:1,silver:5,gold:10};
export const fresh=()=>({version:4,revision:0,coins:{bronze:1,silver:0,gold:0},plays:0,collection:Array(PRIZE_COUNT).fill(0),pending:null,attempts:0,collected:[]});
const count=n=>Number.isSafeInteger(n)&&n>=0;
export function valid(s){
 if(!s||![1,2,3,4].includes(s.version))return false;
 const n=s.version===4?PRIZE_COUNT:s.version===3?6:4;
 return count(s.revision)&&count(s.plays)&&count(s.attempts)&&Object.keys(rates).every(k=>count(s.coins?.[k]))&&Array.isArray(s.collection)&&s.collection.length===n&&s.collection.every(count)&&
  (s.pending===null||(count(s.pending?.id)&&s.pending.id===s.attempts&&Number.isInteger(s.pending.prize)&&s.pending.prize>=-1&&s.pending.prize<n))&&
  (s.version<3||(Array.isArray(s.collected)&&s.collected.every(isBambooCoin)&&new Set(s.collected).size===s.collected.length));
}
export function readCollected(storage){
 try{const s=JSON.parse(storage.getItem(KEY));return new Set(valid(s)&&s.version>=3?s.collected:[]);}catch{return new Set();}
}
export class Ledger{
 constructor(storage){
  this.storage=storage;this.state=null;this.error='';
  try{
   const raw=storage.getItem(KEY);
   if(raw===null){this.write(fresh());return;}
   const s=JSON.parse(raw);if(!valid(s))throw Error('保存データの形式を確認できません。');
   if(s.version===4){this.state=s;return;}
   const initial=fresh(),keep=s.version>=2?{coins:s.coins,plays:s.plays,collected:s.collected??[]}:{};
   this.write({...initial,...keep,revision:s.revision+1,collection:[...s.collection,...initial.collection.slice(s.collection.length)],pending:s.pending,attempts:s.attempts});
  }catch(e){this.error=e.message;}
 }
 write(next){if(!valid(next)||next.version!==4)throw Error('不正なデータです');const raw=JSON.stringify(next);this.storage.setItem(KEY,raw);if(this.storage.getItem(KEY)!==raw)throw Error('保存の読み戻しに失敗しました');this.state=next;return next;}
 change(fn){if(!this.state)throw Error('保存データを確認してください');const current=this.storage.getItem(KEY);if(current!==JSON.stringify(this.state))throw Error('別のタブで更新されました。再読み込みしてください');const n=structuredClone(this.state);fn(n);n.revision++;return this.write(n);}
 award(){return this.change(n=>{n.coins.bronze++;});}
 collect(id){
  if(!isBambooCoin(id)||this.state?.collected.includes(id))return false;
  this.change(n=>{n.collected.push(id);n.coins.bronze++;});
  return true;
 }
 exchange(type){return this.change(n=>{if(n.pending)throw Error('プレイ中です');if(!rates[type]||n.coins[type]<1)throw Error('コインが不足しています。');n.coins[type]--;n.plays+=rates[type];});}
 begin(prize){return this.change(n=>{if(n.pending)throw Error('プレイ中です');if(n.plays<1)throw Error(Object.values(n.coins).some(x=>x>0)?'コインをプレイ回数に交換してください。':'コインが不足しています。');n.plays--;n.attempts++;n.pending={id:n.attempts,prize};});}
 finish(){if(!this.state?.pending)return this.state;return this.change(n=>{if(n.pending.prize>=0)n.collection[n.pending.prize]++;n.pending=null;});}
 reset(){return this.write(fresh());}
}
