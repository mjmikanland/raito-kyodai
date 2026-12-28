// A pretend circuit: the bamboo pieces contain fictional glowing wires.
export const START_TILES=Object.freeze([false,true,false,true,false]);
export function createBambooCircuit(){return {tiles:[...START_TILES],phase:'setup',gap:-1};}
export function rotateBamboo(c,i){
 if(c.phase!=='setup'||!Number.isInteger(i)||i<0||i>=c.tiles.length)return false;
 c.tiles[i]=!c.tiles[i];c.gap=-1;return true;
}
export function powerBamboo(c){
 if(c.phase!=='setup')return 'ignored';
 c.gap=c.tiles.indexOf(false);
 if(c.gap!==-1)return 'gap';
 c.phase='flow';return 'flow';
}

export function bindBambooCircuit(root,{ping,onDone,calm=false}){
 const get=id=>root.querySelector('#'+id);
 const board=get('bambooBoard'),rail=get('bambooTiles'),note=get('bambooHint'),lamp=get('bambooLamp');
 const power=get('bambooPower'),again=get('bambooRetry'),next=get('bambooNext');
 let game,flowTimer;
 function render(){
  board.dataset.phase=game.phase;
  root.dataset.bambooStep=game.phase==='lit'?'done':game.phase==='flow'?'flow':game.tiles.every(Boolean)?'power':'rotate';
  board.dataset.testing=String(game.gap>=0);
  board.style.setProperty('--path-end',game.gap>=0?String((game.gap+1)/6):'1');
  Array.from(rail.children).forEach((b,i)=>{
   b.dataset.aligned=String(game.tiles[i]);b.dataset.gap=String(game.gap===i);b.dataset.nextTile=String(game.phase==='setup'&&!game.tiles[i]);b.disabled=game.phase!=='setup';
   b.setAttribute('aria-label','竹 '+(i+1)+'：'+(game.tiles[i]?'よこ':'たて')+'。回す');
  });
  lamp.setAttribute('aria-label',game.phase==='lit'?'ランプがついた':'ランプは消えている');
  power.disabled=game.phase!=='setup';power.setAttribute('aria-pressed',String(game.phase!=='setup'));
  again.hidden=game.phase==='flow';next.hidden=game.phase!=='lit';
 }
 function reset(){
  clearTimeout(flowTimer);game=createBambooCircuit();note.textContent='竹をタップして、5本をよこにつなごう。';render();
 }
 for(let i=0;i<START_TILES.length;i++){
  const b=document.createElement('button');b.type='button';b.className='bamboo-tile';
  const stalk=document.createElement('span');stalk.className='bamboo-stick';stalk.setAttribute('aria-hidden','true');b.append(stalk);
  b.onclick=()=>{if(!rotateBamboo(game,i))return;
   note.textContent=game.tiles.every(Boolean)?'5本 つながった！ スイッチを入れよう。':'竹をタップして、5本をよこにつなごう。';render();
  };
  rail.append(b);
 }
 power.onclick=()=>{
  const state=powerBamboo(game);
  if(state==='gap'){note.textContent=String(game.gap+1)+'本目で 光がとまったよ。竹を回してつなごう。';ping('miss');render();return;}
  if(state!=='flow')return;
  note.textContent='光が竹の中を 流れていくよ。';ping('bamboo_circuit');render();
  flowTimer=setTimeout(()=>{
   game.phase='lit';note.textContent='ピカッ！ 竹のランプがついた！ 下の「研究所に もどる」をおそう。';render();ping('bulb_on');next.focus({preventScroll:true});
  },calm?450:1400);
 };
 again.onclick=()=>{reset();rail.children[0].focus({preventScroll:true});};
 next.onclick=()=>{if(game.phase!=='lit'||!root.open)return;root.close();onDone();};
 root.addEventListener('cancel',e=>e.preventDefault());
 return ()=>{reset();root.showModal();rail.children[0].focus({preventScroll:true});};
}
