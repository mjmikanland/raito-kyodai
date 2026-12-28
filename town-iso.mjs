import {homeArrowLift} from './patrol-guide.mjs?v=138';
import {PIRO,piroAtlas} from './piro-route.mjs?v=132';
import {FISH_SPOT,GRILL_SPOT,FISH_CHAIR,GRILL_CHAIRS} from './river-fishing.mjs?v=111';
import {SOMEN_SPOT} from './somen.mjs?v=105';
import {ugbeatsAtlas,ugbeatsView} from './ugbeats.mjs?v=140';
import {SKY_SEED,SKY_CLIMB} from './sky-stage.mjs?v=102';
import {stillParts,castMotion} from './live-band-motion.mjs';
import {LIVE_STAGE,LIVE_GENERATOR} from './live-generator.mjs?v=132';
import {bambooLampLevel} from './bamboo-headlamp.mjs?v=99';
import {BURGER_CUP} from './burger-litter.mjs';
import {ROPE,ropeHeight} from './tightrope.mjs';
import {canvasHeart,heartMotion,siblingKiss} from './kiss-hearts.mjs?v=117';
import {visibleSignBox} from './roof-sign.mjs?v=68';
import {OUTSIDE_SIBLING_SCALE} from './party.mjs?v=97';
import {FARM,CROPS,RICE,CHANNEL,FIELD_PATHS,cropRows,irrigationProgress} from './farm.mjs?v=123';
import {TOWERS,towerBars,TRANSMISSION} from './pylons.mjs?v=70';
import {RIVER,riverX,HYDRO,WIND,poweredRenewable} from './renewables.mjs?v=66';
import {ORANGE_HOUSE} from './orange-house.mjs?v=64';
import {deckPoint,skateStance} from './skate-stance.mjs?v=64';
import {roundedRectPoints} from './story-rounding.mjs?v=61';
import {TOY_CARS} from './story-vehicles.mjs?v=64';
import {ORANGE_TREE,ORANGE_PICK} from './orange-cell.mjs?v=63';
import {CENTRAL_SHOPS,ELECTRIC,CONVENIENCE,BAKERY} from './solar-mission.mjs?v=115';
import {COURT,HOOP,BALL,TIP_POINT,RANGE_POINT,BALL_RADIUS} from './yard-hoops.mjs';
import {HOME} from './home-state.mjs';
import {ARCADE} from './arcade-location.mjs';
import {POLE_VIEW,poleViewWeight} from './pole-view.mjs?v=46';
import {BROKEN_WIRE,FALLEN_INDEX,WIRE_TIP,sparkFan,ROPE_PICKUP,CLIMB_POLE,liftedWire} from './wire-emergency.mjs?v=44';
import {PORCH} from './lab-porch.mjs?v=37';
import {BAMBOO,STALKS,WIRE_OFFSETS,wireRun,wireY} from './bamboo.mjs?v=23';
import {hasPower} from './weather.mjs?v=42';
import {missionNumber} from './patrol-sequence.mjs?v=64';
import {SKATE} from './skate.mjs?v=64';
import {visitorCanvas} from './visitor-visual.mjs?v=63';
import {bakeryDoorOpen} from './town-visitors.mjs?v=115';
import {drawResident} from './resident-draw.mjs?v=70';
import {storyRoad,roadColors} from './story-road.mjs?v=64';
import {isoAxes,lookUp,smoothAngle} from './orbit.mjs';
import {design,PAINT,coverage,entranceSide} from './story-town.mjs?v=115';
import {heading,viewIndex} from './walk.mjs?v=10';
import {SPOTS,SCENERY,sceneryStyle,LAB_POWER_BOX} from './town-data.mjs?v=141';
const liveBandStill=new URL('./props/broories-stage.webp?v=97',import.meta.url);
export function isoWorld(canvas,initial){
 const bandMotionOK=!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 const bandCast=new Image();bandCast.src=liveBandStill.href;
 const g=canvas.getContext('2d'),done=new Set(initial),powered=new Set(),partials=new Map();
 const visitor=visitorCanvas();
 const skateSprites=['light','left'].map(n=>{const im=new Image();im.src='characters/'+n+'-skate.webp?v=64';return im;});
 const sprites=['light','left'].map(n=>{const im=new Image();im.src='characters/'+n+'-views.webp?v=60';return im;});let w=0,h=0,s=5,cx=0,cz=0,first=true,t=0,labFrame=false;
 let kawakichiImage,ugbeatsImage,piroImage;
 let side=.36,back=.93,tilt=.56,orbitAngle=0,pan=0,yardZoom=0,nightTown=false,homesPowered=true;
 const depth=(x,z)=>x*side+z*back;
 const world=(x,y,z)=>[w*.5+((x-cx)*back-(z-cz)*side)*s,h*.51+pan+(depth(x-cx,z-cz)*tilt-y)*s];
 function poly(ps,c){g.fillStyle=c;g.beginPath();ps.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();}
 function tint(c,n){return 'rgb('+[c>>16,c>>8&255,c&255].map(i=>Math.min(255,Math.max(0,Math.round(i+n)))).join(',')+')';}
 function slab(x,z,a,b,c){poly([world(x-a/2,0,z-b/2),world(x+a/2,0,z-b/2),world(x+a/2,0,z+b/2),world(x-a/2,0,z+b/2)],c);}
 function cuboid(x,z,a,b,k,c,lit=false){
  const lx=x-a/2,rx=x+a/2,tz=z-b/2,bz=z+b/2;
  const A=world(lx,k,tz),B=world(rx,k,tz),C=world(rx,k,bz),D=world(lx,k,bz);
  const nx=side>=0?rx:lx,nz=back>=0?bz:tz;
  poly([world(nx,k,tz),world(nx,k,bz),world(nx,0,bz),world(nx,0,tz)],tint(c,-22));poly([world(lx,k,nz),world(rx,k,nz),world(rx,0,nz),world(lx,0,nz)],tint(c,-8));poly([A,B,C,D],tint(c,25));
 }
 function traced(ps,r){
  g.beginPath();
  if(!r){ps.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));}
  else{
   const between=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),f=d?Math.min(.27,r/d):0;return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];};
   g.moveTo(...between(ps[0],ps.at(-1)));
   ps.forEach((p,i)=>{const n=ps[(i+1)%ps.length];g.quadraticCurveTo(...p,...between(p,n));g.lineTo(...between(n,p));});
  }
  g.closePath();
 }
 function outlined(ps,c,width=1.2,stroke='#645763',radius=0){
   traced(ps,radius);g.fillStyle=c;g.fill();
   g.lineWidth=width;g.strokeStyle=stroke;g.lineJoin='round';g.stroke();
 }
 function paper(ps,color,shade=0,radius=Math.max(1.7,s*.32)){
  const y=Math.min(...ps.map(p=>p[1])),y2=Math.max(...ps.map(p=>p[1]));
  const grad=g.createLinearGradient(0,y,0,Math.max(y+.05,y2));grad.addColorStop(0,tint(color,26+shade));grad.addColorStop(.48,tint(color,shade));grad.addColorStop(1,tint(color,-18+shade));
  outlined(ps,grad,1.2,'#645763',radius);
 }
 function roundedWalls(x,z,w,d,k,tintColor,r=Math.min(w,d)*.103){
  const points=roundedRectPoints(x,z,w,d,r),plant=points.map(([a,b])=>world(a,k,b)),base=points.map(([a,b])=>world(a,0,b));
  const shade=g.createLinearGradient(0,Math.min(...plant.map(p=>p[1])),0,Math.max(...base.map(p=>p[1]))+.1);
  shade.addColorStop(0,tint(tintColor,8));shade.addColorStop(1,tint(tintColor,-11));
  for(let i=0;i<points.length;i++){
   const j=(i+1)%points.length,dx=points[j][0]-points[i][0],dz=points[j][1]-points[i][1],len=Math.hypot(dx,dz);if(!len)continue;
   const dot=(dz*side-dx*back)/len;if(dot<-.01)continue; // front-facing visible curved wall
   const tone=Math.round(-7-11*(.5+dz/len*.5)+8*dot);
   const c=tint(tintColor,tone),v=[plant[i],plant[j],base[j],base[i]];
   traced(v,0);g.fillStyle=c;g.fill();g.strokeStyle=c;g.lineWidth=.70;g.stroke();
  }
  outlined(plant,shade,1.15,'#6b5962',0);
 }
 function puff(x,y,z,rx,ry,color,shade=0){
  const [u,v]=world(x,y,z),ww=rx*s,hh=ry*s;
  const grad=g.createRadialGradient(u-ww*.28,v-hh*.42,.1,u,v,Math.max(ww,hh)*1.03);
  grad.addColorStop(0,tint(color,28+shade));grad.addColorStop(.65,tint(color,shade));grad.addColorStop(1,tint(color,shade-20));
  ellipse(u,v,ww,hh,grad);g.strokeStyle='#675760';g.lineWidth=1.2;g.stroke();
 }
 function house(x,z,a,b,k,loc=-1,n=0,lit=false){
  const {body,roof,door,kind}=design(loc,n),rounded=kind==='bulb'||kind==='dome',h=coverage(kind,k)*(rounded?.80:1);
  const lx=x-a/2,rx=x+a/2,tz=z-b/2,bz=z+b/2;
  const A=world(lx,h,tz),B=world(rx,h,tz),C=world(rx,h,bz),D=world(lx,h,bz);
  const sx=side>=0?1:-1,sz=back>=0?1:-1,nx=sx>0?rx:lx,nz=sz>0?bz:tz;
  const East=(u,y)=>world(nx+sx*.015,y,z-sx*u), South=(u,y)=>world(x+sz*u,y,nz+sz*.015);
  roundedWalls(x,z,a,b,h,body);
  if(rounded){
    const curve=f=>[x+a*.5*Math.cos(f),h+k*.39*Math.sin(f)**.82];
    const cap=(f,z)=>{const [xx,yy]=curve(f);return world(xx,yy,z);};
    // Far half then near half: a barrel profile instead of a flat oval over a cube.
    for(let a=0;a<20;a++){
      const j=sx>0?19-a:a,f=j*Math.PI/20,e=(j+1)*Math.PI/20;
      poly([cap(f,tz),cap(e,tz),cap(e,bz),cap(f,bz)],tint(roof,8+12*Math.sin(f)-18*Math.cos(f)));
    }
    paper([world(lx,h,nz),world(rx,h,nz),...Array.from({length:21},(_,i)=>cap(i*Math.PI/20,nz))],roof,4);
    g.strokeStyle='#6c5964';g.lineWidth=1.4;g.beginPath();g.moveTo(...world(nx,h,tz));g.lineTo(...world(nx,h,bz));g.stroke();
    for(const zz of [z-b*.26,z+b*.12]){
      g.beginPath();for(let i=0;i<=10;i++){const p=cap((sx>0?i:20-i)*Math.PI/20,zz);i?g.lineTo(...p):g.moveTo(...p);}g.strokeStyle='#78677545';g.lineWidth=.8;g.stroke();
    }
    if(kind==='bulb'){
      const [u,v]=world(x,h+k*.43,z);
      for(let i=0;i<3;i++){ellipse(u,v-i*2,a*s*(.139-i*.006),s*.29,'#d79e68');g.strokeStyle='#71606a';g.lineWidth=1.15;g.stroke();}
      puff(x,h+k*.75,z,a*.22,k*.30,lit?0xffed94:0x50586b);
      const [p,q]=world(x-a*.085,h+k*.87,z+.13);ellipse(p,q,s*.57,s*.27,lit?'#fff6c9':'#8790a5');
    }
  }else{
    const ridge1=world(x+a*.04,h+k*.38,tz),ridge2=world(x+a*.04,h+k*.38,bz);
    const l=[A,ridge1,ridge2,D],r=[ridge1,B,C,ridge2];
    if(sx>0){paper(l,roof,5);paper(r,roof,-4);}else{paper(r,roof,-4);paper(l,roof,5);}
    paper([world(lx,h,nz),sz>0?ridge2:ridge1,world(rx,h,nz)],body,3);
    for(let i=1;i<4;i++){
      const f=i/4,A1=world(x+a*.04+sx*a*.46*f,h+k*.38*(1-f),tz+.14),B1=world(x+a*.04+sx*a*.46*f,h+k*.38*(1-f),bz-.12);
      g.beginPath();g.moveTo(...A1);g.lineTo(...B1);g.lineWidth=.8;g.strokeStyle='#57465452';g.stroke();
    }
    if(kind==='lighthouse'){
      const [u,v]=world(x,h+k*.5,z);ellipse(u,v+4,s*1.72,s*.55,'#786472');puff(x,h+k*.65,z,1.48,1.2,lit?0xffed94:0x50586b);
    }else{
      const [u,v]=world(x+a*.28,h+k*.41,z-b*.29);g.fillStyle='#aa736f';g.strokeStyle='#594b5e';g.lineWidth=1.1;
      g.beginPath();g.roundRect(u-3,v-6,8,14,2);g.fill();g.stroke();
    }
  }
  // Each pane has its own circuit group, with a readable off/on contrast.
  const entrance=entranceSide(x,z,a,b,loc===-2?HOME:SPOTS[loc]);
  for(const [p,span,side] of [[East,b,2],[South,a,1]]){
   if(entrance===(side===2?(sx>0?'east':'west'):(sz>0?'south':'north'))){
   const doorH=Math.min(h*.62,3.7),doorW=Math.min(span*.145,1.54);
   outlined([p(-doorW,.10),p(doorW,.10),p(doorW,doorH*.55),...Array.from({length:13},(_,j)=>p(doorW*Math.cos(j*Math.PI/12),doorH*(.55+.45*Math.sin(j*Math.PI/12))))],tint(door,9),1.6);
   const [dx,dy]=p(doorW*.55,doorH*.44);ellipse(dx,dy,2.0,2.0,'#ffda86');g.strokeStyle='#594b5e';g.stroke();
   if(kind==='bulb'){
    const [u,v]=p(0,doorH*.69);ellipse(u,v,s*.41,s*.43,lit?'#ffe29b':'#50586b');g.strokeStyle='#625364';g.stroke();
   }
   }
   for(const f of [-1,1]){
    const u=f*span*.28,y=h*.53,r=Math.min(.94,span*.11);
    const col=lit===true||side===lit?'#ffe29b':loc>=0?'#47546a':'#414a70';
    outlined(Array.from({length:18},(_,i)=>p(u+r*Math.cos(i*Math.PI/9),y+r*1.1*Math.sin(i*Math.PI/9))),col,1.45);
    g.beginPath();g.moveTo(...p(u-r*.85,y));g.lineTo(...p(u+r*.85,y));g.moveTo(...p(u,y-r*.96));g.lineTo(...p(u,y+r*.96));g.lineWidth=1.0;g.strokeStyle=lit===true||side===lit?'#fff2d6':'#85919b';g.stroke();
    if(kind==='bread'||kind==='shops'){
      const yy=y+1.03;for(let j=0;j<5;j++){const a=u-r+j*r*.4,b=a+r*.41;outlined([p(a,yy+.45),p(b,yy+.45),p(b+.09,yy),p(a-.03,yy)],j%2?'#fff5d6':tint(roof,6),.65);}
    }
   }
  }
  // Small planted touches arranged inside the building plot.
  for(let i=0;i<3;i++){const [u,v]=world(x-a*.34+i*.60,.48,z+b*.464);ellipse(u,v,s*.56,s*.41,i%2?'#e4aac0':'#8fb38a');}
  if(kind==='bulb'&&sx>0){
   const [u,v]=world(rx,.24,bz-b*.12);g.strokeStyle='#9e645f';g.lineWidth=2;g.beginPath();g.moveTo(u,v);g.lineTo(u,v-9);g.stroke();
   g.beginPath();g.roundRect(u-6,v-14,12,7,2.3);g.fillStyle='#cf5a69';g.fill();g.lineWidth=1.1;g.strokeStyle='#5d4853';g.stroke();
   ellipse(u,v-17.6,2.6,2.6,'#fed67c');
  }
 }
 const trees=[[-10,8],[-15,4],[14,11],[16,31],[-36,4],[-40,10],[-10,27],[10,-11],[37,-15],[-45,-19],[-68,-8],[-43,-66],[48,-63],[15,61],[36,69],[-68,36],[-40,56]];
 function ellipse(x,y,r,ry,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,ry,0,0,Math.PI*2);g.fill();}
 function orchard(dps,picked,calm){
  const a=ORANGE_TREE,f=ORANGE_PICK;
  const patch=Array.from({length:25},(_,i)=>{
   const angle=i*Math.PI*2/25;return world(a.x+Math.cos(angle)*a.soilX,.035,a.z+Math.sin(angle)*a.soilZ);
  });
  poly(patch,'#aa845e');
  dps.push([a.x,a.z,()=>{
   const [x,y]=world(a.x,0,a.z);
   ellipse(x,y,s*1.21,s*.48,'#53634a55');
   g.lineWidth=Math.max(2.5,s*.36);g.strokeStyle='#88624b';g.lineCap='round';
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-s*.12,y-s*.80,x+s*.06,y-s*2.20);g.stroke();
   for(const [px,py,rx,ry,c] of [[0,2.65,1.26,1.06,'#82a760'],[-.78,2.48,.81,.80,'#90ac65'],[.70,2.53,.86,.84,'#9cb46b'],[.07,3.22,1.01,.77,'#abc178']]){
    ellipse(x+px*s,y-py*s,rx*s,ry*s,c);
   }
   for(const [px,py] of [[-.89,2.79],[.66,2.97],[.0,3.40],[1.09,2.47],[-.39,2.26],[.41,2.35],[-1.22,2.42]]){
    ellipse(x+px*s,y-py*s,s*.163,s*.142,'#de8745');
    ellipse(x+(px-.035)*s,y-(py+.037)*s,s*.065,s*.047,'#ffc677');
   }
   if(Math.hypot(cx-a.x,cz-a.z)<19){g.font='900 13px StoryHand,sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#fff2d4';g.strokeText('みかんの 木',x,y-s*4.38);g.fillStyle='#725047';g.fillText('みかんの 木',x,y-s*4.38);}
  }]);
  if(!picked)dps.push([f.x,f.z,()=>{
   const [x,y]=world(f.x,0,f.z),k=Math.max(4,s*.28),dy=calm?0:(1+Math.sin(t*3))*s*.055;
   ellipse(x,y,k*1.68,k*.75,'#f5e09b91');ellipse(x,y-k*.82-dy,k,k*.86,'#e48b3b');
   ellipse(x-k*.28,y-k*1.17-dy,k*.34,k*.28,'#ffd280');ellipse(x+k*.40,y-k*1.65-dy,k*.53,k*.17,'#6c9c58');
   const u=calm?.7:.70+.26*Math.sin(t*4);g.strokeStyle='rgba(255,231,139,'+u+')';g.lineWidth=2;
   g.beginPath();g.ellipse(x,y,k*1.9,k*.81,0,0,Math.PI*2);g.stroke();
  }]);
 }
 function carDraw(car){
  const f=TOY_CARS[car.traffic?1:car.kind==='solar'?2:0],local=(a,b,y)=>world(car.x+Math.cos(car.yaw)*a-Math.sin(car.yaw)*b,y,car.z+Math.sin(car.yaw)*a+Math.cos(car.yaw)*b);
  const shape=(w,d,r,z,y)=>roundedRectPoints(0,z,w,d,r,4).map(([a,b])=>local(a,b,y));
  poly(shape(1.87,3.58,.32,0,.015),'#36444256');
  for(const x of [-.81,.81])for(const z of [-1.06,1.04]){
   const [u,v]=local(x,z,.36);ellipse(u,v,s*.31,s*.245,'#424940');
   const [a,b]=local(x*1.11,z,.36);ellipse(a,b,s*.173,s*.135,'#c5c5a4');
  }
  outlined(shape(1.78,3.55,.38,0,.42),tint(f.bodyShadow,-9),1.1,'#576458');
  outlined(shape(1.81,3.55,.38,0,.80),tint(f.base,7),1.2,'#586c59');
  outlined(shape(1.36,1.22,.25,-1.01,.924),tint(f.shoulder,16),1,'#788372');
  outlined(shape(1.64,f.jimny?1.99:1.80,.30,.19,1.22),tint(f.seat,-9),1.1,'#536b64');
  outlined(shape(1.65,f.jimny?2.02:1.77,.31,.19,f.h),tint(f.roof,8),1.2,'#867b66');
  if(f.solar){
   outlined(shape(1.23,1.33,.18,.19,f.h+.11),'#43688a',1,'#88a8b6');
   for(const x of [-.28,0,.28]){g.beginPath();g.moveTo(...local(x,-.39,f.h+.12));g.lineTo(...local(x,.78,f.h+.12));g.strokeStyle='#a1c4d0';g.lineWidth=.78;g.stroke();}
  }
  for(const x of [-.62,.62]){
   ellipse(...local(x,-1.66,.77),s*.21,s*.131,'#ffe8aa');
   ellipse(...local(x,1.64,.70),s*.15,s*.10,'#cc776a');
  }
  if(f.jimny){ellipse(...local(0,1.83,1.03),s*.35,s*.235,'#515b53');ellipse(...local(0,1.88,1.04),s*.24,s*.16,'#d9cba7');}
 }
 function arcade(lit){
  const a=ARCADE,x=a.bx-a.w*.5-.06,z=a.bz,p=(u,y)=>world(x,y,z+u);
  roundedWalls(a.bx,z,a.w,a.d,a.h,0xe4a48d);
  const l=a.bx-a.w*.5-.3,r=a.bx+a.w*.5+.3,near=z+a.d*.52,far=z-a.d*.52;
  const mid=[world(a.bx,a.h+1.55,far),world(a.bx,a.h+1.55,near)],lf=[world(l,a.h,far),world(l,a.h,near)],rt=[world(r,a.h,far),world(r,a.h,near)];
  if(side<0){paper([mid[0],rt[0],rt[1],mid[1]],0xba738b);paper([lf[0],mid[0],mid[1],lf[1]],0xcc8397);}
  else{paper([lf[0],mid[0],mid[1],lf[1]],0xcc8397);paper([mid[0],rt[0],rt[1],mid[1]],0xba738b);}
  for(const u of [-2.65,0,2.65]){
   const base=u===0?.12:1.32,h=u===0?2.56:2.65;
   outlined([p(u-.81,base),p(u+.81,base),p(u+.81,h),p(u-.81,h)],lit?'#ffe4a2':'#566073',1.4,'#694c5c');
  }
  for(let j=0;j<13;j++){
   const u=(j-6)*.50;
   outlined([world(x,3.12,z+u-.254),world(x,3.12,z+u+.254),world(x-1.1,2.90,z+u+.254),world(x-1.1,2.90,z+u-.254)],j%2?'#f9dfb7':'#c97e94',.65,'#79586c');
  }
  const [tx,ty]=world(a.bx,a.h+2.2,z);
  if(Math.hypot(cx-a.x,cz-a.z)<25){g.font='900 14px StoryHand,sans-serif';g.textAlign='center';g.textBaseline='middle';const wide=g.measureText(a.name).width+15;g.beginPath();g.roundRect(tx-wide/2,ty-11,wide,22,7);g.fillStyle='#ffedcb';g.fill();g.strokeStyle='#7e5368';g.lineWidth=1.4;g.stroke();g.fillStyle='#674059';g.fillText(a.name,tx,ty);}
 }
 function solarTile(x,y,z,k=1){
  const xy=(u,v)=>world(x+u*k,y+v*.21*k,z+v*k);
  outlined([xy(-1.42,-.91),xy(1.42,-.91),xy(1.42,.91),xy(-1.42,.91)],'#efe8c7',1.3,'#49667d');
  poly([xy(-1.29,-.78),xy(1.29,-.78),xy(1.29,.78),xy(-1.29,.78)],'#385c88');
  g.beginPath();
  for(let i=-2;i<=2;i++){g.moveTo(...xy(i*.43,-.78));g.lineTo(...xy(i*.43,.78));}
  for(const n of [-.27,.27]){g.moveTo(...xy(-1.29,n));g.lineTo(...xy(1.29,n));}
  g.strokeStyle='#b6e1e5';g.lineWidth=1.05;g.stroke();
 }
 function shopfront(o,lit,installed,door){
  const {bx:x,bz:z,w,d,h,color,trim}=o;
  roundedWalls(x,z,w,d,h,color);
  const rx=w*.52,rz=d*.53;
  outlined([world(x-rx,h+.10,z-rz),world(x+rx,h+.10,z-rz),world(x+rx,h+.10,z+rz),world(x-rx,h+.10,z+rz)],tint(trim,10),1.6,'#69575e',s*.48);
  const nx=side>0?1:-1,nz=back>0?1:-1;
  const view=(u,y)=>world(x+u,y,z+nz*(d*.5+.025)),edge=(u,y)=>world(x+nx*(w*.5+.025),y,z+u);
  const entry=entranceSide(x,z,w,d,o);
  for(const [v,span,face] of [[view,w,nz>0?'south':'north'],[edge,d,nx>0?'east':'west']]){
   if(o!==BAKERY&&entry===face)outlined([v(-.63,.05),v(.63,.05),v(.63,2.23),v(-.63,2.23)],tint(trim,-10),1.3,'#73565b');
   for(const u of [-span*.29,span*.29])outlined([v(u-.73,1),v(u+.73,1),v(u+.73,2.14),v(u-.73,2.14)],lit?'#fff0b7':'#576979',1.2,'#6b574f');
   for(let i=-3;i<=3;i++){
    const u=i*span*.103,a=span*.052;
    outlined([v(u-a,2.52),v(u+a,2.52),v(u+a,2.80),v(u-a,2.80)],i%2?'#fff0ce':tint(trim,5),.7,'#755e60');
   }
  }
  if(o===BAKERY&&nx>0){
   const v=edge;
   outlined([v(-.75,.07),v(.75,.07),v(.75,2.32),v(-.75,2.32)],door?'#674b40':'#a67055',1.2,'#775646');
   if(!door)outlined([v(-.54,.91),v(.54,.91),v(.54,2.05),v(-.54,2.05)],lit?'#ffe7a8':'#687078',.9,'#785745');
   for(const pos of [-1.62,1.62]){
    outlined([v(pos-.55,.72),v(pos+.55,.72),v(pos+.55,2.06),v(pos-.55,2.06)],lit?'#ffe8ae':'#576979',.9,'#785745');
    for(let i=-1;i<=1;i++){const [a,b]=v(pos+i*.29,1.0);ellipse(a,b,Math.max(1.5,s*.21),Math.max(1,s*.13),'#bc7950');}
   }
  }
  if(o===CONVENIENCE&&installed)solarTile(x,h+.35,z-.34,1.49);
  const [u,v]=world(x,h+1.42,z);
  if(Math.hypot(cx-o.x,cz-o.z)<23){
   g.font='900 13px StoryHand,sans-serif';const w=g.measureText(o.name).width+12;g.beginPath();g.roundRect(u-w/2,v-9,w,18,5);g.fillStyle='#fff0ce';g.fill();g.strokeStyle=tint(trim,-9);g.lineWidth=1.15;g.stroke();g.textAlign='center';g.textBaseline='middle';g.fillStyle='#654d45';g.fillText(o.name,u,v);
  }
 }
 function yardFloor(){
  const {x,z,w:cw,d:cd}=COURT,[u,v]=world(x,0,z),pad=(cw+cd)*s*.57;
  if(u+pad<0||u-pad>w||v+pad<0||v-pad>h)return;
  slab(x,z,cw,cd,'#806158');slab(x,z,cw-.25,cd-.25,'#cb9c7c');
  const lx=x-cw*.5+.36,rx=x+cw*.5-.36,az=z-cd*.5+.36,bz=z+cd*.5-.36;
  outlined([world(lx,.04,az),world(rx,.04,az),world(rx,.04,bz),world(lx,.04,bz)],'#cb9c7c',1.35,'#f4dab0');
  for(const p of [TIP_POINT,RANGE_POINT]){
   g.beginPath();g.ellipse(...world(p.x,.05,p.z),s*.54,s*.32,0,0,Math.PI*2);
   g.strokeStyle='#fff0c8';g.lineWidth=1.5;g.stroke();
  }
 }
 function yardHoop(hoop){
  const {x,y,z,back,r}=HOOP;
  const line=(a,b,c,w)=>{g.beginPath();g.moveTo(...a);g.lineTo(...b);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke();};
  line(world(back-.09,0,z),world(back-.09,3.59,z),'#617f77',Math.max(2,s*.23));
  const board=(zz,yy)=>world(back,yy,z+zz);
  outlined([board(-.96,2.77),board(.96,2.77),board(.96,4),board(-.96,4)],'#ffead0',1.9,'#69867e');
  outlined([board(-.37,2.91),board(.37,2.91),board(.37,3.39),board(-.37,3.39)],'#ffead0',1.15,'#b66c58');
  line(world(back,y,z),world(x,y,z),'#a95547',2);
  const loop=(h,a)=>Array.from({length:17},(_,i)=>{
   const q=i*Math.PI/8;return world(x+a*Math.cos(q),h,z+a*Math.sin(q));
  });
  const rim=loop(y,r),base=loop(y-.53,.31);
  for(let j=0;j<16;j++)line(rim[j],base[(j+2)%16],'#ffedcb',.85);
  g.beginPath();rim.forEach(([u,v],i)=>i?g.lineTo(u,v):g.moveTo(u,v));g.closePath();g.strokeStyle='#b95c45';g.lineWidth=2;g.stroke();
  if(hoop?.celebrate){const [u,v]=world(x,y+.2,z),s1=s*(1+.9*(1-hoop.celebrate));g.save();g.globalAlpha=hoop.celebrate;line([u-s1,v],[u+s1,v],'#ffdf74',2.4);line([u,v-s1],[u,v+s1],'#ffdf74',2.4);g.restore();}
 }
 function yardBasketball(hoops){
  const b=hoops?.ball??BALL,r=Math.max(2.8,s*BALL_RADIUS),[x,y]=world(b.x,b.y,b.z);
  ellipse(...world(b.x,.04,b.z),r*1.13,r*.51,'#48372745');
  ellipse(x,y,r,r,'#ef9955');g.strokeStyle='#783f27';g.lineWidth=Math.max(1,r*.25);g.stroke();
  g.beginPath();g.moveTo(x-r*.91,y+r*.23);g.quadraticCurveTo(x,y-r*.49,x+r*.90,y-r*.2);g.moveTo(x-r*.2,y-r*.93);g.quadraticCurveTo(x+r*.35,y,x+r*.2,y+r*.93);g.stroke();
 }
 function marker(loc,i,goal){
  const [x,y]=world(loc.x,0,loc.z),[tx,ty]=world(loc.x,6.4,loc.z),lit=done.has(i),col=lit?'#b1ed91':'#ffcf71';g.strokeStyle=col;g.lineWidth=i===goal?2.7:1.5;
  g.beginPath();g.ellipse(x,y,s*(1.25+(i===goal?.13*Math.sin(t*4):0)),s*.71,0,0,Math.PI*2);g.stroke();
  if(!lit){const grad=g.createLinearGradient(x,y,tx,ty);grad.addColorStop(0,'#ffcf71c0');grad.addColorStop(1,'#ffcf7100');poly([[x-s*.28,y],[x+s*.28,y],[tx+s*.82,ty],[tx-s*.82,ty]],grad);}
  const d=i===goal?12:9;ellipse(x,y-s*3.0,d,d,col);g.font='900 12px StoryHand,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#23413d';g.fillText(String(missionNumber(i)),x,y-s*3.0);
  if(i===goal||Math.hypot(loc.x-cx,loc.z-cz)<16){
   g.font='800 14px StoryHand,sans-serif';const y2=y-s*3.0-17,text=loc.name,pw=g.measureText(text).width+13;g.beginPath();g.roundRect(x-pw/2,y2-10,pw,20,5);g.fillStyle='#fff0ce';g.fill();g.lineWidth=1;g.strokeStyle='#75584b';g.stroke();g.fillStyle='#533d36';g.fillText(text,x,y2);
  }
 }
 const cables=WIRE_OFFSETS.map(dx=>wireRun(dx));
 function bambooScene(list,feature,hint,goal,guide,wire){
  const {x,z0,z1,top,saw,entry,restore}=BAMBOO;
  function stroke(points,col,width){g.beginPath();points.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.strokeStyle=col;g.lineWidth=width;g.lineCap='round';g.stroke();}
  const map=([a,b,c])=>world(a,b,c);
  for(const z of [z0,z1])list.push([x,z,()=>{
   cuboid(x,z,.42,.42,top+.15,0x876653);
   stroke([world(x-.73,top-.2,z),world(x+.88,top-.2,z)],'#665059',2.5);
   for(const dx of WIRE_OFFSETS)ellipse(...world(x+dx,top-.07,z),2.15,1.9,'#e5d3ad');
   if(z===z0){
    cuboid(x-.38,z-.16,.58,.4,1.42,0x62555d);
    ellipse(...world(x-.43,1.21,z-.18),s*.21,s*.21,feature.switchOn||!nightTown?'#c7ef9b':feature.active?'#ffe692':'#fa9a8b');
   }
  }]);
  const raising=wire.task==='lifting'||wire.task==='repair',dropping=wire.task==='tie';
  const broken=raising?liftedWire(wire.lift,.68):BROKEN_WIRE;
  const runs=wire.fallen?[...cables.filter((_,i)=>i!==FALLEN_INDEX),...broken]:cables;
  if(wire.cut)list.push([CLIMB_POLE.x,CLIMB_POLE.z,()=>{
   const rail=(x,h)=>world(x,h,CLIMB_POLE.z+.23);
   for(const k of [-.38,.38])stroke([rail(CLIMB_POLE.x+k,0),rail(CLIMB_POLE.x+k,6.4)],'#9f7b60',2);
   for(let h=.48;h<=6.4;h+=.54)stroke([rail(CLIMB_POLE.x-.39,h),rail(CLIMB_POLE.x+.39,h)],'#ecc58b',1.6);
  }]);
  if(wire.task==='pickup')list.push([ROPE_PICKUP.x,ROPE_PICKUP.z,()=>{
   const [a,b]=world(ROPE_PICKUP.x,.16,ROPE_PICKUP.z);
   for(let i=0;i<3;i++){g.beginPath();g.ellipse(a+i*.52,b-i*.92,s*.42,s*.25,0,0,Math.PI*2);g.lineWidth=1.9;g.strokeStyle=i===2?'#f0c079':'#9f633d';g.stroke();}
  }]);
  if(raising||dropping)list.push([CLIMB_POLE.x,CLIMB_POLE.z,()=>{
   const a=[CLIMB_POLE.x,6.79,CLIMB_POLE.z],b=raising?broken[0].at(-1):[wire.buddy.x,6.79+(0.3-6.79)*wire.lower,wire.buddy.z];
   const end=dropping?[a[0]+(b[0]-a[0])*wire.lower,b[1],a[2]+(b[2]-a[2])*wire.lower]:b;
   stroke([map(a),map([(a[0]+end[0])*.5,(a[1]+end[1])*.5-.34,(a[2]+end[2])*.5]),map(end)],'#ffe0a9',3);
  }]);
  for(const run of runs)for(let i=0;i<run.length-1;i++){
   const a=run[i],b=run[i+1];
   list.push([x,(a[2]+b[2])/2,()=>stroke([map(a),map(b)],'#544b62',1.65)]);
  }
  if(wire.live)list.push([WIRE_TIP.x,WIRE_TIP.z,()=>{
   const [u,v]=world(WIRE_TIP.x,WIRE_TIP.y,WIRE_TIP.z);
   g.beginPath();g.ellipse(u,v,s*6,s*3.12,0,0,Math.PI*2);
   g.strokeStyle='#ce6655';g.lineWidth=1.7;g.stroke();
   const rays=sparkFan(t,wire.calm);
   for(const [a,b,c] of rays)stroke([[u,v],world(WIRE_TIP.x+a,WIRE_TIP.y+b,WIRE_TIP.z+c)],'#ffd474',2);
   ellipse(u,v,3.4,2.8,'#fff1ad');
  }]);
  for(const b of feature.stalks)list.push([b.x,b.z,()=>{
   const at=(f,dx=0,dz=0)=>world(b.x+dx+b.height*f*Math.sin(b.fall*b.fall*1.45),.20+(b.height-.20)*f*Math.cos(b.fall*b.fall*1.45),b.z+dz);
   stroke([world(b.x,0,b.z),at(0)],'#b9c172',Math.max(2.5,s*.28));
   ellipse(...at(0),Math.max(1.5,s*.15),Math.max(1,s*.09),'#ead68a');
   if(b.fall===1)return;
   stroke([at(0),at(1)],b.index%2?'#639452':'#86a85c',Math.max(2.4,s*.31));
   for(let j=1;j<=5;j++){
    const f=j/6,k=(j+b.index)%2?1:-1;
    stroke([at(f,-.135),at(f,.135)],'#bbd282',1.1);
    if(j<2)continue;
    poly([at(f),at(f+.053,k*.47,-.1),at(f+.09,k*.70,.06),at(f+.024,k*.45,.15)],'#8db766');
    poly([at(f),at(f+.076,-k*.34,.15),at(f+.099,-k*.54,.26),at(f+.036,-k*.34,.22)],'#a6c97c');
   }
   if(b.fall===0&&b.height>=wireY(b.z)&&!feature.active&&!feature.restored)ellipse(...world(b.x,wireY(b.z),b.z),2.5,2.5,'#ffc48f');
  }]);
  if(feature.saw)list.push([saw.x,saw.z,()=>{
   const [a,b]=world(saw.x,.23,saw.z),sz=s*.82;
   g.save();g.translate(a,b);g.rotate(-.29);g.scale(sz,sz);
   outlined([[-1.22,-.02],[.23,-.33],[.34,.26],[.18,.35],[.06,.24],[-.07,.34],[-.20,.24],[-.33,.32],[-.46,.22],[-.59,.29],[-.72,.19],[-.85,.24],[-1.22,.14]],'#fff2c8',.105,'#6f595e');
   g.strokeStyle='#ad5750';g.lineWidth=.18;g.strokeRect(.33,-.22,.58,.42);g.restore();
  }]);
  list.push([restore.x,restore.z,()=>{
   cuboid(restore.x,restore.z,.25,.25,1.1,0x896758);
   const [a,b]=world(restore.x,1.24,restore.z);
   g.beginPath();g.roundRect(a-s*.43,b-s*.36,s*.86,s*.72,2);g.fillStyle='#f2d29d';g.fill();
   g.strokeStyle='#664c4d';g.lineWidth=1.1;g.stroke();
   const c=feature.switchOn?'#c7ef9b':feature.switchReady?'#ffe692':'#fa9a8b';
   ellipse(a,b+s*(feature.switchOn?-.105:.105),s*.18,s*.135,c);
   ellipse(...world(restore.x,1.79,restore.z),s*.14,s*.13,c);
  }]);
  const p=guide?.stop??(hint==='saw'?saw:hint===restore.id?restore:STALKS.find(b=>b.id===hint)??(goal===5&&!feature.restored?entry:null));
  if(p)list.push([p.x,p.z-.18,()=>ellipse(...world(p.x,.06,p.z),s*.84,s*.35,'#ffda7ba0')]);
  if(guide&&!guide.porch)list.push([guide.x,guide.z,()=>{
   const [u,v]=world(guide.x,(guide.y??3.05)+homeArrowLift(guide,t),guide.z),r=14;
   outlined([[u-r*.34,v-r],[u+r*.34,v-r],[u+r*.34,v],[u+r*.81,v],[u,v+r*.77],[u-r*.81,v],[u-r*.34,v]],'#ffd473',2,'#694328');
  }]);
 }
 function skateScene(list,feature){
  if(!feature.visible)return;
  const q=SKATE,wq=q.width/2,zz=q.z,L=q.lip,A=q.rampStart,H=q.rampHeight;
  list.push([L,zz,()=>{
   paper([world(A,0,zz-wq),world(L,H,zz-wq),world(L,H,zz+wq),world(A,0,zz+wq)],0xebbd7e);
   paper([world(L,H,zz-wq),world(L,0,zz-wq),world(L,0,zz+wq),world(L,H,zz+wq)],0xb8805c);
   for(let i=1;i<5;i++){const xx=A+(L-A)*i/5,yy=H*i/5;g.strokeStyle='#966348';g.lineWidth=.7;g.beginPath();g.moveTo(...world(xx,yy,zz-wq));g.lineTo(...world(xx,yy,zz+wq));g.stroke();}
  }]);
  const B=feature.board,stance=skateStance(B,feature.active),local=(x,z,k)=>{
   const p=deckPoint(stance,x,z,k);return world(p.x,p.y,p.z);
  };
  list.push([B.x,B.z,()=>{
   for(const x of [-.54,.54])for(const z of [-.24,.24])ellipse(...local(x,z,.07),s*.11,s*.10,'#ead5a0');
   outlined([local(-.82,-.23,.2),local(.71,-.27,.2),local(.84,0,.27),local(.72,.27,.20),local(-.71,.27,.20),local(-.84,0,.25)],'#cc5d54',.9);
   poly([local(-.58,-.17,.22),local(.60,-.17,.22),local(.63,.17,.22),local(-.58,.17,.22)],'#746057');
  }]);
  if(feature.fuse)list.push([q.fuseX,q.z,()=>{
   const [x,y]=world(q.fuseX,q.fuseY+.13*Math.sin(t*3),q.z);
   g.save();g.shadowColor='#a8fff4';g.shadowBlur=13;outlined([[x,y-10],[x+6,y],[x,y+10],[x-6,y]],'#9df8eb',1,'#4d9095');g.restore();
   ellipse(x,y-8,2.5,2.0,'#f5d695');ellipse(x,y+8,2.4,2.0,'#f5d695');
  }]);
 }
 function riverDraw(){
  const banks=[[],[]];
  for(let z=RIVER.z0;z<=RIVER.z1;z+=2)for(const [i,d] of [-1,1].entries())banks[i].push(world(riverX(z)+d*RIVER.half,.055,z));
  poly([...banks[0],...banks[1].reverse()],'#77aeb1');
  g.strokeStyle='#bfdad1';g.lineWidth=.95;
  for(let j=0;j<33;j++){
   const z=RIVER.z0+(j*6.13+t*2.6)%(RIVER.z1-RIVER.z0),x=riverX(z)+Math.sin(j*3.11)*1.27;
   if(RIVER.bridges.some(b=>Math.abs(b-z)<2.7))continue;
   g.beginPath();g.moveTo(...world(x,.09,z));g.lineTo(...world(x+.02,.09,z+1.0));g.stroke();
  }
  for(const z of RIVER.bridges){
   const x=riverX(z);
   for(let j=-4;j<=4;j++)slab(x,z+j*.51,4.7,.50,j%2?'#c69a73':'#d3ab80');
   for(const dz of [-2.25,2.25]){
    g.beginPath();g.moveTo(...world(x-2.34,.58,z+dz));g.lineTo(...world(x+2.34,.58,z+dz));g.strokeStyle='#9b6d58';g.lineWidth=1.8;g.stroke();
   }
  }
 }
 function paintFarm(farm,calm){
  const ground=(x,z,a,b,y,c)=>poly([world(x-a/2,y,z-b/2),world(x+a/2,y,z-b/2),world(x+a/2,y,z+b/2),world(x-a/2,y,z+b/2)],c);
  const {channel,paddy}=irrigationProgress(farm.wet,calm?Infinity:farm.irrigationAge);
  ground(FARM.x+1,FARM.z+2,17.4,23,.015,'#adba85');
  for(const [x,z,a,b] of FIELD_PATHS)ground(x,z,a,b,.025,'#d7b592');
  for(const c of CROPS){
   ground(c.x,c.z,c.w+.23,c.d+.23,.042,'#ad875f');
   ground(c.x,c.z,c.w-.16,c.d-.16,.052,'#9e795f');
   if(c===RICE&&paddy>0){const w=(c.w-.16)*paddy;ground(c.x-(c.w-.16-w)/2,c.z,w,c.d-.16,.053,'#83bbbd');}
   if(!farm.wet||c===RICE&&!paddy)continue;
   const ripe=farm.ready.includes(c.id);
   for(const [x,z] of cropRows(c)){
    const [u,v]=world(x,.12,z),rr=Math.max(1,s*.12);
    g.beginPath();g.moveTo(u,v);g.quadraticCurveTo(u-rr*.6,v-rr,u-rr, v-rr*(ripe?2.6:1.45));g.moveTo(u,v);g.quadraticCurveTo(u+rr*.3,v-rr,u+rr*.85,v-rr*(ripe?2.4:1.27));
    g.strokeStyle='#6d914c';g.lineWidth=1.25;g.stroke();
    if(ripe)ellipse(u+(c===RICE?-rr*.55:rr*.60),v-(c===RICE?rr*2.25:rr*.4),rr*(c===RICE?.54:1.04),rr*.68,'#'+c.color.toString(16));
   }
  }
  const cx=(CHANNEL.x0+CHANNEL.x1)*.5,ww=CHANNEL.x1-CHANNEL.x0;
  ground(cx,CHANNEL.z,ww,1,.04,'#8e815f');
  if(channel>0){
   ground(CHANNEL.x0+ww*channel/2,CHANNEL.z,ww*channel,.69,.07,'#76b7bc');
   for(let i=0;i<5;i++){
    if(i<2?channel<1:paddy<1)continue;
    const f=(i*.42+(calm?0:t*.36))%1;
    const x=i<2?CHANNEL.x0+f*ww:RICE.x+RICE.w*(f-.5)*.85,z=RICE.z+(i<2?0:Math.sin(i*2.1)*2.5);
    g.beginPath();g.moveTo(...world(x,.08,z));g.lineTo(...world(x+.49,.08,z));g.strokeStyle='#c3ded2';g.lineWidth=1;g.stroke();
   }
  }
  cuboid(94.4,30,.70,.64,.54,0xc39164);
 }
 function powerScenery(list,stage,calm){
  const water=poweredRenewable(stage,'hydro'),wind=poweredRenewable(stage,'wind');
  const wx=riverX(HYDRO.z)-1.52;
  list.push([wx,HYDRO.z,()=>{
   const p=(a,b)=>world(wx,1.4+b,HYDRO.z+a),[u,v]=p(0,0);
   const circle=Array.from({length:29},(_,i)=>p(Math.sin(i*Math.PI/14)*1.28,Math.cos(i*Math.PI/14)*1.28));
   outlined(circle,'#c59669',1.65,'#715b53');
   for(let i=0;i<8;i++){
    const a=(water&&!calm?t*1.65:0)+i*Math.PI/4,q=p(Math.sin(a)*1.32,Math.cos(a)*1.32);
    g.beginPath();g.moveTo(u,v);g.lineTo(...q);g.strokeStyle='#8d674c';g.lineWidth=1.65;g.stroke();
   }
   ellipse(u,v,s*.14,s*.11,'#edd2a4');
   cuboid(HYDRO.x+.40,HYDRO.z,.91,1,1.3,0xb18866);
   ellipse(...world(HYDRO.x+.40,1.43,HYDRO.z+.29),s*.13,s*.11,water?'#ffde83':'#687c7e');
  }]);
  list.push([WIND.bx,WIND.bz,()=>{
   puff(WIND.bx,.31,WIND.bz,3.8,.69,0x9db386);
   if(!wind){ellipse(...world(WIND.bx,.15,WIND.bz),s*.61,s*.33,'#ba9d7e');return;}
   const p=(a,b)=>world(WIND.bx+a,5.1+b,WIND.bz);
   outlined([p(-.35,-5.1),p(.36,-5.1),p(.12,.09),p(-.12,.09)],'#eee2ba',1.3,'#8f786f');
   const [u,v]=p(0,0);
   for(let j=0;j<3;j++){
    const f=(calm?.25:-t*1.65)+j*2*Math.PI/3,dx=Math.cos(f),dy=Math.sin(f);
    outlined([p(-dy*.09,dx*.09),p(dx*2.7-dy*.23,dy*2.7+dx*.23),p(dx*2.2+dy*.28,dy*2.2-dx*.28)],'#fff1cc',1.05,'#8b7667',s*.12);
   }
   ellipse(u,v,s*.22,s*.21,'#ab815f');
  }]);
  for(const a of TOWERS)list.push([a.x,a.z,()=>{
   if(a.hill)puff(a.x,.16,a.z,4.45,a.y,0x98ad83);
   for(const [b,c] of towerBars(a)){
    g.beginPath();g.moveTo(...world(...b));g.lineTo(...world(...c));g.strokeStyle='#51666a';g.lineWidth=Math.max(.9,s*.10);g.stroke();
   }
  }]);
 }
 function render(player,car,driving,dt,tick,goal,cast){
  const scale=Math.min(window.devicePixelRatio||1,1.5);const W=canvas.clientWidth,H=canvas.clientHeight;if(W!==w||H!==h){w=W;h=H;canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);g.setTransform(scale,0,0,scale,0,0);}if(!w||!h)return;
  t=tick;nightTown=cast.weather.phase==='night';homesPowered=hasPower(cast.grid,-1);const p=driving?car:player;orbitAngle=cast.orbit.yaw;({side,back}=isoAxes(orbitAngle));const work=poleViewWeight(cast.wire.task,p.lift||0);const up=lookUp(cast.orbit.pitch)*(1-work);tilt=.56-up*.43+Math.max(0,cast.orbit.pitch)*.77*(1-work);pan=h*(up*.90+up*up*.16);
  yardZoom+=((cast.hoopView?1:0)-yardZoom)*(1-Math.exp(-dt*8));
  if(yardZoom<.002)yardZoom=0;
  const orchardShot=cast.orangeShot!=null;
  if(cast.wireShot||cast.labShot||orchardShot||cast.cheers)yardZoom=0;
  if(cast.cheers){cx=-.4;cz=5.2;orbitAngle=-.32;({side,back}=isoAxes(orbitAngle));tilt=.69;pan=h*.045;}
  else if(orchardShot){cx=ORANGE_PICK.x-.38;cz=ORANGE_PICK.z+.3;orbitAngle=0;({side,back}=isoAxes(0));tilt=.57;pan=0;}
  else if(cast.wireShot){cx=WIRE_TIP.x;cz=WIRE_TIP.z-1.4;orbitAngle=0;({side,back}=isoAxes(0));tilt=.62;pan=0;}
  else if(cast.labShot){
   const lab=SPOTS[0];cx=lab.bx;cz=lab.bz+1.5;orbitAngle=0;({side,back}=isoAxes(0));tilt=.51;pan=0;
  }else{
   const tx=p.x+(POLE_VIEW.x-p.x)*work+(COURT.x-p.x)*yardZoom*.75,tz=p.z+(POLE_VIEW.z-p.z)*work+(COURT.z-p.z)*yardZoom*.75;
   if(first||labFrame||Math.hypot(cx-tx,cz-tz)>28){cx=tx;cz=tz;first=false;}
   else{const k=1-Math.exp(-dt*7);cx+=(tx-cx)*k;cz+=(tz-cz)*k;}
   if(work){orbitAngle=smoothAngle(orbitAngle,-1.30,work);({side,back}=isoAxes(orbitAngle));tilt+=(.70-tilt)*work;}
  }
  labFrame=!!(cast.labShot||cast.wireShot||orchardShot||cast.cheers);
  s=labFrame?Math.min(17,w*.031,h*.042):Math.max(4.75,Math.min(10.8,Math.min(w*.0135,h*.017)));
  if(cast.cheers){s=Math.min(13,w*.022,h*.029);cast.cheers(({x,y,z})=>{const [a,b]=world(x,y,z);return [a/w*100,b/h*100];});}
  if(orchardShot){s=Math.min(39,w*.070,h*.082)+(cast.wire.calm?0:cast.orangeShot*2);pan=s*.75;}
  if(work){s+=(Math.min(17,w*.041,h*.031)-s)*work;pan+=(-h*.015+POLE_VIEW.y*s)*work;}
  if(yardZoom){s+=(Math.min(18,w*.037,h*.029)-s)*yardZoom;pan+=h*.065*yardZoom;}
  const sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#a9c9e3');sky.addColorStop(1,up>.4?'#dfede6':'#c1d0a3');g.fillStyle=sky;g.fillRect(0,0,w,h);
  // Ink-wash clouds stay in the sky as the town slides down when looking up.
  if(up>.08||cast.weather.cloud>.04){
   g.save();g.globalAlpha=Math.min(.84,Math.max(0,(up-.08)*2)+cast.weather.cloud*.84);
   for(let i=0;i<5;i++){
    const f=i/5-orbitAngle/(2*Math.PI),x=((f%1+1)%1)*(w+260)-130,y=h*(.04+(i*13%7)*.05)+up*h*.12,rr=23+(i*9)%26+cast.weather.cloud*21;
    ellipse(x,y,rr*1.65,rr*.42,cast.weather.cloud>.25?'#898b9a':'#f8eee0');
    ellipse(x-rr*.4,y-rr*.24,rr*.63,rr*.57,cast.weather.cloud>.25?'#a7a7b3':'#fff6e6');
    ellipse(x+rr*.38,y-rr*.14,rr*.79,rr*.48,cast.weather.cloud>.25?'#979aa9':'#fff3e6');
   }
   g.restore();
  }
  slab(6,0,218,193,'#a4bd8c');
  storyRoad.forEach((marks,i)=>{
   const c=tint(roadColors[i],0);
   for(const [x,z,a,b,ang] of marks){
    const [u,v]=world(x,0,z),pad=(a+b)*s*.55;
    if(u+pad<0||u-pad>w||v+pad<0||v-pad>h)continue;
    if(!ang){slab(x,z,a,b,c);continue;}
    const cos=Math.cos(ang),sin=Math.sin(ang);
    poly([[-a/2,-b/2],[a/2,-b/2],[a/2,b/2],[-a/2,b/2]].map(([i,j])=>world(x+i*cos-j*sin,0,z+i*sin+j*cos)),c);
   }
  });
  riverDraw();
  for(const x of [ROPE.x,ROPE.toX]){
   cuboid(x,ROPE.z,.94,.42,1.50,0xbd8c67);
   for(const d of [-.68,.68])cuboid(x,ROPE.z+d,.36,.94,.28,0xa77a5d);
  }
  g.beginPath();for(let i=0;i<=18;i++){const u=i/18,p=world(ROPE.x+(ROPE.toX-ROPE.x)*u,ropeHeight(u),ROPE.z);i?g.lineTo(...p):g.moveTo(...p);}
  g.strokeStyle='#896347';g.lineWidth=Math.max(2,s*.14);g.stroke();
  g.strokeStyle='#eed29e';g.lineWidth=Math.max(1,s*.085);g.stroke();
  paintFarm(cast.farm,cast.wire.calm);yardFloor();
  const dps=[],[px,py]=world(p.x,1.4,p.z);
  function paintHouse(x,z,a,b,k,loc,n,lit){
   const [hx,hy]=world(x,k*.52,z);
   const near=depth(x-p.x,z-p.z);
   const hides=!labFrame&&near>0&&near<30&&Math.abs(hx-px)<(Math.abs(back)*a+Math.abs(side)*b)*s*.36&&Math.abs(hy-py)<(k*.78+2)*s;
   if(hides){g.save();g.globalAlpha=.44;}
   house(x,z,a,b,k,loc,n,lit);
   if(hides)g.restore();
  }
  SCENERY.forEach(plot=>{const [x,z,a,b,k]=plot;dps.push([x,z,()=>paintHouse(x,z,a,b,k,-1,sceneryStyle(plot),hasPower(cast.grid,-1,x))]);});
  dps.push([ARCADE.bx,ARCADE.bz,()=>arcade(hasPower(cast.grid,-1,ARCADE.bx))],[ARCADE.x,ARCADE.z,()=>{const [x,y]=world(ARCADE.x,0,ARCADE.z);g.beginPath();g.ellipse(x,y,s,s*.52,0,0,Math.PI*2);g.lineWidth=2;g.strokeStyle='#c7809d';g.stroke();}]);
  for(const o of CENTRAL_SHOPS)dps.push([o.bx,o.bz,()=>shopfront(o,hasPower(cast.grid,-1,o.bx),cast.solarStage==='done',o===BAKERY&&bakeryDoorOpen(cast.residents))]);
  dps.push([ELECTRIC.x-.7,ELECTRIC.z+2.4,()=>solarTile(ELECTRIC.x-.7,.92,ELECTRIC.z+2.4,.72)]);
  dps.push([HOME.bx,HOME.bz,()=>{
   paintHouse(HOME.bx,HOME.bz,HOME.w,HOME.d,HOME.h,-2,0,cast.homePower);
   if(Math.hypot(cx-HOME.x,cz-HOME.z)<26){
    const [x,y]=world(HOME.bx+HOME.w*.37,HOME.h+2.6,HOME.bz);
    g.beginPath();g.roundRect(x-25,y-10,50,20,6);g.fillStyle='#f7ebc8';g.fill();g.strokeStyle='#608575';g.lineWidth=1.4;g.stroke();g.fillStyle='#41665a';g.textAlign='center';g.textBaseline='middle';g.font='900 14px StoryHand,sans-serif';g.fillText(HOME.name,x,y);
   }
  }],[HOME.x,HOME.z,()=>{const [x,y]=world(HOME.x,0,HOME.z);g.beginPath();g.ellipse(x,y,s,s*.52,0,0,Math.PI*2);g.lineWidth=2;g.strokeStyle='#6c9f85';g.stroke();}]);
  SPOTS.forEach((loc,i)=>{const {bx,bz,w,d,h,color}=loc,place=i===0?{...loc,...LAB_POWER_BOX}:loc;if(bx!==undefined)dps.push([bx,bz,()=>paintHouse(bx,bz,w,d,h,i,i,powered.has(i)||partials.get(i))],[place.x,place.z,()=>{cuboid(place.x,place.z,1.3,.8,1.2,0x4c675a);if((homesPowered||i===0)&&!(i===0&&cast.guide?.porch))marker(place,i,goal);}]);});
  dps.push([PORCH.x,PORCH.z,()=>{
   const [x,y]=world(PORCH.x,PORCH.y,PORCH.z);
   if(cast.porchOn){
    ellipse(x,y+s*.28,s*1.64,s*1.55,'#ffd77742');
    ellipse(x,y+s*.28,s*.93,s*.99,'#ffdc8955');
   }
   const dark='#514b5a',rim='#644a3e',lit=cast.porchOn?'#fff0a5':dark;
   poly([[x-s*.45,y-s*.02],[x+s*.43,y-s*.02],[x+s*.22,y-s*.32],[x-s*.25,y-s*.32]],rim);
   ellipse(x,y+s*.25,s*.31,s*.37,rim);
   ellipse(x,y+s*.24,s*.24,s*.29,lit);
  }]);
  const hut=ORANGE_HOUSE;
  dps.push([hut.bx,hut.bz,()=>{
   roundedWalls(hut.bx,hut.bz,hut.w,hut.d,3.2,0xe7c297,.63);
   const cap=roundedRectPoints(hut.bx,hut.bz,hut.w+.28,hut.d+.16,.77,5);
   paper(cap.map(([x,z])=>world(x,3.24,z)),0xbf7c4d);
   puff(hut.bx,3.55,hut.bz,2.13,1.29,0xec9c56);
   ellipse(...world(hut.bx-.44,4.73,hut.bz),s*.62,s*.18,'#6d925e');
   if(side>0){
    const x=hut.bx+hut.w*.514,z=hut.bz;
    outlined([world(x,0,z-.66),world(x,0,z+.66),world(x,2.12,z+.66),world(x,2.12,z-.66)],'#a77354',1.1,'#775547',s*.17);
    for(const dz of [-1.20,1.20])ellipse(...world(x,1.72,z+dz),s*.22,s*.29,cast.orangeHouse==='lit'?'#ffdb82':'#687c80');
   }
   if(Math.hypot(hut.x-cx,hut.z-cz)<14){const [x,y]=world(hut.bx,5.45,hut.bz);g.font='900 13px StoryHand,sans-serif';const b=visibleSignBox({x,y,width:g.measureText(hut.name).width+14,height:23,w,h});if(b){g.textAlign='center';g.textBaseline='middle';g.beginPath();g.roundRect(b.x-b.width/2,b.y-b.height/2,b.width,b.height,6);g.fillStyle='#fff4cd';g.fill();g.lineWidth=1.2;g.strokeStyle='#75584b';g.stroke();g.fillStyle='#725243';g.fillText(hut.name,b.x,b.y,b.width-10);}}
  }]);
  const stage=LIVE_STAGE,gen=LIVE_GENERATOR,liveLit=!!cast.live?.lit;
  dps.push([stage.x,stage.z,()=>{
   const {x,z,w,d}=stage;
   cuboid(x,z,w,d,.72,0xb08269);
   for(const dx of [-4.8,4.8])for(const dz of [-1.9,1.9]){
    paper([world(x+dx-.12,.72,z+dz),world(x+dx+.12,.72,z+dz),world(x+dx+.12,3.7,z+dz),world(x+dx-.12,3.7,z+dz)],0x684d73,0,1);
   }
   paper([world(x-w/2,3.7,z-d/2),world(x+w/2,3.7,z-d/2),world(x+w/2,3.7,z+d/2),world(x-w/2,3.7,z+d/2)],0x9d769c);
   if(bandCast.complete&&bandCast.naturalWidth){
    const [mx,my]=world(x,.82,z+.08),bw=Math.min(7.7*s,w*s),bh=bw*.415;
    g.save();g.filter=liveLit?'none':'brightness(.65) saturate(.68)';
    for(const [i,[sx,sw]] of stillParts.entries()){
     const pw=bw*sw/1000,px=mx-bw/2+bw*(sx+sw*.5)/1000;
     const {roll}=castMotion(i,t,liveLit,bandMotionOK);
     g.save();g.translate(px,my);g.rotate(roll);
     g.drawImage(bandCast,sx,0,sw,415,-pw/2,-bh*.89,pw,bh);
     g.restore();
    }
    g.restore();
   }
   const [u,v]=world(x,4.4,z);
   g.font='900 13px StoryHand,sans-serif';g.textAlign='center';g.strokeStyle='#fff0d3';g.lineWidth=3;
   g.strokeText('ブロリーズ ♪',u,v);g.fillStyle='#674364';g.fillText('ブロリーズ ♪',u,v);
   for(const [i,dx] of [-3.6,-1.2,1.2,3.6].entries()){
    const [a,b]=world(x+dx,3.12,z+1.43);
    if(liveLit)ellipse(a,b,s*.60,s*.39,'#fff1b757');
    ellipse(a,b,s*.26,s*.21,liveLit?['#ffd270','#b6f0e1','#ffa2da','#ffd270'][i]:'#665875');
   }
  }],[gen.x,gen.z,()=>{
   cuboid(gen.x,gen.z,1.35,.84,.84,0xd58761);
   const [u,v]=world(gen.x+.35,.94,gen.z+.25);
   ellipse(u,v,s*.16,s*.12,liveLit?'#d6f29e':'#735b70');
  }]);
  powerScenery(dps,cast.renewable,cast.wire.calm);
  orchard(dps,cast.orangePicked,cast.wire.calm);
  if(cast.burgerCup){
   const {x,z,yaw}=BURGER_CUP;
   dps.push([x,z,()=>{
    const [u,v]=world(x,.025,z),[a,b]=world(x+Math.cos(yaw),.025,z-Math.sin(yaw));
    const k=Math.max(7,s*.86);ellipse(u,v,k*.81,k*.36,'rgba(255,220,125,'+(.39+.13*Math.sin(tick*4))+')');
    g.save();g.translate(u,v-k*.19);g.rotate(Math.atan2(b-v,a-u));g.scale(k,k);
    g.beginPath();g.moveTo(-.36,-.22);g.lineTo(.28,-.30);g.lineTo(.28,.30);g.lineTo(-.36,.22);g.closePath();
    g.lineWidth=.095;g.lineJoin='round';g.strokeStyle='#735445';g.stroke();g.fillStyle='#fff0d0';g.fill();
    g.fillStyle='#d77558';g.fillRect(-.10,-.23,.17,.46);g.fillStyle='#d8e4cc';g.fillRect(.24,-.34,.10,.68);
    g.strokeStyle='#e98180';g.lineWidth=.078;g.beginPath();g.moveTo(.29,0);g.lineTo(.55,-.05);g.stroke();g.restore();
   }]);
  }
  for(const [a,b] of trees)dps.push([a,b,()=>{const [x,y]=world(a,0,b);g.fillStyle='#997664';g.fillRect(x-s*.12,y-s*2,s*.24,s*2);ellipse(x,y-s*2.3,s*1.18,s*1.26,'#84ac80');ellipse(x-s*.2,y-s*2.65,s*.88,s*.9,'#a4c791');}]);
  const yardBall=cast.hoops?.ball??BALL;
  dps.push([HOOP.x,HOOP.z,()=>yardHoop(cast.hoops)],[yardBall.x,yardBall.z,()=>yardBasketball(cast.hoops)]);
  dps.push([car.x,car.z,()=>carDraw(car)]);
  if(cast.parkedCar)dps.push([cast.parkedCar.x,cast.parkedCar.z,()=>carDraw(cast.parkedCar)]);
  if(cast.jimny)dps.push([cast.jimny.x,cast.jimny.z,()=>carDraw({...cast.jimny,traffic:true})]);skateScene(dps,cast.skate);bambooScene(dps,{...cast.bamboo,switchOn:cast.bamboo.switchOn&&!cast.wire.cut},cast.bambooHint,goal,cast.guide,cast.wire);
  if(cast.ugbeats&&Math.hypot(cast.ugbeats.x-p.x,cast.ugbeats.z-p.z)<37){
   const a=cast.ugbeats;
   if(!ugbeatsImage){ugbeatsImage=new Image();ugbeatsImage.src=ugbeatsAtlas.href;}
   dps.push([a.x,a.z,()=>{
    const [px,py]=world(a.x,0,a.z),im=ugbeatsImage;
    if(!im.complete||!im.naturalWidth||px<-60||px>w+60||py<-45||py>h+65)return;
    const size=Math.max(26,s*2.49),cell=im.naturalHeight;
    const view=im.naturalWidth>=cell*4?ugbeatsView(Math.atan2(side,back),a.yaw):0;
    ellipse(px,py,s*.52,s*.24,'#263c4860');
    const bob=a.walking?Math.abs(Math.sin(tick*9))*s*.07:0;
    g.drawImage(im,view*cell,0,cell,cell,px-size*.5,py-size*.906-bob,size,size);
    if(!cast.ugbeatsJoined&&Math.hypot(a.x-p.x,a.z-p.z)<12){
     const sy=py-size*.94;g.font='bold 12px StoryHand,sans-serif';g.textAlign='center';
     g.strokeStyle='#fff6df';g.lineWidth=3;g.strokeText(a.name,px,sy);
     g.fillStyle='#233e57';g.fillText(a.name,px,sy);
    }
    if(cast.ugbeatsTest)canvas.dataset.ugbeats='sprite';
   }]);
  }
  if(cast.piro&&Math.hypot(cast.piro.x-p.x,cast.piro.z-p.z)<37){
   const a=cast.piro;
   if(!piroImage){piroImage=new Image();piroImage.src=piroAtlas.href;}
   dps.push([a.x,a.z,()=>{
    const [px,py]=world(a.x,0,a.z),im=piroImage;
    if(!im.complete||!im.naturalWidth||px<-60||px>w+60||py<-40||py>h+65)return;
    const size=Math.max(25,s*2.62);
    const view=(Math.round((Math.atan2(side,back)-a.yaw)/(Math.PI*.5))%4+4)%4;
    const step=a.walking?1+Math.floor(a.walkTime/.6)%2:0;
    ellipse(px,py,s*.52,s*.22,'#303c485e');
    g.drawImage(im,view*192,step*192,192,192,px-size*.5,py-size*.906,size,size);
    if(Math.hypot(a.x-p.x,a.z-p.z)<13){
     g.font='bold 12px StoryHand,sans-serif';g.textAlign='center';
     const sy=py-size*.92;
     g.strokeStyle='#fff3dc';g.lineWidth=3;g.strokeText(PIRO.name,px,sy);
     g.fillStyle='#443753';g.fillText(PIRO.name,px,sy);
    }
    if(cast.piroTest)canvas.dataset.piro='sprite';
   }]);
  }
  if(cast.kawakichi){
   const a=cast.kawakichi;
   if(!kawakichiImage){kawakichiImage=new Image();kawakichiImage.src='characters/kawakichi-walk.webp?v=137';}
   dps.push([a.x,a.z,()=>{
    const [px,py]=world(a.x,0,a.z),im=kawakichiImage;
    if(!im.complete||!im.naturalWidth||px<-60||px>w+60||py<-40||py>h+65)return;
    const size=Math.max(25,s*2.55);
    const view=(Math.round((Math.atan2(side,back)-a.yaw)/(Math.PI*.5))+8)%4;
    ellipse(px,py,s*.63,s*.25,'#33453c60');
    g.drawImage(im,view*192,(a.step??0)*192,192,192,px-size*.5,py-size*.906,size,size);
    if(!cast.kawakichiJoined&&Math.hypot(a.x-p.x,a.z-p.z)<13){
     g.font='bold 12px StoryHand,sans-serif';g.textAlign='center';
     const sy=py-size*.92;
     g.strokeStyle='#fff2d9';g.lineWidth=3;g.strokeText('かわきち',px,sy);
     g.fillStyle='#523d39';g.fillText('かわきち',px,sy);
    }
    if(cast.kawakichiTest){canvas.dataset.kawakichi='sprite';canvas.dataset.kawakichiFrame=String(a.step??0);}
   }]);
  }
  for(const a of cast.residents)if(!a.hidden)dps.push([a.x,a.z,()=>{
   const [x,y]=world(a.x,0,a.z),ax=Math.sin(a.yaw),az=-Math.cos(a.yaw);
   if(a.kind==='visitor'){
    if(x<-18||x>w+18||y<-20||y>h+28)return;
    ellipse(x,y,s*.58,s*.22,'#33453c70');visitor(g,a,x,y,Math.max(22,s*a.size*1.24),Math.atan2(side,back));
   }else drawResident(g,a,x,y,s*1.29,ax*side+az*back,ax*back-az*side);
  }]);
  if(cast.riverFishing){const {x,z}=FISH_SPOT;dps.push([x,z,()=>{
   const [a,b]=world(x-.75,0,z);ellipse(a,b,s*1.33,s*.32,'#564d423a');
   const [v,by]=world(x-1.42,0,z+.57);
   g.strokeStyle='#8c644b';g.lineWidth=Math.max(2,s*.14);g.beginPath();g.moveTo(v,by);g.lineTo(v,by-s*1.25);g.stroke();
   outlined([[v-s*.65,by-s*1.55],[v+s*.65,by-s*1.55],[v+s*.65,by-s*.98],[v-s*.65,by-s*.98]],'#7c9f84',1.3,'#876a4e',s*.11);
   ellipse(v+s*.12,by-s*1.26,s*.27,s*.13,'#ffe4af');
   poly([[v-s*.08,by-s*1.26],[v-s*.34,by-s*1.42],[v-s*.34,by-s*1.10]],'#ffe4af');
   const [r,t]=world(x+.88,0,z+.73);g.beginPath();g.moveTo(r,t);g.quadraticCurveTo(r+s*.31,t-s*1.38,r+s*.60,t-s*2.0);g.stroke();
  }]);
   const chair=(base,seat)=>{const cx=base.x+seat.dx,cz=base.z+seat.dz;dps.push([cx,cz,()=>{
    const p=(u,y,v)=>world(cx+u*Math.cos(seat.yaw)+v*Math.sin(seat.yaw),y,cz-u*Math.sin(seat.yaw)+v*Math.cos(seat.yaw));
    g.strokeStyle='#8d6147';g.lineWidth=Math.max(1,s*.09);g.lineCap='round';
    for(const a of [-.25,.25])for(const b of [-.22,.22]){g.beginPath();g.moveTo(...p(a,0,b));g.lineTo(...p(a,b<0?.88:.43,b));g.stroke();}
    outlined([p(-.34,.45,-.30),p(.34,.45,-.30),p(.34,.45,.30),p(-.34,.45,.30)],'#c69161',1.3,'#845b42',s*.07);
    outlined([p(-.32,.91,-.25),p(.32,.91,-.25),p(.32,.77,-.25),p(-.32,.77,-.25)],'#cea176',1.3,'#845b42',s*.07);
   }]);};
   chair(FISH_SPOT,FISH_CHAIR);GRILL_CHAIRS.forEach(seat=>chair(GRILL_SPOT,seat));
   dps.push([GRILL_SPOT.x,GRILL_SPOT.z,()=>{
   const [gr,gy]=world(GRILL_SPOT.x,.4,GRILL_SPOT.z);outlined([[gr-s*.57,gy-s*.38],[gr+s*.57,gy-s*.38],[gr+s*.57,gy+s*.4],[gr-s*.57,gy+s*.4]],'#ac9682',1.3,'#776356',s*.13);
   ellipse(gr,gy-s*.29,s*.44,s*.14,'#64574f');
  }]);}
  if(cast.somen){const {x,z}=SOMEN_SPOT;dps.push([x,z,()=>{
   const [u,v]=world(x,0,z);ellipse(u,v,s*1.85,s*.68,'#52614448');
   for(const [dz,H] of [[-1.6,1.5],[1.56,.78]])for(const dx of [-.36,.36]){
    const a=world(x+dx,0,z+dz),b=world(x, H,z+dz);
    g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineWidth=Math.max(2,s*.17);g.strokeStyle='#946f51';g.stroke();
   }
   const ends=[world(x,1.62,z-2.25),world(x,.69,z+2.25)];
   const intake=world(x+3.18,1.67,z-2.13),[wx,wy]=world(x+3.33,1.05,z-2.12);
   g.save();g.lineCap='round';
   for(const [color,line] of [['#658957',.29],[cast.somenFlow?'#9fdccb':'#cfbd87',.14]]){
    g.strokeStyle=color;g.lineWidth=Math.max(1.3,s*line);g.beginPath();g.moveTo(...intake);g.lineTo(...ends[0]);g.stroke();
   }
   ellipse(wx,wy,s*.53,s*.73,'#b58a60');
   for(let i=0;i<6;i++){const a=i*Math.PI/3+(cast.somenFlow?t*2.35:0);
    g.strokeStyle='#8f654d';g.lineWidth=Math.max(1.3,s*.10);g.beginPath();g.moveTo(wx,wy);g.lineTo(wx+Math.cos(a)*s*.48,wy+Math.sin(a)*s*.67);g.stroke();
   }
   ellipse(wx,wy,s*.13,s*.15,'#edc48b');g.restore();
   g.save();g.lineCap='round';
   for(const [color,line] of [['#507f52',.53],['#b9cf79',.4],[cast.somenFlow?'#8ad1c3':'#d8ca93',.26]]){g.strokeStyle=color;g.lineWidth=Math.max(2,s*line);g.beginPath();g.moveTo(...ends[0]);g.lineTo(...ends[1]);g.stroke();}
   g.restore();const [a,b]=world(x,.60,z+2.31);ellipse(a,b,s*.40,s*.17,'#c68f6e');ellipse(a,b-s*.09,s*.40,s*.14,'#ffedbd');
  }]);}
  if(cast.sky?.phase&&cast.sky.phase!=='locked'){
   const state=cast.sky,seed=state.phase==='seed',spot=seed?SKY_SEED:SKY_CLIMB,H=spot.height*state.growth;
   dps.push([spot.x,spot.z,()=>{
    const [x,y]=world(spot.x,0,spot.z),[u,v]=world(spot.x,H,spot.z);
    ellipse(x,y,s*.9,s*.41,seed?'#ffe7a17c':'#405f4c90');
    g.save();g.lineCap='round';g.strokeStyle='#456951';g.lineWidth=Math.max(4,s*.58);g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();
    g.strokeStyle=seed?'#c9dd8a':'#88c371';g.lineWidth=Math.max(2.7,s*.43);g.stroke();
    for(let i=1;i*1.26<H;i++){
     const [a,b]=world(spot.x,i*1.26,spot.z),d=(i%2===0?1:-1);
     g.strokeStyle='#4d8059';g.lineWidth=Math.max(1.6,s*.10);g.beginPath();g.moveTo(a-s*.23,b);g.lineTo(a+s*.23,b);g.stroke();
     if(i%2===0||!seed)poly([[a,b],[a+d*s*.75,b-s*.52],[a+d*s*1.02,b-s*.38],[a+d*s*.52,b+s*.02]],'#98ce7c');
    }
    if(seed&&H>spot.height*.8){
     const [a,b]=world(spot.x,1.75,spot.z);g.shadowBlur=19;g.shadowColor='#ffe895';ellipse(a,b,s*.58,s*.71,'#fff0abaf');g.shadowBlur=0;
     ellipse(a,b-s*.26,s*.20,s*.22,'#fff8d5');
    }else if(!seed){
     for(const dx of [-.65,0,.65])ellipse(u+dx*s,v,Math.max(3,s*.9),Math.max(2.4,s*.35),'#fff5d8d0');
    }
    g.restore();
   }]);
  }
  for(const p of cast.points)dps.push([p.x,p.z,()=>{
   const [x,y]=world(p.x,0,p.z),[u,v]=world(p.x,2.05+.28*Math.sin(t*5),p.z);
   ellipse(x,y,s*1.31,s*.71,'#63eaff46');
   if(p.kind!=='collect')cuboid(p.x,p.z,1.05,.8,.77,0x5598aa);
   g.save();g.shadowBlur=12;g.shadowColor='#84faff';poly([[u,v-10],[u+7,v],[u,v+10],[u-7,v]],'#8bfaff');g.restore();
   const nearby=Math.hypot(p.x-cx,p.z-cz)<12;
   if(nearby){g.font='800 13px StoryHand,sans-serif';g.textAlign='center';g.textBaseline='middle';const ww=g.measureText(p.name).width+10;g.beginPath();g.roundRect(u-ww/2,v-27,ww,18,5);g.fillStyle='#f8ecd1';g.fill();g.lineWidth=1;g.strokeStyle='#766052';g.stroke();g.fillStyle='#3d5960';g.fillText(p.name,u,v-18);}
  }]);
  if(!driving)for(const [id,who] of cast.actors)if(id<2)dps.push([who.x,who.z,()=>{
   const riding=cast.skate.active&&who===player;
   const stance=riding?skateStance(cast.skate.board):null;
   const deck=stance?deckPoint(stance):null;
   const [x,y]=deck?world(deck.x,deck.y,deck.z):world(who.x,who.lift||0,who.z),walk=who.walking?Math.sin(t*14)*2.2:0,jump=!riding&&cast.happy?Math.abs(Math.sin(t*7))*5:0,k=(riding?Math.max(25,s*3.8):Math.max(31,s*5.1))*OUTSIDE_SIBLING_SCALE,im=riding?skateSprites[id]:sprites[id];
   ellipse(x,y,s*.90*OUTSIDE_SIBLING_SCALE,s*.38*OUTSIDE_SIBLING_SCALE,'#273b3eb0');
   if(im.complete&&im.naturalWidth){
    const i=viewIndex((riding?Math.PI-stance.yaw:heading(who))+orbitAngle);
    if(riding){
     const a=deckPoint(stance,-.42),b=deckPoint(stance,.42),v=world(a.x,a.y,a.z),q=world(b.x,b.y,b.z);
     // Tilt only for the vertical change due to the board; normal screen perspective remains baked.
     const uphill=Math.atan2(v[1]-q[1],Math.max(1,Math.abs(v[0]-q[0])));
     const turn=Math.sign(q[0]-v[0])*Math.min(.28,Math.abs(stance.pitch)*Math.abs(Math.cos(uphill)));
     g.save();g.translate(x,y);g.rotate(-turn*Math.sign(stance.pitch));g.drawImage(im,i*176,0,176,214,-k*.4112,-k*.922,k*.8224,k);g.restore();
    }else g.drawImage(im,i*176,214*(walk<-.65?1:walk>.65?2:0),176,214,x-k*.4112,y-k*.931-Math.abs(walk)-jump,k*.8224,k);
   }
   else{const a=s*OUTSIDE_SIBLING_SCALE;ellipse(x,y-a*1.1,a*.61,a*.70,id===0?'#e44741':'#159ee7');ellipse(x,y-a*2.15,a*.64,a*.55,'#ffdb31');}
   if(siblingKiss(cast.kiss,id)){
    const i=viewIndex((riding?Math.PI-stance.yaw:heading(who))+orbitAngle),d=i===7?-1:i;
    if(Math.abs(d)<=1)for(const j of [-1,1])canvasHeart(g,x+k*(d*.15+j*.069),y-k*.398-Math.abs(walk)-jump,k*.042);
    for(let j=0;j<3;j++){
     const a=heartMotion(t+id*.24,j,cast.wire.calm);
     canvasHeart(g,x+a.x*k*.34,y-k*(1+a.y*.38)-Math.abs(walk)-jump,Math.max(5,k*.074),a.alpha);
    }
   }
   if(who===player){g.fillStyle='#fff5bf';g.beginPath();g.moveTo(x-4,y-k-4-jump);g.lineTo(x+4,y-k-4-jump);g.lineTo(x,y-k+2-jump);g.fill();}
  }]);
  for(const track of TRANSMISSION)for(let j=1;j<track.length;j++){
   const a=track[j-1],b=track[j];
   dps.push([(a[0]+b[0])/2,(a[2]+b[2])/2,()=>{g.beginPath();g.moveTo(...world(...a));g.lineTo(...world(...b));g.strokeStyle='#56696c98';g.lineWidth=Math.max(.72,s*.074);g.stroke();}]);
  }
  dps.sort((a,b)=>depth(a[0],a[1])-depth(b[0],b[1]));
  for(const [x,z,draw] of dps){const xy=world(x,0,z);if(xy[0]>-s*25&&xy[0]<w+s*25&&xy[1]>-s*25&&xy[1]<h+s*25)draw();}
  const wx=cast.weather;g.fillStyle='rgba(24,27,45,'+((wx.cloud*.20+wx.night*.52)*(orchardShot?.41:cast.cheers?.68:1))+')';g.fillRect(0,0,w,h);
  // Soft paper glazes lift the nearby paint under each glowing bulb.
  for(const [id,actor] of cast.actors){
   const level=id<2?bambooLampLevel(actor,cast.bamboo,wx,driving,cast.skate.active):0;
   if(!level)continue;
   const [x,y]=world(actor.x,actor.lift||0,actor.z),k=Math.max(31,s*5.1)*OUTSIDE_SIBLING_SCALE;
   const head=y-k*.82-(actor.walking?Math.abs(Math.sin(t*14))*2.2:0);
   if(x<-75||x>w+75||head<-75||head>h+75)continue;
   g.save();g.globalCompositeOperation='screen';
   for(const [cy,r,strength] of [[y-k*.29,s*4.3,.32],[head,s*1.45,.67]]){
    const light=g.createRadialGradient(x,cy,0,x,cy,Math.max(8,r));
    light.addColorStop(0,'rgba(255,219,133,'+(level*strength)+')');
    light.addColorStop(.5,'rgba(255,204,116,'+(level*strength*.31)+')');
    light.addColorStop(1,'rgba(255,204,116,0)');
    g.fillStyle=light;g.fillRect(x-r,cy-r,r*2,r*2);
   }
   g.restore();
  }
  for(const [i,c] of (cast.pathCoins??[]).entries()){
   if(Math.hypot(c.x-cx,c.z-cz)>37)continue;
   const [x,y]=world(c.x,.93+(cast.wire.calm?0:.15*Math.sin(t*3.6+i)),c.z);
   const r=Math.max(4.1,s*.37),n=cast.wire.calm?1:.58+.42*Math.abs(Math.cos(t*2.3+i));
   ellipse(x,y,r*1.58,r*1.58,'#ffd48542');ellipse(x,y,r*n,r,'#ffd176');
   g.strokeStyle='#9b5d35';g.lineWidth=1.4;g.stroke();
   if(n>.62){g.beginPath();g.moveTo(x,y+r*.38);g.lineTo(x,y-r*.34);g.lineTo(x+r*.19,y-r*.42);g.lineWidth=1.1;g.stroke();}
  }
  // Keep the bulb marker legible against the dark paint and above nearby actors.
  if(cast.guide?.porch){
   const [u,v]=world(cast.guide.x,cast.guide.y,cast.guide.z),r=14;
   outlined([[u-r*.34,v-r],[u+r*.34,v-r],[u+r*.34,v],[u+r*.81,v],[u,v+r*.77],[u-r*.81,v],[u-r*.34,v]],'#ffd473',2,'#694328');
  }
  if(wx.flash>0&&cast.grid==='second-out'){g.fillStyle='rgba(231,236,255,'+(wx.flash*.32)+')';g.fillRect(0,0,w,h);}
 }
 return {render,setPower(i,on,part=0,cleared=on){if(part){partials.set(i,part);return;}partials.delete(i);if(on)powered.add(i);else powered.delete(i);if(cleared)done.add(i);else done.delete(i);}};
}
