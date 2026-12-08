import {ARCADE} from './arcade-location.mjs';
import {BAKERY,CONVENIENCE} from './solar-mission.mjs?v=115';
// Anchors are on the bakery, convenience store and arcade roofs; the paper
// speech bubbles sit well above them with a tail pointing back down.
export const CHEER_ANCHORS=[
 {x:BAKERY.bx,y:BAKERY.h+4.6,z:BAKERY.bz},
 {x:CONVENIENCE.bx-2.0,y:CONVENIENCE.h+6.0,z:CONVENIENCE.bz-1.6},
 {x:ARCADE.bx-1.2,y:ARCADE.h+2.95,z:ARCADE.bz+1.8}
];
export const POWER_BEAT=1.68;
export const CHEER_BEAT=4.25;
export const CHEER_DONE=POWER_BEAT+CHEER_BEAT;
