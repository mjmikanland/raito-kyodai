export const prizes=[
 {id:0,name:'みかん',x:-1.05,z:-.65,color:'#f58a20'},
 {id:1,name:'レモン',x:.55,z:-.65,color:'#e8c447'},
 {id:2,name:'青みかん',x:1.1,z:.65,color:'#81b94e'},
 {id:3,name:'夕焼け',x:-.7,z:.65,color:'#ef985b'},
 {id:4,name:'らいと',x:1.52,z:-.75,color:'#f03732',sprite:'light'},
 {id:5,name:'れふと',x:.20,z:.50,color:'#12a4e9',sprite:'left'},
 {id:6,name:'カクカクShiro',x:-.18,z:-1.12,color:'#f3eedb',sprite:'shiro',asset:'shiro-arcade.webp'}
];
export const PRIZE_COUNT=prizes.length;
export function targetPrize(x,z){
 let id=-1,best=.43;
 for(const p of prizes){
  const d=Math.hypot(x-p.x,z-p.z);if(d<best){best=d;id=p.id;}
 }
 return id;
}
