// One writer per browser profile. Separate devices each keep their own save.
export function createSaveGuard({locks,storage,key,test=false,onError=()=>{}}){
 let expected=null,hasSnapshot=true,held=false,wants=false,releaseWriter=null,blocked=false;
 try{expected=storage.getItem(key)}catch{hasSnapshot=false;}
 function problem(code){onError(code);return false;}
 function compare(){
  if(!hasSnapshot)return 'unavailable';
  try{return storage.getItem(key)===expected?'ok':'stale';}
  catch{return 'unavailable';}
 }
 function release(){const done=releaseWriter;releaseWriter=null;held=false;done?.();}
 async function acquire(reset=false){
  if(test)return true;
  if(!reset&&held)return !blocked;
  if(wants||blocked)return false;
  wants=true;
  try{
   if(locks?.request){
    const granted=await new Promise(resolve=>{
     locks.request('patrol-writer:'+key,{mode:'exclusive',ifAvailable:true},lock=>{
      if(!lock){resolve(false);return;}
      return new Promise(done=>{releaseWriter=done;held=true;resolve(true);});
     }).catch(()=>resolve(null));
    });
    if(granted===false)return problem('busy');
    if(granted===null)return problem('unavailable');
   }else{
    // Older browsers keep a stale-write check even without Web Locks.
    held=true;
   }
   const status=compare();if(status!=='ok'){release();return problem(status);}
   return true;
  }catch{release();return problem('unavailable');}
  finally{wants=false;}
 }
 function write(next){
  if(blocked)return false;
  if(!test&&!held)return problem('busy');
  const status=test?'ok':compare();
  if(status!=='ok'){blocked=true;release();return problem(status);}
  try{storage.setItem(key,next);expected=next;return true;}
  catch{blocked=true;release();return problem('unavailable');}
 }
 return {acquire,write,release};
}
