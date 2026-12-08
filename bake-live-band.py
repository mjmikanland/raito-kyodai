"""Package the three existing Broories GLBs as one lightweight stage asset."""
import bpy, math, sys
from mathutils import Vector, Matrix
from pathlib import Path
src,out=map(Path,sys.argv[sys.argv.index('--')+1:])
bpy.ops.wm.read_factory_settings(use_empty=True)
def join(items,name,pivot):
    bpy.ops.object.select_all(action='DESELECT')
    for o in items:o.select_set(True)
    bpy.context.view_layer.objects.active=items[0]
    bpy.ops.object.join()
    o=items[0];o.name=name
    old=o.matrix_world.copy()
    o.data.transform(Matrix.Translation(-Vector(pivot)) @ old)
    o.matrix_world=Matrix.Translation(pivot)
    return o

for name,file,x,y,height in [
    ('Isomaru','isomaru_expression_v2.glb',-2.57,-.28,2.18),
    ('Mikan','mikan.glb',0,.14,2.23),
    ('Kukizo','kukizo_expression_v2.glb',2.58,-.26,2.28)]:
    prior=set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(src/file))
    new=set(bpy.data.objects)-prior
    meshes=sorted((o for o in new if o.type=='MESH'),key=lambda o:o.name)
    bpy.context.view_layer.update()
    pts=[o.matrix_world @ Vector(v) for o in meshes for v in o.bound_box]
    lo=Vector(tuple(min(v[i] for v in pts) for i in range(3)))
    hi=Vector(tuple(max(v[i] for v in pts) for i in range(3)))
    print('FIT',name,tuple(lo),tuple(hi),flush=True)
    mid=(lo+hi)*.5;mid.z=lo.z
    fac=height/(hi.z-lo.z)
    fit=Matrix.Translation(Vector((x,y,0))) @ Matrix.Scale(fac,4) @ Matrix.Translation(-mid)
    for o in meshes:
        old=o.matrix_world.copy();o.parent=None;o.matrix_world=fit@old
        bpy.context.view_layer.objects.active=o
        n=len(o.data.polygons)
        if n>=650:
            mod=o.modifiers.new('Mobile geometry','DECIMATE')
            mod.ratio=max(.24,320/n)
            bpy.ops.object.modifier_apply(modifier=mod.name)
    for o in new-set(meshes):bpy.data.objects.remove(o,do_unlink=True)
    def pivot_at(v):
        return tuple(fit @ Vector(v))
    if name=='Mikan':
        body=[o for o in meshes if o.name.split(' | ')[0] in {'Character','Face','Leaf','Stick'}]
        arm={}
        for sign,label in [(-1,'DrumArmL'),(1,'DrumArmR')]:
            ids=(f'Character | raised arm {sign}', f'Character | hand {sign}',
                 *(f'Stick | {part} {sign}' for part in ('shaft','tip','dark edge')))
            arm[label]=[o for o in body if o.name in ids]
        trunk=join([o for o in body if all(o not in v for v in arm.values())],'Mikan',(x,y,.42))
        join([o for o in meshes if o not in body],'DrumKit',(x,y,0))
        for (label,part),sign in zip(arm.items(),(-1,1)):
            limb=join(part,label,pivot_at((.70*sign,-.03,2.28)))
            m=limb.matrix_world.copy();limb.parent=trunk;limb.matrix_parent_inverse=trunk.matrix_world.inverted();limb.matrix_world=m
    else:
        arm=[o for o in meshes if o.name.startswith('Picking ')]
        trunk=join([o for o in meshes if o not in arm],name,(x,y,0))
        for v,label in [((-.42,-.86,1.80),'BassPick') if name=='Isomaru' else ((-.38,-.57,1.91),'GuitarPick')]:
            hand=join(arm,label,pivot_at(v))
            m=hand.matrix_world.copy();hand.parent=trunk;hand.matrix_parent_inverse=trunk.matrix_world.inverted();hand.matrix_world=m
for mat in bpy.data.materials:
    if mat.node_tree:
        bs=next((n for n in mat.node_tree.nodes if n.type=='BSDF_PRINCIPLED'),None)
        if bs:mat.diffuse_color=bs.inputs['Base Color'].default_value
bpy.ops.export_scene.gltf(filepath=str(out/'broories-stage.glb'),export_format='GLB',export_extras=False)
# Same assembled meshes for the no-WebGL preview (transparent).
sc=bpy.context.scene
bpy.ops.object.camera_add(location=(.10,-12,4.2))
cam=bpy.context.object;cam.rotation_euler=(Vector((0,0,1.20))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.type='ORTHO';cam.data.ortho_scale=7.9;sc.camera=cam
sc.render.engine='BLENDER_WORKBENCH'
sh=sc.display.shading;sh.light='STUDIO';sh.studiolight_rotate_z=.35;sh.color_type='MATERIAL'
sh.show_cavity=True;sh.cavity_type='BOTH';sh.show_shadows=False
sc.view_settings.view_transform='Standard'
sc.render.resolution_x=1000;sc.render.resolution_y=415;sc.render.resolution_percentage=100
sc.render.film_transparent=True;sc.render.image_settings.file_format='PNG'
sc.render.filepath=str(out/'broories-render.png');bpy.ops.render.render(write_still=True)
