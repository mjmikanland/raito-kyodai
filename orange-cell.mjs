// The grove marker and the simple circuit are shared by the two town renderers and the lab.
export const ORANGE_TREE={x:-8.80,z:56.60,soilX:1.98,soilZ:1.54};
export const ORANGE_PICK={x:-7.42,z:55.90,reach:2.12};
export const ORANGE_NOTE='みかんを ひろった！ あとで じっけんしつで じっけんしよう！';
export const FIRST_BAMBOO_NOTE='竹を 1本 切ったよ！ あとで 竹を つかった じっけんを してみよう。';
export const orangeNearby=p=>Math.hypot(p.x-ORANGE_PICK.x,p.z-ORANGE_PICK.z)<=ORANGE_PICK.reach;
export const newCell=()=>({fruit:0,copper:false,zinc:false,wired:false,device:'led'});
export function orangeCell(state,event){
 const s={...state};
 switch(event){
 case 'fruit': if(!s.fruit)s.fruit=1;break;
 case 'copper': if(s.fruit)s.copper=true;break;
 case 'zinc': if(s.fruit)s.zinc=true;break;
 case 'wire': if(s.copper&&s.zinc)s.wired=true;break;
 case 'extra': if(s.wired&&s.fruit===1)s.fruit=4;break;
 case 'led': case 'tone': s.device=event;break;
 }
 return s;
}
// Illustrative on/off conditions, not quantitative electrical measurements.
export const cellActive=s=>s.wired&&s.copper&&s.zinc&&s.fruit>1;
