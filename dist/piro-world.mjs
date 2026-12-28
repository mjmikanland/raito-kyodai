import * as T from './vendor/three.module.min.js';
import {GLTFLoader} from './vendor/jsm/loaders/GLTFLoader.js';
import {PIRO,piroModel} from './piro-route.mjs?v=132';

export function addPiro(scene){
 const pivot=new T.Group();pivot.name=PIRO.name;pivot.visible=false;scene.add(pivot);
 const shade=new T.Mesh(new T.CircleGeometry(.52,24),new T.MeshBasicMaterial({color:0x303c48,opacity:.23,transparent:true,depthWrite:false}));
 shade.position.y=.073;shade.rotation.x=-Math.PI/2;shade.scale.y=.62;pivot.add(shade);
 const plate=document.createElement('canvas');plate.width=192;plate.height=64;
 const g=plate.getContext('2d'),map=new T.CanvasTexture(plate);map.colorSpace=T.SRGBColorSpace;
 const draw=()=>{g.clearRect(0,0,192,64);g.beginPath();g.roundRect(13,4,166,56,23);g.fillStyle='#fff3dc';g.strokeStyle='#6a5273';g.lineWidth=3;g.fill();g.stroke();g.fillStyle='#443753';g.textAlign='center';g.textBaseline='middle';g.font='bold 32px StoryHand,sans-serif';g.fillText(PIRO.name,96,32);map.needsUpdate=true;};
 draw();document.fonts?.ready.then(draw);
 const label=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,toneMapped:false}));
 label.position.y=PIRO.height+.32;label.scale.set(1.26,.42,1);pivot.add(label);
 let loading=false,ready=false,retry=0,mixer,walk;
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 return (actor,player)=>{
  const range=actor?Math.hypot(player.x-actor.x,player.z-actor.z):Infinity;
  if(range<30&&!loading&&!ready&&Date.now()>=retry){
   loading=true;new GLTFLoader().load(piroModel.href,({scene:asset,animations})=>{
    loading=false;retry=Infinity;
    const b=new T.Box3().setFromObject(asset),h=b.max.y-b.min.y;
    if(!Number.isFinite(h)||h<.001)return;
    const f=PIRO.height/h;asset.scale.setScalar(f);
    asset.position.set(-(b.max.x+b.min.x)*f/2,-b.min.y*f,-(b.max.z+b.min.z)*f/2);
    pivot.add(asset);ready=true;
    const clip=animations.find(x=>x.name==='Walk');
    if(clip&&!reduced){mixer=new T.AnimationMixer(asset);walk=mixer.clipAction(clip).play();}
   },undefined,()=>{loading=false;retry=Date.now()+8000;});
  }
  pivot.visible=ready&&range<37;
  if(!pivot.visible)return false;
  pivot.position.set(actor.x,0,actor.z);pivot.rotation.y=actor.yaw;label.visible=range<13;
  if(walk)mixer.setTime(actor.walking?actor.walkTime%walk.getClip().duration:0);
  return true;
 };
}
