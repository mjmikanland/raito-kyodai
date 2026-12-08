import * as T from './vendor/three.module.min.js';
import {GLTFLoader} from './vendor/jsm/loaders/GLTFLoader.js';
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export async function fishModelView(canvas,id){
 const ctx=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
 if(!ctx)return null;
 const r=new T.WebGLRenderer({canvas,context:ctx,alpha:true,antialias:true});r.setClearColor(0,0);r.setPixelRatio(Math.min(devicePixelRatio,1.65));
 const s=new T.Scene();s.add(new T.HemisphereLight(0xfffae9,0x858d8f,2.2));
 const sun=new T.DirectionalLight(0xffedcb,2.2);sun.position.set(1,3,3);s.add(sun);
 let data;
 try{data=await new GLTFLoader().loadAsync('./props/river-fish/'+id+'.glb');}
 catch{r.dispose();return null;}
 const model=data.scene,b=new T.Box3().setFromObject(model),size=b.getSize(new T.Vector3()),mid=b.getCenter(new T.Vector3());
 const extent=Math.max(size.x,size.y,size.z);
 model.position.sub(mid);
 const pivot=new T.Group();pivot.add(model);s.add(pivot);
 const c=new T.OrthographicCamera();c.near=.001;c.far=extent*20;c.position.set(size.z>size.x?2.6*extent:.10*extent,.34*extent,size.z>size.x?.10*extent:2.6*extent);c.lookAt(0,0,0);
 let frame=0,start=performance.now(),last=start;
 const mix=new T.AnimationMixer(model);if(data.animations.length&&!reduced())mix.clipAction(data.animations[0]).play();
 const draw=now=>{
  if(!canvas.isConnected||canvas.hidden||!canvas.clientWidth)return;
  const w=canvas.clientWidth,h=canvas.clientHeight,a=w/h;
  c.left=-extent*.70;c.right=extent*.70;c.top=extent*.70/a;c.bottom=-extent*.70/a;c.updateProjectionMatrix();
  if(Math.abs(w*r.getPixelRatio()-canvas.width)>1||Math.abs(h*r.getPixelRatio()-canvas.height)>1)r.setSize(w,h,false);
  if(!reduced()){pivot.rotation.y=Math.sin((now-start)/1100)*.42;mix.update(Math.min(.05,(now-last)/1000));}
  last=now;r.render(s,c);frame=requestAnimationFrame(draw);
 };
 return {
  start(){frame=requestAnimationFrame(draw);},
  dispose(){cancelAnimationFrame(frame);r.dispose();model.traverse(o=>{if(o.isMesh){o.geometry.dispose();for(const m of [o.material].flat())m.dispose();}});}
 };
}
