const e=(id,a,b,d)=>({id,a,b,d});
const switcher=(id,a,b,x,y,label)=>({...e(id,a,b),kind:'switch',x,y,label});
const bulb=(id,a,b,x,y,label)=>({...e(id,a,b),kind:'lamp',x,y,label});
const gap=(a,b,x,y)=>({...e('link',a,b),kind:'gap',x,y,label:'導線'});
const simple=[e('w1','plus','a','M82 136V96H227'),switcher('A','a','b',280,96,'スイッチ'),e('w2','b','c','M333 96H517V139'),bulb('L','c','d',517,194,'電球'),e('w3','d','minus','M517 244V316H82V265')];
const repair=[...simple.slice(0,4),e('w3','d','r','M517 244V316H368'),gap('r','s',315,316),e('w4','s','minus','M262 316H82V265')];
const series=[e('w1','plus','a','M82 136V96H168'),switcher('A','a','b',221,96,'スイッチ A'),e('w2','b','c','M274 96H343'),switcher('B','c','d',396,96,'スイッチ B'),e('w3','d','f','M449 96H545V139'),bulb('L','f','g',545,194,'電球'),e('w4','g','minus','M545 244V316H82V265')];
const parallel=[e('base','plus','u','M82 136V63H198'),e('feed1','u','f1','M198 63V110H269'),e('feed2','f1','f2','M269 110H198V244H269'),switcher('A','f1','a',322,110,'スイッチ A'),switcher('B','f2','b',322,244,'スイッチ B'),e('run1','a','l1','M375 110H434'),e('run2','b','l2','M375 244H434'),{...bulb('L','l1','r1',491,110,'灯台'),side:true},{...bulb('R','l2','r2',491,244,'パン屋'),side:true},e('right1','r1','r2','M547 110H571V244H547'),e('return','r2','minus','M547 244H571V360H82V265')];
parallel.splice(1,2,e('v1','u','j1','M198 63V110'),e('feed1','j1','f1','M198 110H269'),e('v2','j1','j2','M198 110V244'),e('feed2','j2','f2','M198 244H269'));
parallel.splice(-2,2,e('out1','r1','k1','M547 110H571'),e('out2','r2','k2','M547 244H571'),e('v3','k1','k2','M571 110V244'),e('return','k2','minus','M571 244V360H82V265'));
export const STAGES=[
 {tab:'最初の灯り',name:'はじめての点灯',mission:'スイッチを入れて、研究所の電球をひとつ灯そう。',edges:simple,start:{A:false},goal:['L'],hint:'スイッチを押すと、離れていた接点がくっつくよ。',learn:'スイッチを閉じると、電池の＋から電球を通り、−に戻る道ができる。ひとまわりの道を「回路」と呼ぶよ。'},
 {tab:'導線修理',name:'切れた導線をつなごう',mission:'スイッチはオンなのに真っ暗。切れている場所を見つけて、電球を灯そう。',edges:repair,start:{A:true,link:false},goal:['L'],hint:'下の導線を見てね。電気の道は、1か所でも切れていると流れない。',learn:'スイッチがオンでも、途中で道が切れていると電流は流れない。電池の両端までつながっているか見てみよう。'},
 {tab:'直列',name:'ふたつの関所',mission:'スイッチがひとつの道に2個。どうすれば電球がつくかな？',edges:series,start:{A:false,B:false},goal:['L'],hint:'A と B は同じ道にある。片方だけをオンにしてから、もう片方を試してみよう。',learn:'AとBが「直列」につながっていると、どちらか一方がオフでも道が切れる。両方をオンにすると点灯するよ。'},
 {tab:'並列',name:'パン屋だけに、灯りを',mission:'灯台は消したまま、パン屋だけを明るくしよう。',edges:parallel,start:{A:false,B:false},goal:['R'],hint:'上の枝は灯台、下の枝はパン屋。どちらの枝をつなげばいいかな？',learn:'枝分かれした「並列」の回路では、それぞれの枝に電流の通り道を作れる。片方だけを灯すこともできるよ。'},
 {tab:'予想クイズ',name:'消えるのはどっち？',mission:'まず灯台とパン屋の両方を灯そう。そのあと、スイッチを切ったときの変化を予想！',edges:parallel,start:{A:false,B:false},goal:['L','R'],quiz:true,hint:'A は灯台の枝。A を切ったら、B の枝には電池までの道が残るかな？',learn:'Aをオフにしても、Bの回路はつながったまま。実際に消えるのは灯台だけで、パン屋は点灯し続けるよ。'}
];
export function evaluate(edges,state){
 const active=edges.filter(d=>!['switch','gap'].includes(d.kind)||state[d.id]);
 const adj={};for(const x of active){(adj[x.a]??=[]).push([x.b,x]);(adj[x.b]??=[]).push([x.a,x]);}
 const flow=new Set, lit=new Set;let short=false;
 function visit(n,seen,path){
  if(n==='minus'){
   if(!path.some(x=>x.kind==='lamp')){short=true;return;}
   for(const x of path){flow.add(x.id);if(x.kind==='lamp')lit.add(x.id);}return;
  }
  for(const [other,x] of adj[n]??[])if(!seen.has(other))visit(other,new Set([...seen,other]),[...path,x]);
 }
 visit('plus',new Set(['plus']),[]);
 return {flow,lit,short};
}
export function matches(stage,lit){return lit.size===stage.goal.length&&stage.goal.every(x=>lit.has(x))}
