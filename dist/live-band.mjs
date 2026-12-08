import {liveCast,keys,castMotion,instrumentMotion} from './live-band-motion.mjs';
import * as T from './vendor/three.module.min.js';
import {GLTFLoader} from './vendor/jsm/loaders/GLTFLoader.js';

export const bandModel=new URL('./props/broories-stage.glb?v=97',import.meta.url);
export const bandStill=new URL('./props/broories-stage.webp?v=97',import.meta.url);
let packed;
function fetchBand(){
 if(!packed) packed=new GLTFLoader().loadAsync(bandModel.href)
  .then(({scene})=>scene).catch(error=>{packed=null;throw error;});
 return packed;
}
const quiet=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const partsByRoot=new WeakMap();
export function bandPose(root,t,lit,allowed=true){
 let parts=partsByRoot.get(root);
 if(!parts){
  parts={cast:liveCast.map(n=>root.getObjectByName(n)),joints:keys.map(n=>root.getObjectByName(n))};
  partsByRoot.set(root,parts);
 }
 for(const [i,part] of parts.cast.entries())if(part){
  const {roll,nod}=castMotion(i,t,lit,allowed);part.rotation.z=roll;part.rotation.x=nod;
 }
 for(const [i,joint] of parts.joints.entries())if(joint){
  const {x,z}=instrumentMotion(i,t,lit,allowed);joint.rotation.x=x;joint.rotation.z=z;
 }
}
export function attachBand(parent){
 let root,loading=false,failed=false,reduced=quiet();
 return { get ready(){return !!root;}, update(t,lit,near){
  if(near&&!root&&!loading&&!failed){
   loading=true;
   fetchBand().then(model=>{root=model.clone(true);parent.add(root);})
    .catch(()=>{failed=true;}).finally(()=>{loading=false;});
  }
  if(root){root.visible=near;if(near)bandPose(root,t,lit,!reduced);}
 }};
}
// One lazy canvas for the close-up; the same asset is shared with the town.
export function liveBandPreview(dialog){
 const frame=dialog?.querySelector('.live-photo'),canvas=frame?.querySelector('canvas');
 if(!canvas)return ()=>{};
 let renderer,draw,tried=false,lastLit=null,angle=0,startX=null,baseAngle=0;
 const reduced=quiet();
 canvas.addEventListener('pointerdown',e=>{startX=e.clientX;baseAngle=angle;canvas.setPointerCapture(e.pointerId);});
 canvas.addEventListener('pointermove',e=>{if(startX!==null)angle=T.MathUtils.clamp(baseAngle+(e.clientX-startX)*.006,-.52,.52);});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,()=>{startX=null;});
 canvas.addEventListener('webglcontextlost',()=>{delete frame.dataset.three;draw=null;});
 return t=>{
  if(!dialog.open)return;
  if(!tried){
   tried=true;
   try {
    const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
    if(!gl)return;
    fetchBand().then(model=>{
    renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true});
    renderer.setPixelRatio(Math.min(1.5,devicePixelRatio||1));
    renderer.outputColorSpace=T.SRGBColorSpace;
    renderer.toneMapping=T.ACESFilmicToneMapping;
    const scene=new T.Scene(),root=model.clone(true);scene.add(root);
    const camera=new T.OrthographicCamera(-3.8,3.8,1.6,-1.6,.1,35);
    const amb=new T.HemisphereLight(0xffefd5,0xc4a5db,.83);scene.add(amb);
    const warm=new T.DirectionalLight(0xffdfb0,2.25),rim=new T.DirectionalLight(0xdab4ff,.8);
    warm.position.set(-3,6,7);rim.position.set(3,5,-3);scene.add(warm,rim);
    const wMat=new T.MeshStandardMaterial({color:0x866286,roughness:1});
    const floor=new T.Mesh(new T.BoxGeometry(8,.17,3.05),wMat);floor.position.y=-.086;scene.add(floor);
    let w=0,h=0,prevAngle;
    draw=(time,lit)=>{
     const cw=frame.clientWidth,ch=frame.clientHeight;
     if(!cw||!ch)return;
     const resized=cw!==w||ch!==h;
     if(resized){w=cw;h=ch;renderer.setSize(w,h,false);camera.top=3.8*h/w;camera.bottom=-camera.top;camera.updateProjectionMatrix();}
     if(!resized&&lastLit===lit&&angle===prevAngle&&reduced)return;
     lastLit=lit;prevAngle=angle;
     amb.intensity=lit?1.4:.74;warm.intensity=lit?2.3:.19;rim.intensity=lit?.95:.18;
     wMat.color.setHex(lit?0xa36f90:0x554763);
     camera.position.set(Math.sin(angle)*9,3.65,Math.cos(angle)*9);
     camera.lookAt(0,1.09,0);
     bandPose(root,time,lit,!reduced);
     renderer.render(scene,camera);frame.dataset.three='on';
    };
    }).catch(()=>{});
   }catch{}
  }
  draw?.(t,dialog.dataset.step==='2');
 };
}
