# Render the existing GLBs, preserving the model and providing transparent offline sprites.
import bpy, math, sys
from mathutils import Vector
from pathlib import Path
root=Path(bpy.path.abspath(sys.argv[-1]))
for tag in ('ayu','yamame','grill'):
 bpy.ops.wm.read_factory_settings(use_empty=True)
 bpy.ops.import_scene.gltf(filepath=str(root/(tag+'.glb')))
 ms=[o for o in bpy.context.scene.objects if o.type=='MESH']
 b=[o.matrix_world@Vector(c) for o in ms for c in o.bound_box]
 lo=Vector(tuple(min(v[i] for v in b) for i in range(3))); hi=Vector(tuple(max(v[i] for v in b) for i in range(3)))
 ctr=(lo+hi)/2; span=hi-lo; extent=max(span); print(tag, tuple(span),flush=True)
 if tag=='grill': off=Vector((1.48,-2.5,1.85))
 else: off=Vector((.08,-2.8,.33)) if span.x>=span.y else Vector((2.8,.08,.33))
 bpy.ops.object.camera_add(location=ctr+off.normalized()*extent*3)
 cam=bpy.context.object;cam.rotation_euler=(ctr-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=extent*1.25
 cam.data.clip_start=.001;cam.data.clip_end=extent*30+10
 scene=bpy.context.scene;scene.camera=cam
 for pos,power,size in [((1,-1.9,3.8),1000,2.4),((-1.45,1.2,1.7),700,3)]:
  bpy.ops.object.light_add(type='AREA',location=ctr+Vector(pos)*extent)
  lamp=bpy.context.object;lamp.rotation_euler=(ctr-lamp.location).to_track_quat('-Z','Y').to_euler();lamp.data.energy=power*extent*extent;lamp.data.shape='DISK';lamp.data.size=size*extent
 scene.world=bpy.data.worlds.new('Cloudy day');scene.world.use_nodes=True;scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.43,.46,.52,1)
 scene.render.engine='CYCLES';scene.cycles.samples=24;scene.cycles.use_denoising=False
 scene.render.film_transparent=True;scene.render.resolution_percentage=100;scene.render.resolution_x=512;scene.render.resolution_y=320 if tag=='grill' else 272
 scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGBA';scene.render.filepath='/tmp/river-patrol-'+tag+'.png'
 bpy.ops.render.render(write_still=True)
