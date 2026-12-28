import * as T from './vendor/three.module.min.js';
import {GLTFLoader} from './vendor/jsm/loaders/GLTFLoader.js';
import {KAWAKICHI_HEIGHT} from './kawakichi-route.mjs?v=137';

export function addKawakichi(scene){
 const pivot=new T.Group();pivot.name='かわきち';pivot.visible=false;scene.add(pivot);
 const shadowMaterial=new T.MeshBasicMaterial({color:0x37413e,opacity:.20,transparent:true,depthWrite:false});
 const shade=new T.Mesh(new T.CircleGeometry(.67,26),shadowMaterial);
 shade.position.y=.071;shade.rotation.x=-Math.PI/2;shade.scale.y=.69;pivot.add(shade);
 const plate=document.createElement('canvas');plate.width=256;plate.height=68;
 const g=plate.getContext('2d');
 g.beginPath();g.roundRect(24,4,208,60,25);g.fillStyle='#fff2d9';g.fill();
 g.strokeStyle='#74584e';g.lineWidth=3;g.stroke();
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#523d39';g.font='bold 36px StoryHand, sans-serif';g.fillText('かわきち',128,36);
 const texture=new T.CanvasTexture(plate);texture.colorSpace=T.SRGBColorSpace;
 const label=new T.Sprite(new T.SpriteMaterial({map:texture,transparent:true,depthWrite:false,toneMapped:false}));
 label.position.y=KAWAKICHI_HEIGHT+.44;label.scale.set(1.95,.52,1);pivot.add(label);
 let started=false,ready=false,mixer,walk,idle,model,walking;
 return (actor,player,dt,paused,joined=false)=>{
  pivot.visible=!!actor&&ready;if(!actor)return;
  if(!started){
   started=true;
   new GLTFLoader().load('characters/kawakichi.glb?v=137',({scene:asset,animations})=>{
    const b=new T.Box3().setFromObject(asset),h=b.max.y-b.min.y;
    if(!Number.isFinite(h)||h<.001)return;
    const f=KAWAKICHI_HEIGHT/h;
    model=new T.Group();model.add(asset);asset.scale.setScalar(f);
    asset.position.set(-((b.max.x+b.min.x)/2)*f,-b.min.y*f,-((b.max.z+b.min.z)/2)*f);
    pivot.add(model);
    const clip=animations.find(a=>a.name==='Walk')??animations.find(a=>/walk/i.test(a.name));
    if(clip){
     mixer=new T.AnimationMixer(asset);
     walk=mixer.clipAction(clip).play().setEffectiveWeight(0);
     const rest=animations.find(a=>a.name==='Idle');
     if(rest)idle=mixer.clipAction(rest).play().setEffectiveWeight(1);
    }
    ready=true;
   },undefined,()=>{pivot.visible=false;});
  }
  if(!ready)return false;
  pivot.position.set(actor.x,0,actor.z);pivot.rotation.y=actor.yaw;
  label.visible=!joined&&Math.hypot(actor.x-player.x,actor.z-player.z)<16;
  if(walk){
   if(walking!==actor.walking){
    walking=actor.walking;
    walk.setEffectiveWeight(1);
    idle?.setEffectiveWeight(1);
    if(walking){walk.fadeIn(.15);idle?.fadeOut(.15);}
    else{walk.fadeOut(.18);idle?.fadeIn(.18);}
   }
   if(!paused){
    mixer.update(dt);
    if(walking&&Number.isFinite(actor.phase)){walk.time=actor.phase*walk.getClip().duration;mixer.update(0);}
   }
  }
  return true;
 };
}
