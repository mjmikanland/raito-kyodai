import {LIVE_STAGE,LIVE_AUDIENCE_Z} from './live-generator.mjs?v=132';

// Off the road in front of the stage, clear of the access path to the generator.
export const UGBEATS=Object.freeze({name:'ゆーじーびーつくん',x:LIVE_STAGE.x+2.5,z:LIVE_AUDIENCE_Z,yaw:-Math.PI+.32,height:2.05});
export const ugbeatsModel=new URL('./characters/ugbeats.glb?v=140',import.meta.url);
export const ugbeatsAtlas=new URL('./characters/ugbeats-views.webp?v=140',import.meta.url);
export const ugbeatsView=(cameraYaw,yaw=UGBEATS.yaw)=>(Math.round((cameraYaw-yaw)/(Math.PI/2))%4+4)%4;
