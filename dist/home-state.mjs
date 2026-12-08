export const HOME=Object.freeze({name:'じたく',x:-8.85,z:34,bx:-19,bz:34,w:16,d:10,h:5.7,reach:3.35});
export const atHome=p=>Math.hypot(p.x-HOME.x,p.z-HOME.z)<=HOME.reach;
export const homeOn=(supply,breaker)=>supply&&!breaker;
export function breakerAction(supply,tripped){
 if(!supply)return {tripped,changed:false};
 return {tripped:!tripped,changed:true};
}

// Kitchen choices are tied to the current patrol, not prior saved mission clears.
export const nextKitchenVisit=(step,rainSeen)=>rainSeen?Math.min(2,step+1):step;
export const kitchenOptions=step=>({kettle:step>=1,micro:step>=2});
