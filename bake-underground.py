"""Offline Blender props for the software-projected mobile underground scenes."""
import bpy, math, pathlib, os
from mathutils import Vector
OUT=pathlib.Path('dist/props/underground').resolve()
TAU=math.tau
def aim(o,p):o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler()
def mat(name,c,metal=0,rough=.4,glow=0):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True
 bs=m.node_tree.nodes.get('Principled BSDF')
 for k,v in {'Base Color':(*c,1),'Metallic':metal,'Roughness':rough,'Emission Color':(*c,1),'Emission Strength':glow}.items():bs.inputs[k].default_value=v
 return m
def finish(o,m,smooth=True):
 o.data.materials.append(m)
 if smooth:
  for p in o.data.polygons:p.use_smooth=True
 return o
def sph(c,scale,m):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=40,ring_count=20,location=c)
 o=bpy.context.object;o.scale=scale;return finish(o,m)
def cyl(c,r,d,m,rot=(0,0,0),n=64):
 bpy.ops.mesh.primitive_cylinder_add(vertices=n,radius=r,depth=d,location=c,rotation=rot)
 o=bpy.context.object;bev=o.modifiers.new('Machined edges','BEVEL');bev.width=min(d*.21,.035);bev.segments=3
 o.modifiers.new('Weighted normals','WEIGHTED_NORMAL');return finish(o,m)
def box(c,whd,m,bev=.05):
 bpy.ops.mesh.primitive_cube_add(size=1,location=c)
 o=bpy.context.object;o.dimensions=whd;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 b=o.modifiers.new('Rounded','BEVEL');b.width=bev;b.segments=4;o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
 return finish(o,m)
def torus(c,r,d,m,rot=(0,0,0)):
 bpy.ops.mesh.primitive_torus_add(major_segments=56,minor_segments=12,location=c,rotation=rot,major_radius=r,minor_radius=d)
 return finish(bpy.context.object,m)
def setup():
 global silver,dark,copper,glass,gold,teal,ink,wood,cream,purple,amber,cyan,steel,sc
 bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
 silver=mat('Brushed silver',(.42,.54,.65),.89,.27);steel=mat('Darkened steel',(.19,.25,.35),.73,.32);dark=mat('Gasket',(.025,.05,.074),.25)
 copper=mat('Warm metal',(.56,.25,.082),.75,.27);glass=mat('Glossy blue dome',(.082,.31,.45),.48,.19);gold=mat('Warm lights',(1,.5,.12),.19,.26,2.0)
 teal=mat('Sea glass',(.045,.34,.32),.42,.26);cyan=mat('Cyan glow',(.12,.77,.92),.16,.21,1.0);ink=mat('Dark screen',(.015,.043,.061),.28,.18)
 wood=mat('Walnut',(.34,.105,.038),.01,.37);cream=mat('Ivory enamel',(.72,.62,.48),.23,.28);purple=mat('Amethyst',(.36,.15,.53),.57,.23,.13);amber=mat('Mikan jelly',(.88,.265,.035),.17,.19,.24)
 sc.world=bpy.data.worlds.new('Night studio');sc.world.use_nodes=True;sc.world.node_tree.nodes['Background'].inputs[0].default_value=(.13,.16,.24,1);sc.world.node_tree.nodes['Background'].inputs[1].default_value=.45
 for loc,power,size,col in [((-3,-4,5),380,3,(.79,.88,1)),((3,-1,3),225,2,(1,.85,.67)),((1,3,4),470,2,(.44,.78,1))]:
  bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.data.energy=power;o.data.size=size;o.data.color=col;aim(o,(0,0,.55))
 sc.render.engine='CYCLES';sc.cycles.samples=52;sc.cycles.use_denoising=False;sc.render.film_transparent=True
 sc.render.image_settings.file_format='PNG';sc.render.resolution_percentage=100
def render(name,span,target,cam=(1.45,-4,2.5),sz=320):
 bpy.ops.object.camera_add(location=cam);o=bpy.context.object;o.data.type='ORTHO';o.data.ortho_scale=span;aim(o,target);sc.camera=o
 sc.render.resolution_x=sc.render.resolution_y=sz;sc.render.filepath=str(OUT/(name+'.png'));bpy.ops.render.render(write_still=True)
def ship():
 sph((0,0,.34),(1.25,1.25,.229),silver);sph((0,0,.24),(.75,.75,.235),steel)
 torus((0,0,.348),1.125,.065,steel);torus((0,0,.425),1.052,.025,copper);torus((0,0,.098),.42,.058,cyan)
 cyl((0,0,.477),.65,.09,steel);sph((0,0,.51),(.62,.62,.49),glass);torus((0,0,.54),.614,.027,silver)
 for i in range(16):
  a=i/16*TAU; xx,yy=math.cos(a),math.sin(a)
  sph((1.224*xx,1.224*yy,.327),(.094,.094,.067),steel)
  sph((1.275*xx,1.275*yy,.328),(.054,.054,.049),gold if i%2 else cyan)
  sph((.89*xx,.89*yy,.466),(.037,.037,.024),copper)
setup();ship();render('ufo',2.95,(0,0,.44),(.6,-5,1.48),512)
if os.environ.get('PATROL_UFO_ONLY'): raise SystemExit
setup()
for z,r,d,m in [(.10,.61,.13,steel),(.20,.63,.12,silver),(.28,.59,.065,cream),(.291,.548,.042,gold)]:
 cyl((0,0,z),r,d,m)
for i in range(16):
 a=i*TAU/16;box((.52*math.cos(a),.52*math.sin(a),.087),(.08,.064,.09),dark,.009).rotation_euler[2]=a
render('lamp',1.52,(0,0,.16),(.8,-3,2.8))
setup()
box((0,0,.32),(1.6,.56,1.02),wood,.12)
box((0,-.288,.33),(1.42,.061,.83),cream,.12)
box((-.13,-.329,.39),(1.01,.061,.60),dark,.102)
box((-.147,-.369,.396),(.87,.035,.486),ink,.085)
for i in range(3):cyl((.49,-.342,.12+i*.18),.055,.068,copper,(math.pi/2,0,0))
for x in [-.52,.52]:box((x,.02,-.23),(.19,.48,.11),steel)
render('monitor',1.86,(0,0,.27),(.15,-5,1.28))
setup()
box((0,0,.33),(1.40,.53,.76),wood,.09);box((0,-.274,.34),(1.31,.08,.65),cream,.08)
cyl((-.33,-.328,.37),.235,.08,steel,(math.pi/2,0,0));cyl((-.33,-.377,.37),.201,.033,dark,(math.pi/2,0,0))
for i in range(8):
 y=.4 + (i-4)*.043
 box((-.33,-.4,y),(.33*math.sqrt(max(.1,1-((y-.37)/.21)**2)),.022,.011),silver,.004)
box((.26,-.324,.50),(.45,.035,.108),glass,.026)
for x in [.22,.47]:cyl((x,-.33,.263),.077,.10,copper,(math.pi/2,0,0))
o=cyl((.52,.11,.94),.022,.72,silver,(0,.39,0));sph((.66,.11,1.27),(.036,)*3,cream)
box((0,.04,.745),(.74,.12,.045),dark,.026)
render('radio',1.72,(0,0,.59),(.92,-4,1.58))
def shard(x,y,h,r,m,tilt):
 bpy.ops.mesh.primitive_cone_add(vertices=6,radius1=r,radius2=0,depth=h*.34,location=(x+tilt*h*.1,y,h*.95));o=bpy.context.object;o.rotation_euler[1]=tilt;finish(o,m,False)
 bpy.ops.mesh.primitive_cylinder_add(vertices=6,radius=r,depth=h*.77,location=(x,y,h*.42));o=bpy.context.object;o.rotation_euler[1]=tilt;finish(o,m,False)
for name in ('crystal','amethyst'):
 setup();m=teal if name=='crystal' else purple
 shard(0,.09,1.02,.21,m,.05);shard(-.25,-.02,.71,.16,m,-.38);shard(.24,-.03,.60,.13,m,.31)
 sph((0,0,.075),(.49,.33,.14),steel);render(name,1.29,(0,0,.52),(1,-4,1.85),224)
setup();sph((0,0,.23),(.52,.47,.318),amber)
sph((-.09,-.16,.455),(.30,.23,.065),mat('Sugary highlights',(1,.49,.064),.19,.2,.07))
render('jelly',1.20,(0,0,.29),(.8,-4,2.1),224)
setup();axis=(0,.48,0)
cyl((0,0,.63),.051,1.28,copper,axis)
for x,z in [(-.21,.22),(.22,1.05),(.28,1.18)]:cyl((x,0,z),.08,.08,silver,axis)
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=.21,location=(.32,0,1.29));o=bpy.context.object;o.scale=(.75,.75,1.21);finish(o,gold,False)
render('staff',1.63,(0,0,.69),(.24,-4,1.04),224)
