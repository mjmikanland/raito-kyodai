import * as T from './vendor/three.module.min.js';
import {GLTFLoader} from './vendor/jsm/loaders/GLTFLoader.js';
import {visitorCard,visitorView,visitorRow} from './visitor-visual.mjs?v=63';
import {VISITOR_HEIGHTS as sizes} from './town-visitors.mjs?v=115';
export function buildVisitors(scene){
 const loader=new GLTFLoader();
 const cast=Object.fromEntries(Object.entries(sizes).map(([key,size])=>{
  const root=new T.Group();scene.add(root);root.visible=false;
  const tex=new T.TextureLoader().load(visitorCard(key));
  tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(1/8,1/3);
  const img=new T.Sprite(new T.SpriteMaterial({map:tex,depthWrite:false,transparent:true,alphaTest:.04}));
  img.scale.set(size*.94,size*1.17,1);img.position.y=size*.47;root.add(img);
  const a={root,tex,img,started:false,limbs:[]};
  a.load=()=>{
   a.started=true;
   loader.load('characters/visitors/'+key+'.glb?v=63',({scene:rig})=>{
    const box=new T.Box3().setFromObject(rig),c=box.getCenter(new T.Vector3()),height=box.max.y-box.min.y;
    if(!(height>0))return;
    const fit=new T.Group();fit.scale.setScalar(size/height);
    rig.position.set(-c.x,-box.min.y,-c.z);fit.add(rig);root.add(fit);
    a.limbs=['Leg_L','Arm_L','Leg_R','Arm_R'].map(n=>rig.getObjectByName(n));
    img.visible=false;
   },undefined,()=>{});
  };
  return [key,a];
 }));
 return function show(poses,camera){
  for(const p of poses){
   const a=cast[p.key];
   a.root.visible=Math.hypot(p.x-camera.x,p.z-camera.z)<87&&!p.hidden;
   if(!a.root.visible)continue;if(!a.started)a.load();
   a.root.position.set(p.x,p.walking?Math.abs(Math.sin(p.phase))*.031:0,p.z);a.root.rotation.y=Math.PI-p.yaw;
   const w=p.walking?Math.sin(p.phase):0;
   a.limbs.forEach((j,i)=>{if(j)j.rotation.x=w*[.39,-.23,-.39,.23][i];});
   if(a.img.visible){const v=Math.atan2(camera.x-p.x,camera.z-p.z);a.tex.offset.set(visitorView(p.yaw,v)/8,1-(visitorRow(p)+1)/3);}
  }
 };
}
