// Bakery treats and the temporary reward belong to this play session.
export const KISS_DURATION_MS=60_000;
const BREADS=new Set(['croissant','bread','cream']);
export function createBakeryTreat(){
 let bread=null;
 return {
  get bread(){return bread;},
  buy(food){if(bread||!BREADS.has(food))return false;bread=food;return true;},
  offerTo(guest){if(guest!=='ai'||!bread)return null;const gift=bread;bread=null;return gift;}
 };
}
export const siblingKiss=(active,id)=>!!active&&(id===0||id===1);
export const kissEnd=now=>now+KISS_DURATION_MS;
export const kissActive=(end,now)=>end>now;
export function heartMotion(t,i,calm=false){
 const u=calm?(i+1)*.2:((t*.65+i/3)%1);
 return {x:(i-1)*.36+(calm?0:Math.sin(u*Math.PI*2)*.13),y:u*.75,alpha:calm?1:Math.min(1,u*8,(1-u)*4)};
}
export const HEART_D='M0 .82C-.18 .57-1-.01-1-.48C-1-1-.31-1.17 0-.66C.31-1.17 1-1 1-.48C1-.01.18 .57 0 .82Z';
export function canvasHeart(g,x,y,s,alpha=1){
 g.save();g.translate(x,y);g.scale(s,s);g.globalAlpha*=alpha;
 g.beginPath();g.moveTo(0,.82);g.bezierCurveTo(-.18,.57,-1,-.01,-1,-.48);g.bezierCurveTo(-1,-1,-.31,-1.17,0,-.66);g.bezierCurveTo(.31,-1.17,1,-1,1,-.48);g.bezierCurveTo(1,-.01,.18,.57,0,.82);g.closePath();g.fillStyle='#ec4b79';g.fill();g.strokeStyle='#fff1d8';g.lineWidth=.15;g.stroke();g.restore();
}

export function showKissBeam(target){
 target.replaceChildren();
 const beam=document.createElement('div');beam.className='bakery-beam';
 beam.innerHTML='<b>キュンキュンビーム！</b><svg viewBox="0 0 320 88" aria-hidden="true"><path d="M67 44Q135 17 249 19M67 44Q135 71 249 69" fill="none" stroke="#ec6797" stroke-width="6" stroke-linecap="round" stroke-dasharray="7 11"/><g fill="#ec4b79" stroke="#fff1d8" stroke-width="0.14">'+[[115,36,7],[155,26,10],[216,19,13],[139,61,8],[185,68,10],[220,70,12]].map(([x,y,s])=>'<path d="'+HEART_D+'" transform="translate('+x+' '+y+') scale('+s+')"/>').join('')+'</g><g fill="#9e315c" font-size="15" font-weight="bold"><text x="4" y="49">あいちゃん</text><text x="259" y="24">らいと</text><text x="259" y="74">れふと</text></g></svg>';
 target.append(beam);
}
