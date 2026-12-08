import json, sys
from PIL import Image, ImageDraw
for name, rows in zip(('kurari','ai'),json.load(sys.stdin)):
    sheet=Image.new('RGBA',(128*6,156*8))
    for row, cells in enumerate(rows):
        for col, polygons in enumerate(cells):
            frame=Image.new('RGBA',(256,312))
            draw=ImageDraw.Draw(frame)
            for f in polygons:
                draw.polygon([(round(x*2),round(y*2)) for x,y in f['xy']],fill=f['color'])
            sheet.paste(frame.resize((128,156),Image.Resampling.LANCZOS),(128*col,156*row))
    sheet.save('dist/characters/visitors/'+name+'.webp',quality=88,method=5)
