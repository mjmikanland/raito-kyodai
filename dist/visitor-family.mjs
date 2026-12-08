// Original Shirakawa City Drive family meshes: Kurari and Ai.
const TAU=2*Math.PI;
const palette=(color,n)=>'#'+[16,8,0].map(s=>Math.round((parseInt(color.slice(1),16)>>s&255)*n).toString(16).padStart(2,'0')).join('');
export function buildFamilyModel(child){
 const parts=[];
 function part(x=0,y=0,z=0){const p={x,y,z,faces:[],axis:null,sign:0};parts.push(p);return p;}
 const body=part(),skin='#c39b77',ink='#322932',hair='#2d2226',dark='#2d3041',dress='#303340',blue='#4399df';
 function face(g,p,c){g.faces.push({p,c});}
 function box(g,x,y,z,w,h,d,c){
  const X=x+w/2,Y=y+h/2,Z=z+d/2,a=x-w/2,b=y-h/2,l=z-d/2;
  const p=[[a,b,l],[X,b,l],[X,Y,l],[a,Y,l],[a,b,Z],[X,b,Z],[X,Y,Z],[a,Y,Z]];
  [[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[3,7,6,2],[0,1,5,4]].forEach((r,i)=>face(g,r.map(k=>p[k]),palette(c,[.77,.98,.78,.9,1,.67][i])));
 }
 function loft(g,c,x,z,rows,n=10,slope=0){
  const p=rows.map(([y,rx,rz])=>Array.from({length:n},(_,i)=>{const t=i*TAU/n;return [x+rx*Math.sin(t),y,z+rz*Math.cos(t)+slope*(y-rows[0][0])]}));
  for(let j=1;j<p.length;j++)for(let i=0;i<n;i++){
   const k=(i+1)%n;face(g,[p[j-1][i],p[j-1][k],p[j][k],p[j][i]],palette(c,.78+.22*(.48+.52*Math.cos((i+.3)*TAU/n-.55))));
  }
  face(g,p[0].slice().reverse(),palette(c,.72));face(g,p.at(-1),c);
 }
 function ell(g,x,y,z,w,h,d,c,n=8){loft(g,c,x,z,[[y-h*.5,w*.07,d*.08],[y-h*.29,w*.41,d*.41],[y,w*.5,d*.5],[y+h*.35,w*.35,d*.36],[y+h*.50,w*.06,d*.07]],n);}
 function rod(g,a,b,w,c){
  const dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz),rx=l?dz/l*w:w,rz=l?-dx/l*w:0;
  const p=[[a[0]+rx,a[1],a[2]+rz],[b[0]+rx,b[1],b[2]+rz],[b[0]-rx,b[1],b[2]-rz],[a[0]-rx,a[1],a[2]-rz]];
  face(g,p,c);face(g,p.map(v=>[v[0],v[1]-.017,v[2]]),palette(c,.79));
  face(g,[p[0],p[1],[p[1][0],p[1][1]-.017,p[1][2]],[p[0][0],p[0][1]-.017,p[0][2]]],palette(c,.81));
 }
 function cloud(y,z,offset,big){
  const q=big?1:.72,col='#f1f7ff',k=Math.sign(z);
  const p=[[-.075,-.011],[-.085,.012],[-.05,.024],[-.035,.049],[.007,.052],[.032,.029],[.066,.023],[.075,.006],[.055,-.018],[-.055,-.021]];
  const a=[offset,y,z+k*.004];
  p.forEach(([x,u],i)=>{const [xx,uu]=p[(i+1)%p.length];face(body,[a,[offset+x*q,y+u*q,z],[offset+xx*q,y+uu*q,z]],col);});
 }
 if(child){
  loft(body,blue,0,0,[[.52,.125,.082],[.71,.125,.086],[.84,.149,.086],[.91,.084,.063]]);
  for(const z of [-.081,.082]){cloud(.76,z,-.051,true);cloud(.633,z,.050,false);}
  loft(body,'#344d65',0,0,[[.44,.103,.068],[.55,.133,.085],[.59,.131,.084]],8);
 }else{
  loft(body,dress,0,0,[[.35,.258,.158],[.46,.246,.15],[.68,.199,.12],[.94,.139,.10],[1.12,.127,.089],[1.35,.177,.112],[1.43,.092,.081]],12);
  // Little five-petal shapes sit on the two faceted front/back panels.
  for(let k=0;k<21;k++){
   const y=.42+(k%8)*.106,i=(k*5)%12,t=(i+.48)*TAU/12,rx=y<.94?.259-(y-.35)*.198:.149,rz=y<.94?.159-(y-.35)*.104:.102;
   const x=rx*.973*Math.sin(t),z=rz*.973*Math.cos(t),c=['#df9c8f','#ffd19d','#edd0ca','#a9ba9d'][k%4],w=.014+(k%3)*.004;
   for(let j=0;j<4;j++){
    const a=j*TAU/4;const xx=x+Math.cos(a)*w*.69*Math.cos(t),yy=y+Math.sin(a)*w*.69,zz=z-Math.cos(a)*w*.69*Math.sin(t);
    face(body,[[xx-w*.58*Math.cos(t),yy,zz+w*.58*Math.sin(t)],[xx,yy+w*.68,zz],[xx+w*.58*Math.cos(t),yy,zz-w*.58*Math.sin(t)],[xx,yy-w*.68,zz]],c);
   }
  }
  box(body,0,1.035,0,.269,.041,.197,'#4f4a4d');
 }
 const hy=child?1.055:1.59,r=child?.137:.146;
 ell(body,0,hy-.159,0,.119,.19,.102,skin);
 ell(body,0,hy,0,r*2,.30,r*1.82,skin,10);
 ell(body,0,hy+.083,-.015,r*2.07,.21,r*1.92,hair,10);
 const b=child?1.11:1.62;
 for(const k of [-1,1]){
  ell(body,k*(r*.88),hy-.023,0,.052,.070,.048,skin,6);
  ell(body,k*.054,hy+.005,r*.831,.037,.034,.016,'#eee5d6',6);
  ell(body,k*.054,hy+.004,r*.886,.023,.026,.013,ink,6);
 }
 box(body,0,hy-.065,r*.88,.042,.012,.010,'#824c49');
 if(child){
  loft(body,'#493137',0,-.145,[[.572,.060,.024],[.625,.100,.039],[.78,.111,.054],[.92,.124,.065],[1.07,.128,.071],[1.15,.098,.052]],10,.03);
  for(const k of [-1,1])loft(body,k>0?'#553d40':'#3e2a30',k*.086,-.150,[[.546,.022,.023],[.61,.035,.031],[.77,.039,.034],[.92,.048,.035],[1.067,.045,.043]],8,.024);
  loft(body,'#604247',.001,-.192,[[.601,.018,.012],[.72,.022,.016],[.92,.024,.017],[1.067,.021,.012]],6,.02);
  loft(body,'#f7f5dd',0,-.012,[[hy+.075,.145,.134],[hy+.117,.146,.133],[hy+.167,.122,.114],[hy+.191,.055,.063]],10);
  box(body,0,hy+.097,-.157,.15,.025,.14,'#e2e5d3');
  box(body,0,hy+.087,.114,.064,.039,.019,'#b4c9ce');
 }else{
  ell(body,0,hy-.05,-.087,.287,.36,.17,hair,10);
  loft(body,hair,0,-.093,[[1.24,.10,.071],[1.31,.135,.080],[1.49,.147,.086],[1.63,.128,.079]],10);
  for(const k of [-1,1]){
   ell(body,k*.082,b+.056,-.177,.110,.083,.036,'#e7ddb6',8);
   box(body,k*.046,b-.002,-.184,.037,.083,.028,'#ccc29f');
  }
  ell(body,0,b+.053,-.198,.059,.052,.035,'#f6ebca',8);
 }
 const lengthLeg=child?.43:.86,hip=child?.49:.94;
 for(const k of [-1,1]){
  const g=part(k*(child?.072:.082),hip,0);g.axis='leg';g.sign=k;
  const cloth=child?'#5a788e':skin;
  loft(g,cloth,0,0,[[-lengthLeg+.03,child?.036:.047,child?.036:.043],[-lengthLeg*.53,child?.043:.06,child?.042:.055],[0,child?.06:.071,child?.055:.063]],8);
  box(g,0,-lengthLeg+.004,.049,child?.103:.124,.066,child?.171:.198,child?'#f3f0e1':'#744e43');
  box(g,0,-lengthLeg-.026,.051,child?.107:.127,.022,child?.173:.200,'#392f33');
  const arm=part(k*(child?.137:.163),child?.852:1.343,0);arm.axis='arm';arm.sign=k;
  const armLength=child?.293:.447;
  loft(arm,child?blue:dress,k*.029,0,[[-armLength*.36,.041,.043],[-armLength*.15,.058,.064],[0,.06,.068]],8);
  loft(arm,skin,k*.053,.031,[[-armLength,.035,.034],[-armLength*.70,.036,.040],[-armLength*.36,.039,.041]],8);
  ell(arm,k*.058,-armLength,.045,.074,.084,.076,skin,8);
  if(k<0){
   const h=armLength,L=child?.42:.65,q=k*.058,grip=child?'#efb653':'#9ccd65';
   box(arm,q,-h-.012,.068,.055,.092,.064,grip);
   const root=[q,-h-.042,.093];
   rod(arm,root,[q-.027,-h-L*.57,.214],.011,'#d9e2dd');
   rod(arm,root,[q+.027,-h-L*.57,.232],.011,'#eef4e9');
   rod(arm,[q-.027,-h-L*.57,.214],[q-.038,-h-L*.66,.242],.017,'#9ab7b7');
   rod(arm,[q+.027,-h-L*.57,.232],[q+.039,-h-L*.66,.241],.017,'#bccdcb');
  }
 }
 return parts;
}
export function familyPose(part,person,familyIndex,fx){
 const child=familyIndex===1,s=Math.sin(person.phase||0),c=Math.cos(person.phase||0);
 let pitch=0,roll=0;
 if(part.axis==='leg')pitch=-(child?.44:.27)*s*part.sign;
 if(part.axis==='arm')pitch=(part.sign<0?.095:.26)*s*part.sign;
 if(child&&part.axis==='arm'&&part.sign>0&&fx?.cast>0){
  const k=Math.sin((1-Math.min(1,fx.cast/.65))*Math.PI);pitch-=.85*k;roll+=.54*k;
 }
 return {pitch,roll,bob:(1-Math.abs(c))*(child?.025:.015)};
}
