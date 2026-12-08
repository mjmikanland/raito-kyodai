import * as T from './vendor/three.module.min.js';
import {mergeGeometries} from './vendor/jsm/utils/BufferGeometryUtils.js';
import {RESIDENTS} from './residents.mjs?v=63';
import {mikanEye,mikanHeart} from './mikan-face.mjs';
import {MIKAN as P} from './mikan-proportions.mjs';
const pigment=0x453137,orange=0xff8a3c,boot=0xff3b3b,leaf=0x47bb36,rose=0xff9ed5,ivory=0xfffbeb;
const sphere=new T.SphereGeometry(1,16,11);
const swatch=new Map();
function mat(color,ink=false){
 const k=color+':'+ink;if(!swatch.has(k))swatch.set(k,new T.MeshLambertMaterial({color,side:ink?T.BackSide:T.FrontSide}));
 return swatch.get(k);
}
function blob(list,x,y,z,a,b,c,color,rz=0,edge=.012){
 const matrix=new T.Matrix4(),rot=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),rz);
 const add=(w,h,d,m)=>{
  matrix.compose(new T.Vector3(x,y,z),rot,new T.Vector3(w,h,d));
  const g=sphere.toNonIndexed();g.applyMatrix4(matrix);list.push([g,m]);
 };
 add(a,b,c,mat(color));if(edge)add(a+edge,b+edge,c+edge,mat(pigment,true));
}
function line(list,pts,rad,color){
 const curve=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));
 list.push([new T.TubeGeometry(curve,16,rad,6,false).toNonIndexed(),mat(color)]);
}
function batch(parts,parent){
 // Keep the per-character art inexpensive even on phones. Group static pieces by material.
 const groups=new Map();
 for(const [g,m] of parts){if(!groups.has(m))groups.set(m,[]);groups.get(m).push(g);}
 for(const [m,geos] of groups){parent.add(new T.Mesh(mergeGeometries(geos),m));for(const g of geos)g.dispose();}
}
function faceDepth(x,y){
 return -P.headD*Math.sqrt(Math.max(.02,1-(x/P.headX)**2-((y-P.headY)/P.headH)**2));
}
function decal(list,points,color,lift){
 const contour=points.map(([x,y])=>new T.Vector2(x,y+P.faceRaise));
 const triangles=T.ShapeUtils.triangulateShape(contour,[]),verts=[],uv=[];
 const push=(x,y)=>{verts.push(x,y,faceDepth(x,y)-lift);uv.push(x+.5,y-1);};
 for(const face of triangles){
  let [a,b,c]=face.map(i=>contour[i]);
  if((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)>0)[b,c]=[c,b];
  const N=4,at=(i,j)=>[a.x+(b.x-a.x)*i/N+(c.x-a.x)*j/N,a.y+(b.y-a.y)*i/N+(c.y-a.y)*j/N];
  for(let i=0;i<N;i++)for(let j=0;j<N-i;j++){
   push(...at(i,j));push(...at(i+1,j));push(...at(i,j+1));
   if(i+j<N-1){push(...at(i+1,j));push(...at(i+1,j+1));push(...at(i,j+1));}
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();
 const k='flat-ink:'+color;if(!swatch.has(k))swatch.set(k,new T.MeshBasicMaterial({color}));
 list.push([geo,swatch.get(k)]);
}
function frog(color){
 const root=new T.Group(),p=[];
 blob(p,0,.54,0,.48,.48,.31,color,0,.020);
 for(const s of [-1,1]){
  blob(p,s*.32,.92,-.044,.161,.161,.13,color,0,.019);
  blob(p,s*.32,.938,-.146,.116,.113,.055,pigment,0,0);
  blob(p,s*.329-.028,.976,-.191,.031,.033,.011,ivory,0,0);
  blob(p,s*.32+.012,.943,-.197,.016,.015,.008,ivory,0,0);
  blob(p,s*.462,.54,-.018,.111,.066,.071,color,s*.25,.012);
  blob(p,s*.293,.121,-.059,.142,.09,.131,color,s*.16,.010);
  for(let j=0;j<2;j++)blob(p,s*(.30+j*.069),.098,-.158,.048,.048,.058,color,0,.004);
 }
 line(p,[[-.188,.647,-.274],[-.108,.601,-.309],[-.009,.616,-.327],[.072,.583,-.314],[.121,.602,-.308],[.207,.660,-.265]],.018,pigment);
 batch(p,root);return root;
}
function mikan(){
 const root=new T.Group(),p=[],feet=[],regular=new T.Group(),hearts=new T.Group(),eyes=[],love=[];root.add(regular,hearts);hearts.visible=false;
 blob(p,0,P.headY,0,P.headX,P.headH,P.headD,orange,0,.024);
 blob(p,0,P.bodyY,.015,P.bodyX,P.bodyH,P.bodyD,orange,0,.019);
 blob(p,0,2.265+P.crownRaise,-.021,.167,.065,.107,leaf,0,.013);
 blob(p,.014,2.382+P.crownRaise,-.013,.046,.158,.053,leaf,-.08,.009);
 const firstLeaf=p.length;
 const shape=new T.Shape();shape.moveTo(0,0);shape.quadraticCurveTo(.53,.58,.97,.33);shape.quadraticCurveTo(1.12,.26,1.16,.16);shape.quadraticCurveTo(.95,.24,.82,.10);shape.quadraticCurveTo(.58,-.14,0,0);
 const leafMesh=new T.ExtrudeGeometry(shape,{depth:.050,bevelEnabled:true,bevelThickness:.018,bevelSize:.016,bevelSegments:2,steps:1,curveSegments:11});
 leafMesh.translate(.016,2.38+P.crownRaise,-.035);p.push([leafMesh.index?leafMesh.toNonIndexed():leafMesh,mat(leaf)]);
 line(p,[[.17,2.418,-.060],[.50,2.463,-.065],[.83,2.545,-.056]].map(([x,y,z])=>[x,y+P.crownRaise,z]),.009,0x416344);
 line(p,[[.41,2.668,-.061],[.56,2.682,-.061],[.65,2.663,-.059]].map(([x,y,z])=>[x,y+P.crownRaise,z]),.019,ivory);
 const leafTurn=new T.Matrix4().makeRotationY(.56);
 for(let i=firstLeaf;i<p.length;i++){
  p[i][0].translate(-.016,0,.02);p[i][0].applyMatrix4(leafTurn);p[i][0].translate(.016,0,-.02);
 }
 line(p,[[.53,2.099],[.63,2.032],[.73,1.929]].map(([x,y])=>[x,y+P.faceRaise,faceDepth(x,y+P.faceRaise)-.016]),.020,ivory);
 for(const s of [-1,1]){
  decal(eyes,mikanEye(s),0x222222,.010);
  decal(eyes,mikanHeart(s*.353-.009,1.584,.041),0xffffff,.016);
  decal(love,mikanHeart(s*.353,1.61,.142),0xed4d7b,.020);
  decal(p,mikanHeart(s*.590,1.443,.076),0x53343d,.012);
  decal(p,mikanHeart(s*.590,1.445,.062),rose,.018);
  blob(p,s*.346,.746,.012,.105,.070,.079,orange,s*.69,.009);
  blob(p,s*.427,.659,-.013,.072,.076,.075,orange,s*.22,.009);
  const foot=new T.Group();foot.position.set(s*P.hipX,P.hipY,.008);root.add(foot);const q=[];
  // Bare shins remain visible between the short torso and the taller boot cuffs.
  blob(q,s*.021,-.099,-.001,.048,.152,.055,orange,s*.055,.008);
  blob(q,s*.028,-.260,-.007,.084,.121,.096,boot,s*.042,.011);
  blob(q,s*.035,-.345,-.084,.101,.072,.140,boot,s*.045,.010);
  blob(q,s*.034,-.252,-.019,.088,.026,.097,boot,0,.005);
  blob(q,s*.034,-.309,-.185,.041,.010,.032,ivory,0,0);
  batch(q,foot);feet.push(foot);
 }
 line(p,[[-.122,1.405],[-.053,1.344],[.02,1.330],[.086,1.364],[.128,1.414]].map(([x,y])=>[x,y+P.faceRaise,faceDepth(x,y+P.faceRaise)-.012]),.016,0x2e2222);
 batch(p,root);batch(eyes,regular);batch(love,hearts);
 const rider=frog(0xfa9141);rider.position.set(-.46,2.08+P.crownRaise,-.18);rider.scale.setScalar(.40);rider.rotation.y=.22;root.add(rider);
 let riderPaint=null;
 rider.traverse(o=>{if(o.isMesh&&o.material===mat(0xfa9141)){riderPaint=o.material.clone();o.material=riderPaint;}});
 return {root,feet,rider,riderPaint,regular,hearts};
}
export function makeResidents(scene){
 return RESIDENTS.map(r=>{
  const shadow=new T.Mesh(new T.CircleGeometry(1,20),new T.MeshBasicMaterial({color:0x4b473c,transparent:true,opacity:.19,depthWrite:false}));
  shadow.rotateX(-Math.PI/2);scene.add(shadow);
  const actor=r.kind==='mikan'?mikan():{root:frog(r.color)};
  actor.root.scale.setScalar(r.size);scene.add(actor.root);return {...actor,shadow};
 });
}
export function poseResidents(models,poses){
 poses.forEach((a,i)=>{
  const {root,shadow,feet,rider,riderPaint,regular,hearts}=models[i];
  root.visible=shadow.visible=!a.hidden;if(a.hidden)return;
  root.position.set(a.x,a.hop,a.z);root.rotation.set(0,-a.yaw,a.ride?-a.ride.pitch:0,'YZX');
  shadow.position.set(a.x,.098,a.z);const w=a.kind==='mikan'?.73:.40;shadow.scale.set(w,w*.64,1);
  if(feet){
   regular.visible=!a.kiss;hearts.visible=!!a.kiss;
   feet.forEach((o,j)=>{o.position.x=(j%2?1:-1)*(a.ride?.303:P.hipX);});
   if(riderPaint)riderPaint.color.setHex(a.riderColor??0xfa9141);feet[0].rotation.x=a.walking===false?0:Math.sin(a.phase)*.50;feet[1].rotation.x=-feet[0].rotation.x;rider.rotation.z=Math.sin(a.phase)*.095;}
  else{root.scale.y=a.size*(.98+Math.min(.13,a.hop*.37));root.rotation.z=Math.sin(a.phase)*.08;}
 });
}
