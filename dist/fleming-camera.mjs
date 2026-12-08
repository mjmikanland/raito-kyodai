// Only landmark tensors are used. No camera frame is saved or sent.
const visionBase='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.22-rc.20250304';
const model='https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
let pending;
export function cameraModel(){
 if(!pending)pending=(async()=>{
  const {HandLandmarker,FilesetResolver}=await import(visionBase+'/vision_bundle.mjs');
  return HandLandmarker.createFromOptions(await FilesetResolver.forVisionTasks(visionBase+'/wasm'),{
   baseOptions:{modelAssetPath:model,delegate:'CPU'},runningMode:'VIDEO',numHands:1,
   minHandDetectionConfidence:.53,minHandPresenceConfidence:.53,minTrackingConfidence:.5
  });
 })().catch(e=>{pending=null;throw e;});
 return pending;
}
const sub=(a,b)=>[a.x-b.x,a.y-b.y,a.z-b.z];
const norm=v=>Math.hypot(...v);
const dot=(a,b)=>a.reduce((s,n,i)=>s+n*b[i],0);
const cos=(a,b)=>dot(a,b)/(norm(a)*norm(b)||1);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const straight=(p,i)=>.5*(cos(sub(p[i+1],p[i]),sub(p[i+3],p[i+1]))+cos(sub(p[i+2],p[i+1]),sub(p[i+3],p[i+2])));
const ratio=(p,i)=>norm(sub(p[i+3],p[i]))/(norm(sub(p[i+1],p[i]))+norm(sub(p[i+2],p[i+1]))+norm(sub(p[i+3],p[i+2]))||1);
export function judgeFleming(result,expected){
 const side=result?.handedness?.[0]?.[0]??result?.handednesses?.[0]?.[0];
 const p=result?.worldLandmarks?.[0];
 if(!p||p.length!==21||!p.every(v=>[v.x,v.y,v.z].every(Number.isFinite))||!side||side.score<.62)return 'missing';
 if(side.categoryName!==expected)return 'hand';
 const thumb=sub(p[4],p[2]), index=sub(p[8],p[5]), middle=sub(p[12],p[9]);
 if(Math.min(norm(thumb),norm(index),norm(middle))<.016)return 'shape';
 // Enforce three distinct directions, not an ordinary peace sign or palm.
 if(Math.abs(cos(thumb,index))>.59||Math.abs(cos(index,middle))>.57||Math.abs(cos(middle,thumb))>.62)return 'shape';
 // The middle finger points out from the PALM, rather than bending behind it.
 const palm=cross(sub(p[5],p[0]),sub(p[17],p[0]));
 const forward=cos(middle,palm)*(expected==='Right'?1:-1);
 if(forward<.26 || straight(p,5)<.62 || cos(sub(p[3],p[2]),sub(p[4],p[3]))<.42 || ratio(p,13)>.86 || ratio(p,17)>.86)return 'shape';
 return 'match';
}
export function holdPose(prev,state,now){
 if(state!=='match')return {since:null,at:now,progress:0};
 const since=prev.since==null||now-prev.at>280?now:prev.since;
 return {since,at:now,progress:Math.min(1,(now-since)/700)};
}
