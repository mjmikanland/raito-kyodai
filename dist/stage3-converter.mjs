import {cue} from './patrol-audio.mjs?v=113';
const N=240;
const warm=N*3;
const ac=i=>Math.sin(6*Math.PI*i/N);
export function simulateConverter({bridge=false,capacitor=false,coil=false}={}){
 const input=[],after=[],filtered=[];
 let charge=0,total=0;
 const window=33;
 // Conceptual normalized display, not a component design calculator.
 for(let i=-warm;i<=N;i++){
  const source=ac(i),fixed=bridge?Math.abs(source):source;
  charge=bridge&&capacitor?Math.max(fixed,charge*Math.exp(-1/56)):fixed;
  after.push(charge);total+=charge;
  if(after.length>window)total-=after[after.length-1-window];
  if(i>=0){input.push(source);filtered.push(bridge&&coil?total/window:charge);}
 }
 const peak=Math.max(...filtered),floor=Math.min(...filtered);
 return {input,output:filtered,ripple:peak-floor,floor};
}
export const converterPass=parts=>{
 const {ripple,floor}=simulateConverter(parts);
 return !!parts.bridge&&floor>.55&&ripple<.15;
};
export function bindConverter(root,complete){
 const $=id=>root.querySelector('#'+id),buttons=[...root.querySelectorAll('[data-part]')];
 let state={},awarded=false;
 const path=(points,baseline)=>points.map((v,i)=>(i?'L':'M')+(24+i*412/(points.length-1)).toFixed(1)+' '+(baseline-v*26).toFixed(1)).join('');
 function paint(){
  const {input,output,ripple}=simulateConverter(state),ok=converterPass(state);
  $('converterIn').setAttribute('d',path(input,59));
  $('converterOut').setAttribute('d',path(output,161));
  root.dataset.converted=String(ok);
  $('converterOutLabel').textContent=ok?'出力：ゆれが小さい直流':!state.bridge?'出力：まだ交流':!state.capacitor&&!state.coil?'出力：脈打つ直流':'出力：なめらかにした直流';
  $('converterRipple').textContent=state.bridge?Math.round(ripple*100)+' / 100':'―';
  $('converterRippleMeter').value=state.bridge?Math.min(100,ripple*100):100;
  buttons.forEach(b=>{
   b.setAttribute('aria-pressed',String(!!state[b.dataset.part]));
   b.disabled=b.dataset.part!=='bridge'&&!state.bridge;
  });
  $('converterNote').textContent=ok?'クリア！ ゆれが小さくなって、ランプが安定して光ったよ。':!state.bridge?'① ダイオードブリッジを入れて、マイナス側の波を上に返そう。':!state.capacitor?'② コンデンサを入れて、波の谷を浅くしよう。':!state.coil?'③ コイルも入れて、ゆれをさらに小さくしよう。':'部品を切り替えて、波の形とゆれを見比べよう。';
  if(ok&&!awarded){awarded=true;cue('converter_ok');complete();}
 }
 buttons.forEach(b=>b.onclick=()=>{if(b.disabled)return;cue('converter_flip');const part=b.dataset.part;state[part]=!state[part];if(!state.bridge){state.capacitor=false;state.coil=false;}paint();});
 return {reset(){state={bridge:false,capacitor:false,coil:false};awarded=false;paint();}};
}
