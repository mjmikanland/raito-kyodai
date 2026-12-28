import {addPiro} from './piro-world.mjs?v=132';
import {addUgbeats} from './ugbeats-world.mjs?v=142';
import {addKawakichi} from './kawakichi-world.mjs?v=142';
import {FISH_SPOT,GRILL_SPOT,FISH_CHAIR,GRILL_CHAIRS} from './river-fishing.mjs?v=111';
import {SOMEN_SPOT} from './somen.mjs?v=105';
import {SKY_SEED,SKY_CLIMB} from './sky-stage.mjs?v=102';
import {attachBand} from './live-band.mjs?v=97';
import {LIVE_STAGE,LIVE_GENERATOR} from './live-generator.mjs?v=132';
import {bambooLampLevel} from './bamboo-headlamp.mjs?v=99';
import {BURGER_CUP} from './burger-litter.mjs';
import {ROPE,ropeHeight} from './tightrope.mjs';
import {HEART_D,heartMotion,siblingKiss} from './kiss-hearts.mjs?v=117';
import {mikanHeart} from './mikan-face.mjs';
import {SIGN_HEIGHT,SIGN_PAD,signTextureWidth,visibleSignBox} from './roof-sign.mjs?v=68';
import {OUTSIDE_SIBLING_SCALE,setSiblingPresence} from './party.mjs?v=144';
import {buildFarmWorld} from './farm-world.mjs?v=123';
import {TOWERS,towerBars,TRANSMISSION,SUBSTATION_TERMINAL} from './pylons.mjs?v=70';
import {WIND} from './renewables.mjs?v=66';
import {buildRiverWorld} from './river-world.mjs?v=66';
import {ORANGE_HOUSE} from './orange-house.mjs?v=64';
import {deckPoint,skateStance,skateJoints} from './skate-stance.mjs?v=64';
import {softBox} from './story-rounding.mjs?v=61';
import {setToyCar} from './story-vehicles.mjs?v=64';
import {ORANGE_TREE,ORANGE_PICK} from './orange-cell.mjs?v=63';
import {CENTRAL_SHOPS,ELECTRIC,CONVENIENCE,BAKERY,CAR_SHOP} from './solar-mission.mjs?v=115';
import {bambooCoins} from './bamboo-coins.mjs';
import {facingCamera} from './stick.mjs?v=50';
import {COURT,HOOP,BALL,TIP_POINT,RANGE_POINT,BALL_RADIUS} from './yard-hoops.mjs';
import {HOME} from './home-state.mjs';
import {ARCADE} from './arcade-location.mjs';
import {POLE_VIEW,poleViewWeight,poleEyeDistance} from './pole-view.mjs?v=46';
import {PORCH} from './lab-porch.mjs?v=37';
import {bambooWorld} from './bamboo-world.mjs?v=138';
import {BAMBOO} from './bamboo.mjs?v=23';
import {hasPower} from './weather.mjs?v=42';
import {SKATE} from './skate.mjs?v=64';
import {buildVisitors} from './visitor-world.mjs?v=115';
import {bakeryDoorOpen} from './town-visitors.mjs?v=115';
import {makeResidents,poseResidents} from './resident-models.mjs?v=70';
import {lookUp} from './orbit.mjs';
import {storyRoad,roadColors} from './story-road.mjs?v=64';
import {design,PAINT,coverage,entranceSide} from './story-town.mjs?v=115';
import {mergeGeometries} from './vendor/jsm/utils/BufferGeometryUtils.js';
import {heading} from './walk.mjs?v=10';
import * as T from './vendor/three.module.min.js';
import {GLTFLoader} from './vendor/jsm/loaders/GLTFLoader.js';
import {X,Z,ROADS_X,ROADS_Z,SPOTS,SCENERY,sceneryStyle,SOUTH_HILL,canStand,LAB_POWER_BOX} from './town-data.mjs?v=141';
export function world(canvas){
 const gl=canvas.getContext('webgl2',{antialias:true,powerPreference:'low-power'});if(!gl)throw Error('no WebGL2');
 const r=new T.WebGLRenderer({canvas,context:gl});r.setPixelRatio(Math.min(1.5,devicePixelRatio||1));r.outputColorSpace=T.SRGBColorSpace;
 r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.11;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(58,1,.18,280);scene.background=new T.Color(0xabcde8);scene.fog=new T.FogExp2(0xaac6db,.0095);
 const ambient=new T.HemisphereLight(0xffedd5,0xb7c5bf,2.0);scene.add(ambient);const sun=new T.DirectionalLight(0xffdabb,1.9);sun.position.set(-30,18,-56);scene.add(sun);
 const B=new T.BoxGeometry(1,1,1), C=new T.CylinderGeometry(1,1,1,8),S=new T.SphereGeometry(1,12,8),mat=new Map();
 const m=c=>{if(!mat.has(c))mat.set(c,new T.MeshLambertMaterial({color:c}));return mat.get(c);};
 const mesh=(shape,x,y,z,w,h,d,material,parent=scene)=>{const o=new T.Mesh(shape,typeof material==='number'?m(material):material);o.position.set(x,y,z);o.scale.set(w,h,d);parent.add(o);return o;};
 const box=(x,y,z,w,h,d,c,p)=>mesh(B,x,y,z,w,h,d,c,p);
 function inst(shape,color,items){const o=new T.InstancedMesh(shape,m(color),items.length),ref=new T.Object3D();items.forEach(([x,y,z,w,h,d],i)=>{ref.position.set(x,y,z);ref.scale.set(w,h,d);ref.updateMatrix();o.setMatrixAt(i,ref.matrix);});scene.add(o);return o;}
 mesh(B,6,-.29,0,218,.48,193,0x90ad81);
 for(const x of [-27.5,27.5])for(const z of [-66,-24,24,67])box(x,-.016,z,44,.10,35,PAINT.lawn);
 const {ink,warm,off,rose,leaf}=PAINT, savedWindows=[],markers=[],batch=new Map();
 const paper=document.createElement('canvas');paper.width=paper.height=128;
 const px=paper.getContext('2d'),texels=px.createImageData(128,128);
 let rng=1949;const rand=()=>((rng=Math.imul(rng,1664525)+1013904223|0)>>>0)/4294967296;
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){
  const i=(y*128+x)*4,v=Math.min(255,Math.max(188,238+8*Math.sin(x*.28+y*.07)+7*Math.sin(x*.025-y*.16)+(rand()-.5)*20));
  texels.data[i]=texels.data[i+1]=texels.data[i+2]=v;texels.data[i+3]=255;
 }
 px.putImageData(texels,0,0);const wash=new T.CanvasTexture(paper);wash.colorSpace=T.SRGBColorSpace;
 const storyMat=new Map(),paint=c=>{if(!storyMat.has(c))storyMat.set(c,new T.MeshLambertMaterial({color:c,map:wash}));return storyMat.get(c);};
 // Flat, textured paint in a few batches instead of thousands of separate objects.
 const tile=new T.PlaneGeometry(1,1);tile.rotateX(-Math.PI/2);
 const tilePose=new T.Object3D();
 storyRoad.forEach((marks,i)=>{
  const material=new T.MeshLambertMaterial({color:roadColors[i],map:i===0?null:wash});
  const group=new T.InstancedMesh(tile,material,marks.length);
  marks.forEach(([x,z,w,d,a],n)=>{
   tilePose.position.set(x,.044+i*.005,z);tilePose.scale.set(w,1,d);tilePose.rotation.y=-a;
   tilePose.updateMatrix();group.setMatrixAt(n,tilePose.matrix);
  });scene.add(group);
 });
 const turntable=new T.Object3D();
 function piece(geo,x,y,z,w,h,d,c,ry=0){
   turntable.position.set(x,y,z);turntable.scale.set(w,h,d);turntable.rotation.set(0,ry,0);turntable.updateMatrix();
   const key=c===homeColor&&x>0?eastHome:c;
   const q=geo.index?geo.toNonIndexed():geo.clone();q.applyMatrix4(turntable.matrix);if(!batch.has(key))batch.set(key,[]);batch.get(key).push(q);
 }
 const sph=new T.SphereGeometry(1,24,15),drum=new T.CylinderGeometry(.5,.5,1,28);
 function pathGeo(items,depth){
   const t=new T.Shape();t.moveTo(...items[0]);for(const p of items.slice(1))t.lineTo(...p);t.closePath();
   return new T.ExtrudeGeometry(t,{steps:1,depth,bevelEnabled:false,curveSegments:14});
 }
 const archPts=[[-.5,0],[.5,0],[.5,.54],...Array.from({length:13},(_,k)=>[.5*Math.cos(k*Math.PI/12),.54+.46*Math.sin(k*Math.PI/12)])];
 const arch=pathGeo(archPts,.12);
 const roundedWall=softBox(.078,3),roundedTrim=softBox(.16,3);
 function softRoof(profile){
  const g=new T.ExtrudeGeometry(profile,{steps:1,depth:.94,bevelEnabled:true,bevelThickness:.03,bevelSize:.027,bevelSegments:3,curveSegments:12});
  g.translate(0,0,-.47);g.computeVertexNormals();return g;
 }
 const roofLine=(p,q,a=.12)=>[p[0]+(q[0]-p[0])*a,p[1]+(q[1]-p[1])*a];
 function roofShape(points){
  const path=new T.Shape(),n=points.length;
  path.moveTo(...roofLine(points[0],points[n-1]));
  for(let i=0;i<n;i++){
   const p=points[i],next=points[(i+1)%n],after=roofLine(p,next),end=roofLine(next,p);
   path.quadraticCurveTo(...p,...after);path.lineTo(...end);
  }
  path.closePath();return path;
 }
 const roundedWedge=softRoof(roofShape([[-.493,.024],[.493,.024],[.035,1.03]]));
 const domePath=new T.Shape().moveTo(-.463,.018).lineTo(.463,.018).quadraticCurveTo(.487,.026,.471,.145).bezierCurveTo(.436,.644,.282,.967,0,.978).bezierCurveTo(-.282,.967,-.436,.644,-.471,.145).quadraticCurveTo(-.487,.026,-.463,.018);
 domePath.closePath();
 const roundedDome=softRoof(domePath);
 const neighborhood=[],homeColor=0xf3cf94,eastHome=Symbol();
 const warmGlass=new T.MeshStandardMaterial({color:0xffe39f,emissive:0xffba5a,emissiveIntensity:.75,roughness:.84});
 const lantern=new T.Group();lantern.position.set(PORCH.x+.07,PORCH.y,PORCH.z);scene.add(lantern);
 box(-.55,.25,0,.22,.67,.48,0x594735,lantern);
 box(-.28,.35,0,.67,.13,.20,0x74513e,lantern);
 box(0,.16,0,.65,.18,.65,0x665045,lantern);
 const lampOff=paint(0x464458);
 const mockLamp=mesh(S,0,-.21,0,.23,.31,.23,lampOff,lantern),bulbGlass=[];
 const bulb=new T.Group();bulb.position.y=.17;bulb.rotation.z=Math.PI;bulb.scale.setScalar(.43);lantern.add(bulb);
 const porchGlow=new T.PointLight(0xffbb57,0,6,2);porchGlow.position.set(PORCH.x+.28,PORCH.y-.60,PORCH.z);scene.add(porchGlow);
 let porchLit=false;
 new GLTFLoader().load('props/spare-bulb.glb?v=37',({scene:model})=>{
  model.traverse(o=>{if(o.isMesh&&/^(Warm frosted glass|Painted reflection)$/.test(o.material?.name||'')){bulbGlass.push(o);o.material=porchLit?warmGlass:lampOff;}});
  if(bulbGlass.length){bulb.add(model);mockLamp.visible=false;}
 },undefined,()=>{});
 function facade(g,fx,fz,ang,width,h,dd,loc,face,wins,entry=false){
   const to=(u,v)=>[fx+Math.cos(ang)*u+Math.sin(ang)*v,fz-Math.sin(ang)*u+Math.cos(ang)*v];
   function add(geo,u,y,w,hh,d,col,v=0){const [x,z]=to(u,v);piece(geo,x,y,z,w,hh,d,col,ang);}
   function glass(geo,u,y,w,hh,d,col,group,v=.20){const [x,z]=to(u,v);const a=new T.Mesh(geo,paint(col));a.position.set(x,y,z);a.rotation.y=ang;a.scale.set(w,hh,d);g.add(a);if(loc!==-1)wins.push({mesh:a,group,off:paint(col)});}
   const doorW=Math.min(2.95,width*.26), doorH=Math.min(3.72,h*.64);
   if(entry){
    add(arch,0,.14,doorW*1.13,doorH*1.04,.98,ink);
    add(arch,0,.16,doorW,doorH,.98,dd,.10);
    add(sph,doorW*.22,doorH*.43,.107,.109,.074,ink,.25);
    add(sph,doorW*.22,doorH*.43,.072,.071,.060,0xffd563,.31);
    if(loc===0){add(sph,0,doorH*.67,.49,.53,.19,ink,.15);glass(sph,0,doorH*.67,.42,.46,.16,off,face,.23);}
   }
   for(const side of [-1,1]){
    const u=side*width*.287, y=h*(loc===0?.54:.48), rad=Math.min(.98,width*.112);
    add(sph,u,y,rad*1.17,rad*1.26,.21,ink,.05);
    if(loc!==-1)glass(sph,u,y,rad,rad*1.08,.22,off,face,.14);else add(sph,u,y,rad,rad*1.08,.22,homeColor,.14);
    add(B,u,y,.095,rad*1.88,.085,0xffefd4,.35);
    add(B,u,y,rad*1.8,.085,.085,0xffefd4,.35);
    add(sph,u,y-rad*1.13,rad*1.20,.14,.36,dd,.10);
   }
 }
 const signs=[],signFont='900 45px StoryHand,sans-serif';
 function sign(s,labelY){
  const bmp=document.createElement('canvas');bmp.height=SIGN_HEIGHT;const g=bmp.getContext('2d');
  const tex=new T.CanvasTexture(bmp);tex.colorSpace=T.SRGBColorSpace;
  const o=new T.Sprite(new T.SpriteMaterial({map:tex,depthTest:true,depthWrite:false,toneMapped:false}));
  const anchor=new T.Vector3(s.bx,labelY,s.bz),item={o,anchor,w:0,h:0};signs.push(item);o.position.copy(anchor);scene.add(o);
  const draw=()=>{
   g.font=signFont;bmp.width=signTextureWidth(g.measureText(s.name).width);const w=bmp.width;
   g.beginPath();g.roundRect(5,5,w-10,84,34);g.fillStyle='#fff0cd';g.fill();g.lineWidth=7;g.strokeStyle='#6d5865';g.stroke();
   g.font=signFont;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#513f52';g.fillText(s.name,w*.5,49,w-2*SIGN_PAD);
   item.h=1.42;item.w=w/SIGN_HEIGHT*item.h;tex.needsUpdate=true;
  };
  draw();document.fonts?.load(signFont,s.name).then(draw,()=>{});
 }
 const signView=new T.Vector3(),signNdc=new T.Vector3(),signRight=new T.Vector3(),signUp=new T.Vector3();
 function drawScene(){
  camera.updateMatrixWorld();
  signRight.setFromMatrixColumn(camera.matrixWorld,0);signUp.setFromMatrixColumn(camera.matrixWorld,1);
  const lens=Math.tan(camera.fov*Math.PI/360),occupied=[];
  for(const a of signs){
   signView.copy(a.anchor).applyMatrix4(camera.matrixWorldInverse);
   const depth=-signView.z;
   if(depth<=camera.near||depth>110){a.o.visible=false;continue;}
   signNdc.copy(a.anchor).project(camera);
   const pxPerWorld=hh/(2*lens*depth),x=(signNdc.x+1)*ww/2,y=(1-signNdc.y)*hh/2;
   const b=visibleSignBox({x,y,width:a.w*pxPerWorld,height:a.h*pxPerWorld,w:ww,h:hh});
   if(!b){a.o.visible=false;continue;}
   for(let i=0;i<3;i++){
    const other=occupied.find(c=>Math.abs(c.x-b.x)<(c.width+b.width)/2+3&&Math.abs(c.y-b.y)<(c.height+b.height)/2+3);
    if(!other)break;
    b.y=other.y-(other.height+b.height)/2-4;
   }
   if(b.y-b.height/2<6||y-b.y>hh*.16){a.o.visible=false;continue;}
   occupied.push(b);a.o.visible=true;
   a.o.scale.set(a.w*b.k,a.h*b.k,1);
   a.o.position.copy(a.anchor).addScaledVector(signRight,(b.x-x)/pxPerWorld).addScaledVector(signUp,(y-b.y)/pxPerWorld);
  }
  r.render(scene,camera);
 }
 function building(x,z,w,d,h,col,loc,n){
  const {body,roof,door,kind}=design(loc,n),base=coverage(kind,h),wins=[];
  const g=new T.Group();scene.add(g);
  const place=(geo,a,y,b,ww,hh,dd,c,ry=0)=>piece(geo,x+a,y,z+b,ww,hh,dd,c,ry);
  place(roundedTrim,0,.12,0,w,.24,d,0xdac2a6);
  if(kind==='bulb'||kind==='dome'){
   const walls=base*.80;
   place(roundedWall,0,walls*.5,0,w*.96,walls,d*.96,body);
   place(roundedDome,0,walls-.03,0,w*.97,h*.39,d*.965,roof);
   // Slim ink piping gives the hand-painted edge a clear silhouette.
   place(roundedTrim,0,walls+.01,0,w*.983,.10,d*.979,ink);
   if(loc===0){
    for(let k=0;k<3;k++)place(drum,0,h*1.14+k*.24,0,w*(.31-k*.021),.26,w*(.31-k*.021),k%2?ink:0xd9a35f);
    // One roof lamp surface, switched by the mission.
    const lamp=new T.Mesh(sph,paint(0xf9db84));lamp.position.set(x,h*1.53,z);lamp.scale.set(w*.231,h*.34,d*.231);g.add(lamp);wins.push({mesh:lamp,group:1,off:paint(0x50586b)});
    place(sph,-w*.116,h*1.71,d*.153,w*.049,h*.071,d*.038,0xfff3bf);
    for(const f of [-1,1]){
     for(const t of [-.24,0,.24]){
      place(sph,f*w*.471,h*.74,d*t,.29,.37,.39,ink);
      place(sph,f*w*.479,h*.77,d*t,.28,.30,.32,0xffdb7b);
     }
    }
   }
  }else{
   place(roundedWall,0,base*.5,0,w*.98,base,d*.98,body);
   place(roundedTrim,0,base,0,w,.25,d,ink);
   place(roundedWedge,0,base+.12,0,w*.98,h*(kind==='lighthouse'?.29:.38),d,roof);
   place(B,-w*.28,base+.91,-d*.19,.84,2.05,.78,0xc47f79);
   place(B,-w*.28,base+1.94,-d*.19,1.02,.20,.91,ink);
   if(kind==='bread'||kind==='shops'){
    for(let j=0;j<9;j++)place(sph,-w*.39+j*w*.098,base*.69,d*.493,w*.058,.19,.78,j%2?0xfff2c9:roof);
   }
   if(kind==='lighthouse'){
    place(drum,0,base+1.41,0,w*.35,1.2,w*.35,ink);
    const lamp=new T.Mesh(sph,paint(0xf9db84));lamp.position.set(x,base+2.35,z);lamp.scale.set(1.53,1.24,1.53);g.add(lamp);wins.push({mesh:lamp,group:1,off:paint(0x50586b)});
   }
  }
  const entry=entranceSide(x,z,w,d,loc===-2?HOME:SPOTS[loc]);
  const r=kind==='bulb'||kind==='dome'?.481:.49;
  facade(g,x,z+d*r,0,w,base,door,loc,1,wins,entry==='south');
  facade(g,x,z-d*r,Math.PI,w,base,door,loc,1,wins,entry==='north');
  facade(g,x+w*r,z,Math.PI/2,d,base,door,loc,2,wins,entry==='east');
  facade(g,x-w*r,z,-Math.PI/2,d,base,door,loc,2,wins,entry==='west');
  for(const v of [-.32,.32]){
   for(let j=0;j<3;j++)place(sph,w*.416,.42+j%2*.14,d*v+j*.53,.67,.46,.60,j===1?rose:leaf);
  }
  if(loc===0){
   // Red postbox and little yellow reading lamp from the reference illustration.
   place(drum,w*.48,.68,d*.36,.27,1.36,.27,0xa3535a);
   place(sph,w*.48,1.47,d*.36,.69,.44,.39,0xd35767);
   place(B,w*.51,1.49,d*.71*.5,.33,.065,.45,ink);
   place(sph,w*.49,2.06,d*.36,.20,.22,.20,0xffd673);
  }
  if(loc>=0){
   savedWindows[loc]=wins;const s=SPOTS[loc];sign(s,h*(loc===0?1.97:1.64)+.8);
   const marker=loc===0?LAB_POWER_BOX:s;
   box(marker.x,.61,marker.z,1.3,1.22,.68,0x567368);box(marker.x,1.12,marker.z+.36,.76,.22,.05,0xffc663);
   const beam=mesh(C,marker.x,6.4,marker.z,.26,10.3,.26,new T.MeshBasicMaterial({color:0xffca6d,transparent:true,opacity:.42,depthWrite:false}));
   const halo=new T.Mesh(new T.RingGeometry(1.4,1.64,32),new T.MeshBasicMaterial({color:0xffc86a,transparent:true,opacity:.85,side:T.DoubleSide,depthWrite:false}));halo.rotateX(-Math.PI/2);halo.position.set(marker.x,.084,marker.z);scene.add(halo);
   markers[loc]={halo,beam};
  }
  return wins;
 }
 const homeWindows=building(HOME.bx,HOME.bz,HOME.w,HOME.d,HOME.h,0xeee0b4,-2,0);
 const homeTrim=new T.Mesh(new T.RingGeometry(.82,1,32),new T.MeshBasicMaterial({color:0x79b69d,transparent:true,opacity:.9,side:T.DoubleSide}));homeTrim.rotateX(-Math.PI*.5);homeTrim.position.set(HOME.x,.071,HOME.z);scene.add(homeTrim);
 sign({...HOME,bx:HOME.bx+HOME.w*.39},HOME.h+3);
 SCENERY.forEach(s=>building(...s,-1,sceneryStyle(s)));SPOTS.forEach((s,i)=>{if(s.bx!==undefined)building(s.bx,s.bz,s.w,s.d,s.h,s.color,i,i);});
 const courtInk=0x785b50,courtLine=0xf3dbad,courtFloor=0xc99673,hoopRed=0xc15c42;
 const courtLineMat=m(courtLine);
 const netMat=new T.LineBasicMaterial({color:0xf4ebc8,transparent:true,opacity:.9});
 const hoopTone=new T.MeshBasicMaterial({color:hoopRed});
 const ballSeam=new T.LineBasicMaterial({color:0x74391c});
 const drawCourtLine=(points,mat,parent=scene)=>{
  const geom=new T.BufferGeometry().setFromPoints(points.map(([x,y,z])=>new T.Vector3(x,y,z)));
  const line=new T.Line(geom,mat);parent.add(line);return line;
 };
 const skyBamboo=(spot,seed)=>{
  const group=new T.Group();group.position.set(spot.x,0,spot.z);scene.add(group);
  const solid=(geo,color,x,y,z)=>{const mesh=new T.Mesh(geo,m(color));mesh.position.set(x,y,z);group.add(mesh);return mesh;};
  solid(new T.CylinderGeometry(.22,.36,spot.height,10),seed?0xaccc7a:0x77a863,0,spot.height/2,0);
  for(let i=1,y=1.27;y<spot.height;i++,y+=1.27){
   solid(new T.CylinderGeometry(.34,.35,.08,9),0x476f55,0,y,0);
   const leaf=solid(new T.SphereGeometry(1,7,4),0xa3c971,i%2===0?.60:-.60,y+.2,0);
   leaf.scale.set(.69,.12,.34);leaf.rotation.z=i%2===0?.38:-.38;
  }
  if(seed){
   const orb=new T.Mesh(new T.SphereGeometry(.42,12,8),new T.MeshBasicMaterial({color:0xffe795}));
   orb.position.set(0,1.72,0);group.add(orb);const light=new T.PointLight(0xffd97b,9,4);light.position.copy(orb.position);group.add(light);
  }else for(const x of [-.72,0,.72])solid(new T.SphereGeometry(.8,9,6),0xfff3d7,x,spot.height,0).scale.set(1.2,.53,.78);
  group.visible=false;return group;
 };
 const skyYoung=skyBamboo(SKY_SEED,true),skyTall=skyBamboo(SKY_CLIMB,false);
 const fishingCamp=new T.Group();fishingCamp.position.set(FISH_SPOT.x,0,FISH_SPOT.z);fishingCamp.visible=false;scene.add(fishingCamp);
 box(-1.42,.7,.57,.15,1.4,.15,0x957052,fishingCamp);
 box(-1.42,1.34,.57,1.18,.51,.13,0xd9b77e,fishingCamp);
 box(-1.42,1.34,.65,.85,.30,.035,0x769a85,fishingCamp);
 mesh(S,-1.42,1.34,.68,.50,.13,.031,paint(0xffe2a3),fishingCamp);
 const signTail=mesh(S,-1.70,1.34,.68,.16,.18,.028,paint(0xffe2a3),fishingCamp);signTail.rotation.z=.76;
 const grillCamp=new T.Group();grillCamp.position.set(GRILL_SPOT.x,0,GRILL_SPOT.z);grillCamp.visible=false;scene.add(grillCamp);
 function riverSeat(parent,{dx,dz,yaw}){
  const seat=new T.Group();seat.position.set(dx,0,dz);seat.rotation.y=yaw;parent.add(seat);
  box(0,.43,0,.67,.105,.60,0xc59365,seat);
  for(const x of [-.25,.25])for(const z of [-.22,.22])box(x,.20,z,.09,.40,.09,0x926244,seat);
  for(const x of [-.24,.24])box(x,.65,-.25,.075,.52,.08,0x98694a,seat);
  box(0,.87,-.25,.64,.13,.09,0xc59365,seat);
  box(0,.69,-.25,.60,.09,.08,0xb98255,seat);
 }
 riverSeat(fishingCamp,FISH_CHAIR);
 GRILL_CHAIRS.forEach(seat=>riverSeat(grillCamp,seat));
 let fishingLoaded=false;
 function loadFishingProps(){
  if(fishingLoaded)return;fishingLoaded=true;
  for(const [name,x,z,scale,yaw] of [['grill',0,0,.72,.20],['rod',.88,.73,.89,1.4]]){
   new GLTFLoader().load('props/river-fish/'+name+'.glb',({scene:model})=>{
    model.position.set(x,.022,z);model.scale.setScalar(scale);model.rotation.y=yaw;
    if(name==='rod')model.rotation.z=-.15;
    (name==='grill'?grillCamp:fishingCamp).add(model);
   },undefined,()=>{});
  }
 }
 const somenStand=new T.Group();somenStand.position.set(SOMEN_SPOT.x,0,SOMEN_SPOT.z);scene.add(somenStand);
 const somenBox=(w,h,d,x,y,z,color,tilt=0)=>{
  const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m(color));mesh.position.set(x,y,z);mesh.rotation.x=tilt;somenStand.add(mesh);return mesh;
 };
 for(const [z,h] of [[-1.6,1.5],[1.55,.80]]){somenBox(.58,.12,.16,0,h,z,0x986e43);for(const x of [-.24,.24])somenBox(.13,h,.15,x,h/2,z,0x9c7356);}
 somenBox(.51,.17,4.55,0,1.09,0,0x709a54,.204);
 for(const x of [-.24,.24])somenBox(.09,.18,4.55,x,1.18,0,0xbad378,.204);
 const somenWater=somenBox(.37,.037,4.42,0,1.203,0,0x8bcfbe,.204);
 somenBox(3.15,.16,.31,1.57,1.60,-2.13,0x759457);
 const somenFeed=somenBox(3.09,.035,.17,1.57,1.71,-2.13,0x8bcfbe);
 const somenWheel=new T.Group();somenWheel.position.set(3.33,1.03,-2.12);somenStand.add(somenWheel);
 const somenRim=new T.Mesh(new T.TorusGeometry(.77,.105,6,14),m(0xbc925b));somenRim.rotation.y=Math.PI/2;somenWheel.add(somenRim);
 for(let i=0;i<8;i++){const a=i*Math.PI/4,p=new T.Mesh(new T.BoxGeometry(.30,.16,.16),m(0xa7754d));p.position.set(0,Math.sin(a)*.74,Math.cos(a)*.74);p.rotation.x=-a;somenWheel.add(p);}
 const somenHub=new T.Mesh(new T.CylinderGeometry(.19,.19,.34,9),m(0x976a50));somenHub.rotation.z=Math.PI/2;somenWheel.add(somenHub);
 const somenBowl=new T.Mesh(new T.CylinderGeometry(.37,.22,.28,14),m(0xd99c77));somenBowl.position.set(0,.47,2.30);somenStand.add(somenBowl);somenStand.visible=false;
 const pylonMaterial=new T.LineBasicMaterial({color:0x536261,transparent:true,opacity:.93});
 const wireMaterial=new T.LineBasicMaterial({color:0x65676b,transparent:true,opacity:.85});
 for(const a of TOWERS){
  if(a.hill)mesh(sph,a.x,-.08,a.z,6.7,a.y+.10,4.7,paint(0x9faf85));
  else box(a.x,.065,a.z,5.2,.11,5.1,paint(0xb1ae8b));
  for(const j of [-1,1])for(const k of [-1,1])box(a.x+j*1.22,a.y+.12,a.z+k*1.22,.46,.24,.46,paint(0x9c9483));
  for(const segment of towerBars(a))drawCourtLine(segment,pylonMaterial);
 }
 for(const v of TRANSMISSION)drawCourtLine(v,wireMaterial);
 for(const x of [-.9,0,.9])box(SUBSTATION_TERMINAL.x+x,SUBSTATION_TERMINAL.y-.05,SUBSTATION_TERMINAL.z,.20,.69,.23,paint(0x91a69a));
 for(const x of [ROPE.x,ROPE.toX]){
  box(x,.21,ROPE.z,.94,.42,1.50,paint(0xbd8c67));
  for(const d of [-.68,.68])box(x,.47,ROPE.z+d,.36,.94,.28,paint(0xa77a5d));
 }
 const ropePath=new T.CatmullRomCurve3(Array.from({length:13},(_,i)=>{
  const u=i/12;return new T.Vector3(ROPE.x+(ROPE.toX-ROPE.x)*u,ropeHeight(u),ROPE.z);
 }));
 scene.add(new T.Mesh(new T.TubeGeometry(ropePath,24,.075,6,false),paint(0xe4c38c)));
 const yard=new T.Group();scene.add(yard);
 const {x:cx,z:cz,w:cw,d:cd}=COURT;
 box(cx,.026,cz,cw,.054,cd,courtInk,yard);box(cx,.051,cz,cw-.20,.041,cd-.20,courtFloor,yard);
 for(const sx of [-1,1])box(cx+sx*(cw*.5-.31),.077,cz,.085,.015,cd-.51,courtLineMat,yard);
 for(const sz of [-1,1])box(cx,.077,cz+sz*(cd*.5-.31),cw-.51,.015,.085,courtLineMat,yard);
 box(HOOP.back-.18,1.72,HOOP.z,.19,3.42,.21,0x66827b,yard);
 box(HOOP.back,3.37,HOOP.z,.17,1.24,1.94,0x718d85,yard);
 box(HOOP.back+.11,3.37,HOOP.z,.075,1.08,1.80,0xffe8c2,yard);
 for(const a of [-1,1])box(HOOP.back+.16,3.22,HOOP.z+.39*a,.035,.46,.05,hoopRed,yard);
 for(const a of [-1,1])box(HOOP.back+.16,3.22+.22*a,HOOP.z,.035,.05,.79,hoopRed,yard);
 box(HOOP.back+.42,HOOP.y,HOOP.z,.56,.10,.17,hoopRed,yard);
 const hoopRing=new T.Mesh(new T.TorusGeometry(HOOP.r,.048,8,28),hoopTone);hoopRing.rotation.x=-Math.PI*.5;hoopRing.position.set(HOOP.x,HOOP.y,HOOP.z);yard.add(hoopRing);
 for(let i=0;i<12;i++){
  const q=i*Math.PI/6,j=q+.45,path=b=>[[HOOP.x+Math.cos(q)*HOOP.r,HOOP.y-.03,HOOP.z+Math.sin(q)*HOOP.r],[HOOP.x+Math.cos(b)*.32,HOOP.y-.51,HOOP.z+Math.sin(b)*.32]];
  drawCourtLine(path(j),netMat,yard);drawCourtLine(path(q-.45),netMat,yard);
 }
 for(const p of [TIP_POINT,RANGE_POINT]){
  const line=new T.Mesh(new T.RingGeometry(.48,.56,20),new T.MeshBasicMaterial({color:0xffe9be,side:T.DoubleSide}));line.rotation.x=-Math.PI*.5;line.position.set(p.x,.086,p.z);yard.add(line);
 }
 const coinGold=new T.MeshBasicMaterial({color:0xf7b350}),coinEdge=m(0xae6633),coinDetail=new T.MeshBasicMaterial({color:0xffe19b});
 const coinMeshes=bambooCoins.map((c,i)=>{
  const o=new T.Group();o.visible=false;scene.add(o);
  const core=mesh(drum,0,0,0,.69,.125,.69,coinEdge,o);core.rotation.x=Math.PI*.5;
  for(const face of [-1,1]){
   const insert=mesh(drum,0,0,face*.065,.55,.018,.55,coinGold,o);insert.rotation.x=Math.PI*.5;
   box(0,0,face*.079,.15,.17,.018,coinDetail,o);box(.012,.10,face*.081,.13,.055,.018,coinDetail,o).rotation.z=.44;
  }
  return {id:c.id,o,c,i};
 });
 const yardBall=new T.Group();scene.add(yardBall);
 mesh(S,0,0,0,BALL_RADIUS,BALL_RADIUS,BALL_RADIUS,0xef954f,yardBall);
 for(let i=0;i<2;i++){
  drawCourtLine(Array.from({length:33},(_,j)=>{
   const q=j*Math.PI/16,r=BALL_RADIUS+.007;
   return i?[Math.cos(q)*r,0,Math.sin(q)*r]:[Math.cos(q)*r,Math.sin(q)*r,0];
  }),ballSeam,yardBall);
 }
 const yardShadow=new T.Mesh(new T.CircleGeometry(.32,16),new T.MeshBasicMaterial({color:0x4c392d,transparent:true,opacity:.28,depthWrite:false}));yardShadow.rotation.x=-Math.PI*.5;scene.add(yardShadow);
 const yardSpark=new T.Mesh(new T.RingGeometry(.63,.70,28),new T.MeshBasicMaterial({color:0xffce62,side:T.DoubleSide,transparent:true,depthWrite:false}));yardSpark.rotation.x=-Math.PI*.5;yardSpark.position.set(HOOP.x,HOOP.y+.06,HOOP.z);yard.add(yardSpark);
 const a=ARCADE,ax=a.bx-a.w*.5;
 const trim=0x835769,peach=0xe9ad92,roseArc=0xbf7288;
 piece(roundedWall,a.bx,2.3,a.bz,a.w,4.6,a.d,peach);
 piece(roundedWedge,a.bx,4.64,a.bz,a.w+.65,1.7,a.d+.55,roseArc);
 piece(roundedTrim,a.bx,4.55,a.bz,a.w+.28,.22,a.d+.28,trim);
 piece(roundedTrim,a.bx,.28,a.bz,a.w+.13,.52,a.d+.13,trim);
 piece(B,ax-.026,1.26,a.bz,.15,2.52,1.88,trim);
 const arcadeGlass=[-2.72,0,2.72].map((z,i)=>box(ax-.11,i===1?1.43:2.0,a.bz+z,.10,i===1?1.47:1.55,i===1?1.37:1.65,m(0x7ca89a)));
 for(let j=0;j<13;j++)piece(B,ax-.52,2.92,a.bz+(j-6)*.5,1.23,.24,.51,j%2?0xf6dfb4:roseArc);
 const pad=new T.Mesh(new T.RingGeometry(.82,1,32),new T.MeshBasicMaterial({color:0xd888a1,transparent:true,opacity:.9,side:T.DoubleSide}));pad.rotateX(-Math.PI/2);pad.position.set(a.x,.071,a.z);scene.add(pad);
 sign({...a,bx:ax-.68,bz:a.bz},5.55);
 const shopWindows=[];let bakeryDoor;
 for(const o of CENTRAL_SHOPS){
  const {bx:x,bz:z,w,d,h,trim,color}=o;
  piece(roundedWall,x,h*.5,z,w,h,d,color);piece(roundedTrim,x,h,z,w+.32,.29,d+.32,trim);
  piece(roundedTrim,x,.13,z,w+.18,.23,d+.18,0xc2a992);
  if(entranceSide(x,z,w,d,o)==='north')piece(B,x,1.10,z-d*.5-.06,1.47,2.2,.19,trim);
  for(const sz of [-1,1]){
   for(const ux of [-.28,.28]){
    const zz=z+sz*d*.506;
    piece(B,x+w*ux,1.71,zz,1.9,1.42,.19,trim);
    shopWindows.push({o,mesh:box(x+w*ux,1.71,zz+sz*.114,1.67,1.14,.11,m(0x789ca0))});
   }
   for(let j=0;j<9;j++)piece(B,x+(j-4)*w*.091,2.57,z+sz*(d*.5+.22),w*.091,.20,.69,j%2?0xf4e3b4:trim);
  }
  if(o===CAR_SHOP)piece(roundedTrim,x-w*.5-.07,1.18,z,.19,2.36,1.6,trim);
  if(o===ELECTRIC)piece(B,x+w*.5+.07,1.11,z,.18,2.22,1.62,trim);
  if(o===BAKERY){
   const east=x+w*.5;
   piece(B,east+.014,1.14,z,.20,2.33,1.81,0x775648);
   bakeryDoor=box(east+.15,1.15,z,.12,2.16,1.45,m(0xa87057));
   for(const u of [-1.68,1.68]){
    piece(B,east+.10,1.50,z+u,.14,1.39,1.21,trim);
    shopWindows.push({o,mesh:box(east+.187,1.53,z+u,.10,1.15,.98,m(0x789ca0))});
    for(const dz of [-.29,0,.29])piece(S,east+.29,1.15,z+u+dz,.16,.20,.26,0xc08455);
   }
   for(let j=-5;j<=5;j++)piece(B,east+.38,2.61,z+j*.39,.72,.19,.40,j%2?0xffe6b7:trim);
  }
  sign(o,h+1.65);
 }
 function solarPanel(x,y,z,k){
  const panel=new T.Group();panel.position.set(x,y,z);panel.rotation.x=.25;panel.scale.setScalar(k);scene.add(panel);
  box(0,0,0,2.70,.11,1.67,0xede7bf,panel);box(0,.074,0,2.49,.051,1.47,0x375c86,panel);
  for(const i of [-2,-1,0,1,2])box(i*.414,.107,0,.021,.021,1.43,0xb1d7de,panel);
  for(const z of [-.239,.239])box(0,.107,z,2.46,.021,.023,0xb1d7de,panel);
  return panel;
 }
 solarPanel(ELECTRIC.x-.70,.96,ELECTRIC.z+2.40,.66);
 const roofPanel=solarPanel(CONVENIENCE.bx,CONVENIENCE.h+.40,CONVENIENCE.bz-.36,1.37);roofPanel.visible=false;
 const hut=ORANGE_HOUSE,hutEdge=hut.bx+hut.w/2;
 piece(roundedWall,hut.bx,1.60,hut.bz,hut.w,3.20,hut.d,0xe6c092);
 piece(roundedTrim,hut.bx,3.13,hut.bz,hut.w+.25,.34,hut.d+.22,0xa66d51);
 piece(roundedDome,hut.bx,3.25,hut.bz,hut.w+.20,1.45,hut.d+.21,0xe59f52);
 piece(sph,hut.bx-.50,4.71,hut.bz+.12,.89,.18,.34,0x709161,-.35);
 piece(roundedTrim,hutEdge+.055,1.04,hut.bz,.14,2.08,1.34,0x9a7152);
 const hutGlass=mesh(sph,hutEdge+.147,1.83,hut.bz+1.23,.14,.37,.37,paint(0x607277));
 const hutWindow=mesh(sph,hutEdge+.147,1.83,hut.bz-1.23,.14,.37,.37,paint(0x607277));
 sign({...hut,bx:hut.bx+.25},5.6);
 for(const [c,arr] of batch){const geom=mergeGeometries(arr);const block=new T.Mesh(geom,paint(c===eastHome?homeColor:c));scene.add(block);if(c===homeColor||c===eastHome)neighborhood.push([block,c===eastHome?1:-1]);for(const g of arr)g.dispose();}
 // Soft hillside silhouettes and chalk clouds beyond the driveable map.
 const far=new T.Group();scene.add(far);
 const cloudPaint=new T.MeshLambertMaterial({color:0x848899,transparent:true,opacity:0,depthWrite:false});
 const stormCover=new T.Group();scene.add(stormCover);
 for(const [x,z,y,len] of [[0,-60,28,33],[-40,-33,24,27],[52,9,29,26],[-21,46,30,33],[13,-3,42,25],[-79,47,35,31],[80,63,32,42],[38,-72,39,34]]){
  for(let j=-1;j<=1;j++)mesh(S,x+j*len*.57,y+j%2*2,z+3*j,len*.64,4+((j+1)%2)*1.6,12,cloudPaint,stormCover);
 }
 const sunSky=new T.Color(0xabcde8),rainSky=new T.Color(0x777d95),nightSky=new T.Color(0x12182d);
 const sunTint=new T.Color(0xffedd5),blueTint=new T.Color(0x9bb8f0);

 for(const [x,z,ww,hh,d,col] of [[-75,-108,65,24,43,0x85b59b],[57,-109,61,21,46,0x93b69a],[-111,30,43,25,70,0x88b49a],SOUTH_HILL])mesh(sph,x,-4,z,ww,hh,d,col,far);
 for(const [x,y,z] of [[-55,38,-101],[26,33,-104],[-88,33,25],[92,39,-28],[45,34,102]])for(let j=0;j<4;j++)mesh(sph,x+(j-1.5)*6.2,y+Math.sin(j*2.3)*1.5,z,6.8,2.65+j%2*.7,4.2,0xfff3e6,far);
 const overhead=[];for(const [x,y,z] of [[-16,34,5],[15,31,9],[4,35,32],[-5,37,-18],[48,42,-9],[-38,39,-40],[30,38,57],[-54,41,41]]){
  for(let j=0;j<4;j++)overhead.push([x+(j-1.5)*2.5,y+Math.sin(j*2.3),z+Math.cos(j*2.1),3.8,1.5+j%2*.55,2.8]);
 }
 inst(S,0xfff3e6,overhead);
 const trees=[], trunks=[];let seed=835;const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 for(let i=0;i<165;i++){const x=random()*151-75.5,z=random()*155-77.5;if(ROADS_X.some(k=>Math.abs(k-x)<7.1)||ROADS_Z.some(k=>Math.abs(k-z)<7.1)||(Math.abs(x-BAMBOO.x)<4.5&&z>51)||!canStand(x,z,1.1)||SPOTS.some(s=>Math.hypot(x-s.x,z-s.z)<5))continue;const size=.7+random()*.55;if(Math.hypot(x-WIND.bx,z-WIND.bz)<9.7)continue;trees.push([x,2.5*size,z,1.15*size,1.7*size,1.15*size]);trunks.push([x,.9*size,z,.16,2*size,.16]);}
 inst(S,0x82af74,trees);inst(S,0xa5c887,trees.filter((_,i)=>i%2===0).map(([x,y,z,a,b,c])=>[x-.4,y+.5,z+.19,a*.79,b*.78,c*.83]));inst(C,0x946e60,trunks);
 const posts=[],lanterns=[[],[]];for(const x of ROADS_X)for(const z of [-68,-27,20,71]){posts.push([x+6.5,1.55,z,.14,3.1,.14]);lanterns[Number((x||-z)>0)].push([x+6.5,3.16,z,.29,.30,.29]);}inst(B,0x40504e,posts);const streetLights=lanterns.map(group=>inst(B,0xffdc8b,group));
 const updateBamboo=bambooWorld(scene,box,mesh,C,S),updateRiver=buildRiverWorld(scene,paint),updateFarm=buildFarmWorld(scene,paint);
 const car=new T.Group();scene.add(car);
 setToyCar(car,0,paint);
 const solarCar=new T.Group();scene.add(solarCar);setToyCar(solarCar,2,paint);
 const lane=SKATE,side=lane.width*.5,ramp=new T.Group();scene.add(ramp);ramp.visible=false;ramp.position.set(lane.rampStart,0,lane.z);
 const rampProfile=new T.Shape().moveTo(0,0).lineTo(lane.lip-lane.rampStart,0).lineTo(lane.lip-lane.rampStart,lane.rampHeight).lineTo(0,0);
 const rampGeo=new T.ExtrudeGeometry(rampProfile,{depth:lane.width,bevelEnabled:false});rampGeo.translate(0,0,-side);
 ramp.add(new T.Mesh(rampGeo,paint(0xb97e55)));
 for(let i=0;i<5;i++){
  const rail=box((i+.5)*.5,((i+.5)*.5)/(lane.lip-lane.rampStart)*lane.rampHeight+.026,0,.43,.055,lane.width*.96,i%2?0xe7ad6c:0xeac589,ramp);
  rail.rotation.z=Math.atan2(lane.rampHeight,lane.lip-lane.rampStart);
 }
 const board=new T.Group();scene.add(board);board.visible=false;
 mesh(S,0,.18,0,.83,.071,.30,0xd76153,board);mesh(S,0,.197,0,.735,.062,.257,0x72605c,board);
 box(-.48,.102,0,.11,.065,.55,0x645056,board);box(.48,.102,0,.11,.065,.55,0x645056,board);
 for(const x of [-.53,.53])for(const z of [-.256,.256])mesh(S,x,.09,z,.094,.092,.065,0xf6dc9f,board);
 const pickup=new T.Group();scene.add(pickup);pickup.visible=false;
 const core=new T.Mesh(new T.OctahedronGeometry(.47),new T.MeshBasicMaterial({color:0xa6f7f1}));core.scale.y=1.35;pickup.add(core);
 const metal=new T.MeshStandardMaterial({color:0xe7bd6d,emissive:0xb37134,emissiveIntensity:.35});
 mesh(C,0,.48,0,.19,.18,.19,metal,pickup);mesh(C,0,-.48,0,.19,.18,.19,metal,pickup);
 // A separate orchard tree just south of the road, facing the bamboo entrance.
 const orangeTree=new T.Group();orangeTree.position.set(ORANGE_TREE.x,0,ORANGE_TREE.z);scene.add(orangeTree);
 const soil=new T.Mesh(new T.CircleGeometry(1,32),paint(0x9b7657));
 soil.rotation.x=-Math.PI/2;soil.scale.set(ORANGE_TREE.soilX,ORANGE_TREE.soilZ,1);
 soil.position.set(0,.061,0);orangeTree.add(soil);
 const trunk=mesh(C,0,1.06,0,.39,2.12,.38,0x896247,orangeTree);
 trunk.rotation.z=-.10;
 for(const [x,y,z,rx,ry,rz,c] of [[0,2.65,0,1.27,1.17,1.29,0x6f9760],[-.83,2.5,.19,.82,.84,.95,0x7eaa62],[.70,2.46,-.02,.87,.89,.97,0x8cb167],[.17,3.24,.17,1.03,.82,1.05,0x9eba6c],[-.28,2.71,-.65,.93,.76,.82,0x82a65d]]){
  mesh(S,x,y,z,rx,ry,rz,c,orangeTree);
 }
 for(const [x,y,z] of [[-.95,2.62,-.66],[-.67,2.81,1.00],[.57,2.57,1.12],[1.27,2.65,.32],[.41,3.27,-.98],[-1.25,2.42,.57],[.10,3.65,.88],[.91,3.02,-.83]]){
  mesh(S,x,y,z,.191,.170,.191,0xf09b40,orangeTree);
  const leaf=mesh(S,x+.079,y+.162,z,.103,.032,.056,0x426a4c,orangeTree);leaf.rotation.z=.32;
 }
 const litter=new T.Group();litter.position.set(BURGER_CUP.x,0,BURGER_CUP.z);litter.rotation.y=BURGER_CUP.yaw;scene.add(litter);
 const cupShell=new T.CylinderGeometry(.23,.175,.61,18),cupLid=new T.CylinderGeometry(.245,.245,.062,18);
 mesh(cupShell,0,.24,0,1,1,1,0xfff2d3,litter).rotation.z=-Math.PI/2;
 mesh(new T.CylinderGeometry(.204,.192,.155,18),-.05,.24,0,1,1,1,0xdd7349,litter).rotation.z=-Math.PI/2;
 mesh(cupLid,.305,.24,0,1,1,1,0xe6f0db,litter).rotation.z=-Math.PI/2;
 const straw=mesh(C,.415,.26,0,.026,.23,.026,0xe0938a,litter);straw.rotation.z=-1.35;
 const litterRing=new T.Mesh(new T.RingGeometry(.54,.602,27),new T.MeshBasicMaterial({color:0xffd976,transparent:true,opacity:.65,depthWrite:false,side:T.DoubleSide}));
 litterRing.rotation.x=-Math.PI/2;litterRing.position.y=.053;litter.add(litterRing);
 const collectibleOrange=new T.Group();collectibleOrange.position.set(ORANGE_PICK.x,.29,ORANGE_PICK.z);scene.add(collectibleOrange);
 mesh(S,0,0,0,.29,.254,.29,new T.MeshStandardMaterial({color:0xff9c35,emissive:0xde631d,emissiveIntensity:.27}),collectibleOrange);
 const fallenLeaf=mesh(S,.09,.239,0,.135,.032,.078,0x557b48,collectibleOrange);fallenLeaf.rotation.z=.27;
 const orangeBeaconMat=new T.MeshBasicMaterial({color:0xffce70,transparent:true,depthWrite:false,side:T.DoubleSide});
 const orangeBeacon=new T.Mesh(new T.RingGeometry(.53,.68,26),orangeBeaconMat);
 orangeBeacon.rotation.x=-Math.PI/2;orangeBeacon.position.set(ORANGE_PICK.x,.047,ORANGE_PICK.z);scene.add(orangeBeacon);
 sign({...ORANGE_TREE,bx:ORANGE_TREE.x,bz:ORANGE_TREE.z,name:'みかんの 木'},4.75);
 const residents=makeResidents(scene),visitors=buildVisitors(scene),kawakichi=addKawakichi(scene),ugbeats=addUgbeats(scene),piro=addPiro(scene);
 const heartShape=new T.Shape(mikanHeart(0,0,1).map(([x,y])=>new T.Vector2(x,y)));
 const heartGeo=new T.ShapeGeometry(heartShape);
 const heartMat=new T.MeshBasicMaterial({color:0xed4d7b,side:T.DoubleSide,toneMapped:false});
 const heartBitmap=document.createElement('canvas');heartBitmap.width=heartBitmap.height=64;
 const hg=heartBitmap.getContext('2d');hg.translate(32,33);hg.scale(25,25);const hp=new Path2D(HEART_D);
 hg.fillStyle='#ed507e';hg.fill(hp);hg.strokeStyle='#fff0db';hg.lineWidth=.14;hg.stroke(hp);
 const heartTex=new T.CanvasTexture(heartBitmap);heartTex.colorSpace=T.SRGBColorSpace;

 const lampCanvas=document.createElement('canvas');lampCanvas.width=lampCanvas.height=64;
 const lg=lampCanvas.getContext('2d'),halo=lg.createRadialGradient(32,32,0,32,32,32);
 halo.addColorStop(0,'#fff8c3e0');halo.addColorStop(.27,'#ffde83a3');halo.addColorStop(1,'#ffd87500');
 lg.fillStyle=halo;lg.fillRect(0,0,64,64);
 const lampTex=new T.CanvasTexture(lampCanvas);lampTex.colorSpace=T.SRGBColorSpace;
 const toonNames=['light','left'],toonColors=[0xeb4241,0x179fea];
 const actors=toonNames.map((id,i)=>{
  const pivot=new T.Group();pivot.visible=false;pivot.scale.setScalar(OUTSIDE_SIBLING_SCALE);scene.add(pivot);
  const basic=new T.Group();pivot.add(basic);
  mesh(S,0,1.92,0,.68,.62,.58,0xffdb33,basic);mesh(S,0,1.18,0,.42,.32,.33,0xffce9f,basic);mesh(S,0,.66,0,.38,.37,.26,toonColors[i],basic);
  for(const x of [-.18,.18])mesh(S,x,.18,0,.13,.21,.19,toonColors[i],basic);
  const point=new T.PointLight(0xffdea1,0,7.4,2);
  const glow=new T.Sprite(new T.SpriteMaterial({map:lampTex,transparent:true,depthWrite:false,toneMapped:false,opacity:0,blending:T.AdditiveBlending}));
  point.position.set(0,1.94,.30);glow.position.set(0,1.94,.25);glow.scale.set(1.7,1.7,1);
  glow.visible=false;pivot.add(point,glow);
  const hearts=Array.from({length:3},()=>{
   const h=new T.Sprite(new T.SpriteMaterial({map:heartTex,transparent:true,depthWrite:false,toneMapped:false}));
   h.scale.set(.50,.50,1);h.visible=false;pivot.add(h);return h;
  });
  const a={pivot,rig:null,limbs:[],eyes:[],point,glow,hearts,crown:2.54};new GLTFLoader().load('characters/'+id+'.glb?v=60',data=>{
    const shape=data.scene;shape.rotation.y=Math.PI;shape.scale.setScalar(1.30);
    const shell=shape.getObjectByName('Bulb');
    if(shell){
     const bounds=new T.Box3().setFromObject(shell),center=bounds.getCenter(new T.Vector3());
     a.crown=bounds.max.y;
     point.position.set(center.x,center.y,.40);
     glow.position.set(center.x,center.y,.24);
    }
    a.rig=shape;a.limbs=['Leg_L','Leg_R','Arm_L','Arm_R'].map(n=>{const node=shape.getObjectByName(n);return node?{node,rest:node.quaternion.clone(),restPos:node.position.clone()}:null;});
    for(const name of ['Gentle horizontal eye','Gentle horizontal eye001']){
     const eye=shape.getObjectByName(name)??shape.getObjectByName(name.replace('001','.001'));
     if(!eye?.geometry||!eye.parent)continue;
     eye.geometry.computeBoundingBox();const b=eye.geometry.boundingBox;const at=b.getCenter(new T.Vector3());
     const heart=new T.Mesh(heartGeo,heartMat);heart.position.set(at.x,at.y+.012,b.max.z+.013);heart.scale.set(.084,.081,1);heart.visible=false;eye.parent.add(heart);a.eyes.push({eye,heart});
    }
    basic.visible=false;pivot.add(shape);
  },undefined,()=>{});
  return a;
 });
 const tokens=new Map();let tokenKey='';
 const tokenGeo=new T.OctahedronGeometry(.49),ringGeo=new T.RingGeometry(.86,1.16,26);
 const tokenMat=new T.MeshBasicMaterial({color:0x86f9ff}),ringMat=new T.MeshBasicMaterial({color:0x77dff6,transparent:true,opacity:.73,side:T.DoubleSide});
 function tokenUpdate(pts,t){
  const key=pts.map(p=>p.x+':'+p.z+':'+p.kind).join(',');
  if(key!==tokenKey){
   for(const o of tokens.values())scene.remove(o.group);tokens.clear();tokenKey=key;
   for(const pt of pts){
    const group=new T.Group();group.position.set(pt.x,0,pt.z);
    const bolt=new T.Mesh(tokenGeo,tokenMat);bolt.scale.set(.76,1.35,.76);group.add(bolt);
    if(pt.kind!=='collect'){
      box(0,.41,0,1.02,.7,.74,0x32566a,group);box(0,.8,0,.64,.24,.52,0x8df8ff,group);
    }
    const ring=new T.Mesh(ringGeo,ringMat);ring.rotation.x=-Math.PI/2;ring.position.y=.062;group.add(ring);scene.add(group);
    tokens.set(pt,{group,bolt,ring});
   }
  }
  for(const {bolt,ring} of tokens.values()){bolt.position.y=1.75+.22*Math.sin(t*5);bolt.rotation.y=t*2.6;ring.scale.setScalar(1+.11*Math.sin(t*5));}
 }
 const jimny=new T.Group();scene.add(jimny);
 const headlights=setToyCar(jimny,1,paint);
 const darkBeams=new T.MeshStandardMaterial({color:0xffe4af,emissive:0xffbe74,emissiveIntensity:.86,roughness:.85});
 const dayLamps=headlights[0].material;
 const localPose=new T.Quaternion(),localEuler=new T.Euler();
 function pose(a,p,visible,t,happy,stance=null,kiss=false,lean=null){
   const wave=p.walking?Math.sin(t*14):0,h=(p.lift||0)+(happy?Math.abs(Math.sin(t*7))*.25:0);
   if(stance){
    const {x,y,z}=deckPoint(stance);a.pivot.position.set(x,y,z);
    a.pivot.rotation.set(0,stance.yaw+Math.PI,-stance.pitch,'YZX');
   }else{a.pivot.position.set(p.x,h,p.z);a.pivot.rotation.set(0,-heading(p),0,'YZX');}
   if(lean!==null)a.pivot.rotation.z=lean*.23;
   a.pivot.visible=visible;
   for(const {eye,heart} of a.eyes){eye.visible=!kiss;heart.visible=kiss;}
   a.limbs.forEach((joint,i)=>{
    if(!joint)return;
    joint.node.position.copy(joint.restPos);
    if(stance){
     const f=skateJoints[i];
     if(f.foot)joint.node.position.x=f.x;
     localEuler.set(f.xTilt||0,f.spread||0,f.turn||0,'XYZ');
    }else if(lean!==null&&i>1)localEuler.set(.06,0,i===2?-.94:.94,'XYZ');
    else{
     const swing=wave*(i%2?-1:1)*(i<2?.46:-.39);
     localEuler.set(swing,happy&&i>1?(i===2?1.10:-1.10):0,0,'XYZ');
    }
    localPose.setFromEuler(localEuler);joint.node.quaternion.copy(joint.rest).multiply(localPose);
   });
 }
 const showLive=(()=>{
  const {x,z,w,d}=LIVE_STAGE,gen=LIVE_GENERATOR,group=new T.Group();scene.add(group);
  box(x,.36,z,w,.72,d,0xb47d61,group);box(x,.74,z,w+.14,.13,d+.12,0xf3c190,group);
  box(x,2.15,z-d*.48,w,2.73,.16,0x574267,group);
  box(x,3.86,z,w+.28,.30,d+.27,0x97729c,group);
  for(const dx of [-4.85,4.85]){
   for(const dz of [-1.88,1.88])box(x+dx,2.2,z+dz,.22,3.32,.22,0x694c75,group);
   box(x+dx*.91,1.24,z+1.38,.89,1.06,.72,0x4b4057,group);
  }
  const bandDeck=new T.Group();bandDeck.position.set(x,.82,z+.06);group.add(bandDeck);
  const musicians=attachBand(bandDeck);
  const placard=document.createElement('canvas');placard.width=512;placard.height=92;
  const pg=placard.getContext('2d');
  function letterStage(){
   pg.fillStyle='#614665';pg.fillRect(0,0,512,92);
   pg.strokeStyle='#e8b984';pg.lineWidth=4;pg.strokeRect(8,8,496,76);
   pg.font='bold 49px StoryHand, sans-serif';pg.textAlign='center';pg.textBaseline='middle';
   pg.fillStyle='#ffe8b9';pg.fillText('ブロリーズ ♪',256,48);
   placardTex.needsUpdate=true;
  }
  const placardTex=new T.CanvasTexture(placard);placardTex.colorSpace=T.SRGBColorSpace;
  letterStage();document.fonts?.ready.then(letterStage);
  mesh(new T.PlaneGeometry(3.25,.58),x,3.85,z+d*.52,1,1,1,new T.MeshBasicMaterial({map:placardTex,side:T.DoubleSide}),group);
  const pools=[[-2.55,0xffd977],[0,0x8ee6f4],[2.55,0xffa6d7]].map(([dx,c])=>{
   const mat=new T.MeshBasicMaterial({color:c,transparent:true,opacity:.20,depthWrite:false});
   const pool=mesh(new T.CircleGeometry(1,28),x+dx,.814,z+.18,1.03,.81,1,mat,group);
   pool.rotation.x=-Math.PI/2;return pool;
  });
  const liveLight=new T.SpotLight(0xffd297,80,10,1.0,.72,1.5);
  liveLight.position.set(x,3.55,z+2.3);liveLight.target.position.set(x,1.12,z);
  group.add(liveLight,liveLight.target);
  const bulbs=[0xffd085,0x99e6e8,0xffa5d5,0xffd085].map((c,i)=>{
   const off=m(0x6e6078),on=new T.MeshBasicMaterial({color:c});
   const bulb=mesh(S,x+(i-1.5)*2.34,3.45,z+1.36,.45,.32,.42,off,group);
   return {bulb,off,on};
  });
  box(gen.x,.42,gen.z,1.35,.80,.84,0xd68259,group);
  box(gen.x,.88,gen.z,1.46,.15,.94,0x655777,group);
  for(const dx of [-.51,.51])box(gen.x+dx,.19,gen.z,.18,.34,.97,0x4b4153,group);
  const signal=mesh(S,gen.x+.36,.94,gen.z+.2,.15,.10,.15,m(0x785d69),group);
  const good=new T.MeshBasicMaterial({color:0xc4ed7f});
  for(let i=0;i<4;i++)box(gen.x-.41+i*.126,.47,gen.z+.433,.062,.22,.025,0x60485b,group);
  return (lit,p,t)=>{
   const near=Math.hypot(p.x-x,p.z-z)<33;
   musicians.update(t,lit,near);liveLight.visible=lit&&near;
   for(const pool of pools)pool.visible=lit;
   signal.material=lit?good:m(0x785d69);
   for(const {bulb,off,on} of bulbs)bulb.material=lit?on:off;
  };
 })();
 const mid=new T.Vector3(),pos=new T.Vector3(),look=new T.Vector3(), workEye=new T.Vector3(), workLook=new T.Vector3(), yardEye=new T.Vector3(), yardLook=new T.Vector3(), init={flag:false};let ww=0,hh=0,moveHeading=null;
 function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(w&&h&&(w!==ww||h!==hh)){ww=w;hh=h;r.setSize(w,h,false);camera.aspect=w/h;camera.fov=w<h?66:58;camera.updateProjectionMatrix();}}
 function setPower(i,on,part=0,cleared=on){if(!markers[i])return;savedWindows[i].forEach(({mesh,group,off})=>{if(!part||group===part)mesh.material=on?warmGlass:off;});markers[i].halo.material.color.setHex(cleared&&!part?0xa9e283:0xffc86a);markers[i].beam.visible=!cleared||!!part;}
 function render(player,vehicle,driving,dt,t,target,cast){
  grillCamp.visible=fishingCamp.visible=Boolean(cast.riverFishing);if(fishingCamp.visible)loadFishingProps();
  somenStand.visible=Boolean(cast.somen);somenWater.visible=somenFeed.visible=Boolean(cast.somenFlow);
  if(cast.somenFlow)somenWheel.rotation.x=-t*2.35;
  skyYoung.visible=cast.sky?.phase==='seed';skyTall.visible=['born','cleared'].includes(cast.sky?.phase);
  if(cast.sky){skyYoung.scale.y=cast.sky.growth;skyTall.scale.y=cast.sky.growth;}
  resize(); const p=driving?vehicle:player,w=cast.weather;
  scene.background.copy(sunSky).lerp(rainSky,w.cloud).lerp(nightSky,w.night);
  scene.fog.color.copy(scene.background);scene.fog.density=.0095+w.cloud*.005-w.night*.003;
  ambient.intensity=2-w.cloud*.62-w.night*.91+w.flash*.85;ambient.color.copy(sunTint).lerp(blueTint,w.night*.85);
  sun.intensity=1.9-w.cloud*.87-w.night*.92+w.flash*.9;
  updateRiver(t,cast.renewable,cast.wire.calm);updateFarm(t,cast.farm,cast.wire.calm);
  showLive(!!cast.live?.lit,p,t);
  const piroVisible=piro(cast.piro,p);
  if(cast.piroTest)canvas.dataset.piro=piroVisible?"glb":"loading";
  const djVisible=ugbeats(cast.ugbeats,p,dt,cast.kawakichiPaused,cast.ugbeatsJoined);
  if(cast.ugbeatsTest)canvas.dataset.ugbeats=djVisible?"glb":"loading";
  roofPanel.visible=cast.solarStage==='done';
  hutGlass.material=hutWindow.material=cast.orangeHouse==='lit'?warmGlass:paint(0x607277);
  for(const {o,mesh} of shopWindows)mesh.material=hasPower(cast.grid,-1,o.bx)?warmGlass:m(0x516b76);
  for(const {id,o,c,i} of coinMeshes){
   o.visible=!!cast.pathCoins?.some(coin=>coin.id===id);
   if(o.visible){o.position.set(c.x,.92+(cast.wire.calm?0:.13*Math.sin(t*3.6+i)),c.z);o.rotation.y=cast.wire.calm?0:t*2.3+i;}
  }
  litter.visible=!!cast.burgerCup;litterRing.material.opacity=.47+.19*Math.sin(t*4);
  const hoop=cast.hoops,b=hoop?.ball??BALL;
  yardBall.position.set(b.x,b.y,b.z);yardBall.rotation.z=hoop?.mode==='idle'?0:t*3.8;
  yardShadow.position.set(b.x,.089,b.z);yardShadow.material.opacity=.30/(1+b.y*.42);
  yardSpark.visible=!!hoop?.celebrate;if(yardSpark.visible){yardSpark.scale.setScalar(1+(1-hoop.celebrate)*.92);yardSpark.material.opacity=hoop.celebrate;}
  const powerCut=!hasPower(cast.grid,-1);
  if(porchLit!==cast.porchOn){
   porchLit=cast.porchOn;const mat=porchLit?warmGlass:lampOff;mockLamp.material=mat;
   for(const face of bulbGlass)face.material=mat;
  }
  porchGlow.intensity=porchLit?8:0;
  for(const a of homeWindows)a.mesh.material=cast.homePower?warmGlass:a.off;
  for(const o of arcadeGlass)o.material=hasPower(cast.grid,-1,ARCADE.bx)?warmGlass:m(0x4b5967);
  for(const [block,x] of neighborhood)block.material=hasPower(cast.grid,-1,x)?warmGlass:paint(0x4b526a);
  streetLights.forEach((lamps,i)=>lamps.material=hasPower(cast.grid,-1,i?1:-1)?warmGlass:m(0x384050));
  stormCover.visible=w.cloud>.02&&!cast.cheers;cloudPaint.opacity=w.cloud*(.62-w.night*.32);stormCover.position.x=Math.sin(t*.048)*17;
  board.visible=ramp.visible=cast.skate.visible;
  board.position.set(cast.skate.board.x,cast.skate.board.lift||0,cast.skate.board.z);
  const stance=skateStance(cast.skate.board,cast.skate.active);
  board.rotation.set(0,stance.yaw,stance.pitch,'YZX');
  pickup.visible=cast.skate.fuse;pickup.position.set(lane.fuseX,lane.fuseY+.13*Math.sin(t*3),lane.z);pickup.rotation.y=t*2.1;
  updateBamboo({...cast.bamboo,switchOn:cast.bamboo.switchOn&&!cast.wire.cut},cast.bambooHint,target,w,t,cast.guide,cast.wire);
  const npcReady=kawakichi(cast.kawakichi,p,dt,cast.kawakichiPaused,cast.kawakichiJoined);
  if(cast.kawakichiTest&&npcReady)canvas.dataset.kawakichi="glb";
  poseResidents(residents,cast.residents.filter(a=>a.kind!=='visitor'));
  visitors(cast.residents.filter(a=>a.kind==='visitor'),camera.position);
  if(bakeryDoor)bakeryDoor.position.z=BAKERY.bz+(bakeryDoorOpen(cast.residents)?1.40:0);
  for(const [id,a] of actors.entries()){
   const actor=cast.actors.find(p=>p[0]===id)?.[1];
   const present=setSiblingPresence(a,actor,driving),level=present?bambooLampLevel(actor,cast.bamboo,w,driving,cast.skate.active):0;
   a.point.intensity=level*21;a.glow.visible=level>0;a.glow.material.opacity=level*.54;
  }
  for(const [id,actor] of cast.actors)if(id<2){
   const a=actors[id],active=!driving&&siblingKiss(cast.kiss,id);
   pose(a,actor,!driving,t+id*.15,cast.happy,cast.skate.active&&actor===player?stance:null,active,actor===player&&cast.tightrope?cast.tightrope.lean:null);
   for(const [i,h] of a.hearts.entries()){
    h.visible=active;
    if(active){const m=heartMotion(t+id*.24,i,cast.wire.calm);h.material.opacity=m.alpha;h.position.set(m.x,a.crown+.22+m.y,0);}
   }
  }
  tokenUpdate(cast.points,t);

  for(const [model,v] of [[car,vehicle.kind==='solar'?cast.parkedCar:vehicle],[solarCar,vehicle.kind==='solar'?vehicle:cast.parkedCar]]){if(!v)continue;model.position.set(v.x,0,v.z);model.rotation.y=-v.yaw;}
  collectibleOrange.visible=orangeBeacon.visible=!cast.orangePicked;
  if(!cast.orangePicked){orangeBeaconMat.opacity=cast.wire.calm?.82:.71+.24*Math.sin(t*4);collectibleOrange.position.y=.29+(cast.wire.calm?0:.06*Math.sin(t*3));}
  jimny.visible=!!cast.jimny;
  if(cast.jimny){jimny.position.set(cast.jimny.x,0,cast.jimny.z);jimny.rotation.y=-cast.jimny.yaw;}
  headlights.forEach(b=>b.material=w.night>.34||w.rain>.44?darkBeams:dayLamps);

  for(const [i,a] of markers.entries()){const hideLab=i===0&&cast.guide?.porch;a.halo.visible=!hideLab&&(!powerCut||i===0);a.halo.scale.setScalar(i===target?1.04+.13*Math.sin(t*4.1):1);a.beam.material.opacity=hideLab||powerCut&&i!==0?0:i===target?.47:.20;}
  if(cast.cheers){
   // The aerial camera must stay above weather meshes and outside roofs. Rain remains in the screen-space layer.
   const portrait=Math.min(1.45,Math.max(1,.67/camera.aspect));
   camera.position.set(-.6,45*portrait,5.3+13*portrait);camera.lookAt(-.6,0,5.3);camera.updateMatrixWorld();
   const marker=new T.Vector3();cast.cheers(({x,y,z})=>{
    marker.set(x,y,z).project(camera);return [50+marker.x*50,50-marker.y*50];
   });
   init.flag=false;drawScene();return;
  }
  if(cast.orangeShot!=null){
   ambient.intensity+=.60;
   const q=cast.wire.calm?1:cast.orangeShot;
   const eased=q*q*(3-2*q),f=ORANGE_PICK;
   camera.position.set(f.x+3.10-eased*.83,4.05-eased*.95,f.z+6.65-eased*1.42);
   camera.lookAt(f.x-.47,1.34-eased*.45,f.z+.40);
   init.flag=false;drawScene();return;
  }
  if(cast.wireShot){
   camera.position.set(-11,8.0,77.4);camera.lookAt(8.5,2.1,66.8);init.flag=false;
   drawScene();return;
  }
  if(cast.labShot){
   const lab=SPOTS[0];const wide=ww<hh?1.22:1;
   camera.position.set(lab.bx+20*wide,11.4,lab.bz+16*wide);
   camera.lookAt(lab.bx,5.9,lab.bz);
   init.flag=false;
   drawScene();return;
  }
  const orbit=cast.orbit,up=lookUp(orbit.pitch),angle=p.yaw+orbit.yaw,sx=Math.sin(angle),cz=Math.cos(angle);
  const distance=(driving?11:9.5)*(1-up*.47);
  let tail=distance;for(let d=1.1;d<=distance;d+=.65)if(!canStand(p.x-sx*d,p.z+cz*d,.15)){tail=Math.max(.65,d-.7);break;}
  const high=driving?0:(p.lift||0);
  const eye=(driving?6.1:5.8)+high*.65-up*(driving?3.4:4.55)+Math.max(0,orbit.pitch)*8;
  const lift=up*up*1.43;
  // At full lift, aim roughly 68° above the horizon while keeping the eye above ground.
  const rise=eye+Math.tan(lift-.24)*(tail+2);
  mid.set(p.x,1.3+high*.85+(rise-1.3)*Math.min(1,up*2),p.z);
  const ahead=3.6*Math.max(0,Math.cos(orbit.yaw))*(1-up);
  mid.x+=Math.sin(p.yaw)*ahead+sx*up*2;mid.z-=Math.cos(p.yaw)*ahead+cz*up*2;
  pos.set(p.x-sx*tail,eye,p.z+cz*tail);
  // During the climb, widen to a side-on view of both ends of the rope.
  const work=poleViewWeight(cast.wire.task,high),k=1-Math.exp(-dt*7);
  if(work){
   const d=poleEyeDistance(camera.aspect);
   workEye.set(POLE_VIEW.x-d,11.6,POLE_VIEW.z+d*.37);
   workLook.set(POLE_VIEW.x,POLE_VIEW.y,POLE_VIEW.z);
   pos.lerp(workEye,work);mid.lerp(workLook,work);
  }
  if(cast.hoopView&&!work){
   const distance=ww<hh?Math.max(12,8.2/camera.aspect):13;
   const cx=COURT.x+(p.x-COURT.x)*.24,cz=COURT.z+(p.z-COURT.z)*.24;
   yardEye.set(cx+Math.sin(.26+orbit.yaw)*distance,Math.max(5.5,9+orbit.pitch*2),cz+Math.cos(.26+orbit.yaw)*distance);
   yardLook.set(cx,1.47,cz);
   pos.lerp(yardEye,.92);mid.lerp(yardLook,.92);
  }
  if(!init.flag||(work===0&&camera.position.distanceToSquared(pos)>625)){camera.position.copy(pos);look.copy(mid);init.flag=true;}else{camera.position.lerp(pos,k);look.lerp(mid,k);}
  camera.lookAt(look);moveHeading=facingCamera(camera.position,look);drawScene();
 }
 return {render,setPower,movementYaw:()=>moveHeading};
}
