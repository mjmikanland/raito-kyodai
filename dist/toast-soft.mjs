// Tiny renderer for the original, untextured catalog GLBs on devices without WebGL.
export function readToastMesh(buffer){
 const dv=new DataView(buffer);
 if(dv.getUint32(0,true)!==0x46546c67||dv.getUint32(4,true)!==2)throw Error('bad kitchen GLB');
 const len=dv.getUint32(12,true),json=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,len)));
 const bin=28+len,N={5121:'getUint8',5123:'getUint16',5125:'getUint32',5126:'getFloat32'};
 const read=(id,channels)=>{
  const a=json.accessors[id],v=json.bufferViews[a.bufferView],step={5121:1,5123:2,5125:4,5126:4}[a.componentType];
  if(!step)throw Error('unsupported kitchen mesh');
  return Array.from({length:a.count},(_,i)=>Array.from({length:channels},(_,j)=>
   dv[N[a.componentType]](bin+(v.byteOffset||0)+(a.byteOffset||0)+i*(v.byteStride||step*channels)+j*step,true)));
 };
 return json.meshes[0].primitives.flatMap(p=>{
  const points=read(p.attributes.POSITION,3),idx=p.indices===undefined?points.map((_,i)=>i):read(p.indices,1).map(x=>x[0]);
  const q=json.materials[p.material].pbrMetallicRoughness.baseColorFactor.slice(0,3).map(v=>Math.pow(v,1/2.2)*255);
  const lever=Math.min(...points.map(x=>x[0]))>.14;
  return Array.from({length:idx.length/3},(_,i)=>({points:idx.slice(i*3,i*3+3).map(k=>points[k]),color:q,lever}));
 });
}
const fetchMesh=async name=>{
 const r=await fetch('./props/kitchen-library/'+name+'.glb');if(!r.ok)throw Error('kitchen GLB unready');return readToastMesh(await r.arrayBuffer());
};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>a.map(v=>v/(Math.hypot(...a)||1));
const target=[0,.129,0],forward=norm([.50,.73,1.30]),right=norm(cross([0,1,0],forward)),up=cross(forward,right),sun=norm([-.6,.9,1.25]);
const palette={gold:[199,104,35],dark:[123,66,34],heat:[225,132,51]};
export async function softToastScene(canvas,hit){
 const ctx=canvas.getContext('2d');if(!ctx)return null;
 const [bread,toaster,board]=await Promise.all(['bread','toaster','board'].map(fetchMesh));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let state=null,regions={};
 function render(){
  if(!state)return;
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  const dpr=Math.min(1.65,devicePixelRatio||1);
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const scale=Math.min(w/1.06,h/.53);
  const project=p=>{const r=sub(p,target);return [w*.5+dot(r,right)*scale,h*.49-dot(r,up)*scale,dot(r,forward)];};
  const {step,time,jump,power,quality}=state,mid=step==='heating',done=step==='done',phase=step==='bread';
  const pop=done&&!reduced.matches?Math.sin(jump*Math.PI)*.10:0,faces=[];
  regions={bread:[Infinity,Infinity,-Infinity,-Infinity],toaster:[Infinity,Infinity,-Infinity,-Infinity]};
  function queue(world,color,action,bias=1){
   const normal=norm(cross(sub(world[1],world[0]),sub(world[2],world[0])));
   if(dot(normal,forward)<-.001)return;
   const lit=(.70+.30*Math.max(0,dot(normal,sun)))*bias;
   const ps=world.map(project);
   for(const [x,y] of ps)if(action){const b=regions[action];b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y);}
   faces.push({ps,color:color.map(v=>Math.min(255,Math.round(v*lit))),z:ps.reduce((t,p)=>t+p[2],0)/3});
  }
  function mesh(raw,action,pos,dim,angle,tint=0,tip=0){
   const cs=Math.cos(angle),sn=Math.sin(angle),co=Math.cos(tip),si=Math.sin(tip);
   for(const m of raw){
    const world=m.points.map(([x,y,z])=>{
     x*=dim[0];y*=dim[1];z*=dim[2];
     const a=cs*x+sn*z,b=cs*z-sn*x;
     return [pos[0]+co*a-si*y,pos[1]+si*a+co*y-(m.lever&&raw===toaster&&mid?.052:0),pos[2]+b];
    });
    const into=palette[quality]||palette.heat;
    const color=tint?m.color.map((v,i)=>v*(1-tint)+into[i]*tint):m.color;
    queue(world,color,action,power?1:.88);
   }
  }
  const bg=ctx.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#fff4dd');bg.addColorStop(1,'#edcea2');
  ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
  for(let i=-6;i<8;i++){
   const z=i*.092,ps=[project([-1.2,0,z]),project([1.2,0,z])];
   ctx.strokeStyle=i%3===0?'#bc8b6470':'#c090623c';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(...ps[0].slice(0,2));ctx.lineTo(...ps[1].slice(0,2));ctx.stroke();
  }
  for(const [x,z,rx,ry] of [[-.26,.05,.18,.079],[.245,.01,.17,.067]]){
   const p=project([x,0,z]);ctx.fillStyle='#93674837';ctx.beginPath();ctx.ellipse(p[0],p[1]+2,rx*scale,ry*scale,0,0,Math.PI*2);ctx.fill();
  }
  mesh(board,'bread',[-.25,0,.045],[.88,.88,.78],-.27);if(phase)mesh(bread,'bread',[-.25,.05,.035],[1,1,1],0);
  mesh(toaster,'toaster',[.225,0,-.015],[1,1,1],0);
  if(!phase){
   const y=done?.202+pop:mid?.095:.17,tint=quality==='dark'?.74:quality==='gold'?.52:mid?Math.min(.62,time/7900):0;
   for(const i of [-1,1])mesh(bread,'toaster',[.225+i*.065,y,-.015],[.55,.8,.2],Math.PI/2,tint,done?i*pop*2:0);
  }
  faces.sort((a,b)=>a.z-b.z);
  for(const {ps,color} of faces){
   ctx.beginPath();ctx.moveTo(ps[0][0],ps[0][1]);ctx.lineTo(ps[1][0],ps[1][1]);ctx.lineTo(ps[2][0],ps[2][1]);ctx.closePath();
   ctx.fillStyle=ctx.strokeStyle='rgb('+color.join(',')+')';ctx.lineWidth=.55;ctx.fill();ctx.stroke();
  }
  if(phase||mid){
   ctx.fillStyle=mid?'#694332':'#3f494d';
   for(const x of [.16,.29]){
    const q=[[x-.019,.214,-.079],[x-.019,.214,.049],[x+.019,.214,.049],[x+.019,.214,-.079]].map(project);
    ctx.beginPath();ctx.moveTo(q[0][0],q[0][1]);for(const p of q.slice(1))ctx.lineTo(p[0],p[1]);ctx.closePath();ctx.fill();
   }
  }
  if(mid){
   ctx.save();ctx.globalAlpha=.8;ctx.strokeStyle='#ff963c';ctx.lineCap='round';ctx.lineWidth=3;
   for(const x of [.16,.29]){
    const p=project([x,.217,-.058]);ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.quadraticCurveTo(p[0]-5,p[1]-8,p[0]+1,p[1]-16);ctx.stroke();
   }
   ctx.restore();
  }
 }
 canvas.addEventListener('click',e=>{
  const rect=canvas.getBoundingClientRect(),x=e.clientX-rect.x,y=e.clientY-rect.y;
  const k=state?.step==='bread'?'bread':'toaster',b=regions[k];
  if(b&&x>=b[0]-12&&x<=b[2]+12&&y>=b[1]-12&&y<=b[3]+12)hit(k);
 });
 new ResizeObserver(render).observe(canvas);
 return {update(next){state=next;render();}};
}
