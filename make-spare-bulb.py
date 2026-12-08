"""Build the illustrated lab pickup and its matching lightweight glTF model."""
from pathlib import Path
import bpy as b
from mathutils import Vector
from math import pi
out=Path(__file__).resolve().parent/'dist'/'props'
out.mkdir(exist_ok=True)
b.ops.wm.read_factory_settings(use_empty=True)
def material(name, color, metal=0):
    m=b.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True
    bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*color,1)
    bs.inputs['Metallic'].default_value=metal;bs.inputs['Roughness'].default_value=.46
    return m
gold=material('Honey-colored screw',(.62,.32,.095),.35)
glass=material('Warm frosted glass',(.96,.72,.29))
ring=material('Screw thread',(.79,.53,.21),.28)
shine=material('Painted reflection',(1,.93,.68))
dark=material('Contact base',(.24,.125,.07),.2)
def finish(name,m):
    o=b.context.object;o.name=name;o.data.materials.append(m)
    for p in o.data.polygons:p.use_smooth=True
    return o
def sphere(name,xyz,scale,m):
    b.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,location=xyz)
    o=finish(name,m);o.scale=scale;return o
def cone(name,z,r1,r2,h,m):
    b.ops.mesh.primitive_cone_add(vertices=24,radius1=r1,radius2=r2,depth=h,location=(0,0,z));return finish(name,m)
sphere('Frosted globe',(0,0,1.26),(.54,.54,.59),glass)
cone('Glass neck',.87,.26,.40,.40,glass)
cone('Metal screw',.53,.238,.264,.33,gold)
for i in range(4):
    b.ops.mesh.primitive_torus_add(major_segments=24,minor_segments=6,location=(0,0,.405+i*.077),major_radius=.245+i*.006,minor_radius=.028)
    finish('Rounded thread',ring)
cone('Insulated heel',.32,.15,.225,.115,dark)
sphere('Brass terminal',(0,0,.245),(.105,.105,.047),gold)
p=sphere('Soft reflection',(.298,-.365,1.54),(.095,.025,.185),shine);p.rotation_euler.z=.67
b.ops.export_scene.gltf(filepath=str(out/'spare-bulb.glb'),export_format='GLB')
b.ops.object.camera_add(location=(3.1,-5.1,3.0));cam=b.context.object
cam.rotation_euler=(Vector((0,0,1.02))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.type='ORTHO';cam.data.ortho_scale=2.07
s=b.context.scene;s.camera=cam;s.render.engine='BLENDER_WORKBENCH'
sh=s.display.shading;sh.light='STUDIO';sh.color_type='MATERIAL';sh.show_shadows=True;sh.show_cavity=True;sh.cavity_type='BOTH'
s.render.resolution_x=240;s.render.resolution_y=240;s.render.resolution_percentage=100
s.render.film_transparent=True;s.render.image_settings.color_mode='RGBA'
s.render.filepath=str(out/'spare-bulb.png');b.ops.render.render(write_still=True)
