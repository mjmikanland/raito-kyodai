// Rebuild source polygons for the mobile/Canvas atlas (stdout -> bake-neighbors.py).
import {buildFamilyModel,familyPose} from './dist/visitor-family.mjs';
const s=(n)=>Math.sin(n),c=(n)=>Math.cos(n);
const source=[false,true].map((child,index)=>{
 const parts=buildFamilyModel(child),basis=child?1.32:1.87;
 return Array.from({length:8},(_,angle)=>Array.from({length:6},(_,step)=>{
  const a=angle*Math.PI/4,phase=step===0?0:step*Math.PI*2/5,
  faces=parts.flatMap(part=>{
   const {pitch,bob}=familyPose(part,{phase},index);
   return part.faces.map(face=>{
    const p=face.p.map(([x,y,z])=>{
     const X=x+part.x,Y=y*c(pitch)-z*s(pitch)+part.y+bob,Z=y*s(pitch)+z*c(pitch)+part.z;
     const q=X*s(a)+Z*c(a),kx=X*c(a)-Z*s(a);
     return [64+kx*121/basis,144-(Y-q*.24)*121/basis,q+Y*.24];
    });
    return {xy:p.map(([x,y])=>[x,y]),dist:p.reduce((sum,v)=>sum+v[2],0)/p.length,color:face.c};
   });
  });
  return faces.sort((a,b)=>a.dist-b.dist);
 }));
});
console.log(JSON.stringify(source));
