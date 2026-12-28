import {SIBLING_SIZE_FACTOR} from './sibling-size.mjs';
import {drawCaveMikan} from './underworld-mikan.mjs?v=81';
import {BOSS,BOSS_ENTRY,LIGHT_GATE,RESCUE_GATE,COURSES,canTakeCaveBulb,canInstallCaveBulb,ROCKS,STAFF,FRIEND,MIKAN_CAGE,JELLIES,TRAINING,UFO_HOME,isPractice,fireState,isCombat,REMATCH_RANGE,canTakePlasma,canPlacePlasma} from './underworld.mjs?v=125';
import {STATION,sine} from './stage3-lab.mjs?v=92';
import {RADIO} from './stage3-radio.mjs?v=88';
import {CAVE_BULB,CAVE_SOCKET,PLASMA,PLASMA_CORNER,LED,plasmaFrame} from './stage-light-props.mjs?v=122';
import {PRACTICE_OUTLINE,PRACTICE_END,TREADS,STEP_DEPTH,STEP_RISE,STEP_COUNT,STAIR_X,STAIR_W,TOP,practiceFloor,lightsRemaining} from './stage3-route.mjs?v=125';
const TAU=Math.PI*2;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const stones=['#44445d','#4e4c67','#55536e','#49495f','#5a556b'];
const lightImage=(path)=>{const im=new Image();im.src=path;return im};
function meshCourse(training){
 const faces=[],props=[];
 const push=(points,fill,stroke,wall=false)=>faces.push({points,fill,stroke,wall,
  x:points.reduce((n,p)=>n+p[0],0)/4,z:points.reduce((n,p)=>n+p[2],0)/4});
 function box(x,z,w,d,h,palette,y=0,wall=false){
  const a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2,t=y+h;
  push([[a,t,c],[b,t,c],[b,t,e],[a,t,e]],palette[0],null,wall);
  push([[a,y,c],[a,t,c],[a,t,e],[a,y,e]],palette[1],null,wall);
  push([[b,y,c],[b,t,c],[b,t,e],[b,y,e]],palette[2],null,wall);
  push([[a,y,c],[a,t,c],[b,t,c],[b,y,c]],palette[1],null,wall);
  push([[a,y,e],[a,t,e],[b,t,e],[b,y,e]],palette[2],null,wall);
 }
 if(training){
  // Exact outer boundary: no wall cuts through the elbow between the two halls.
  for(const [i,[ax,az]] of PRACTICE_OUTLINE.entries()){
   const [bx,bz]=PRACTICE_OUTLINE[(i+1)%PRACTICE_OUTLINE.length],dx=bx-ax,dz=bz-az,length=Math.hypot(dx,dz),n=Math.ceil(length/3.4);
   const cuts=[...Array.from({length:n+1},(_,j)=>j/n),...TREADS.map(({z})=>dz?(z-az)/dz:-1).filter(t=>t>0&&t<1)].sort((a,b)=>a-b);
   for(let j=0;j<cuts.length-1;j++){
    const fraction=cuts[j+1]-cuts[j];if(fraction<.0001)continue;
    const k=(cuts[j]+cuts[j+1])/2,x=ax+dx*k,z=az+dz*k,h=5.2+.38*Math.sin(i+j*2);
    const nx=dz/length,nz=-dx/length,base=practiceFloor(x-nx*.16,z-nz*.16);
    const wx=x+nx*.47,wz=z+nz*.47;
    box(wx,wz,dx?Math.abs(dx)*fraction:.92,dz?Math.abs(dz)*fraction:.92,h,['#506477','#354b58','#2b404d'],base,true);
    if(j%3===1)props.push([x-nx*.72,z-nz*.72,1.5,i%2?'amethyst':'teal']);
   }
  }
  for(let x=-13;x<25;x+=3.2)for(let z=3.5;z<19;z+=3.1)
   push([[x,0,z],[Math.min(x+3.2,25),0,z],[Math.min(x+3.2,25),0,Math.min(z+3.1,19)],[x,0,Math.min(z+3.1,19)]],'#48596d','#314a5760');
  for(const {n,h,z} of TREADS){
   const d=n===STEP_COUNT?z-PRACTICE_END:STEP_DEPTH;
   const start=faces.length;
   box(STAIR_X,z-d/2,STAIR_W,d,STEP_RISE,['#67818b','#344d60','#456276'],h-STEP_RISE);
   for(const face of faces.slice(start))face.stair=true;
   const l=STAIR_X-STAIR_W*.5,r=STAIR_X+STAIR_W*.5;
   push([[l,h+.013,z-.20],[r,h+.013,z-.20],[r,h+.013,z-.06],[l,h+.013,z-.06]],'#e1c895',null);
   faces.at(-1).stair=true;
  }
  for(const x of [4,9,14,18])props.push([x,11.5,0,'pebble']);
  return {faces,props};
 }
 const zones=COURSES[0];
 for(let i=0;i<zones.length;i++){
  const [a,b,n,s]=zones[i];
  for(let x=a;x<b;x+=3.2)for(let z=n;z<s;z+=3.2){
   const X=Math.min(b,x+3.2),Z=Math.min(s,z+3.2),k=Math.abs(Math.floor(x*13+z*3))%5;
   push([[x,0,z],[X,0,z],[X,0,Z],[x,0,Z]],stones[k],'#393a5160');
  }
  for(const [x,side] of [[a,-1],[b,1]]){
   for(let z=n+1;z<s;z+=4.5){
    const d=Math.min(4.5,s-z+1),h=4.5+Math.abs(Math.sin(z*.57))*3.2;
    const p=x+side*.92;
    box(p,z+d/2-1,1.78,d,h,['#48465c','#343449','#282a42'],0,true);
    if(Math.abs(Math.floor(z))%3!==0)props.push([x+side*.13,z+d*.55,1.05,(i+Math.floor(z))%3===0?'amethyst':'teal']);
    if(Math.abs(Math.floor(z))%5===1)box(p-side*.43,z+.9,1.5,1.4,1.8,['#61556d','#423e56','#36354c']);
   }
  }
  // End walls leave the next opening free.
  for(const [z,j] of [[n,i+1],[s,i-1]]){
   const other=zones[j];
   for(let x=a;x<b;x+=3){
    const X=Math.min(b,x+3),mid=(x+X)/2;
    if(other&&x<other[1]&&X>other[0])continue;
    box(mid,z+(z===n?-.69:.69),X-x,1.40,5.8,['#3d3a53','#35344a','#2a2940'],0,true);
   }
  }
 }
 if(!training){
  for(const [x,z,r] of ROCKS){box(x,z,r*1.4,r*1.3,r*.82,['#526374','#37495d','#405061']);props.push([x,z,r*.9,'teal']);}
  const arch=BOSS_ENTRY+.1,rear=BOSS.z+3.4;
  for(const x of [-6.6,6.6]){
   box(x,arch,1.9,2.5,5.8,['#72647a','#4b435c','#544863'],0,true);
   box(x,rear,1.9,1.7,5.1,['#695774','#45354f','#503b62'],0,true);
   for(const z of [arch,rear]){box(x,z,2.18,2.4,.17,['#8d796b','#624b50','#513e4b'],.33);box(x,z,2.15,2.5,.16,['#aa8b72','#715563','#644450'],4.51,true);}
   props.push([x,arch,2.5,'fire'],[x,rear,2.3,'fire']);
  }
  box(0,arch,14.7,2.10,1.10,['#75657a','#4d3d60','#403550'],5.3,true);
  box(0,BOSS.z,8.9,6,.84,['#5b475e','#382942','#493650']);
  box(0,BOSS.z-3.4,15,1.5,5.9,['#493653','#392a43','#32263d'],0,true);
  for(let i=0;i<5;i++)props.push([0,4-i*6.6,0,'pebble']);
  for(let z=-62;z>-97;z-=5)props.push([0,z,0,'pebble']);
  for(const x of [-7.8,7.8])props.push([x,-54,2.35,'amethyst']);
  for(const [z,w] of [[LIGHT_GATE,5],[RESCUE_GATE+1,6]]){
   const p=['#655673','#413c58','#565170'];
   for(const x of [-w,w])box(x,z,1.1,1.65,5.1,p,0,true);
   box(0,z,w*2+.6,1.55,.66,p,4.72,true);
  }
 }else for(const [x,z] of [[-9,6],[10,-3],[0,-13]])props.push([x,z,1.9,'teal']);
 return {faces,props};
}
export function underworldView(canvas){
 const ctx=canvas.getContext('2d',{alpha:false}),layouts=[meshCourse(false),meshCourse(true)];
 const heroes=['characters/light-views.webp','characters/left-views.webp'].map(lightImage);
 const boss=lightImage('oni-maishii.svg?v=76');
 const veil=document.createElement('canvas'),mask=veil.getContext('2d');
 const bulbOff=lightImage('props/cave-bulb-off.webp?v=122'),bulbOn=lightImage('props/cave-bulb-on.webp?v=122');
 const plasma=lightImage('props/plasma-bell-atlas.webp?v=118'),led=lightImage('props/led-ceiling.svg?v=118');
 const art=Object.fromEntries(['ufo','monitor','lamp','radio','crystal','amethyst','staff','jelly','vault-wall','vault-floor','lab-wall','lab-floor'].map(name=>[name,lightImage('props/underground/'+name+'.webp?v=119')]));
 const textures=new Map();
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 let eye=null,old=null,joinedAt=Infinity,hadFriend=false,mikanCycle=0,mikanRate=1.55;
 const ready=im=>im.complete&&im.naturalWidth;
 return function draw(s,a,dt,cageCaption,onPropHit){
  const training=isPractice(s), fighting=isCombat(s)||s.mode==='defeat'||s.mode==='victory',layout=layouts[Number(training)],rect=canvas.getBoundingClientRect(),w=rect.width,h=rect.height;
  if(w<1||h<1)return;
  if(old!==s){joinedAt=Infinity;hadFriend=false;mikanCycle=0;mikanRate=1.55;}
  mikanRate+=((s.friend&&s.moving?2.15:1.55)-mikanRate)*(1-Math.exp(-dt*8));mikanCycle=(mikanCycle+dt*mikanRate)%1;
  if(s.friend&&!hadFriend){joinedAt=s.t;hadFriend=true;}
  const res=Math.min(1.65,devicePixelRatio||1),W=Math.round(w*res),H=Math.round(h*res);
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;}
  ctx.setTransform(res,0,0,res,0,0);
  const sa=Math.sin(a),ca=Math.cos(a),dist=10.8,lift=5.8;
  const aim={x:s.p.x,z:s.p.z,y:training?practiceFloor(s.p.x,s.p.z):0};
  if(!eye||old!==s||Math.hypot(aim.x-eye.x,aim.z-eye.z)>12){eye={...aim};old=s;}
  else{const k=1-Math.exp(-dt*9);eye.x+=(aim.x-eye.x)*k;eye.z+=(aim.z-eye.z)*k;eye.y+=(aim.y-eye.y)*k;}
  const ex=eye.x-sa*dist,ez=eye.z+ca*dist,ey=lift+eye.y;
  const slope=.31,cp=Math.cos(slope),sp=Math.sin(slope),f=Math.min(h*.95,w*1.40),cx=w*.5,cy=h*.43;
  const view=([x,y,z])=>{const px=x-ex,pz=z-ez,py=y-ey,z0=px*sa-pz*ca;return [px*ca+pz*sa,py*cp+z0*sp,z0*cp-py*sp];};
  const screen=p=>[cx+p[0]*f/p[2],cy-p[1]*f/p[2],p[2]];
  const project=(x,y,z)=>{const p=view([x,y,z]);return p[2]>.30?screen(p):null;};
  if(cageCaption)cageCaption(project(FRIEND.x,MIKAN_CAGE.h+.2,FRIEND.z+MIKAN_CAGE.d*.35),rect);
  function shape(points,color,stroke,material){
   const path=points.map(view);const clipped=[];
   for(let i=0;i<path.length;i++){
    const p=path[i],q=path[(i+1)%path.length],inside=p[2]>.35,after=q[2]>.35;
    if(inside)clipped.push(p);
    if(inside!==after){const t=(.35-p[2])/(q[2]-p[2]);clipped.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,.35]);}
   }
   if(clipped.length<3)return;
   const xy=clipped.map(screen);
   if(xy.every(p=>p[0]<0)||xy.every(p=>p[0]>w)||xy.every(p=>p[1]<0)||xy.every(p=>p[1]>h))return;
   ctx.beginPath();xy.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
   ctx.fillStyle=color;ctx.fill();
   if(material&&ready(art[material])){
    let pattern=textures.get(material);
    if(!pattern){pattern=ctx.createPattern(art[material],'repeat');if(pattern)textures.set(material,pattern);}
    if(pattern){
     const [a,b,c,d]=xy, floor=material.endsWith('floor');
     if(xy.length===4&&path.every(p=>p[2]>.65)){
      const step=floor?1:Math.max(1,Math.sqrt(Math.abs((b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])))/108);
      pattern.setTransform(new DOMMatrix([(b[0]-a[0])/256/step,(b[1]-a[1])/256/step,(d[0]-a[0])/256/step,(d[1]-a[1])/256/step,a[0],a[1]]));
     }else pattern.setTransform(new DOMMatrix([.46,0,0,.46,cx*.08,cy*.07]));
     ctx.globalAlpha=floor?.67:.40;ctx.fillStyle=pattern;ctx.fill();ctx.globalAlpha=1;
    }
   }
   if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke();}
  }
  const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,training?'#0c1b27':'#100f23');sky.addColorStop(.55,training?'#284653':'#292337');sky.addColorStop(1,'#141a2e');
  ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
  const floor=[],depth=[],stairs=[];
  for(const item of layout.faces){
   const {x:X,z:Z}=item;
   if(Math.hypot(X-eye.x,Z-eye.z)>68)continue;
   const d=view([X,0,Z])[2];if(d<-3)continue;
   // Near walls cut away like a stage set instead of covering the camera and party.
   if(item.wall&&d<8.5)continue;
   const material=(training?'lab-':'vault-')+(item.stroke?'floor':'wall');
   const palette=training?['#42606c','#435964','#40525e','#4d6060','#495e67']:['#4e465e','#55475c','#57485b','#514557','#524659'];
   const color=item.stroke?palette[Math.abs(Math.floor(X*13+Z*3))%5]:item.fill;
   (item.stair?stairs:item.stroke?floor:depth).push([d,()=>shape(item.points,color,item.stroke,item.stair?null:material)]);
  }
  floor.sort((a,b)=>b[0]-a[0]);floor.forEach(([,fn])=>fn());stairs.sort((a,b)=>b[0]-a[0]);stairs.forEach(([,fn])=>fn());
  function glow(x,y,r,color){if(r<=0)return;const gr=ctx.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,color);gr.addColorStop(1,'#0000');ctx.fillStyle=gr;ctx.fillRect(x-r,y-r,r*2,r*2);}
  function sprite(x,z,y,fn){const q=project(x,y,z);if(!q||q[0]<-w||q[0]>w*2||q[1]<-h||q[1]>h*2)return;depth.push([q[2],()=>fn(q[0],q[1],f/q[2])]);}
  function oval(x,y,a,b,color){ctx.beginPath();ctx.ellipse(x,y,Math.max(.05,a),Math.max(.05,b),0,0,TAU);ctx.fillStyle=color;ctx.fill();}
  function prop(name,x,y,width){const im=art[name];if(!ready(im))return false;const ht=width*im.naturalHeight/im.naturalWidth;ctx.drawImage(im,x-width/2,y-ht,width,ht);return true;}
  function diamond(x,y,k,col){ctx.beginPath();ctx.moveTo(x,y-k);ctx.lineTo(x+k*.54,y);ctx.lineTo(x,y+k);ctx.lineTo(x-k*.54,y);ctx.closePath();ctx.fillStyle=col;ctx.fill();}
  for(const [x,z,k,type] of layout.props){
   sprite(x,z,training?practiceFloor(x,z):0,(u,v,m)=>{
    if(type==='pebble'){oval(u,v,Math.min(18,m*.39),m*.11,'#f8d79180');return;}
    const a=Math.min(w*.33,k*m),p=v-a*.65,col=type==='fire'?'#ff994f':type==='teal'?'#83e3d5':'#c09cf2';
    glow(u,p,a*1.1,col+'4a');
    if(type!=='fire'&&prop(type==='teal'?'crystal':'amethyst',u,v,Math.max(5,a*.94)))return;
    if(type==='fire')for(let i=0;i<3;i++){const p2=p-i*a*.075;oval(u+Math.sin(s.t*8+i)*a*.09,p2,a*(.20-i*.036),a*(.28-i*.042),['#f47748','#ffba5c','#fff4af'][i]);}
    else{diamond(u-a*.13,p+a*.20,a*.43,col+'c0');diamond(u+a*.13,p-a*.04,a*.61,col);diamond(u+a*.22,p+a*.12,a*.30,'#e7f8eaaa');}
   });
  }
  function propSign(text,x,y,r){
   ctx.save();ctx.font='800 '+Math.max(10,r*.29)+'px sans-serif';ctx.textAlign='center';
   const w=ctx.measureText(text).width+12;
   ctx.beginPath();ctx.roundRect(x-w/2,y-5,w,18,6);ctx.fillStyle='#22293beb';ctx.fill();
   ctx.fillStyle='#ffefc9';ctx.fillText(text,x,y+8);ctx.restore();
  }
  function bellAt(p,height,stand,active,tappable,label){
   sprite(p.x,p.z,height,(x,y,m)=>{
   const r=Math.min(m,59),side=r*2.65;
   if(stand){
   oval(x,y-r*.03,r*.98,r*.24,'#171a2bb0');
   ctx.beginPath();ctx.roundRect(x-r*.77,y-r*.74,r*1.54,r*.70,r*.12);ctx.fillStyle='#3e445b';ctx.fill();
   oval(x,y-r*.74,r*.78,r*.20,'#6d778b');
   }
   const top=y-(stand?r*.74:0)-side*.88;
   glow(x,top+side*.44,r*1.85,active?'#65dff08a':'#3aaee04f');
   const [col,row]=plasmaFrame(Math.atan2(ex-p.x,ez-p.z),s.t,still.matches);
   if(ready(plasma))ctx.drawImage(plasma,col*192,row*192,192,192,x-side/2,top,side,side);
   if(tappable)onPropHit?.([x-side/2-7,top-3,side+14,Math.max(44,y-top)]);
   if(label)propSign(label,x,y-r*.46,r);
   });
  }
  function drawBulb(x,y,h,on=false,upside=false){
   const im=on?bulbOn:bulbOff,ww=h*2/3;
   if(ready(im)){
    if(upside){ctx.save();ctx.translate(x,y-h/2);ctx.rotate(Math.PI);ctx.drawImage(im,-ww/2,-h/2,ww,h);ctx.restore();}
    else ctx.drawImage(im,x-ww/2,y-h,ww,h);
   }else{
    const v=upside?y-h*.42:y-h*.63;oval(x,v,ww*.33,h*.27,on?'#ffe18a':'#53657d');
    ctx.strokeStyle=on?'#fff6c4':'#afcadf';ctx.lineWidth=1.5;ctx.stroke();
    oval(x,upside?y-h*.9:y-h*.13,ww*.18,h*.12,'#beac9e');
   }
  }
  if(!training&&!s.powered){
   const lit=s.bulb==='installed';
   for(const [gate,open,gw] of [[LIGHT_GATE,lit,4.4],[RESCUE_GATE+1,s.friend,5.1]]){
    if(open)continue;
    sprite(0,gate,.1,()=>{
     shape([[-gw,0,gate],[gw,0,gate],[gw,4.65,gate],[-gw,4.65,gate]],'#171c32c0','#8b739a');
     for(let x=-gw+.35;x<gw;x+=.52)
      shape([[x,0,gate+.02],[x+.09,0,gate+.02],[x+.09,4.65,gate+.02],[x,4.65,gate+.02]],'#7c7295ac');
    });
   }
   if(s.bulb==='floor')sprite(CAVE_BULB.x,CAVE_BULB.z,.08,(x,y,m)=>{
    const h=Math.max(18,m*1.11),r=h*(.64+(still.matches?0:.11*Math.sin(s.t*3.8)));
    glow(x,y-h*.42,r*1.57,'#85b7eb6c');
    oval(x,y,r*.69,r*.24,'#b8d9ff44');
    ctx.save();ctx.translate(x,y);ctx.rotate(.42);drawBulb(0,-2,h);ctx.restore();
    if(canTakeCaveBulb(s))onPropHit?.([x-Math.max(24,h*.48),y-h-8,Math.max(48,h*.96),Math.max(48,h+18)],'bulb');
   });
   if(s.bulb==='held')sprite(s.p.x+.7,s.p.z+.2,1.34,(x,y,m)=>drawBulb(x,y,m*.79));
   sprite(CAVE_SOCKET.x,CAVE_SOCKET.z,.02,(x,y,m)=>{
    const h=m*2.36,body=.70*m,v=y-h;
    oval(x,y,m*.77,m*.31,'#171a2b99');
    ctx.fillStyle='#57516b';ctx.beginPath();ctx.roundRect(x-body*.45,v+body*.19,body*.9,h-body*.2,m*.15);ctx.fill();
    ctx.fillStyle='#94828b';ctx.fillRect(x-body*.39,v+body*.3,Math.max(1,body*.12),h-body*.52);
    ctx.fillStyle='#755345';ctx.beginPath();ctx.roundRect(x-m*.58,v-m*.15,m*1.16,m*.42,m*.12);ctx.fill();
    oval(x,v+m*.27,m*.48,m*.20,'#a98c69');oval(x,v+m*.32,m*.31,m*.10,lit?'#ffe2a6':'#30283a');
    if(lit){glow(x,v+m*.75,m*3.6,'#ffd07898');drawBulb(x,v+m*1.34,m*1.13,true,true);}
    else if(s.bulb==='held'){glow(x,v+m*.27,m*1.01,'#f8cf7778');propSign('ソケット',x,v-m*.38,m);}
    if(canInstallCaveBulb(s))onPropHit?.([x-Math.max(24,m*.64),v-m*.4,Math.max(48,m*1.28),h+m*.5],'bulb');
   });
   if(s.plasma==='stand')bellAt(PLASMA,0,true,canTakePlasma(s),canTakePlasma(s),'プラズマベル');
   if(s.plasma==='carry')bellAt({x:s.p.x+.68,z:s.p.z+.15},1.5,false,true,false,'');
   if(s.plasma==='placed')bellAt(PLASMA_CORNER,.32,false,true,false,'プラズマベル');
   sprite(PLASMA_CORNER.x,PLASMA_CORNER.z,0,(x,y,m)=>{
    const r=Math.min(m,57),active=s.plasma!=='stand';
    oval(x,y,r*.96,r*.31,'#171a2c');oval(x,y-r*.32,r*.91,r*.32,active?'#4c96b0':'#4c6078');
    if(active){glow(x,y-r*.36,r*1.42,'#3cd5ee85');oval(x,y-r*.34,r*.59,r*.19,'#a3eff4');}
    if(canPlacePlasma(s))onPropHit?.([x-Math.max(22,r),y-r-8,Math.max(44,r*2),r+34]);
    const charge=s.t-(s.plasmaSetAt??-10);
    if(!still.matches&&charge<.85){ctx.save();ctx.globalAlpha=1-charge/.85;ctx.strokeStyle='#b5fff6';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y-r*.22,r*(1+charge*2.5),r*(.38+charge*.79),0,0,TAU);ctx.stroke();ctx.restore();}
    if(s.plasma!=='placed')propSign('ベルの 台',x,y+r*.57,r);
   });
  }
  if(training)sprite(LED.x,LED.z,0,(x,y,m)=>{
   const r=Math.min(m,52);
   oval(x,y,r*1.06,r*.26,'#201b2f88');
   ctx.fillStyle='#7d5961';ctx.fillRect(x-r*.6,y-r*1.23,r*1.2,r*1.22);
   ctx.beginPath();ctx.roundRect(x-r*1.05,y-r*1.59,r*2.10,r*.4,r*.14);ctx.fillStyle='#be8c64';ctx.fill();
   glow(x,y-r*2,r*2.25,'#ffcf7270');
   if(!prop('lamp',x,y-r*1.58,r*2.22)&&ready(led))ctx.drawImage(led,x-r*1.15,y-r*2.91,r*2.3,r*1.44);
   propSign('LEDしょうめい',x,y-r*.99,r);
  });
  const lamps=training?[[-10,9],[10,1],[-9,-10]]:[[-9,14],[8,5],[-11,-20],[7,-36],[-9,-51],[7,-75],[-7,-87],[7,-105],[-9,-116]];
  for(const [wx,wz] of lamps)sprite(wx,wz,.16,(x,y,m)=>glow(x,y,Math.min(95,m*2.4),training?'#62cfbe48':'#b38af74b'));
  function item(p,y,col,draw){sprite(p.x,p.z,y+.13*Math.sin(s.t*4),(u,v,m)=>{glow(u,v,m*1.1,col+'73');draw(u,v,m);});}
  if(training)sprite(UFO_HOME.x,UFO_HOME.z,TOP,(x,y,m)=>{
   const r=Math.min(m,60),lift=r*(1.9+.13*Math.sin(s.t*2.2)),v=y-lift;
   const unlocked=lightsRemaining(s)===0;glow(x,v,r*4,unlocked?'#b6ffe48c':'#adbdc451');
   ctx.beginPath();ctx.moveTo(x-r*.72,v);ctx.lineTo(x+r*.72,v);ctx.lineTo(x+r*1.32,y);ctx.lineTo(x-r*1.32,y);ctx.closePath();ctx.fillStyle=unlocked?'#9ef4bf4c':'#99a9c02c';ctx.fill();
   oval(x,y,r*1.3,r*.27,unlocked?'#afffd380':'#b1bad447');
   if(prop('ufo',x,v+r*.62,r*3.75)){propSign('UFO',x,v-r*1.36,r);return;}
   oval(x,v+r*.2,r*1.72,r*.44,'#74bec2');
   oval(x,v-r*.20,r*.91,r*.64,'#b8f2ff');oval(x-r*.22,v-r*.43,r*.39,r*.20,'#e4fbff');
   oval(x,v,r*1.84,r*.41,'#f8d48b');
   for(let i=-2;i<=2;i++)oval(x+i*r*.62,v+r*.11,r*.10,r*.07,i%2===0?'#fff7cf':'#e18b65');
   ctx.save();ctx.fillStyle='#fff1c1';ctx.textAlign='center';ctx.font='800 '+Math.max(15,Math.min(22,r*.48))+'px sans-serif';ctx.fillText('UFO',x,v-r*1.12);ctx.restore();
  });
  if(training)sprite(STATION.x,STATION.z,0,(x,y,m)=>{
   const r=Math.min(m,47),l=x-r*1.27,top=y-r*2.77;
   glow(x,y-r*1.65,r*2.6,'#64ddd650');
   ctx.fillStyle='#745646';ctx.beginPath();ctx.roundRect(x-r*.55,y-r*1.04,r*1.1,r*1.04,r*.08);ctx.fill();
   if(!prop('monitor',x,y-r*.91,r*2.75)){
    ctx.fillStyle='#bf925f';ctx.fillRect(l,top,r*2.54,r*1.88);
    ctx.fillStyle='#142b41';ctx.fillRect(l+r*.17,top+r*.18,r*2.20,r*1.38);
   }
   ctx.strokeStyle='#64f1dd';ctx.lineWidth=Math.max(1,r*.06);ctx.beginPath();
   for(let i=0;i<=32;i++){const f=i/32,xx=l+r*(.19+1.52*f),yy=top+r*(.76-sine(f,.23,1.65,-s.t*2));i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}
   ctx.stroke();
   if(!ready(art.monitor)){ctx.fillStyle='#ffe49a';ctx.fillRect(l+r*1.99,top+r*1.65,r*.21,r*.09);}
  });
  if(training)sprite(RADIO.x,RADIO.z,0,(x,y,m)=>{
   const r=Math.min(m,47),top=y-r*1.65;
   oval(x,y,r*.85,r*.25,'#241b36aa');
   if(prop('radio',x,y-r*.04,r*2.0))return;
   ctx.strokeStyle='#ecd094';ctx.lineWidth=r*.073;ctx.beginPath();ctx.moveTo(x+r*.40,top);ctx.lineTo(x+r*.89,top-r*1.04);ctx.stroke();
   ctx.beginPath();ctx.roundRect(x-r*.91,top,r*1.82,r*1.26,r*.20);ctx.fillStyle='#bd744c';ctx.fill();ctx.strokeStyle='#f1bb76';ctx.stroke();
   oval(x-r*.37,top+r*.67,r*.37,r*.36,'#5d3c39');oval(x+r*.49,top+r*.83,r*.14,r*.14,'#f3d88c');
   ctx.fillStyle='#73e3cc';ctx.fillRect(x+r*.13,top+r*.23,r*.56,r*.19);
   for(let i=0;i<3;i++)oval(x-r*.37,top+r*(.53+i*.13),r*.21,r*.028,'#c5a276');
  });
  if(training)TRAINING.forEach((p,i)=>{if(!s.train.has(i))item(p,1.1+practiceFloor(p.x,p.z),'#90e8dc',(x,y,m)=>{if(!prop('crystal',x,y+m*.34,m*.75))diamond(x,y,m*.45,'#b0ffee');});});
  if(training&&s.friend)sprite(s.buddy.x+.88,s.buddy.z+1,training?Math.max(practiceFloor(s.buddy.x+.88,s.buddy.z+1), (s.buddy.y??0)-.15):0,(x,y,m)=>drawCaveMikan(ctx,x,y,m,s.t,s.moving,s.t-joinedAt,1,0,mikanCycle,(mikanRate-1.55)/.60));
  if(!training){
   if(!s.staff)item(STAFF,1.15,'#ffd66c',(x,y,m)=>{if(prop('staff',x,y+m*.58,m*.75))return;ctx.lineWidth=Math.max(2,m*.13);ctx.strokeStyle='#ffcb7e';ctx.beginPath();ctx.moveTo(x-m*.32,y+m*.46);ctx.lineTo(x+m*.27,y-m*.43);ctx.stroke();diamond(x+m*.28,y-m*.42,m*.25,'#fff6bf');});
   JELLIES.forEach((p,i)=>{if(!s.used.has(i))item(p,.47,'#efa16f',(x,y,m)=>{if(prop('jelly',x,y+m*.22,m*.75))return;oval(x,y,m*.36,m*.27,'#fb9c73');oval(x-m*.08,y-m*.10,m*.14,m*.07,'#ffe4b4');});});
   const cageAge=s.cageOpenedAt==null?0:Math.max(0,s.t-s.cageOpenedAt);
   function placeCage(){
    const {x,z}=FRIEND,{w:cw,d:cd,h:ch}=MIKAN_CAGE,le=x-cw/2,ri=x+cw/2,bk=z-cd/2,fr=z+cd/2;
    function plane(points,fill,stroke){
     const dd=view(points.reduce((p,q)=>p.map((n,i)=>n+q[i]/points.length),[0,0,0]))[2];
     depth.push([dd,()=>shape(points,fill,stroke)]);
    }
    function bar(ax,az,bx,bz,from,to,n=.065,shade='#62647a'){
     const l=Math.hypot(bx-ax,bz-az)||1,dx=-(bz-az)*n/l,dz=(bx-ax)*n/l;
     plane([[ax+dx,from,az+dz],[ax+dx,to,az+dz],[bx+dx,to,bz+dz],[bx+dx,from,bz+dz]],shade);
     plane([[ax-dx,from,az-dz],[ax-dx,to,az-dz],[bx-dx,to,bz-dz],[bx-dx,from,bz-dz]],shade);
     plane([[ax+dx,to,az+dz],[ax-dx,to,az-dz],[bx-dx,to,bz-dz],[bx+dx,to,bz+dz]],'#e1cad0');
    }
    function rails(ax,az,bx,bz,shade,count=5){
     const lerp=(a,b,q)=>a+(b-a)*q;
     bar(ax,az,bx,bz,.28,.43,.075,'#978998');
     bar(ax,az,bx,bz,ch-.14,ch+.025,.09,'#978998');
     for(let i=0;i<=count;i++){
      const q=i/count,k=lerp(ax,bx,q),j=lerp(az,bz,q);
      bar(k-.072,j-.072,k+.072,j+.072,.37,ch-.09,.058,shade);
     }
    }
    plane([[le-.14,.16,bk-.12],[ri+.14,.16,bk-.12],[ri+.14,.16,fr+.12],[le-.14,.16,fr+.12]],'#625674','#92849b');
    rails(le,bk,ri,bk,'#5c536c');
    rails(le,bk,le,fr,'#7e7787',4);rails(ri,bk,ri,fr,'#706a81',4);
    const swing=Math.min(1,cageAge/.63)*Math.PI*.59;
    const edgeX=le+cw*Math.cos(swing),edgeZ=fr+cw*Math.sin(swing);
    rails(le,fr,edgeX,edgeZ,'#93909d');
    for(let i=0;i<=4;i++){
     const xx=le+i*cw/4;
     bar(xx,bk,xx,fr,ch,ch+.065,.04,'#8f8296');
    }
    if(!s.friend)sprite(ri-.20,fr+.06,1.34,(u,v,m)=>{
     ctx.save();const unlocked=s.plasma==='placed';ctx.strokeStyle=unlocked?'#a8fff1':'#ffdc9d';ctx.lineWidth=Math.max(1.5,m*.072);
     ctx.beginPath();ctx.arc(u+(unlocked?m*.12:0),v-m*(unlocked?.2:.11),m*.13,Math.PI,0);ctx.stroke();
     ctx.beginPath();ctx.roundRect(u-m*.18,v-m*.04,m*.36,m*.32,m*.045);ctx.fillStyle=unlocked?'#78e7cc':'#e7ae5c';ctx.fill();
     oval(u,v+m*.105,m*.035,m*.06,'#654c6c');ctx.restore();
    });
   }
   if(!s.powered)placeCage();
   const mix=s.friend?(s.cageOpenedAt==null?1:clamp((cageAge-.18)/.92,0,1)):0;
   const ease=mix*mix*(3-2*mix);
   let fp={x:FRIEND.x+(s.buddy.x+.83-FRIEND.x)*ease,z:FRIEND.z+(s.buddy.z+1-FRIEND.z)*ease};
   sprite(fp.x,fp.z,0,(x,y,m)=>{
    const angle=s.friend?s.face-a:Math.atan2(s.p.x-fp.x,fp.z-s.p.z)-a;
    // Keep the face visible when the camera follows the party.
    drawCaveMikan(ctx,x,y,m,s.t,s.friend&&(s.moving||mix<1),s.t-joinedAt,.68+.32*Math.abs(Math.cos(angle)),Math.sin(angle),mikanCycle,(mikanRate-1.55)/.60);
   });
   for(const p of s.monsters)sprite(p.x,p.z,.2,(x,y,m)=>{let b=m*(.87+.09*Math.sin(s.t*6+p.home));oval(x,y-b*.46,b,b*.68,p.stun?'#8a9cbe':'#a375ac');for(const i of [-1,1])oval(x+i*b*.33,y-b*.60,b*.095,b*.085,'#fffaba');});
  }
  if(fighting&&!training)sprite(BOSS.x,BOSS.z,.86,(x,y,m)=>{
   const H=m*(8.0+.12*Math.sin(s.t*2.8)),W=H*128/174;
   glow(x,y-H*.47,H*.66,'#ad628765');
   if(ready(boss))ctx.drawImage(boss,x-W/2,y-H,W,H);else{oval(x,y-H*.5,W*.34,H*.43,'#070710');for(let i of [-1,1])oval(x+W*((63.5+i*8)/128-.5),y-H*(1-59.5/174),W*.032,H*.013,'#ffe05c');}
  });
  for(const [id,p] of [[1,s.buddy],[0,s.p]]){
   const im=heroes[id];
   sprite(p.x,p.z,training?(p.y??0):0,(x,y,m)=>{
    const height=m*3.93*SIBLING_SIZE_FACTOR,ww=height*176/214;
    const foot=training?project(p.x,practiceFloor(p.x,p.z),p.z):null;
    oval(foot?.[0]??x,foot?.[1]??y,m*.60*SIBLING_SIZE_FACTOR,m*.22*SIBLING_SIZE_FACTOR,'#0d102f80');
    if(!id&&s.inv>0&&Math.floor(s.t*12)%2)ctx.globalAlpha=.55;
    const col=(Math.round((s.face-a)/ (Math.PI/4))+12)%8,row=s.moving?(Math.sin(s.t*12+id)<0?1:2):0;
    if(ready(im))ctx.drawImage(im,col*176,row*214,176,214,x-ww*.5,y-height*.92,ww,height);
    else{oval(x,y-height*.37,ww*.22,height*.28,id?'#539aec':'#eb705a');oval(x,y-height*.69,ww*.29,height*.21,'#ffe66a');}
    if(s.powered)glow(x,y-height*.53,m*(1.95+.24*Math.sin(s.t*5+id)),'#ffe15d73');
    glow(x,y-height*.69,m*.84*SIBLING_SIZE_FACTOR,'#ffe48861');ctx.globalAlpha=1;
   });
  }
  const fire=fireState(s);
  if(fire){
   const dir=fire.yaw,wid=fire.wide?1.65:.34,dist=fire.wide?24:22;
   const ring=[[BOSS.x,.04,BOSS.z],...Array.from({length:21},(_,i)=>{const a=dir-wid+2*wid*i/20;return [BOSS.x+Math.sin(a)*dist,.04,BOSS.z+Math.cos(a)*dist];})];
   shape(ring,fire.live?'#ff782760':'#e7624875',fire.live?'#f6a25a':'#ff8f68');
   if(fire.live)for(let i=0;i<25;i++){
    const v=((i*.145+(fire.phase-1.12)*.73)%1),d=v*dist,b=dir+Math.sin(i*8.91)*wid*.93*v;
    sprite(BOSS.x+Math.sin(b)*d,BOSS.z+Math.cos(b)*d,4.85*(1-v)+.42+(1+Math.sin(i*93+s.t*8))*.52,(x,y,m)=>{
     let r=m*(.26+v*.86);glow(x,y,r*2.4,'#ff853b8a');oval(x,y,r,r*.58,i%3?'#fc6d3c':'#ffda79');
    });
   }
  }
  if(s.pulse>0){
   const f0=1-s.pulse/.55,r=f0*(s.powered?REMATCH_RANGE:8);
   const p=Array.from({length:34},(_,i)=>{const a=i/33*TAU;return project(s.p.x+Math.cos(a)*r,.17,s.p.z+Math.sin(a)*r);});
   ctx.strokeStyle='rgba(255,236,146,'+(s.pulse*1.6)+')';ctx.lineWidth=s.powered?5:3;ctx.beginPath();
   let prev=false;for(const v of p){if(v){if(prev)ctx.lineTo(v[0],v[1]);else ctx.moveTo(v[0],v[1]);}prev=!!v;}ctx.stroke();
  }
  depth.sort((a,b)=>b[0]-a[0]);depth.forEach(([,fn])=>fn());
  if(s.impact>0&&s.impactFrom){
   const start=project(s.impactFrom.x,1.65,s.impactFrom.z),end=project(BOSS.x,4.0,BOSS.z);
   if(start&&end){
    const age=.66-s.impact,k=Math.min(1,age/.12),fade=Math.min(1,s.impact*3.8);
    const [bx,by]=end,ex=start[0]+(bx-start[0])*k,ey=start[1]+(by-start[1])*k;
    ctx.save();ctx.globalAlpha=fade;ctx.lineCap='round';
    if(age<.29){
     ctx.beginPath();ctx.moveTo(start[0],start[1]);ctx.lineTo(ex,ey);ctx.strokeStyle='#ffd95b9e';ctx.lineWidth=12;ctx.stroke();
     ctx.strokeStyle='#fffce3';ctx.lineWidth=4;ctx.stroke();
     glow(ex,ey,20,'#ffe88a');diamond(ex,ey,6,'#fffdf0');
    }
    if(age>.075){
     const pop=Math.min(1,(age-.075)/.46),r=12+37*pop;
     glow(bx,by,r*1.55,'#ffe168b0');
     ctx.strokeStyle='#fff8b7';ctx.lineWidth=2.6;ctx.beginPath();ctx.arc(bx,by,r,0,TAU);ctx.stroke();
     for(let i=0;i<8;i++){const a=i*Math.PI/4+.2;diamond(bx+Math.cos(a)*r,by+Math.sin(a)*r,3.5,'#fff5a1');}
     const xx=Math.min(w-26,Math.max(26,bx)),yy=Math.min(h-22,Math.max(117,by-r-10));
     ctx.textAlign='center';ctx.font='900 '+Math.min(34,Math.max(24,w*.055))+'px sans-serif';ctx.strokeStyle='#492644';ctx.lineWidth=5;ctx.strokeText('−1',xx,yy);ctx.fillStyle='#fff4a4';ctx.fillText('−1',xx,yy);
    }
    ctx.restore();
   }
  }
  if(s.shield>0&&fighting){
   const middle=project((s.p.x+s.buddy.x)/2,1.82,(s.p.z+s.buddy.z)/2);
   if(middle){
    const [x,y,z]=middle,m=f/z,r=m*2.85,opacity=Math.min(1,s.shield*4);
    ctx.save();ctx.globalAlpha=opacity;
    glow(x,y,r*1.25,'#a2f18758');
    oval(x,y,r,r*1.03,'#a8f78225');
    ctx.strokeStyle='#dcff99';ctx.lineWidth=Math.max(2,m*.08);ctx.beginPath();ctx.ellipse(x,y,r,r*1.03,0,0,TAU);ctx.stroke();
    ctx.strokeStyle='#ffdd86a0';ctx.lineWidth=Math.max(1,m*.04);ctx.beginPath();ctx.ellipse(x,y,r*.94,r*.97,0,0,TAU);ctx.stroke();
    for(let j=0;j<7;j++){const a=j*TAU/7;diamond(x+r*.91*Math.cos(a),y+r*.92*Math.sin(a),m*.13,'#fff4a0');}
    ctx.restore();
   }
  }
  if(!training&&!s.powered){
   const reveal=s.bulb==='installed'?(s.caveLitAt==null?1:clamp((s.t-s.caveLitAt)/(still.matches?.03:1.03),0,1)):0;
   const darkness=.91*(1-reveal*reveal*(3-2*reveal));
   if(darkness>.01){
    const scale=Math.min(1.25,res),vw=Math.round(w*scale),vh=Math.round(h*scale);
    if(veil.width!==vw||veil.height!==vh){veil.width=vw;veil.height=vh;}
    mask.setTransform(scale,0,0,scale,0,0);
    mask.globalCompositeOperation='source-over';mask.clearRect(0,0,w,h);
    mask.fillStyle='rgba(5,8,21,'+darkness+')';mask.fillRect(0,0,w,h);
    mask.globalCompositeOperation='destination-out';
    function revealPool(q,rx,ry,alpha){
     if(!q||rx<1||ry<1)return;
     mask.save();mask.translate(q[0],q[1]);mask.scale(rx,ry);
     const gr=mask.createRadialGradient(0,0,0,0,0,1);
     gr.addColorStop(0,'rgba(255,255,255,'+alpha+')');
     gr.addColorStop(.42,'rgba(255,255,255,'+alpha*.76+')');gr.addColorStop(1,'#fff0');
     mask.fillStyle=gr;mask.fillRect(-1,-1,2,2);mask.restore();
    }
    const fx=Math.sin(s.face),fz=-Math.cos(s.face);
    for(const p of [s.buddy,s.p]){
     const near=project(p.x,2.06,p.z),ahead=project(p.x+fx*2.4,.09,p.z+fz*2.4);
     const k=Math.max(24,near?f/near[2]:33);
     revealPool(ahead,k*4.5,k*2.45,.64);
     revealPool(near,k*2.05,k*2.2,.89);
    }
    const target=s.bulb==='floor'?CAVE_BULB:CAVE_SOCKET,q=project(target.x,s.bulb==='floor'?.45:2.4,target.z);
    if(q){const rr=Math.max(20,f/q[2])*(still.matches?1:1+.1*Math.sin(s.t*3.8));revealPool(q,rr*1.09,rr*1.08,.54);}
    ctx.drawImage(veil,0,0,w,h);
   }
  }
  const vg=ctx.createRadialGradient(cx,cy,w*.15,cx,cy,Math.max(w,h)*.67);vg.addColorStop(0,'#100f2800');vg.addColorStop(1,'#0d102b99');ctx.fillStyle=vg;ctx.fillRect(0,0,w,h);
 };
}
