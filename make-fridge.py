"""Author a compact kitchen refrigerator GLB with a separate left door hinge.
The two small fallback views are rendered from the exact exported kitchen model.
"""
import bpy
from math import pi
from mathutils import Vector
from pathlib import Path
out=Path(__file__).resolve().parent/'dist'/'props'
out.mkdir(exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
def mat(name,c):
    m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True
    bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*c,1);bs.inputs['Roughness'].default_value=.54
    return m
mint=mat('Powder blue enamel',(.29,.54,.56));trim=mat('Deep quiet teal',(.08,.23,.24));ivory=mat('Warm cream interior',(.86,.78,.58));white=mat('Shelf porcelain',(.86,.90,.82))
orange=mat('Mandarin magnet',(.99,.36,.085));green=mat('Leaf green',(.29,.47,.15));water=mat('Water bottle',(.26,.60,.77));juice=mat('Mandarin juice',(.98,.4,.06));label=mat('Paper label',(.99,.83,.48));inner=mat('Inside door teal',(.57,.77,.74))
def box(name,xyz,scale,m,r=.03,parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1,location=xyz);o=bpy.context.object;o.name=name;o.scale=scale
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    o.data.materials.append(m)
    if r:
        mod=o.modifiers.new('Soft manufactured edge','BEVEL');mod.width=r;mod.segments=3
        o.modifiers.new('Plane normals','WEIGHTED_NORMAL')
    if parent:o.parent=parent
    return o
def cylinder(name,xyz,r,h,m,n=20):
    bpy.ops.mesh.primitive_cylinder_add(vertices=n,radius=r,depth=h,location=xyz);o=bpy.context.object;o.name=name;o.data.materials.append(m)
    for f in o.data.polygons:f.use_smooth=len(f.vertices)<=4
    return o
# Front is Blender -Y (glTF +Z). The main compartment is open behind a hinged door.
box('Main refrigerator back',(0,.30,.93),(1.18,.16,1.78),mint,.055)
for side in [-1,1]:
    box('Enamel cabinet side',(side*.54,.007,.94),(.15,.70,1.77),mint,.05)
    box('Cream interior side',(side*.456,-.02,.94),(.033,.56,1.64),ivory,.012)
    for z in [-.215,.198]:box('Rubber foot',(side*.40,z,.058),(.13,.13,.11),trim,.021)
box('Ivory compartment rear',(0,.206,.94),(.94,.04,1.66),ivory,.022)
box('Lower plinth',(0,.002,.15),(1.14,.68,.14),mint,.038)
box('Base shelf',(0,-.04,.255),(.91,.54,.05),white,.013)
for z in [.66,1.145]:
    box('Shelf',(0,-.03,z),(.908,.54,.043),white,.014)
    box('Rounded shelf lip',(0,-.30,z),(.91,.045,.055),inner,.011)
box('Rounded freezer casing',(0,.015,1.99),(1.19,.73,.52),mint,.061)
box('Freezer gasket',(0,-.381,1.99),(1.10,.065,.447),trim,.022)
box('Freezer door',(0,-.435,1.99),(1.14,.14,.453),mint,.048)
box('Freezer handle',(.42,-.538,2.0),(.045,.09,.235),trim,.02)
h=bpy.data.objects.new('Fridge_Door_Hinge',None);bpy.context.collection.objects.link(h);h.location=(-.567,-.396,.0)
box('Door gasket',(.555,.007,.935),(1.075,.065,1.567),trim,.035,h)
box('Lower enamel door',(.564,-.055,.938),(1.14,.15,1.61),mint,.06,h)
box('Inside liner',(.555,.032,.93),(1.035,.061,1.48),inner,.05,h)
for z in [.45,.83]:
    box('Door tray',(.55,.091,z),(1.00,.17,.11),ivory,.02,h)
box('Curved pull handle',(1.005,-.169,1.41),(.065,.125,.31),trim,.026,h)
def magnet(name,pos,scale,m,rot=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=10,location=pos)
    o=bpy.context.object;o.parent=h;o.name=name;o.scale=scale;o.rotation_euler.y=rot;o.data.materials.append(m)
    for f in o.data.polygons:f.use_smooth=True
magnet('Mandarin magnet',(.325,-.146,1.30),(.111,.025,.096),orange)
magnet('Magnet leaf',(.396,-.155,1.392),(.057,.016,.025),green,-.5)
for name,x,m,ht,bottom in [('Water',-.25,water,.29,.28),('Juice',.192,juice,.31,.28)]:
    y=-.17
    cylinder(name+' bottle',(x,y,bottom+ht/2),.076,ht,m)
    cylinder(name+' neck',(x,y,bottom+ht+.018),.042,.055,m)
    cylinder(name+' cap',(x,y,bottom+ht+.05),.046,.034,green if name=='Juice' else trim)
    cylinder(name+' label',(x,y,bottom+.10),.077,.091,label if name=='Juice' else white)
box('Butter carton',(.21,-.05,.77),(.26,.24,.16),label,.022)
box('Small glass storage',(-.23,.003,.76),(.22,.20,.14),inner,.023)
bpy.ops.export_scene.gltf(filepath=str(out/'kitchen-fridge.glb'),export_format='GLB')
bpy.ops.object.camera_add(location=(2.0,-7,2.67))
cam=bpy.context.object;cam.rotation_euler=(Vector((-.33,-.12,1.10))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.type='ORTHO';cam.data.ortho_scale=2.88
s=bpy.context.scene;s.camera=cam;s.render.engine='BLENDER_WORKBENCH'
sh=s.display.shading;sh.light='STUDIO';sh.color_type='MATERIAL';sh.show_cavity=True;sh.cavity_type='BOTH'
s.render.resolution_x=416;s.render.resolution_y=484;s.render.resolution_percentage=100
s.render.film_transparent=True;s.render.image_settings.color_mode='RGBA'
for name,angle in [('closed',0),('open',-1.92)]:
    h.rotation_euler.z=angle;s.render.filepath=str(out/('kitchen-fridge-'+name+'.png'));bpy.ops.render.render(write_still=True)

# Pack compact, transparent fallback views if Pillow is available in the system Python.
import subprocess
subprocess.run(['python','-c','from PIL import Image;from pathlib import Path;import sys;p=Path(sys.argv[1]);[(Image.open(i).save(i.with_suffix(".webp"),quality=87,method=6),i.unlink()) for i in p.glob("kitchen-fridge-*.png")]',str(out)],check=True)
