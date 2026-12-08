export const ORANGE_HOUSE=Object.freeze({name:'みかんの 木の おうち',x:-9.8,z:59.3,bx:-13,bz:59.3,w:4.8,d:4.4,h:3.5,reach:2.4});
export const atOrangeHouse=p=>Math.hypot(p.x-ORANGE_HOUSE.x,p.z-ORANGE_HOUSE.z)<=ORANGE_HOUSE.reach;
export const readOrangeHouse=n=>['ready','lit'].includes(n)?n:'locked';
export function advanceOrangeHouse(state,event){
 return state==='locked'&&event==='experiment'?'ready':state==='ready'&&event==='lamp'?'lit':state;
}
export const newHouseCircuit=()=>({copper:false,zinc:false,positive:null,negative:null,on:false});
export function houseCircuit(s,action){
 if(s.on)return s;
 if(action==='copper'||action==='zinc')return {...s,[action]:true};
 if(!s.copper||!s.zinc)return s;
 if(action==='red-copper')return {...s,positive:'copper'};
 if(action==='red-zinc')return {...s,positive:'zinc'};
 if(action==='black-copper')return {...s,negative:'copper'};
 if(action==='black-zinc')return {...s,negative:'zinc'};
 if(action==='switch'&&s.positive==='copper'&&s.negative==='zinc')return {...s,on:true};
 return s;
}
const SVG=`<svg viewBox="0 0 480 248" aria-hidden="true">
 <defs><radialGradient id="houseOrangeLight"><stop stop-color="#fff1a5" stop-opacity=".90"/><stop offset="1" stop-color="#ffd272" stop-opacity="0"/></radialGradient></defs>
 <path d="M8 137V64L240 10l232 54v73" fill="#eed6a5" stroke="#997056" stroke-width="4"/>
 <path d="M9 137h461v103H9z" fill="#d2a981"/>
 <path d="M9 137h461M51 240l92-103m66 103 25-103m74 103-25-103m126 103-91-103" stroke="#b78d68" stroke-width="2" fill="none"/>
 <path d="M338 132v-37m-38 42h71" fill="none" stroke="#8b6959" stroke-width="6" stroke-linecap="round"/>
 <ellipse class="house-bulb-glow" cx="339" cy="87" rx="112" ry="82" fill="url(#houseOrangeLight)"/>
 <path class="house-orange-lamp" d="M324 101v-13c-10-8-12-14-12-22 0-29 53-29 53 0 0 8-2 14-12 22v13z" fill="#aea69b" stroke="#76594d" stroke-width="4"/>
 <path d="M323 101h31v9h-31z" fill="#856558"/>
 <ellipse cx="150" cy="205" rx="100" ry="19" fill="#9b6d58" opacity=".35"/>
 <path d="M60 150c6 53 38 64 91 64s86-18 92-64" fill="#dd8b44" stroke="#9d6442" stroke-width="4"/>
 <ellipse cx="151" cy="149" rx="91" ry="38" fill="#fff0af" stroke="#a7774d" stroke-width="4"/>
 <ellipse cx="151" cy="149" rx="80" ry="29" fill="#eeb257"/>
 <path d="M74 150h154m-77-27v53m-61-46 121 38m0-38-121 38" stroke="#ffe5a8" opacity=".84" stroke-width="4"/>
 <circle cx="150" cy="148" r="7" fill="#ffeaba"/>
 <g class="house-red-line" fill="none" stroke="#ae5940" stroke-width="5" stroke-linecap="round"><path class="red-ok" d="M105 96C108 31 256 18 324 56"/><path class="red-wrong" d="M185 96C170 36 278 19 324 56"/></g>
 <g class="house-black-line" fill="none" stroke="#52656b" stroke-width="5" stroke-linecap="round"><path class="black-ok" d="M185 96C248 42 329 49 355 55"/><path class="black-wrong" d="M105 96C150 47 297 53 355 55"/></g>
 <path class="house-electrode-cu" d="m94 91 22-2v55l-19 8z" fill="#b97753" stroke="#925c45" stroke-width="3"/>
 <path class="house-electrode-zn" d="m174 91 23-2v55l-20 8z" fill="#b3c3c2" stroke="#708482" stroke-width="3"/>
 <text x="94" y="177" fill="#8c4f39">＋</text><text x="177" y="177" fill="#48666b">−</text>
 </svg>`;
export function bindOrangeHouse(dialog,{complete,stage,getOpen}){
 const $=n=>dialog.querySelector('#'+n);
 const illustration=$('houseOrangeDrawing'),note=$('houseOrangeNote');
 const buttons=[...dialog.querySelectorAll('[data-house-cell]')];
 let s=newHouseCircuit();
 illustration.innerHTML=SVG;
 function paint(){
  dialog.dataset.copper=String(s.copper);dialog.dataset.zinc=String(s.zinc);
  dialog.dataset.red=s.positive||'';dialog.dataset.black=s.negative||'';dialog.dataset.on=String(s.on);
  for(const b of buttons){
   const id=b.dataset.houseCell;
   b.disabled=!!s.on || (id==='copper'?s.copper:id==='zinc'?s.zinc:id==='switch'?!(s.positive&&s.negative):!(s.copper&&s.zinc));
   if(id.includes('-'))b.setAttribute('aria-pressed',String((id.startsWith('red-')?s.positive:s.negative)===id.split('-')[1]));
  }
 }
 for(const b of buttons)b.onclick=()=>{
  const action=b.dataset.houseCell;s=houseCircuit(s,action);paint();
  if(s.on){complete();note.textContent='ついた！ おおきな みかんの でんきで、おうちの ランプが ひかったよ。';}
  else if(action==='switch')note.textContent='まだ つかないね。あかいせんは どうの ＋、くろいせんは あえんの − へ。';
  else if(s.positive&&s.negative)note.textContent='せんが つながったよ。スイッチで たしかめよう！';
  else if(s.copper&&s.zinc)note.textContent='あかいせん と くろいせん。どっちの いたに つなぐ？';
  else note.textContent='もう いちまいの いたも さしてみよう。';
 };
 $('houseOrangeClose').onclick=()=>dialog.close();
 $('houseOrangeRetry').onclick=()=>{s=newHouseCircuit();paint();note.textContent='２まいの いたを おおきな みかんに さそう。';};
 return ()=>{
  s=stage()==='lit'?{copper:true,zinc:true,positive:'copper',negative:'zinc',on:true}:newHouseCircuit();
  paint();note.textContent=s.on?'おうちの ランプが ついているよ。':'おおきな みかんで、くらい おうちに あかりを つけよう！';
  dialog.showModal();
 };
}
