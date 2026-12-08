// Fixture is by the lab's east entrance. Play interaction is at ground level.
export const PORCH={x:-7.31,z:19.55,y:3.35,name:'外の 電球'};
// Stand out from the wall; point at the fixture itself, not the stand spot.
export const PORCH_STOP={x:-5.95,z:PORCH.z,name:PORCH.name};
export const PORCH_ARROW={x:PORCH.x+.07,y:PORCH.y+1.35,z:PORCH.z,porch:true};
export const BULB_REACH=2.7;
export const REPLACE_BULB='電球を交換しよう';
