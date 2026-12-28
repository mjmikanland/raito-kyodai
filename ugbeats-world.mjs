import * as T from './vendor/three.module.min.js';
import {GLTFLoader} from './vendor/jsm/loaders/GLTFLoader.js';
import {UGBEATS,ugbeatsModel} from './ugbeats.mjs?v=140';

export function addUgbeats(scene){
 const a=UGBEATS,pivot=new T.Group();
 pivot.name=a.name;pivot.position.set(a.x,0,a.z);pivot.rotation.y=a.yaw;
 pivot.visible=false;scene.add(pivot);
 const shadow=new T.Mesh(new T.CircleGeometry(.54,24),new T.MeshBasicMaterial({color:0x2d3f49,opacity:.22,transparent:true,depthWrite:false}));
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.075;shadow.scale.y=.69;pivot.add(shadow);
 const plate=document.createElement('canvas');plate.width=384;plate.height=70;
 const ctx=plate.getContext('2d');
 const texture=new T.CanvasTexture(plate);texture.colorSpace=T.SRGBColorSpace;
 const draw=()=>{
  ctx.clearRect(0,0,384,70);ctx.beginPath();ctx.roundRect(11,5,362,60,26);
  ctx.fillStyle='#fff6df';ctx.strokeStyle='#395975';ctx.lineWidth=3;ctx.fill();ctx.stroke();
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#233e57';ctx.font='bold 35px StoryHand,sans-serif';
  ctx.fillText(a.name,192,36,334);texture.needsUpdate=true;
 };
 draw();document.fonts?.ready.then(draw);
 const label=new T.Sprite(new T.SpriteMaterial({map:texture,transparent:true,depthWrite:false,toneMapped:false}));
 label.position.y=a.height+.32;label.scale.set(2.35,.43,1);pivot.add(label);
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 let mixer,stillModel,idleSeconds=0,requested=false,ready=false;
 return (pose,p,dt,paused,joined=false)=>{
  const range=pose?Math.hypot(p.x-pose.x,p.z-pose.z):Infinity;
  if(pose){pivot.position.set(pose.x,0,pose.z);pivot.rotation.y=pose.yaw;}
  if(pose&&range<30&&!requested){
   requested=true;
   new GLTFLoader().load(ugbeatsModel.href,({scene:asset,animations})=>{
    const b=new T.Box3().setFromObject(asset),h=b.max.y-b.min.y;
    if(!Number.isFinite(h)||h<.001)return;
    const f=a.height/h;
    asset.scale.setScalar(f);asset.position.set(-(b.max.x+b.min.x)*f/2,-b.min.y*f,-(b.max.z+b.min.z)*f/2);
    pivot.add(asset);
    const idle=animations.find(({name})=>/^Idle$/i.test(name));
    if(idle&&!reduced){mixer=new T.AnimationMixer(asset);mixer.clipAction(idle).play();}
    else if(!reduced){stillModel=asset;stillModel.userData.restScale=f;}
    ready=true;
   },undefined,()=>{pivot.visible=false;});
  }
  pivot.visible=!!(pose&&ready&&range<37);
  label.visible=!joined&&range<12;
  if(pivot.visible&&!paused){
   mixer?.update(dt);
   if(stillModel){
    idleSeconds=(idleSeconds+Math.min(.05,Math.max(0,dt||0)))%3.5;
    stillModel.scale.y=stillModel.userData.restScale*(1+.012*(.5-.5*Math.cos(idleSeconds*Math.PI*2/3.5)));
    pivot.position.y=pose.walking?.07*Math.abs(Math.sin(idleSeconds*9)):0;
   }
  }
  return pivot.visible;
 };
}
