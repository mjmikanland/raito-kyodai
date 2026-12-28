import * as T from './vendor/three.module.min.js';

export function mountArcadeRoom(host, onPlay) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  const pixelRatio=Math.min(1.65, devicePixelRatio || 1);
  const gl=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'});
  const renderer=gl ? new T.WebGLRenderer({canvas,context:gl}) : makeCanvasRenderer(canvas,pixelRatio);
  if(gl){
    renderer.setClearColor(0xffe9cb);
    renderer.setPixelRatio(pixelRatio);
    renderer.outputColorSpace=T.SRGBColorSpace;
    renderer.toneMapping=T.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.2;
  }
  canvas.dataset.arcadeRenderer=gl?'webgl':'canvas';
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(39,1,.1,65);
  const geo={}, mats=new Map();
  geo.cube=new T.BoxGeometry(1,1,1);
  geo.ball=new T.SphereGeometry(1,24,16);
  geo.cyl=new T.CylinderGeometry(1,1,1,24);
  geo.plane=new T.PlaneGeometry(1,1);
  function mat(color, glow=0) {
    const k=color+'-'+glow;
    if (!mats.has(k)) mats.set(k,new T.MeshStandardMaterial({color,roughness:.64,emissive:glow?color:0,emissiveIntensity:glow}));
    return mats.get(k);
  }
  function mesh(kind,w,h,d,x,y,z,color,parent=scene,glow=0) {
    const o=new T.Mesh(geo[kind],typeof color==='number'?mat(color,glow):color);
    o.position.set(x,y,z); o.scale.set(w,h,d); parent.add(o); return o;
  }
  const box=(...args)=>mesh('cube',...args);
  const orb=(...args)=>mesh('ball',...args);
  const tube=(...args)=>mesh('cyl',...args);
  const textures=[], extraMats=[];
  function surface(c, transparent=false) {
    const tex=new T.CanvasTexture(c); tex.colorSpace=T.SRGBColorSpace;
    textures.push(tex);
    const m=new T.MeshBasicMaterial({map:tex,transparent,depthWrite:!transparent});
    extraMats.push(m); return m;
  }
  function sign(line, caption, x,y,z,w,h,bg='#184a50',fg='#fff3ce',parent=scene) {
    const c=document.createElement('canvas'); c.width=768;c.height=256;
    const g=c.getContext('2d'); g.fillStyle=bg;
    g.beginPath();g.roundRect(4,4,760,248,45);g.fill();
    g.lineWidth=6;g.strokeStyle=fg;g.beginPath();g.roundRect(21,21,726,214,32);g.stroke();
    g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg;
    g.font='bold 76px "Noto Sans CJK JP", "Hiragino Sans", sans-serif';
    g.fillText(line,384,caption?100:128,640);
    if(caption){g.font='bold 39px "Noto Sans CJK JP", sans-serif';g.fillText(caption,384,173,640);}
    return mesh('plane',w,h,1,x,y,z,surface(c,true),parent);
  }
  scene.add(new T.HemisphereLight(0xfff0cf,0x7e9a9a,2.5));
  const key=new T.DirectionalLight(0xffedd3,2.35);key.position.set(-2,8,6);scene.add(key);
  const rim=new T.DirectionalLight(0x90d9e8,1.15);rim.position.set(6,4,-3);scene.add(rim);
  const cream=0xffe5b7, teal=0x167d7b, aqua=0x68d7c9, coral=0xe75e55, red=0xab4540, dark=0x234b52, denim=0x316b80, gold=0xffc34f;
  box(11,.28,8,0,-.14,0,0xc98163).userData.paintLayer=-5;
  box(11,4.9,.22,0,2.45,-3.95,cream).userData.paintLayer=-4;
  box(.18,4.9,7.9,-5.48,2.45,0,0xf6d2a7).userData.paintLayer=-4;
  box(11,1.0,.07,0,.5,-3.81,aqua).userData.paintLayer=-3;
  box(11,.12,.14,0,1.02,-3.78,teal).userData.paintLayer=-3;
  box(.09,1.0,7.9,-5.34,.5,0,aqua).userData.paintLayer=-3;
  box(.13,.12,7.9,-5.31,1.02,0,teal).userData.paintLayer=-3;
  for(let i=0;i<11;i++) for(let j=0;j<8;j++){
    box(.987,.028,.987,i-5,.009,j-3.5,(i+j)%2?0xf9d5ac:0xffe8c5).userData.paintLayer=-3;
  }
  for(let i=-2;i<=2;i++) {
    box(1.13,.018,.1,i*1.28,.032,3.51,coral).userData.paintLayer=-2;
  }
  box(6.9,.2,.24,0,4.56,-3.63,teal);
  box(6.66,1.02,.18,0,3.99,-3.64,0xf0a150);
  sign('みかんゲームセンター','カクカクキャッチャー',0,3.98,-3.52,6.46,1.14);
  for(const x of [-4.4,4.4]){
    box(.76,1.1,.16,x,3.81,-3.66,0xdf9b59);
    orb(.2,.32,.12,x,3.88,-3.53,0xffe493,scene,.38);
  }
  // Toy display and hand-painted wall trim.
  box(2.7,.15,1.05,-3.25,1.71,-2.87,red);
  box(2.7,.15,1.05,-3.25,.75,-2.87,red);
  for(const x of [-4.49,-2]) box(.12,1.57,.79,x,.91,-2.89,coral);
  const paints=[0xffaf51,0x76bfe1,0xf68a83,0xa1ca83,0xe5a6d8,0xffcd70];
  function toy(x,y,z,s,c,parent=scene) {
    const o=new T.Group();o.position.set(x,y,z);o.scale.setScalar(s);parent.add(o);
    orb(.43,.36,.38,0,.36,0,c,o);
    orb(.21,.065,.10,.11,.734,0,0x4b9d6d,o).rotation.z=.52;
    for(const ex of [-.135,.135]) orb(.031,.047,.024,ex,.41,.354,0x292e39,o);
    orb(.055,.027,.018,0,.3,.378,0x6e4f49,o);
    return o;
  }
  for(let i=0;i<6;i++) toy(-4.18+(i%3)*.90,(i<3?.83:1.79),-2.75,.78,paints[i]);
  box(2.11,.12,.66,3.62,1.42,-3.18,red);
  for(let i=0;i<3;i++) toy(2.96+i*.66,1.49,-3.13,.59,paints[(i+3)%6]);
  sign('ぬいぐるみ','',3.6,2.45,-3.76,2.34,.58,'#a54c42');
  // Large cabinet. All child meshes also serve as the touch target.
  const cab=new T.Group();cab.position.set(.58,.045,-1.03);scene.add(cab);
  box(2.82,.99,1.66,0,.495,0,coral,cab);
  box(2.94,.13,1.75,0,.11,0,red,cab);
  box(2.98,.2,1.8,0,1.07,0,teal,cab);
  box(2.94,.57,1.79,0,3.28,0,coral,cab);
  box(3.04,.12,1.85,0,3.60,0,red,cab);
  box(2.7,1.78,.10,0,2.07,-.75,denim,cab);
  box(2.74,.11,1.61,0,1.25,0,gold,cab);
  for(const x of [-1.36,1.36]) for(const z of [-.74,.78]){
    box(.16,1.95,.15,x,2.19,z,coral,cab);
    if(z>0) box(.042,1.8,.036,x,2.19,z+.09,0x67f5e0,cab,.75);
  }
  const pane=new T.MeshStandardMaterial({color:0xa0e8f2,transparent:true,opacity:.14,roughness:.16,side:T.DoubleSide,depthWrite:false});
  extraMats.push(pane);box(2.59,1.84,.018,0,2.18,.78,pane,cab);
  for(const x of [-1.275,1.275]) box(.018,1.84,1.51,x,2.18,.02,pane,cab);
  box(2.47,.056,.058,0,3.01,.61,aqua,cab,.73);
  const claw=new T.Group();claw.position.set(0,2.85,.12);cab.add(claw);
  tube(.022,.25,.022,0,0,0,dark,claw);
  orb(.14,.1,.14,0,-.16,0,gold,claw);
  for(let i=0;i<3;i++){
    const arm=new T.Group();arm.rotation.y=i*2*Math.PI/3;claw.add(arm);
    box(.106,.18,.057,.115,-.24,0,cream,arm).rotation.z=.45;
    box(.062,.14,.057,.13,-.34,0,cream,arm).rotation.z=-.55;
  }
  for(let i=0;i<6;i++) toy(-.86+(i%3)*.87,1.29,.21-Math.floor(i/3)*.61,i<3?.83:.67,paints[i],cab);
  box(2.86,.24,.53,0,1.13,1.0,teal,cab);
  tube(.091,.28,.091,-.55,1.34,1,dark,cab);orb(.138,.138,.138,-.55,1.52,1,gold,cab,.1);
  tube(.16,.075,.16,.56,1.29,1,0xff9184,cab,.32);
  box(1.2,.34,.044,-.22,.59,.843,dark,cab);
  box(1.08,.21,.058,-.22,.54,.868,0x18363e,cab);
  box(.21,.38,.047,.91,.6,.843,cream,cab);
  box(.044,.17,.02,.91,.64,.871,dark,cab);
  sign('キャッチャー','',0,3.29,.91,2.5,.55,'#a6423d','#fff2c9',cab);
  // Soft-contact shadows are cheap enough for phones.
  const c=document.createElement('canvas');c.width=c.height=128;
  const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,5,64,64,62);
  g.addColorStop(0,'rgba(80,37,37,.43)');g.addColorStop(1,'rgba(80,37,37,0)');
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
  const shadow=surface(c,true);
  for(const [w,h,x,z] of [[4.5,2.75,.58,-.75],[4,2,-3.2,-2.68],[3,1.5,3.6,-3.1]]) {
    const s=mesh('plane',w,h,1,x,.039,z,shadow);s.rotation.x=-Math.PI/2;s.renderOrder=-1;s.userData.paintLayer=-1;
  }
  let targetYaw=-.21,yaw=targetYaw,targetPitch=.33,pitch=targetPitch, raf=0, disposed=false, active=null;
  let width=0,height=0;
  const abort=new AbortController(), listen=(e,fn)=>canvas.addEventListener(e,fn,{signal:abort.signal});
  const observer=new ResizeObserver(()=>{
    if(disposed) return;
    const w=host.clientWidth,h=host.clientHeight;
    if(!w || !h || (w===width&&h===height)) return;
    width=w;height=h;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  });
  const reset=()=>{targetYaw=-.21;targetPitch=.33;};
  const point=new T.Vector2(),ray=new T.Raycaster();
  listen('pointerdown',e=>{if(!e.isPrimary || e.button!==0)return;active={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,drag:false};canvas.setPointerCapture(e.pointerId);});
  listen('pointermove',e=>{
    if(e.pointerId!==active?.id)return;
    if(Math.hypot(e.clientX-active.x,e.clientY-active.y)>7) active.drag=true;
    if(active.drag){
      targetYaw=T.MathUtils.clamp(targetYaw-(e.clientX-active.lastX)*.005,-.6,.42);
      targetPitch=T.MathUtils.clamp(targetPitch+(e.clientY-active.lastY)*.003,.23,.56);
    }
    active.lastX=e.clientX;active.lastY=e.clientY;
  });
  listen('pointercancel',()=>{active=null;});
  listen('pointerup',e=>{
    if(e.pointerId!==active?.id)return;
    const drag=active.drag;active=null;if(drag)return;
    const r=canvas.getBoundingClientRect();
    point.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);
    ray.setFromCamera(point,camera);
    if(ray.intersectObject(cab,true).length) onPlay();
  });
  host.replaceChildren(canvas);observer.observe(host);
  const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  function render(t){
    if(disposed)return;
    yaw+=(targetYaw-yaw)*.16;pitch+=(targetPitch-pitch)*.16;
    const distance=9.5*Math.max(1,1.22/Math.max(camera.aspect,.52));
    const lookX=.1,lookY=1.6,lookZ=-.7;
    camera.position.set(lookX+Math.sin(yaw)*distance,lookY+Math.sin(pitch)*distance,lookZ+Math.cos(yaw)*Math.cos(pitch)*distance);
    camera.lookAt(lookX,lookY,lookZ);
    if(motion)claw.position.x=Math.sin(t*.0014)*.57;
    if(width&&height)renderer.render(scene,camera);
    raf=requestAnimationFrame(render);
  }
  raf=requestAnimationFrame(render);
  return {reset,dispose(){
    if(disposed)return;disposed=true;cancelAnimationFrame(raf);observer.disconnect();abort.abort();
    renderer.dispose();
    Object.values(geo).forEach(o=>o.dispose());mats.forEach(o=>o.dispose());
    extraMats.forEach(o=>o.dispose());textures.forEach(o=>o.dispose());canvas.remove();
  }};
}

// Project the same room and accept the same controls when WebGL is unavailable.
function makeCanvasRenderer(canvas,dpr){
 const ctx=canvas.getContext('2d',{alpha:false});
 const vector=new T.Vector3(), temp=new T.Vector3(), inv=new T.Matrix4(), modelInv=new T.Matrix4();
 const corners=[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5],[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]];
 const faces=[[[0,1,2,3],.71],[[4,5,6,7],.97],[[0,4,7,3],.79],[[1,5,6,2],.86],[[3,2,6,7],1.08],[[0,1,5,4],.57]];
 const color=new T.Color();
 let w=0,h=0;
 function pt(m,x,y,z){
   vector.set(x,y,z).applyMatrix4(m);
   const depth=-temp.copy(vector).applyMatrix4(inv).z;
   vector.project(cameraRef);
   return [(vector.x*.5+.5)*w,(.5-vector.y*.5)*h,depth];
 }
 function tint(c,shade) {return color.copy(c).convertLinearToSRGB().multiplyScalar(shade).getStyle(T.LinearSRGBColorSpace);}
 function polygon(points,fill){
   ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);
   for(let i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1]);
   ctx.closePath();ctx.fillStyle=fill;ctx.fill();
 }
 const localCamera=new T.Vector3();
 let cameraRef;
 return {
  setSize(x,y){w=x;h=y;canvas.width=Math.round(x*dpr);canvas.height=Math.round(y*dpr);},
  dispose(){},
  render(scene,camera){
   cameraRef=camera;camera.updateMatrixWorld();scene.updateMatrixWorld();
   inv.copy(camera.matrixWorldInverse);
   ctx.setTransform(dpr,0,0,dpr,0,0);
   ctx.fillStyle='#ffe9cb';ctx.fillRect(0,0,w,h);
   const draw=[];
   scene.traverse(o=>{
    if(!o.isMesh)return;
    const m=o.matrixWorld,a=o.material,g=o.geometry.type;
    if(a.transparent && !a.map)return;
    const c=a.color, layer=o.userData.paintLayer||0;
    if(g==='BoxGeometry'){
     localCamera.copy(camera.position).applyMatrix4(modelInv.copy(m).invert());
     const front=[localCamera.z<-.5,localCamera.z>.5,localCamera.x<-.5,localCamera.x>.5,localCamera.y>.5,localCamera.y<-.5];
     const points=corners.map(v=>pt(m,...v));
     faces.forEach(([indices,shade],i)=>{
      if(!front[i])return;
      const q=indices.map(j=>points[j]);
      const depth=q.reduce((n,p)=>n+p[2]/4,0);
      draw.push([layer*100-depth,()=>polygon(q,tint(c,shade))]);
     });
    }else if(g==='PlaneGeometry'&&a.map){
     const tl=pt(m,-.5,.5,0), tr=pt(m,.5,.5,0), bl=pt(m,-.5,-.5,0);
     const image=a.map.image;
     draw.push([layer*100-(tl[2]+tr[2]+bl[2])/3,()=>{
       ctx.save();
       ctx.transform((tr[0]-tl[0])/image.width,(tr[1]-tl[1])/image.width,(bl[0]-tl[0])/image.height,(bl[1]-tl[1])/image.height,tl[0],tl[1]);
       ctx.drawImage(image,0,0);ctx.restore();
     }]);
    }else{
     const p=pt(m,0,0,0);
     const x=pt(m,1,0,0),y=pt(m,0,g==='CylinderGeometry'?.58:1,0);
     const rx=Math.max(1,Math.hypot(p[0]-x[0],p[1]-x[1])),ry=Math.max(1,Math.hypot(p[0]-y[0],p[1]-y[1]));
     draw.push([layer*100-p[2],()=>{
      ctx.save();ctx.translate(p[0],p[1]);ctx.scale(rx,ry);
      const fill=ctx.createRadialGradient(-.26,-.36,.07,0,0,1.04);
      fill.addColorStop(0,tint(c,1.16));fill.addColorStop(.68,tint(c,1));fill.addColorStop(1,tint(c,.74));
      ctx.fillStyle=fill;ctx.beginPath();ctx.arc(0,0,1,0,2*Math.PI);ctx.fill();ctx.restore();
     }]);
    }
   });
   draw.sort((a,b)=>a[0]-b[0]);for(const item of draw)item[1]();
  }
 };
}
