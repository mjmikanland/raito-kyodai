# Usage: blender -b -P bake-purupuru.py -- /path/to/mikyan.glb /tmp/purupuru.png
# Match the lighting of the original editable guide. Runtime uses a light WebP.
import bpy, sys
from mathutils import Vector
from pathlib import Path
p=Path(sys.argv[-2]); out=sys.argv[-1]
s=bpy.context.scene
for o in list(s.objects): bpy.data.objects.remove(o,do_unlink=True)
s.world.color=(.35,.35,.35)
def area(name,loc,power,size,color):
 bpy.ops.object.light_add(type='AREA',location=loc)
 o=bpy.context.object;o.name=name;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=color
 o.rotation_euler=(Vector((0,0,1.8))-o.location).to_track_quat('-Z','Y').to_euler()
area('Large softbox',(-3,-4,6),650,4,(1,.88,.73))
area('Cool laboratory rim',(3,1,5),850,3,(.65,.86,1))
area('Face fill',(0,-4,2.8),200,3,(1,1,1))
bpy.ops.object.camera_add();s.camera=bpy.context.object
bpy.ops.import_scene.gltf(filepath=str(p))
s.render.engine='CYCLES'; s.cycles.samples=128;s.cycles.use_denoising=False
s.render.resolution_x=240; s.render.resolution_y=240; s.render.resolution_percentage=100
s.render.film_transparent=True;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
cam=s.camera; cam.data.ortho_scale=3.58
cam.location=(3.6,-7,3.45);cam.rotation_euler=(Vector((0,0,1.78))-cam.location).to_track_quat('-Z','Y').to_euler()
s.render.filepath=out;bpy.ops.render.render(write_still=True)
