import * as T from './vendor/three.module.min.js';
import {GLTFLoader} from './vendor/jsm/loaders/GLTFLoader.js';

const root='./props/kitchen-library/';
export async function toastScene(canvas,hit,change){
 const ctx=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power'});
 if(!ctx)return null;
 const renderer=new T.WebGLRenderer({canvas,context:ctx,antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
 const scene=new T.Scene();scene.background=new T.Color('#ffefd5');
 const camera=new T.OrthographicCamera(-.58,.58,.35,-.35,.02,12);
 camera.position.set(.64,.72,1.4);camera.lookAt(0,.129,0);
 scene.add(new T.HemisphereLight(0xffe8ce,0xa19b9d,2.6));
 const sun=new T.DirectionalLight(0xffeccb,2.35);sun.position.set(-.8,2,1);scene.add(sun);
 const fill=new T.DirectionalLight(0xffc698,1);fill.position.set(1,.7,-.4);scene.add(fill);
 const mat=(color,roughness=.9)=>new T.MeshStandardMaterial({color,roughness});
 const wood=mat('#e0b77d'),dark=mat('#be8d67'),guide=mat('#e3aa75');
 const table=new T.Mesh(new T.BoxGeometry(2.25,.037,1.28),wood);table.position.set(0,-.021,0);scene.add(table);
 for(let j=-5;j<=5;j++){const line=new T.Mesh(new T.BoxGeometry(2.23,.001,.002),dark);line.position.set(0,-.001,j*.095);scene.add(line);}
 const loader=new GLTFLoader();
 let toaster,bread,board;
 try{[toaster,bread,board]=await Promise.all(['toaster','bread','board'].map(name=>loader.loadAsync(root+name+'.glb').then(x=>x.scene)));}
 catch{renderer.dispose();return null;}
 toaster.position.set(.225,0,-.015);toaster.userData.action='toaster';scene.add(toaster);
 board.position.set(-.255,0,.045);board.scale.set(.88,.88,.78);board.rotation.y=-.27;board.userData.action='bread';scene.add(board);
 const loaf=bread.clone(true);loaf.position.set(-.25,.047,.035);loaf.userData.action='bread';scene.add(loaf);
 const slices=[bread.clone(true),bread.clone(true)],map=[];
 for(const [i,b] of slices.entries()){
  b.userData.action='toaster';b.rotation.y=Math.PI/2;b.scale.set(.55,.79,.20);b.position.set(.225+(i===0?-.065:.065),.088,-.015);
  b.traverse(o=>{if(o.isMesh){
   const all=[o.material].flat().map(m=>m.clone());
   for(const m of all){map.push([m,m.color.clone()]);}
   o.material=Array.isArray(o.material)?all:all[0];
  }});
  scene.add(b);
 }
 const lever=[];
 toaster.traverse(o=>{
  if(!o.isMesh)return;o.geometry.computeBoundingBox();const bounds=o.geometry.boundingBox;
  if(bounds.min.x>.14)lever.push(o);
 });
 const slot=new T.MeshStandardMaterial({color:'#442d2a',emissive:'#eb6722',emissiveIntensity:0});
 for(const x of [.225-.065,.225+.065]){
  const h=new T.Mesh(new T.BoxGeometry(.035,.001,.137),slot);h.position.set(x,.213,-.015);scene.add(h);
 }
 const badge=new T.Mesh(new T.CircleGeometry(.016,22),guide);badge.position.set(.225,.083,.112);scene.add(badge);
 const ray=new T.Raycaster();let ok=true,last=null;
 const render=()=>{
  if(!ok||!canvas.clientWidth||!canvas.clientHeight)return;
  const w=canvas.clientWidth,h=canvas.clientHeight,a=w/h;
  camera.left=-.53;camera.right=.53;camera.top=.53/a;camera.bottom=-.53/a;camera.updateProjectionMatrix();
  const pr=renderer.getPixelRatio();
  if(Math.abs(canvas.width-w*pr)>1||Math.abs(canvas.height-h*pr)>1)renderer.setSize(w,h,false);
  renderer.render(scene,camera);
 };
 const resize=new ResizeObserver(render);resize.observe(canvas);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false;change(false);});
 canvas.addEventListener('webglcontextrestored',()=>{ok=true;change(true);if(last)update(last);});
 canvas.addEventListener('click',e=>{
  if(!ok)return;
  const r=canvas.getBoundingClientRect();
  ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),camera);
  for(const h of ray.intersectObjects([loaf,board,toaster,...slices],true)){
   let p=h.object;if(!p.visible)continue;
   while(p&&!p.userData.action){p=p.parent;if(p&&!p.visible){p=null;break;}}
   if(p){hit(p.userData.action);return;}
  }
 });
 function update(state){
  last=state;const {step,time,jump,power,quality}=state;
  const mid=step==='heating';
  loaf.visible=step==='bread';const animate=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(const [i,b] of slices.entries()){
   const hop=animate&&step==='done'?Math.sin(jump*Math.PI)*.10:0;
   b.visible=step!=='bread';
   b.position.set(.225+(i===0?-.065:.065),step==='done'?.17+hop:mid?.088:.154,-.015);
   b.rotation.z=step==='done'?hop*(i===0?-.8:.8):0;
  }
  const k=quality==='dark'?.68:quality==='gold'?.42:mid?Math.min(.62,time/7900):0;
  for(const [m,c] of map)m.color.copy(c).lerp(new T.Color('#8e4013'),k);
  for(const m of lever)m.position.y=mid?-.052:0;
  slot.emissiveIntensity=mid?.75+Math.sin(time/95)*.15:0;
  badge.material.color.set(mid?'#ed7544':power?'#bda275':'#857987');
  render();
 }
 return {update};
}
