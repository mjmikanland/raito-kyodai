from pathlib import Path
from PIL import Image
import sys
p=Path(__file__).resolve().parent/'dist'/'characters'
for n in sys.argv[1:] or ['light','left']:
    a=Image.new('RGBA',(176*8,214*3))
    for i,mode in enumerate(['','-walk-1','-walk1']):
        for k in range(8):
            with Image.open(p.parent.parent/'.character-views'/f'{n}{mode}-{k}.png') as sprite:
                a.paste(sprite,(176*k,214*i))
    a.save(p/f'{n}-views.webp',format='webp',quality=90,method=6,exact=True)
    # A separate lightweight atlas avoids loading more poses with the walking sprites.
    skate=Image.new('RGBA',(176*8,214))
    for k in range(8):
        with Image.open(p.parent.parent/'.character-views'/f'{n}-skate-{k}.png') as sprite:
            skate.paste(sprite,(176*k,0))
    skate.save(p/f'{n}-skate.webp',format='webp',quality=90,method=6,exact=True)
