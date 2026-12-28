// The test session is per tab. Neither parent nor embedded arcade ever accesses
// the real save keys while the fresh-start link is open.
// Public launch uses a new save slot; the original mission history stays intact.
export const PATROL_SAVE_KEY='mikan-power-patrol-release-v1';
const TEST_PREFIX='mikan-patrol:playtest:';
export const isPlaytest=(search='')=>new URLSearchParams(search).get('playtest')==='1';
export const storageKey=(key,test)=>test?TEST_PREFIX+key:key;
export function createPlayStorage(test,{resetKeys=[],scope=globalThis}={}){
 if(!test){
  // Keep regular mode storage errors visible to the original callers.
  return {getItem:k=>scope.localStorage.getItem(k),setItem:(k,v)=>scope.localStorage.setItem(k,v)};
 }
 try{
  const ss=scope.sessionStorage;
  for(const key of resetKeys)ss.removeItem(storageKey(key,true));
  return {getItem:k=>ss.getItem(storageKey(k,true)),setItem:(k,v)=>ss.setItem(storageKey(k,true),v)};
 }catch{
  const scratch=new Map();
  return {getItem:k=>scratch.get(k)??null,setItem:(k,v)=>scratch.set(k,String(v))};
 }
}
