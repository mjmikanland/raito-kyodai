import {newCell,orangeCell,cellActive} from './orange-cell.mjs?v=63';
const notes={
 fruit:'みかんを じっけんだいに のせたよ。どうの いたと あえんの いたを さそう。',
 copper:'どうの いたは ＋。あえんの いたは − だよ。',
 zinc:'あえんの いたは −。２まいの いたは くっつけないよ。',
 wire:'どうせんで つないだよ。１こでは よわいね。みかんを つなぎたそう。',
 extra:'４この みかんを ちょくれつに つないだら、ちいさな あかりが ついたよ！',
 led:'LEDは、＋ と − を あわせて つなぐと ひかるよ。',
 tone:'すくない でんきで うごく メロディそうちだよ。'
};
const cell=(x,y,s)=>`<g transform="translate(${x} ${y})">
 <path d="M-32 2Q-31 27 0 29Q31 27 32 2Z" fill="#e89b4e" stroke="#a46745" stroke-width="2.2"/>
 <ellipse cy="1" rx="32" ry="17" fill="#fff0bb" stroke="#ae7146" stroke-width="2"/>
 <ellipse cy="1" rx="27" ry="13" fill="#f5af4e" stroke="#ffdd83" stroke-width="1.5"/>
 <path d="M-23 -5 22 8M-18 9 18 -7M0-12V14M-26 1H26" stroke="#ffe2a4" stroke-width="1.3"/>
 ${s.copper?'<path d="M-21 1v-26h11v25l-6 4Z" fill="#ba704d" stroke="#844d3d" stroke-width="1.7"/><text x="-21" y="-31" fill="#8d4f39">＋</text>':''}
 ${s.zinc?'<path d="M11 1v-26h11v25l-7 4Z" fill="#a5b8ba" stroke="#576d73" stroke-width="1.7"/><text x="10" y="-31" fill="#415e6b">−</text>':''}
 </g>`;
function diagram(s){
 const many=s.fruit>1,active=cellActive(s),xs=many?[52,127,202,277]:[108],y=112,x=364;
 const segments=xs.slice(0,-1).map((v,i)=>`M${v+16},${y-25}q${(xs[i+1]-v-32)/2},-24 ${xs[i+1]-v-32},0`);
 const red=`M${xs[0]-16} ${y-25}V52Q${xs[0]-16} 27 ${xs[0]+2} 27H326Q${x-10} 27 ${x-10} 50V89`;
 const black=`M${xs.at(-1)+16} ${y-25}q14-24 30-20H367q8 0 8 14v8`;
 return '<rect x="11" y="13" width="398" height="145" rx="15" fill="#f9e7c0" stroke="#c29a69" stroke-width="2"/>'+
 (!s.fruit?'<text x="145" y="96" fill="#836451">ここに みかんを おこう</text>':'')+
 (s.wired?`<g fill="none" stroke-width="3.3" stroke-linecap="round"><path d="${red}" stroke="#ab543f"/><path d="${black}" stroke="#495965"/>${segments.map(d=>`<path d="${d}" stroke="#6f7069"/>`).join('')}${active?`<path class="orange-current" d="${red}" stroke="#ffdf7d" stroke-width="2"/>`:''}</g>`:'')+
 xs.map(v=>s.fruit?cell(v,y,s):'').join('')+
 (s.device==='led'?`<g transform="translate(${x} 85)"><circle class="cell-glow" cy="-20" r="27" fill="#ffdf78" opacity="${active?.72:0}"/><path d="M-12 1v-16a12 12 0 0 1 24 0V1z" fill="${active?'#ffcc44':'#ccc0ae'}" stroke="#765a56" stroke-width="2"/><path d="M-15 0h30v5h-30z" fill="#816659"/><text x="-14" y="29" fill="#6d584c">LED</text></g>`:`<g transform="translate(${x} 76)"><rect x="-23" y="-23" width="46" height="38" rx="9" fill="#83a79b" stroke="#5b786c" stroke-width="2"/><path d="M-14-6h6l6-7V9l-6-7h-6z" fill="#fff0cc"/><text x="4" y="4" fill="${active?'#ffe280':'#557369'}">♪</text><text x="-28" y="40" fill="#6d584c">メロディ</text></g>`);
}
export function bindOrangeLab(dialog,{onComplete=()=>{}}={}){
 const $=id=>dialog.querySelector('#'+id),visual=$('orangeDrawing'),note=$('orangeNote'),sound=$('orangeSound');
 const buttons=[...dialog.querySelectorAll('[data-cell]')];let state=newCell(),audio;
 function play(){
  try{
   audio??=new AudioContext();if(audio.state==='suspended')audio.resume().catch(()=>{});
   for(const [i,n] of [523,659,784,698,880].entries()){
    const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.125;
    o.type='triangle';o.frequency.value=n;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.073,t+.018);g.gain.exponentialRampToValueAtTime(.0001,t+.18);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.19);
   }
  }catch{}
 }
 function paint(){
  const s=state;visual.innerHTML=diagram(s);visual.setAttribute('aria-label',s.fruit+'こ。'+(cellActive(s)?'でんきが ながれている。':'まだ LEDやメロディを うごかせない。'));
  for(const b of buttons){
   const k=b.dataset.cell;
   if(k==='fruit')b.disabled=!!s.fruit;
   if(k==='copper'||k==='zinc')b.disabled=!s.fruit||s[k];
   if(k==='wire')b.disabled=!s.copper||!s.zinc||s.wired;
   if(k==='extra')b.disabled=!s.wired||s.fruit>1;
   if(k==='led'||k==='tone')b.setAttribute('aria-pressed',String(s.device===k));
  }
  sound.hidden=!cellActive(s)||s.device!=='tone';
 }
 for(const b of buttons)b.onclick=()=>{
  const k=b.dataset.cell,was=cellActive(state);state=orangeCell(state,k);
  note.textContent=k==='extra'&&state.device==='tone'?'みかんを つなぎたしたら、メロディが きこえたよ！':notes[k];paint();
  if(!was&&cellActive(state))onComplete();
  if(cellActive(state)&&state.device==='tone'&&(k==='tone'||k==='extra'))play();
 };
 sound.onclick=play;
 $('orangeClose').onclick=()=>dialog.close();
 return ()=>{state=newCell();paint();note.textContent='ひろった みかんを じっけんだいに のせよう。';dialog.showModal();buttons[0].focus();};
}
