export const liveCast=['Isomaru','Mikan','Kukizo'];
export const keys=['BassPick','DrumArmL','DrumArmR','GuitarPick'];
export const pulse=(t,tempo,phase=0)=>Math.sin(t*tempo+phase);
export function castMotion(i,t,lit,allowed=true){
 const amp=allowed?(lit?1:.30):0;
 return {roll:pulse(t,7.7,i*.8)*[.060,.037,.092][i]*amp,
         nod:pulse(t,7.7,i*.9)*[.045,.028,.056][i]*amp};
}
const strike=p=>Math.pow(.5+.5*Math.sin(p),3);
export function instrumentMotion(i,t,lit,allowed=true){
 const amp=allowed?(lit?1:.36):0;
 if(i===0)return {x:pulse(t,15.4)*.075*amp,z:pulse(t,15.4,.4)*.26*amp};
 if(i===3)return {x:pulse(t,15.4,.5)*.12*amp,z:pulse(t,15.4)*.42*amp};
 const contact=strike(t*7.7+(i===1?0:Math.PI));
 return {x:(-.035+contact*.81)*amp,z:(i===1?-1:1)*contact*.16*amp};
}
export const stillParts=[[0,318],[318,364],[682,318]];
