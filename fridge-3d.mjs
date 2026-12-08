import * as T from './vendor/three.module.min.js';
import {GLTFLoader} from './vendor/jsm/loaders/GLTFLoader.js';

export function fridgeScene(canvas,ready){
 let renderer;
 try{
  const ctx=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
  if(!ctx)return null;
  renderer=new T.WebGLRenderer({canvas,context:ctx,alpha:true,antialias:true});
 }catch{return null;}
 const scene=new T.Scene(),aspect=416/484,h=2.88;
 const camera=new T.OrthographicCamera(-h*aspect/2,h*aspect/2,h/2,-h/2,.05,18);
 camera.position.set(2.0,2.67,7);camera.lookAt(-.33,1.10,.12);
 renderer.setSize(416,484,false);renderer.setClearColor(0x000000,0);
 renderer.outputColorSpace=T.SRGBColorSpace;
 scene.add(new T.HemisphereLight(0xffedcd,0x778e96,2.0));
 const key=new T.DirectionalLight(0xffeacb,2.42);key.position.set(-3.5,6,5);scene.add(key);
 const fill=new T.DirectionalLight(0xb1d1dd,1.1);fill.position.set(4,1,2);scene.add(fill);
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let hinge=null,desired=false,handle=0;
 const render=()=>renderer.render(scene,camera);
 const setOpen=open=>{
  desired=!!open;if(!hinge)return;
  cancelAnimationFrame(handle);
  const from=hinge.rotation.y,target=desired?-1.92:0,start=performance.now();
  if(reduced.matches||Math.abs(from-target)<.003){hinge.rotation.y=target;render();return;}
  const tick=t=>{
   const k=Math.min(1,(t-start)/295);
   hinge.rotation.y=from+(target-from)*(1-(1-k)**3);render();
   if(k<1)handle=requestAnimationFrame(tick);
  };
  handle=requestAnimationFrame(tick);
 };
 canvas.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(handle);ready(false);});
 new GLTFLoader().load('./props/kitchen-fridge.glb?v=50',({scene:model})=>{
  hinge=model.getObjectByName('Fridge_Door_Hinge');
  if(!hinge){renderer.dispose();return;}
  scene.add(model);hinge.rotation.y=desired?-1.92:0;render();ready(true);
 },undefined,()=>renderer.dispose());
 return {setOpen};
}
