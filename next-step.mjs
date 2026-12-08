const missionKeys=['restored','pocketFuse','orangePicked','orangeStoryUnlocked','orangeHouseStage','renewable','farm','solarInstalled'];
export function resetMissionSave(storage,key){
 const raw=storage.getItem(key),data=raw===null?{}:JSON.parse(raw);
 if(!data||Array.isArray(data)||typeof data!=='object')throw new Error('invalid save');
 for(const k of missionKeys)delete data[k];
 storage.setItem(key,JSON.stringify(data));
}
export function stageTwoTest(search){
 const q=new URLSearchParams(search);
 return q.get('playtest')==='1'&&q.get('scenario')==='stage2';
}
export function roomHint({phase,repair,knifeReady,experimentClear,needSpare,experimentOrange}){
 if(phase==='leaving')return 'とびらを出ると、町のパトロールが始まるよ。';
 if(phase==='dark')return repair
  ?knifeReady?'左の壁の「ヒューズを こうかん」を押そう。':'左の壁のナイフスイッチを切ろう。'
  :'壁の丸い「スイッチ」を押して、部屋の電気をつけよう。';
 if(repair&&!experimentClear)return '「竹のじっけん」を押して、竹をつなごう。';
 if(repair&&needSpare)return '実験台の電球の下にある「ひろう」を押そう。';
 if(experimentOrange)return '「みかん電池の じっけん」を押して、拾ったみかんを使おう。';
 return '「まちへ でる」のとびらを押そう。町では左下のスティックで移動できるよ。';
}
export function caveHint(state,inside){
 if(!inside||!state)return '「地下へ すすむ」が出たら押そう。';
 if(state.status==='retry')return '「もういちど」を押すと、地下の入口からやり直せるよ。';
 if(state.status==='clear')return '地下をクリアしたよ。「まちへ もどる」で地上に帰ろう。';
 if(!state.tool)return '矢印で迷路を進み、✦の「ひかりの つえ」を拾おう。♥を拾うと体力が回復するよ。';
 if(state.parts<3||!state.friend){
  const todo=[state.parts<3?'◆のかけらをあと'+(3-state.parts)+'つ集める':'',!state.friend?'ぷるぷるみかんを仲間にする':''].filter(Boolean).join('。');
  return todo+'。モンスターが近づいたら「ひかりの つえ」を押そう。';
 }
 return 'かけらと仲間がそろったよ。迷路の右下にある◎の出口へ向かおう。';
}
export function bindInlineHint(root,id,content){
 const details=root.querySelector('#'+id);
 if(!details?.querySelector)return ()=>{};
 const text=details.querySelector('p');
 const update=()=>{if(details.open){const next=content();if(text.textContent!==next)text.textContent=next;}};
 details.addEventListener('toggle',update);
 root.addEventListener('click',update);
 root.addEventListener('close',()=>{details.open=false;});
 return update;
}
