import {mikanEye,mikanHeart} from './mikan-face.mjs';
import {MIKAN as P} from './mikan-proportions.mjs';
const ink='#49343b',cream='#fff0d5';
export function drawResident(g,a,x,y,scale,front,side,{shadow=true}={}){
 const size=scale*a.size;
 g.save();g.translate(x,y);
 if(shadow)oval(0,0,size*(a.kind==='mikan'?.67:.41),size*.23,'#4943393f',0);
 g.translate(0,-a.hop*scale);g.scale(size,size);g.lineCap='round';g.lineJoin='round';
 if(a.kind==='frog'){frog('#'+a.color.toString(16).padStart(6,'0'),front,side);g.restore();return;}
 const v=a.walking===false?0:Math.sin(a.phase)*.14;
 const hx=a.ride?.287:P.hipX;
 for(const q of [-1,1]){
  oval(q*(hx+.022),-.346+v*q,.044,.126,'#f38a49');
  oval(q*(hx+.028),-.183+v*q,.083,.121,'#ff3b3b');
  oval(q*(hx+.043),-.098+v*q,.126,.071,'#ff3b3b');
  line([[q*(hx+.051),-.120+v*q],[q*(hx+.094),-.116+v*q]],cream,.021);
 }
 for(const q of [-1,1]){oval(q*.347,-.746,.106,.068,'#f38a49',.012,q*.62);oval(q*.427,-.659,.071,.075,'#f38a49',.013,q*.20);}
 owl(0,-P.bodyY,P.bodyX,P.bodyH,'#f78d4b','#ec783d');
 owl(0,-P.headY,P.headX,P.headH,'#ffa352','#ed793c',.036);
 if(front>-.26){
  g.save();g.translate(side*.215,-P.faceRaise);g.scale(Math.max(.48,.85+front*.15),1);
  for(const s of [-1,1]){
   if(a.kiss)stamp(mikanHeart(s*.353,1.61,.138),'#ed4d7b');
   else{stamp(mikanEye(s),'#222222');stamp(mikanHeart(s*.353-.009,1.584,.041),'#fff');}
   stamp(mikanHeart(s*.590,1.443,.076),ink);
   stamp(mikanHeart(s*.590,1.445,.062),'#ff9ed5');
  }
  g.beginPath();g.moveTo(-.122,-1.405);g.quadraticCurveTo(.02,-1.27,.128,-1.414);g.strokeStyle=ink;g.lineWidth=.027;g.stroke();g.restore();
 }
 g.save();g.translate(0,-P.crownRaise);
 g.beginPath();g.moveTo(.48,-2.09);g.quadraticCurveTo(.63,-2.02,.76,-1.89);g.strokeStyle=cream;g.lineWidth=.046;g.stroke();
 oval(0,-2.27,.143,.05,'#78a85b');line([[0,-2.22],[.018,-2.51]],'#5a9553',.064);
 g.beginPath();g.moveTo(.023,-2.40);g.quadraticCurveTo(.72,-2.94,1.14,-2.53);g.quadraticCurveTo(.94,-2.59,.76,-2.41);g.quadraticCurveTo(.48,-2.24,.023,-2.40);
 g.fillStyle='#77b05a';g.fill();g.strokeStyle=ink;g.lineWidth=.02;g.stroke();
 line([[.49,-2.65],[.65,-2.67],[.75,-2.64]],cream,.025);
 g.save();g.translate(-.45,-1.99);g.scale(.42,.42);frog('#'+(a.riderColor??0xfa9141).toString(16).padStart(6,'0'),front,side);g.restore();
 g.restore();g.restore();
 function stamp(pts,c){g.beginPath();pts.forEach(([u,v],i)=>i?g.lineTo(u,-v):g.moveTo(u,-v));g.closePath();g.fillStyle=c;g.fill();}
 function line(pts,c,width){g.beginPath();pts.forEach(([u,v],i)=>i?g.lineTo(u,v):g.moveTo(u,v));g.strokeStyle=c;g.lineWidth=width;g.stroke();}
 function oval(u,v,w,h,c,stroke=.019,angle=0){g.beginPath();g.ellipse(u,v,w,h,angle,0,Math.PI*2);g.fillStyle=c;g.fill();if(stroke){g.strokeStyle=ink;g.lineWidth=stroke;g.stroke();}}
 function owl(u,v,w,h,light,dark,edge=.024){const wash=g.createLinearGradient(u-w*.4,v-h,u+w*.6,v+h);wash.addColorStop(0,light);wash.addColorStop(1,dark);oval(u,v,w,h,wash,edge);}
 function frog(c,f,dir){
  for(const s of [-1,1]){oval(s*.288,-.12,.16,.079,c,.021,-s*.31);oval(s*.45,-.51,.119,.057,c,.019,s*.19);}
  for(const s of [-1,1])oval(s*.33,-.92,.16,.15,c,.024);
  oval(0,-.55,.48,.45,c,.027);
  if(f>-.32){
   g.save();g.translate(dir*.11,0);g.scale(Math.max(.60,.92+f*.08),1);
   for(const s of [-1,1]){oval(s*.33,-.929,.115,.107,ink,0);oval(s*.33-.026,-.964,.030,.029,cream,0);oval(s*.33+.020,-.934,.020,.018,cream,0);}
   g.beginPath();g.moveTo(-.195,-.65);g.bezierCurveTo(-.085,-.535,-.019,-.689,.038,-.612);g.bezierCurveTo(.107,-.52,.161,-.56,.206,-.655);
   g.strokeStyle=ink;g.lineWidth=.027;g.stroke();g.restore();
  }
 }
}
