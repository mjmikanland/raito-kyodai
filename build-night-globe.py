"""Reproject NASA Black Marble 2016 JPEG as a Japan-centered storybook globe."""
import sys
import numpy as np
from PIL import Image,ImageFilter
src=np.array(Image.open(sys.argv[1]).convert('RGB'),dtype=np.float32)/255
n=1024
y,x=np.mgrid[:n,:n].astype(np.float32)
u=(x-510)/405
v=(508-y)/405
r=np.sqrt(u*u+v*v)
z=np.sqrt(np.maximum(0,1-r*r))
lat0,lon0=np.radians([27,143])
lat=np.arcsin(np.clip(z*np.sin(lat0)+v*np.cos(lat0),-1,1))
lon=lon0+np.arctan2(u,z*np.cos(lat0)-v*np.sin(lat0))
H,W=src.shape[:2]; U=((np.degrees(lon)+180)%360)/360*(W-1); V=(90-np.degrees(lat))/180*(H-1)
i,j=U.astype('int32'),V.astype('int32')
du,dv=(U-i)[...,None],(V-j)[...,None]
tex=(src[j,i]*(1-du)+src[j,np.minimum(i+1,W-1)]*du)*(1-dv)+(src[np.minimum(j+1,H-1),i]*(1-du)+src[np.minimum(j+1,H-1),np.minimum(i+1,W-1)]*du)*dv
light=np.clip(.57*u+.20*v+.81*z,0,1)[...,None]
rgb=(tex**.78*np.array([.88,.98,1.08]))*(.53+.47*light)+np.array([.018,.035,.076])*z[...,None]
city=np.maximum(0,tex[:,:,0]-tex[:,:,2]*.75)
rgb+=city[...,None]*np.array([.21,.093,.015])
rim=np.exp(-np.abs(r-.997)*94)*(.25+.75*np.clip(.6+.62*u+.35*v,0,1))
atm=np.exp(-np.maximum(0,r-1)*42)*np.clip((r-.96)*22,0,1)*(.26+.58*np.clip(.57+.65*u+.31*v,0,1))
rgb+=rim[...,None]*np.array([.11,.42,.59])*(r<=1.002)[...,None]
rng=np.random.default_rng(951)
bg=np.zeros((n,n,3),np.float32)+[.013,.024,.053]
bg+=np.exp(-((x-480)/540)**2-((y-520)/500)**2)[...,None]*[.026,.045,.075]
for k in range(540):
 a,b=rng.integers(0,n,2); s=rng.uniform(.05,.38)
 bg[a,b]+=[s*.75,s*.84,s]
 if s>.34 and 0<a<n-1 and 0<b<n-1:
  bg[a-1:a+2,b]+=.12;bg[a,b-1:b+2]+=.12
alpha=np.clip((1-r)*405+.5,0,1)[...,None]
out=rgb*alpha+bg*(1-alpha)+atm[...,None]*[.026,.12,.24]*(r>1)[...,None]
Image.fromarray((np.clip(out,0,1)*255).astype('uint8')).save(sys.argv[2],quality=89,method=6)
