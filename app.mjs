import {STAGES,evaluate,matches} from './circuit.mjs';
const $=id=>document.getElementById(id), board=$('board');
const key='mikan-switch-lab-v1';
const param=new URLSearchParams(location.search).get('repair');
const embed=window.parent!==window&&/^[0-4]$/.test(param??'')?Number(param):null;
if(embed!==null)document.body.classList.add('embedded');
function read(){try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
const old=read();let cleared=new Set((Array.isArray(old.done)?old.done:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<STAGES.length));
let snd=old.sound===true, idx=Number.isInteger(old.stage)&&STAGES[old.stage]?old.stage:0, state, result, revealed, answered, complete, error, ac;
const save=()=>{if(embed!==null)return;try{localStorage.setItem(key,JSON.stringify({done:[...cleared],stage:idx,sound:snd}))}catch{}};
function audio(freqs=[380]){if(!snd)return;try{ac??=new (window.AudioContext||window.webkitAudioContext)();ac.resume().catch(()=>{});freqs.forEach((f,i)=>{const t=ac.currentTime+i*.083,o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.075,t+.013);g.gain.exponentialRampToValueAtTime(.0001,t+.16);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.17);})}catch{}}
function setSound(){const b=$('sound');b.setAttribute('aria-pressed',String(snd));b.textContent='♪ 効果音'+(snd?'オン':'オフ')}
$('sound').addEventListener('click',()=>{snd=!snd;save();setSound();audio([560])});
function wire(d,on){return '<path class="wire'+(on?' live':'')+'" d="'+d+'"/>'+(on?'<path class="flow" d="'+d+'"/>':'')}
const node=(x,y)=>'<circle class="node" cx="'+x+'" cy="'+y+'" r="7"/>';
const label=(x,y,value)=>'<text class="label" x="'+x+'" y="'+y+'">'+value+'</text>';
function lever(d,on,live){
 const x=d.x,y=d.y,isGap=d.kind==='gap';
 return '<g class="sbtn" role="button" tabindex="0" data-part="'+d.id+'" aria-label="'+d.label+'" aria-pressed="'+on+'" transform="translate('+x+' '+y+')"><rect class="focus" x="-61" y="-45" width="122" height="89" rx="13" fill="transparent"/><ellipse cx="6" cy="15" rx="53" ry="13" fill="#71654b" opacity=".16"/>'+
 (isGap?'<rect x="-51" y="-22" width="102" height="44" rx="13" fill="#fff5d9" stroke="#9b7859" stroke-width="2" stroke-dasharray="5 4"/>' : '<path d="M-56 3 -49-19H57L50 3V19H-56Z" fill="#c48045" stroke="#644b39" stroke-width="2.5"/><path d="M-56 3 -49-19H57L50 3Z" fill="#e6aa65" stroke="#644b39" stroke-width="2.5"/>')+
 (on?wire('M-53 0H53',live):isGap?wire('M-53 0H-18M18 0H53',false)+'<path d="m1-14-7 13h9l-4 13" fill="none" stroke="#b34525" stroke-width="3"/>':'<path d="M-53 0H-28M28 0H53" class="wire"/><path d="M-28 0 23-28" stroke="#253f38" stroke-width="9" stroke-linecap="round"/><path d="m-15-7 21-12" stroke="#f7e9be" stroke-width="10" stroke-linecap="round"/>')+
 node(isGap?-18:-28,0)+node(isGap?18:28,0)+label(0,48,d.label)+'</g>';
}
function battery(live){
 return '<g transform="translate(82 197)"><ellipse cx="3" cy="63" rx="48" ry="16" fill="#867652" opacity=".24"/>'+
 wire('M0-61V-43M0 48V68',live)+'<rect x="-38" y="-42" width="76" height="93" rx="20" fill="#183d36" stroke="#172f2a" stroke-width="3"/><path d="M-38-20v49c0 13 14 20 38 20s38-7 38-20v-49" fill="#eb8c3a" stroke="#172f2a" stroke-width="3"/><path d="M-29-15v39c0 8 3 11 7 13" fill="none" stroke="#ffd285" stroke-width="5" opacity=".8"/><ellipse cy="-41" rx="38" ry="13" fill="#417166" stroke="#172f2a" stroke-width="3"/><ellipse cy="-48" rx="13" ry="7" fill="#d8c8a2" stroke="#172f2a" stroke-width="3"/><path d="m3-17-15 20H-1l-3 17L14-4H3z" fill="#204438"/><text x="-31" y="-57" fill="#9a3f22" font-size="24" font-weight="900">+</text><text x="-34" y="77" fill="#193e37" font-size="24" font-weight="900">−</text>'+label(46,82,'電池')+'</g>';
}
function lamp(d,on){
 const x=d.x,y=d.y;
 const wiring=d.side?'M-57 0H57':'M0-55V50';
 return '<g transform="translate('+x+' '+y+')">'+(on?'<circle class="glow" cy="-11" r="69" fill="url(#lampglow)"/><path class="glow" d="M0-57v-11M-32-46l-8-8M32-46l8-8M-38-17h-13M38-17h13" fill="none" stroke="#bd6b13" stroke-width="3.6" stroke-linecap="round"/>':'')+
 wire(wiring,on)+'<ellipse cy="31" rx="39" ry="11" fill="#7b6e50" opacity=".25"/><path d="M-29 14 11 8 34 18v15l-38 7-25-12Z" fill="#bd7946" stroke="#4b4937" stroke-width="2.5"/><path d="M-29 14 11 8 34 18-4 26Z" fill="#dda961" stroke="#4b4937" stroke-width="2.2"/><ellipse cy="15" rx="15" ry="6" fill="#354b40"/>'+
 '<path d="M-22-20c0-29 44-29 44 0 0 13-13 17-13 29H-9c0-12-13-16-13-29Z" fill="'+(on?'#ffe071':'#fbf4de')+'" stroke="#354b40" stroke-width="3"/><path d="M-9-16 -4-10l4-6 4 6 6-6M-6-9l3 13m9-13L3 4" fill="none" stroke="'+(on?'#a85912':'#836f4f')+'" stroke-width="2"/><path d="M-10 6H10v10Q0 20-10 16Z" fill="#8d9884" stroke="#354b40" stroke-width="2.1"/>'+label(d.side?0:-47,d.side?66:38,d.label)+'</g>';
}
function draw(){
 const stage=STAGES[idx];
 const defs='<defs><pattern id="rule" width="23" height="23" patternUnits="userSpaceOnUse" patternTransform="matrix(1 .43 -1 .53 320 195)"><path d="M0 0H23V23" fill="none" stroke="#b9a782" stroke-width="1.15" opacity=".42"/></pattern><radialGradient id="lampglow"><stop stop-color="#ffcf58" stop-opacity=".8"/><stop offset="1" stop-color="#ffc254" stop-opacity="0"/></radialGradient></defs>';
 const paper='<rect width="640" height="400" fill="#f4ead6"/><rect x="12" y="12" width="616" height="376" rx="19" fill="url(#rule)" stroke="#cab996" stroke-width="1.5"/><path d="M27 40v-13h13m560 0h13v13M27 359v13h13m560 0h13v-13" fill="none" stroke="#958564" stroke-width="2" stroke-linecap="round"/>';
 let prev=document.activeElement?.getAttribute('data-part');
 board.innerHTML=defs+paper+stage.edges.filter(d=>d.d).map(d=>wire(d.d,result.flow.has(d.id))).join('')+battery(result.lit.size>0)+stage.edges.filter(d=>d.kind).map(d=>d.kind==='lamp'?lamp(d,result.lit.has(d.id)):lever(d,!!state[d.id],result.flow.has(d.id))).join('');
 if(prev&&Object.hasOwn(state,prev))board.querySelector('[data-part="'+prev+'"]')?.focus({preventScroll:true});
}
function controls(){
 const root=$('controls'),stag=STAGES[idx];
 if(root.dataset.stage!==String(idx)){
  root.dataset.stage=String(idx);root.replaceChildren();
  for(const d of stag.edges.filter(e=>['switch','gap'].includes(e.kind))){
   const b=document.createElement('button');b.type='button';b.className='control';b.dataset.control=d.id;
   const t=document.createElement('span'),v=document.createElement('b');t.textContent=d.label;b.append(t,v);b.addEventListener('click',()=>toggle(d.id));root.append(b);
  }
 }
 for(const b of root.children){const v=!!state[b.dataset.control];b.setAttribute('aria-pressed',String(v));b.lastChild.textContent=b.dataset.control==='link'?(v?'接続済':'切断中'):(v?'オン':'オフ');}
}
function nav(){
 for(let i=0;i<STAGES.length;i++){const b=$('levels').children[i];b.setAttribute('aria-current',String(idx===i));b.classList.toggle('done',cleared.has(i));b.firstChild.textContent=cleared.has(i)?'✓':String(i+1).padStart(2,'0');b.setAttribute('aria-label','ミッション '+(i+1)+' '+STAGES[i].tab+(cleared.has(i)?'、クリア済み':''));}
}
function quizUI(show){
 const q=$('quiz');q.hidden=!show;
 if(show){$('qFeedback').textContent=error?'もう一度考えよう。スイッチAが切るのは、どちらの枝？':'';}
}
function update(){
 const s=STAGES[idx];result=evaluate(s.edges,state);
 if((matches(s,result.lit)&&!s.quiz)||answered){if(!complete){complete=true;cleared.add(idx);save();audio([523,659,784]);}}
 draw();controls();nav();const n=result.lit.size;
 $('badge').textContent=n?n+'灯 点灯中':'未点灯';$('badge').classList.toggle('live',n>0);
 $('status').textContent=answered?'正解！ 灯台は消え、パン屋は点灯中。':complete?(matches(s,result.lit)?'ミッションクリア！':'クリア済み。このまま実験を続けられるよ。'):matches(s,result.lit)&&s.quiz?'2灯点灯！ 次は結果を予想しよう。':n?'電流の通り道を、オレンジの線で見てみよう。':'暗いまま。電気の通り道を調べよう。';
 $('status').classList.toggle('good',complete);quizUI(!!s.quiz&&!answered&&matches(s,result.lit));
 $('learn').hidden=!(complete||revealed);$('learn').innerHTML='<strong>'+(complete?'わかったこと':'ヒント')+'</strong>'+(complete?s.learn:s.hint);
 $('next').hidden=!complete;$('next').textContent=embed!==null?'復旧して街へ':idx===STAGES.length-1?(cleared.size===STAGES.length?'結果を見る':'残りのミッション'):'次のミッション';
}
function toggle(id){
 if(!Object.hasOwn(state,id))return;state[id]=!state[id];answered=false;error=false;audio([state[id]?430:295]);update();
}
function select(i,focus=false){idx=i;state={...STAGES[i].start};revealed=false;answered=false;error=false;complete=false;$('finish').hidden=true;
 $('stageNum').textContent='MISSION '+String(i+1).padStart(2,'0')+' / '+STAGES.length;$('stageTitle').textContent=STAGES[i].name;$('mission').textContent=STAGES[i].mission;
 save();update();if(focus)$('stageTitle').focus({preventScroll:true});
}
for(const [i,s] of STAGES.entries()){const b=document.createElement('button'),n=document.createElement('b');b.type='button';b.className='level';b.append(n,s.tab);b.addEventListener('click',()=>select(i,true));$('levels').append(b);}
$('quiz').innerHTML='<strong tabindex="-1" id="qPrompt">Aをオフにすると、どうなる？</strong><div class="quizopts"><button class="quiet" data-ans="both">両方消える</button><button class="quiet" data-ans="light">灯台だけ消える</button><button class="quiet" data-ans="shop">パン屋だけ消える</button></div><div id="qFeedback" role="status"></div>';
$('quiz').addEventListener('click',ev=>{const a=ev.target.closest('[data-ans]');if(!a||$('quiz').hidden)return;if(a.dataset.ans!=='light'){error=true;audio([260]);quizUI(true);return;}state.A=false;answered=true;error=false;update();$('next').focus({preventScroll:true});});
board.addEventListener('click',ev=>{const b=ev.target.closest('[data-part]');if(b)toggle(b.dataset.part)});
board.addEventListener('keydown',ev=>{const b=ev.target.closest('[data-part]');if(b&&['Enter',' '].includes(ev.key)){ev.preventDefault();toggle(b.dataset.part)}});
$('hint').addEventListener('click',()=>{revealed=!revealed;update()});
$('reset').addEventListener('click',()=>select(idx));
$('next').addEventListener('click',()=>{if(!complete)return;if(embed!==null){parent.postMessage({type:'mikan-town-repair',stage:idx},location.origin);return;}if(idx<STAGES.length-1)select(idx+1,true);else if(cleared.size<STAGES.length)select(STAGES.findIndex((_,i)=>!cleared.has(i)),true);else{$('finish').hidden=false;$('finish').scrollIntoView({block:'nearest'});$('again').focus({preventScroll:true});audio([523,659,784,1047]);}});
$('again').addEventListener('click',()=>{select(0,true);window.scrollTo(0,0)});
setSound();select(embed??idx);
