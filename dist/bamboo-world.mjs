import {homeArrowLift} from './patrol-guide.mjs?v=138';
import {BROKEN_WIRE,FALLEN_INDEX,WIRE_TIP,sparkFan,ROPE_PICKUP,CLIMB_POLE,liftedWire} from './wire-emergency.mjs?v=44';
import * as T from './vendor/three.module.min.js';
import {BAMBOO,STALKS,WIRE_OFFSETS,wireRun,wireY} from './bamboo.mjs?v=23';
export function bambooWorld(scene,box,mesh,C,S){
 const {x,z0,z1,top,saw,entry,restore}=BAMBOO,wood=0x866456,ink=0x514855,leaf=0x75a957;
 const group=()=>{const o=new T.Group();scene.add(o);return o;};
 const dark=new T.MeshBasicMaterial({color:0x454658});
 const yellow=new T.MeshBasicMaterial({color:0xffbc69});
 const red=new T.MeshBasicMaterial({color:0xff9783});
 const green=new T.MeshBasicMaterial({color:0xbcec93});
 for(const z of [z0,z1]){
  mesh(C,x,top/2,z,.22,top+.28,.22,wood);
  box(x,top-.20,z,1.9,.18,.29,ink);
  for(const dx of WIRE_OFFSETS)mesh(C,x+dx,top-.075,z,.13,.26,.13,0xeee3c3);
 }
 function makeCable(path){
  const curve=new T.CatmullRomCurve3(path.map(([a,b,c])=>new T.Vector3(a,b,c)));
  const cable=new T.Mesh(new T.TubeGeometry(curve,28,.061,6,false),dark);scene.add(cable);return cable;
 }
 const intact=WIRE_OFFSETS.map(dx=>makeCable(wireRun(dx)));
 const broken=BROKEN_WIRE.map(makeCable);
 const risk=new T.Mesh(new T.RingGeometry(5.9,6.04,52),new T.MeshBasicMaterial({color:0xc95236,side:T.DoubleSide,transparent:true,opacity:.64,toneMapped:false}));
 risk.rotateX(-Math.PI/2);risk.position.set(WIRE_TIP.x,.075,WIRE_TIP.z);scene.add(risk);
 const sparkGeo=new T.BufferGeometry(),sparkCoords=new Float32Array(18);
 sparkGeo.setAttribute('position',new T.BufferAttribute(sparkCoords,3).setUsage(T.DynamicDrawUsage));
 const sparks=new T.LineSegments(sparkGeo,new T.LineBasicMaterial({color:0xffc45a,toneMapped:false}));sparks.frustumCulled=false;scene.add(sparks);
 const sparkCore=mesh(S,WIRE_TIP.x,WIRE_TIP.y,WIRE_TIP.z,.16,.12,.16,new T.MeshBasicMaterial({color:0xfff3bf,toneMapped:false}));
 const ladder=group();ladder.position.set(CLIMB_POLE.x-.08,0,CLIMB_POLE.z+.23);
 for(const dx of [-.38,.38])box(dx,3.20,0,.13,6.4,.15,0x947156,ladder);
 for(let y=.48;y<6.4;y+=.54)box(0,y,.01,.84,.11,.17,0xe3be83,ladder);
 const cordMat=new T.LineBasicMaterial({color:0xffd191,toneMapped:false});
 const coil=group();coil.position.set(ROPE_PICKUP.x,.12,ROPE_PICKUP.z);
 const coilGeo=new T.TorusGeometry(.34,.065,6,19);
 for(let i=0;i<3;i++){const o=new T.Mesh(coilGeo,new T.MeshBasicMaterial({color:0xd7924b}));o.rotation.x=Math.PI/2;o.position.set(i*.045,i*.065,0);coil.add(o);}
 const lined=(n,mat)=>{const g=new T.BufferGeometry(),v=new Float32Array(n*3);g.setAttribute('position',new T.BufferAttribute(v,3).setUsage(T.DynamicDrawUsage));const o=new T.Line(g,mat);o.frustumCulled=false;scene.add(o);return o;};
 const ropeLine=lined(3,cordMat),movingWire=BROKEN_WIRE.map(branch=>lined(branch.length,new T.LineBasicMaterial({color:0x615062,toneMapped:false})));
 function setLine(o,points){const att=o.geometry.attributes.position;points.forEach((v,i)=>att.setXYZ(i,...v));att.needsUpdate=true;}
 const beacon=group();beacon.position.set(x-.25,1.23,z0);
 box(0,-.63,0,.16,1.24,.14,wood,beacon);
 box(0,-.05,0,.58,.61,.33,ink,beacon);
 const bulb=mesh(S,0,.048,-.18,.17,.17,.065,yellow,beacon);
 const switchBox=group();switchBox.position.set(restore.x,0,restore.z);
 box(0,.56,0,.25,1.10,.25,wood,switchBox);
 box(0,1.24,0,.86,.75,.48,0xb99765,switchBox);
 box(0,1.24,-.255,.67,.55,.07,0xffe4aa,switchBox);
 const toggle=mesh(S,0,1.24,-.33,.19,.15,.1,red,switchBox);
 const switchLamp=mesh(S,0,1.69,0,.16,.17,.15,red,switchBox);
 const sawGroup=group();sawGroup.position.set(saw.x,.18,saw.z);sawGroup.rotation.y=.38;
 const sawShape=new T.Shape().moveTo(-.92,0).lineTo(.25,.20).lineTo(.43,.08).lineTo(.39,-.17);
 for(let i=0;i<10;i++){const q=.39-i*.125;sawShape.lineTo(q-.067,-.23).lineTo(q-.125,-.14);}
 sawShape.lineTo(-.92,0);
 const blade=new T.Mesh(new T.ShapeGeometry(sawShape),new T.MeshBasicMaterial({color:0xf7e7bb,side:T.DoubleSide}));
 blade.rotation.x=-1.04;sawGroup.add(blade);
 for(const [y,z] of [[.115,-.15],[-.095,.15]])box(.70,y,z,.66,.13,.13,0xc87356,sawGroup);
 box(.93,.01,0,.15,.31,.18,0xa74d40,sawGroup);
 box(.42,.01,0,.14,.26,.17,0xce8355,sawGroup);
 const stalks=STALKS.map((b,i)=>{
  const stem=group();stem.position.set(b.x,.20,b.z);
  const base=mesh(C,b.x,.13,b.z,.17,.26,.17,0xb6be6b);
  mesh(C,b.x,.269,b.z,.142,.021,.142,0xf2db9e);
  const tall=new T.Group();stem.add(tall);const c=i%2?0x739c58:0x8bb65c;
  mesh(C,0,.49,0,.13,.98,.13,c,tall);
  for(let j=1;j<=5;j++){
   const q=j/6;
   mesh(C,0,q,0,.156,.011,.156,0xb8ce78,tall);
   if(j<2)continue;
   const sign=(j+i)%2?1:-1;
   const a=mesh(S,sign*.27,q+.022,0,.32,.023,.093,leaf,tall);a.rotation.y=sign*.43;
   const l=mesh(S,-sign*.22,q+.042,.13,.27,.019,.08,0xaacb6b,tall);l.rotation.y=-sign*.80;
  }
  const touch=mesh(S,b.x,wireY(b.z),b.z,.106,.106,.106,yellow);
  return {stem,tall,base,touch};
 });
 const cue=new T.Mesh(new T.RingGeometry(.54,.68,24),new T.MeshBasicMaterial({color:0xffdda0,side:T.DoubleSide,transparent:true}));
 cue.rotation.x=-Math.PI/2;scene.add(cue);
 const pointer=group();pointer.name='Bamboo destination arrow';pointer.visible=false;
 const woodEdge=new T.MeshBasicMaterial({color:0x694328,toneMapped:false,side:T.BackSide});
 const lantern=new T.MeshBasicMaterial({color:0xffd473,toneMapped:false});
 const arrowShape=new T.ConeGeometry(1,1,17);arrowShape.rotateZ(Math.PI);
 mesh(arrowShape,0,-.26,0,.64,.68,.64,woodEdge,pointer);
 mesh(arrowShape,0,-.239,0,.56,.56,.56,lantern,pointer);
 mesh(C,0,.23,0,.28,.71,.28,woodEdge,pointer);
 mesh(C,0,.27,0,.225,.67,.225,lantern,pointer);
 return function update(bamboo,hint,goal,weather,t,guide,wire={}){
  const heldUp=wire.task==='lifting'||wire.task==='repair';
  intact[FALLEN_INDEX].visible=!wire.fallen;broken.forEach(o=>o.visible=wire.fallen&&!heldUp);
  ladder.visible=!!wire.cut;coil.visible=wire.task==='pickup';
  const raise=heldUp,drop=wire.task==='tie';
  for(const o of movingWire)o.visible=raise;
  if(raise){const shape=liftedWire(wire.lift,.68);shape.forEach((p,i)=>setLine(movingWire[i],p));}
  ropeLine.visible=raise||drop;
  if(ropeLine.visible){
   const a=[CLIMB_POLE.x,6.79,CLIMB_POLE.z],b=raise?liftedWire(wire.lift)[0].at(-1):[wire.buddy.x,6.79+(0.30-6.79)*wire.lower,wire.buddy.z];
   const end=drop?[a[0]+(b[0]-a[0])*wire.lower,b[1],a[2]+(b[2]-a[2])*wire.lower]:b;
   setLine(ropeLine,[a,[(a[0]+end[0])*.5,(a[1]+end[1])*.5-.34,(a[2]+end[2])*.5],end]);
  }
  risk.visible=!!wire.live;sparks.visible=sparkCore.visible=!!wire.live;
  if(wire.live){
   for(const [i,[a,b,c]] of sparkFan(t,wire.calm).entries())sparkCoords.set([WIRE_TIP.x,WIRE_TIP.y,WIRE_TIP.z,WIRE_TIP.x+a,WIRE_TIP.y+b,WIRE_TIP.z+c],i*6);
   sparkGeo.attributes.position.needsUpdate=true;
  }
  bulb.material=bamboo.switchOn||weather.phase!=='night'?green:bamboo.active?yellow:red;
  toggle.position.y=bamboo.switchOn?1.36:1.15;
  switchLamp.material=bamboo.switchOn?green:bamboo.switchReady?yellow:red;
  toggle.material=switchLamp.material;
  sawGroup.visible=bamboo.saw;
  for(const b of bamboo.stalks){
   const o=stalks[b.index];o.stem.visible=b.fall<1;o.stem.rotation.z=-b.fall*b.fall*1.45;o.tall.scale.y=b.height-.20;
   o.touch.visible=b.fall===0&&b.height>=wireY(b.z)&&!bamboo.active&&!bamboo.restored;
  }
  const p=guide?.stop??(hint==='saw'?saw:hint===restore.id?restore:STALKS.find(b=>b.id===hint)??(goal===5&&!bamboo.restored?entry:null));
  pointer.visible=!!guide;
  if(guide)pointer.position.set(guide.x,(guide.y??3.05)+homeArrowLift(guide,t),guide.z);
  cue.visible=!!p;if(p){cue.position.set(p.x,.085,p.z);cue.scale.setScalar(1+.15*Math.sin(t*5));}
 };
}
