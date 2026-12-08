export const RIVER={z0:-83,z1:83,half:1.78,bridges:[-48,0,27,48]};
export const riverX=z=>75.32+.42*Math.sin(z*.048);
export const onBridge=(z,r=0)=>RIVER.bridges.some(b=>Math.abs(z-b)<=2.35-r);
export const riverBlocks=(x,z,r=0)=>Math.abs(x-riverX(z))<RIVER.half+r&&!onBridge(z,r);
export const HYDRO=Object.freeze({id:'hydro',name:'川の 水車',x:70.1,z:22.4,reach:3.25});
export const WIND=Object.freeze({id:'wind',name:'山の 風車',x:-62.5,z:69.0,reach:3.25,bx:-65.5,bz:71});
export const poweredRenewable=(s,kind)=>kind==='hydro'?s==='wind'||s==='done':s==='done';
export const renewableAt=(s,p)=>[HYDRO,WIND].find(o=>(o===HYDRO?s!=='locked':['wind','done'].includes(s))&&Math.hypot(p.x-o.x,p.z-o.z)<=o.reach);
export const nextRenewable=s=>s==='hydro'?HYDRO:s==='wind'?WIND:null;
export const initialRenewable=(solar,s)=>solar!=='done'?'locked':['wind','done'].includes(s)?s:'hydro';
export const renewableNext=(s,kind)=>s==='hydro'&&kind==='hydro'?'wind':s==='wind'&&kind==='wind'?'done':s;

const modules={
 hydro:{title:'水車で でんきを つくろう',steps:['水門を あける','水車と 発電機を つなぐ','でんきを とどける'],notes:['川の 水を 水車へ ながそう。','水の力で 水車が 回った！ 発電機に つなごう。','水車の 回る力で でんきが できた！','水車で でんきが ついた！ 川むこうの たんぼに 水が ながれるよ。']},
 wind:{title:'風車で でんきを つくろう',steps:['風車を たてる','羽根を 風に むける','でんきを とどける'],notes:['山の 風が あたる ところに 風車を たてよう。','風車が たったよ！ 風が くる ほうへ 羽根を むけよう。','風で 羽根が 回った！ ランプへ つなごう。','風の力で ランプが ついた！ 太陽・水・風、３つの 発電を みつけたよ。']}
};
export function generationDiagram(kind,n){
 const water=kind==='hydro';let scene=water?`<path d="M13 167q70-35 140-8t134 0 120 2v55H13z" fill="#8ec4c4"/><path d="M20 181q56-22 104-12m98 21q54-26 100-16" stroke="#dbf2dd" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path class="gen-gate" d="M86 99v70h49V99Z" fill="#b5825a" stroke="#89624f" stroke-width="4"/><path d="M75 101v81m67-80v81" stroke="#98765d" stroke-width="6"/><path class="gen-flow" d="M30 169q30 5 61-2t70-3" stroke="#e1f3e1" stroke-width="5" stroke-dasharray="10 10" fill="none"/>`:`<path d="M9 194q62-67 134-69 58-67 142-9 60-11 126 68v37H9Z" fill="#b6c894"/><path class="gen-flow" d="M25 54h73m-52 17h78m-90 19h49" stroke="#fff5d5" stroke-width="4" fill="none" stroke-dasharray="10 11" stroke-linecap="round"/>
 <path class="gen-tower" d="M187 195 202 92l11 103Z" fill="#f3ebcd" stroke="#97806b" stroke-width="4"/>`;
 const rotor=water?`<circle r="49" fill="#9a7057" stroke="#6e554b" stroke-width="4"/><circle r="39" fill="#dfaa70" stroke="#f0c788" stroke-width="4"/>${Array.from({length:8},(_,i)=>`<path d="M-5-55h10v57h-10z" fill="#96684c" transform="rotate(${i*45})"/>`).join('')}`:`${[0,120,240].map(a=>`<path d="M0 0q-22-52-7-60 12-3 13 16q-4 16-1 44Z" fill="#fff4d6" stroke="#a28771" stroke-width="3" transform="rotate(${a})"/>`).join('')}`;
 return `<svg aria-hidden="true" viewBox="0 0 420 223"><rect x="8" y="7" width="404" height="211" rx="16" fill="${water?'#e8deae':'#c8dee1'}" stroke="#b58e69" stroke-width="3"/>${scene}
 <g transform="translate(201 ${water?'138':'95'})"><g class="gen-rotor">${rotor}<circle r="11" fill="#af8362" stroke="#755448" stroke-width="3"/></g></g>
 <path class="gen-power" d="M215 132h43v45h70v-70" stroke="#af7050" stroke-width="4" fill="none" stroke-dasharray="8 5"/>
 <circle class="gen-halo" cx="327" cy="100" r="33" fill="#ffdf7e"/>
 <path class="gen-lamp" d="M313 117v-10c-12-12-8-26 14-26s26 14 14 26v10Z" fill="#b9ac9a" stroke="#775d54" stroke-width="3"/><path d="M314 117h26v7h-26z" fill="#715e51"/>
 </svg>`;
}
export function bindGeneration(dialog,{complete,powered}){
 let kind='hydro',step=0;
 const $=n=>dialog.querySelector('#'+n),drawing=$('genDrawing'),go=$('genStep'),note=$('genNote');
 function paint(){
  dialog.dataset.kind=kind;dialog.dataset.step=step;
  $('genTitle').textContent=modules[kind].title;drawing.innerHTML=generationDiagram(kind,step);
  go.hidden=step===3;go.textContent=modules[kind].steps[step]??'できた！';
  note.textContent=modules[kind].notes[step];
 }
 go.onclick=()=>{if(step<3){step++;paint();if(step===3){complete(kind);$('genClose').focus();}}};
 $('genClose').onclick=()=>dialog.close();
 $('genRetry').onclick=()=>{step=0;paint();go.focus()};
 return (m)=>{kind=m;step=powered(m)?3:0;paint();dialog.showModal();(step===3?$('genClose'):go).focus();};
}
