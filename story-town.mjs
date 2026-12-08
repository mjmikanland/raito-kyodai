// Shared palette and visual styles for the two renderers. Gameplay coordinates are unchanged.
export const PLASTER=[0xffeccd,0xffd5df,0xdbf0de,0xd6eff5,0xffe1c0,0xeee0f6];
export const ROOFS=[0x81bcca,0xd78299,0x85b499,0x8aa9c9,0xe4a06a,0xad95c7];
export const STORY=[
 {body:0xfff2dc,roof:0xc3e7ec,door:0xf6a53d,kind:'bulb'},
 {body:0xffdeea,roof:0xd583a8,door:0xbe6a9c,kind:'shops'},
 {body:0xd8ecd0,roof:0x7eab8e,door:0x568e72,kind:'power'},
 {body:0xffe4b5,roof:0xe8a371,door:0xc87146,kind:'bread'},
 {body:0xffead9,roof:0x87bbd3,door:0x4992ad,kind:'lighthouse'}
];
export const PAINT={ink:0x5a4d59,warm:0xffeab4,shade:0xcbb2a0,glass:0x83bfd0,off:0x608390,lawn:0x9dbb83,road:0x626e83,leaf:0x7eab77,rose:0xe9a7bf,wood:0x926d63};
export function design(loc,n=0){if(loc===-2)return {body:0xffe2b6,roof:0x80aa96,door:0x618b78,kind:"cottage"};return STORY[loc]??{body:PLASTER[n%6],roof:ROOFS[(n*5+1)%6],door:ROOFS[(n*5+3)%6],kind:n%3===0?'dome':'cottage'};}
export const coverage=(kind,h)=>kind==='bulb'?.98*h:kind==='lighthouse'?1.2*h:kind==='dome'?.83*h:.79*h;
// Fixed geographic entrance, independent of the viewing angle.
export function entranceSide(cx,cz,w,d,entry){
 if(!entry)return 'south';
 const dx=(entry.x-cx)/w,dz=(entry.z-cz)/d;
 return Math.abs(dx)>Math.abs(dz)?dx<0?'west':'east':dz<0?'north':'south';
}
