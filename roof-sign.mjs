// Keep the lettering clear of the rounded rim, even with wider fallback fonts.
export const SIGN_HEIGHT=96;
export const SIGN_PAD=23;
export const signTextureWidth=(measured)=>Math.max(178,Math.min(640,Math.ceil(measured+2*SIGN_PAD)));
export function visibleSignBox({x,y,width,height,w,h}){
 if(w<=0||h<=0||x<0||x>w||y<0||y>h)return null;
 const portrait=w<h,needsSideClearance=portrait&&y<h*.36;
 const margin=7,maxRight=needsSideClearance?w*.70:w-margin,maxLeft=margin;
 const k=Math.min(1,(portrait?w*.56:300)/width,(h*.11)/height);
 const a=width*k,b=height*k;
 return {x:Math.max(maxLeft+a/2,Math.min(maxRight-a/2,x)),y:Math.max(margin+b/2,Math.min(h-margin-b/2,y)),width:a,height:b,k};
}
