import {BAMBOO,BAMBOO_ID,STALKS,bambooCutCount} from './bamboo.mjs?v=23';
import {SKATE} from './skate.mjs?v=64';
export const JOBS=[
 {title:'研究所に明かりを',line:'光るスイッチを押して、最初の明かりをつけよう！',points:[{id:'main',name:'点灯スイッチ',x:0,z:9}],clear:'スイッチがつながって、研究所がピカッ！'},
 {title:'商店街の部品さがし',line:'スケボーでジャンプして、空中のヒューズを装置に届けよう。',points:[{id:'fuse',name:'光のヒューズ',x:SKATE.fuseX,z:SKATE.z,kind:'collect',skate:true},{id:'main',name:'点灯装置',x:27.6,z:5.25}],clear:'足りなかった部品が戻って、商店街に明かりが復活！'},
 {title:'ダブルスイッチ作戦',line:'らいとと れふとで、べつべつの スイッチを おそう。',points:[{id:'a',name:'北スイッチ',x:53,z:-42},{id:'b',name:'南スイッチ',x:58,z:-23}],clear:'2つそろって、ようやく電気の通り道が完成！'},
 {title:'パン屋のピカピカ看板',line:'パン屋の なかで、「店内」と「看板」の スイッチを つけよう！',points:[{id:'a',name:'店内スイッチ',indoor:true},{id:'b',name:'看板スイッチ',indoor:true}],clear:'店内と看板、別々に点灯！ 夜のパン屋がオープン。'},
 {title:'灯台に光を送れ！',line:'光が届く瞬間にスイッチを押そう。タイミングは何度でも試せるよ。',points:[{id:'pulse',name:'灯台スイッチ',x:-52,z:-17,kind:'pulse'}],clear:'ピタッとタイミングが合って、灯台が点灯！'},
 {title:'南の電線をまもれ！',line:'電気をとめたよ。ノコギリで竹を5本切ってから、復旧スイッチを入れよう。',points:[{id:'saw',name:'ノコギリ',...BAMBOO.saw,kind:'tool'},...STALKS,BAMBOO.restore],clear:'スイッチ ON！ 南の通りに明かりが戻ったよ。'}
];
export const freshJob=(i,t)=>({i,started:t,hits:new Set()});
export const inWindow=t=>{const p=((t%2.5)+2.5)%2.5;return p>=.84&&p<=1.78};
export const phase=t=>(((t%2.5)+2.5)%2.5)/2.5;
export function triggers(run){
 if(!run)return [];
 const available=JOBS[run.i].points.filter(p=>!run.hits.has(p.id));
 if(run.i===BAMBOO_ID){
  if(!run.hits.has('saw'))return available.filter(p=>p.kind==='tool');
  return available.filter(p=>p.kind==='cut'||(p.kind==='restore'&&bambooCutCount(run)===STALKS.length));
 }
 return run.i===1&&!run.hits.has('fuse')?available.filter(p=>p.id==='fuse'):available;
}
export function activate(run,p,t){
 if(!triggers(run).includes(p))return 'none';
 if(p.kind==='pulse'&&!inWindow(t-run.started))return 'miss';
 run.hits.add(p.id);
 if(p.kind==='cut')(run.cutAt??={})[p.id]=t;
 return run.hits.size===JOBS[run.i].points.length?'clear':p.kind==='collect'?'collect':'hit';
}
