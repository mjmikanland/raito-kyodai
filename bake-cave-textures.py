import numpy as np
from PIL import Image
from pathlib import Path
N=256
rng=np.random.default_rng(861)
y,x=np.mgrid[:N,:N]
def grain():
 n=np.zeros((N,N))
 for f,a in [(4,.34),(8,.28),(16,.19),(32,.13),(64,.10),(128,.055),(256,.036)]:
  q=rng.normal(128,31,(f,f)).clip(0,255).astype('uint8')
  n+=a*(np.asarray(Image.fromarray(q).resize((N,N),Image.Resampling.BICUBIC),dtype=float)-128)
 return n
for name in ('vault-wall','vault-floor','lab-wall','lab-floor'):
 n=grain();relief=n.copy();floor='floor' in name;blue=name.startswith('lab')
 stripe=np.sin((x*.51+y)*.095+n*.20)+.56*np.sin((x*.23-y)*.17+n*.36)
 pits=(rng.random((N,N))<(.015 if floor else .046))*rng.uniform(-26,-6,(N,N))
 n+=stripe*(2 if floor else 6)+pits
 if floor:
  lip=np.minimum.reduce([x,y,N-1-x,N-1-y]);n+=np.clip((6-lip)*2.3,0,14)*(y<N/2)-np.clip((7-lip)*1.3,0,9)*(y>N/2)
 else:
  n+=np.abs(np.sin(y*.032+x*.011+stripe*.20))*7-4
  relief+=stripe*8
 dx=np.roll(relief,1,axis=1)-relief;dy=np.roll(relief,1,axis=0)-relief
 n+=.19*dx+.27*dy
 base=[110,116,133] if blue else [111,108,126]
 if floor:base=[95,115,127] if blue else [106,98,119]
 arr=np.clip(np.array(base)[None,None,:]+n[...,None]*np.array([1.27,1.32,1.42]),0,255).astype('uint8')
 Image.fromarray(arr).save(Path('dist/props/underground')/(name+'.webp'),quality=83,method=6)
