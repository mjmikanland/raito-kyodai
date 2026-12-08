from pathlib import Path
from PIL import Image
work=Path(__file__).resolve().parent
root=work/'dist'/'characters'/'visitors'
for n in ['kurari','ai','maisy']:
 atlas=Image.new('RGBA',(128*8,156*3))
 for j in range(3):
  for k in range(8):
   with Image.open(work/'.character-views'/f'{n}-{j}-{k}.png') as f:
    b=f.getbbox()
    assert b and b[0]>0 and b[1]>0 and b[2]<128 and b[3]<=156,(n,j,k,b)
    atlas.paste(f,(k*128,j*156))
 atlas.save(root/(n+'.webp'),quality=88,method=5,exact=True)
