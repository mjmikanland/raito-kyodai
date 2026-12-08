"""Procedurally sculpt the two reference-sheet characters and eight-view sprite frames."""
import bpy as b
from mathutils import Vector
from math import pi, sin, cos, sqrt
from pathlib import Path
import sys
P=Path(__file__).resolve().parent/'dist'/'characters'
P.mkdir(exist_ok=True)
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
V=P.parent.parent/'.character-views';V.mkdir(exist_ok=True)
def linear(v): return v/12.92 if v<.04045 else ((v+.055)/1.055)**2.4
def mat(name,h,rough=.74,emit=.10):
    col=tuple(linear(int(h[i:i+2],16)/255) for i in (0,2,4))+(1,)
    m=b.data.materials.new(name);m.diffuse_color=col;m.use_nodes=True;m.use_backface_culling=True
    n=m.node_tree.nodes.get('Principled BSDF');n.inputs['Base Color'].default_value=col
    n.inputs['Roughness'].default_value=rough;n.inputs['Specular IOR Level'].default_value=.18
    n.inputs['Emission Color'].default_value=col;n.inputs['Emission Strength'].default_value=emit
    return m
ink=mat('Hand-drawn contour','21191C',.94,.43)
skin=mat('Reference peach skin','FEC69F',.76,.38);
# Workbench uses diffuse colors rather than glTF emission; balance its cooler studio light.
skin.diffuse_color=tuple(linear(v/255) for v in (255,218,185))+(1,);rose=mat('Soft pink blush','F5A4AC');rose_edge=mat('Pale peach blush edge','F9BFBA')
yellow=mat('Sunshine yellow bulb','FFDA28',.55,.37)
shine=mat('Ivory highlights','FFFCED',.76,.32);filament=mat('Orange filament','F39115',.76,.31)
white=mat('Ivory collar','FFFBF1');black=mat('Coal black','262325');red=mat('Tomato red','F03732',.77,.22)
blue=mat('Sky blue','12A4E9',.77,.21);hair=mat('Soft black hair','302A27')
tongue=mat('Vermilion tongue','FF504B',.72,.15);ear=mat('Inner ear','F5BA96')
def empty(name,loc,p=None):
    o=b.data.objects.new(name,None);b.context.collection.objects.link(o);o.location=loc;o.parent=p;return o
def mesh(name,verts,faces,m,p,smooth=True):
    d=b.data.meshes.new(name);d.from_pydata(verts,[],faces);d.update()
    o=b.data.objects.new(name,d);b.context.collection.objects.link(o);o.parent=p;d.materials.append(m)
    if smooth:
        for f in d.polygons:f.use_smooth=True
    return o
def outline(o,width):
    # A single inward-facing black shell. The exporter marks it one-sided, so only its far edge is visible.
    d=o.data
    dims=[max(v.co[i] for v in d.vertices)-min(v.co[i] for v in d.vertices) for i in range(3)]
    center=[(max(v.co[i] for v in d.vertices)+min(v.co[i] for v in d.vertices))/2 for i in range(3)]
    ratios=[1+width*2/max(.03,dims[i]*abs(o.scale[i])) for i in range(3)]
    verts=[[center[i]+(v.co[i]-center[i])*ratios[i] for i in range(3)] for v in d.vertices]
    rim=mesh(o.name+' Ink',verts,[tuple(reversed(f.vertices[:])) for f in d.polygons],ink,o.parent,True)
    rim.matrix_basis=o.matrix_basis.copy()
def orb(name,loc,scale,m,p,edge=0):
    b.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=16,location=loc)
    o=b.context.object;o.name=name;o.scale=scale;o.parent=p;o.data.materials.append(m)
    for f in o.data.polygons:f.use_smooth=True
    if edge:outline(o,edge)
    return o
def shell(name,prof,m,p,segments=36,edge=0,cx=0,cy=0,warp=None):
    verts=[]
    for z,rx,ry,*offset in prof:
        dx,dy=offset if offset else (0,0)
        for i in range(segments):
            a=i*2*pi/segments
            px,py=cx+dx+rx*cos(a),cy+dy+ry*sin(a)
            verts.append((px,py,warp(px,py,z,ry) if warp else z))
    faces=[]
    for k in range(len(prof)-1):
        for i in range(segments):
            j=(i+1)%segments;faces.append((k*segments+i,k*segments+j,(k+1)*segments+j,(k+1)*segments+i))
    faces += [tuple(reversed(range(segments))),tuple((len(prof)-1)*segments+i for i in range(segments))]
    o=mesh(name,verts,faces,m,p)
    if edge:outline(o,edge)
    return o
def smoothstep(a,b,x):
    f=max(0,min(1,(x-a)/(b-a)));return f*f*(3-2*f)
def armature(root,joints):
    ad=b.data.armatures.new('Seamless body joints')
    rig=b.data.objects.new('Character rig',ad);b.context.collection.objects.link(rig);rig.parent=root
    b.ops.object.select_all(action='DESELECT');rig.select_set(True);b.context.view_layer.objects.active=rig
    b.ops.object.mode_set(mode='EDIT')
    for name,p in joints.items():
        bone=ad.edit_bones.new(name);bone.head=p;bone.tail=(p[0],p[1]+.12,p[2])
        if name!='Chest':bone.parent=ad.edit_bones['Chest']
    b.ops.object.mode_set(mode='OBJECT')
    return rig
def apply_mod(o,mod):
    b.ops.object.select_all(action='DESELECT');o.select_set(True);b.context.view_layer.objects.active=o
    b.ops.object.modifier_apply(modifier=mod.name)
def fuse(parts):
    b.ops.object.select_all(action='DESELECT')
    for p in parts:p.select_set(True)
    b.context.view_layer.objects.active=parts[0];b.ops.object.join();o=parts[0]
    rem=o.modifiers.new('Continuous tailored cloth','REMESH');rem.mode='VOXEL';rem.voxel_size=.031
    apply_mod(o,rem)
    sm=o.modifiers.new('Round and relax the sewn outline','SMOOTH');sm.factor=.83;sm.iterations=7
    apply_mod(o,sm)
    tri=o.modifiers.new('Web mesh budget','DECIMATE');tri.ratio=.79;apply_mod(o,tri)
    for f in o.data.polygons:f.use_smooth=True
    return o
def bind(o,rig,weights):
    groups={n:o.vertex_groups.new(name=n) for n in rig.data.bones.keys()}
    for v in o.data.vertices:
        for n,w in weights(v.co).items():
            if w>0:groups[n].add([v.index],w,'REPLACE')
    m=o.modifiers.new('Skin deformation','ARMATURE');m.object=rig
def skin_outline(o,rig,weights,width=.012):
    o.data.update()
    vs=[tuple(v.co+v.normal*width) for v in o.data.vertices]
    rim=mesh('Continuous ink contour',vs,[tuple(reversed(f.vertices[:])) for f in o.data.polygons],ink,o.parent,True)
    coords=[v.co.copy() for v in o.data.vertices]
    g={n:rim.vertex_groups.new(name=n) for n in rig.data.bones.keys()}
    for i,co in enumerate(coords):
        for n,w in weights(co).items():
            if w>0:g[n].add([i],w,'REPLACE')
    a=rim.modifiers.new('Skin deformation','ARMATURE');a.object=rig
def bind_part(parent,root,rig,joint):
    b.context.view_layer.update()
    for o in list(parent.children):
        transform=o.matrix_world.copy();o.parent=root;o.matrix_world=transform
        bind(o,rig,lambda _:{joint:1})
    b.data.objects.remove(parent,do_unlink=True)
def stroke(name,pts,r,m,p,linear=False):
    cu=b.data.curves.new(name,'CURVE');cu.dimensions='3D';cu.resolution_u=7;cu.bevel_depth=r;cu.bevel_resolution=1;cu.use_fill_caps=True
    s=cu.splines.new('POLY' if linear else 'BEZIER')
    if linear:
        s.points.add(len(pts)-1)
        for h,xyz in zip(s.points,pts):h.co=(*xyz,1)
    else:
        s.bezier_points.add(len(pts)-1)
        for h,xyz in zip(s.bezier_points,pts):h.co=xyz;h.handle_left_type='AUTO';h.handle_right_type='AUTO'
    o=b.data.objects.new(name,cu);b.context.collection.objects.link(o);o.parent=p;cu.materials.append(m)
    b.ops.object.select_all(action='DESELECT');o.select_set(True);b.context.view_layer.objects.active=o;b.ops.object.convert(target='MESH')
    return b.context.object
def surf_shape(name,coords,depth,matl,p):
    # Triangle fan sampled on the drawing surface, raised slightly to stay clean from any angle.
    cx=sum(x for x,z in coords)/len(coords);cz=sum(z for x,z in coords)/len(coords)
    vs=[(x,depth(x,z),z) for x,z in [(cx,cz),*coords]]
    fs=[(0,i+1,(i+1)%len(coords)+1) for i in range(len(coords))]
    winding=sum(x*w-u*z for (x,z),(u,w) in zip(coords,coords[1:]+coords[:1]))
    if winding<0:fs=[tuple(reversed(f)) for f in fs]
    return mesh(name,vs,fs,matl,p,name.endswith('highlight'))
def cloth_transfer(name,coords,depth,matl,p,N=4):
    # Follow the fabric curve across the patch, not just at the outline.
    center=sum((Vector(x) for x in coords),Vector((0,0)))/len(coords)
    area=sum(x*w-u*z for (x,z),(u,w) in zip(coords,coords[1:]+coords[:1]))
    coords=coords if area>0 else list(reversed(coords))
    vs=[];fs=[]
    for A,B in zip(coords,coords[1:]+coords[:1]):
        A=Vector(A);B=Vector(B);grid={}
        for i in range(N+1):
            for j in range(N+1-i):
                x,z=center+(A-center)*i/N+(B-center)*j/N
                grid[i,j]=len(vs);vs.append((x,depth(x,z),z))
        for i in range(N):
            for j in range(N-i):
                fs.append((grid[i,j],grid[i+1,j],grid[i,j+1]))
                if i+j<N-1:fs.append((grid[i+1,j],grid[i+1,j+1],grid[i,j+1]))
    return mesh(name,vs,fs,matl,p)
def oval(x,z,rx,rz,tilt=0):
    return [(x+rx*cos(t)*cos(tilt)-rz*sin(t)*sin(tilt),z+rx*cos(t)*sin(tilt)+rz*sin(t)*cos(tilt)) for t in [i*2*pi/32 for i in range(32)]]
def path_sample(p,steps=7):
    # Catmull-Rom curve through sketch points.
    a=[p[0],*p,p[-1]];res=[]
    for j in range(1,len(a)-2):
        A,B,C,D=[Vector(v) for v in a[j-1:j+3]]
        for i in range(steps):
            t=i/steps;res.append(tuple(.5*((2*B)+(-A+C)*t+(2*A-5*B+4*C-D)*t*t+(-A+3*B-3*C+D)*t*t*t)))
    return [*res,p[-1]]
def build(is_red):
    b.ops.object.select_all(action='SELECT');b.ops.object.delete(use_global=False)
    name='Light' if is_red else 'Left';out=name.lower()
    root=empty(name,(0,0,0)); torso=red if is_red else blue
    headZ=1.30 if is_red else 1.118
    shoulder=.963 if is_red else .821
    low=.505 if is_red else .259
    hip=.475 if is_red else .311
    arm_x=.193 if is_red else .184
    leg_x=.170 if is_red else .129
    arm_z=shoulder-.030
    shoulder_angle=2.70 if is_red else 2.63
    sleeve_length=.307 if is_red else .274
    joints={'Chest':(0,0,low)}
    for side,sgn in [('L',-1),('R',1)]:
        joints['Arm_'+side]=(sgn*arm_x,0,arm_z)
        joints['Leg_'+side]=(sgn*leg_x,.005,hip)
    rig=armature(root,joints)
    prof=[(low,.205,.112),(low+.033,.228,.142),(low+.115,.216,.154),
          (shoulder-.125,.209,.149),(shoulder-.054,.223,.137),
          (shoulder+.011,.199,.111),(shoulder+.061,.121,.091)]
    body=shell('Seamless red tunic' if is_red else 'Seamless blue one-piece',prof,torso,root,32)
    parts=[body]
    for side,sgn in [('L',-1),('R',1)]:
        angle=sgn*shoulder_angle
        length=sleeve_length
        sleeve=shell('Tailored sleeve',[(-.046,.065,.069),(-.006,.102,.099),(.045,.103,.100),
           (.13,.088,.087),(length-.041,.075,.072),(length,.065,.066)],torso,root,28)
        sleeve.location=joints['Arm_'+side];sleeve.rotation_euler.y=angle;parts.append(sleeve)
        arm=empty('Hand staging',joints['Arm_'+side],root)
        orb('Rounded hand',(sin(angle)*(length+.023),-.007,cos(angle)*(length+.023)),(.079,.067,.058),skin,arm,.011)
        bind_part(arm,root,rig,'Arm_'+side)
        leg=empty('Shoe staging',joints['Leg_'+side],root)
        if is_red:
            # On the sheet the stick-thin black leg flows into a low, outward oval shoe.
            foot=[(.008,.106,.095,.084,-.037),(.021,.151,.130,.090,-.041),
                  (.054,.161,.143,.086,-.044),(.084,.150,.130,.083,-.042),
                  (.100,.120,.104,.073,-.036),(.112,.075,.072,.049,-.023),
                  (.125,.042,.045,.024,-.009),(.149,.034,.038,.016,-.002),
                  (.195,.031,.035,.012,0),(.29,.028,.035,.008,0),
                  (.389,.030,.036,.003,0),(.459,.032,.034,0,0)]
            shell('Thin black leg with outward oval shoe',
                  [(z-hip,rx,ry,sgn*dx,dy) for z,rx,ry,dx,dy in foot],black,leg,34,.007)
        else:
            # One-piece fabric continues through the hips, but narrowed toward the ankle.
            p=shell('Tailored blue trouser leg',[(.082,.061,.075),(.132,.066,.078),(.230,.077,.092),(.307,.085,.119),(.365,.068,.109)],blue,root,26,cx=sgn*leg_x)
            parts.append(p)
            orb('Rounded shoe',(sgn*.031,-.061,.079-hip),(.101,.143,.073),blue,leg,.007)
        bind_part(leg,root,rig,'Leg_'+side)
    cloth=fuse(parts)
    def cloth_weights(co):
        x,y,z=co;side='L' if x<0 else 'R'
        aw=smoothstep(.149,.326,abs(x))*smoothstep(shoulder-.40,shoulder-.22,z)
        if abs(x)>.273:aw=max(aw,smoothstep(.273,.323,abs(x))*smoothstep(shoulder-.39,shoulder-.31,z))
        lw=0 if is_red else (1-smoothstep(.20,.335,z))*smoothstep(.023,.102,abs(x))
        return {'Chest':(1-aw)*(1-lw),'Arm_'+side:aw,'Leg_'+side:lw*(1-aw)}
    skin_outline(cloth,rig,cloth_weights)
    bind(cloth,rig,cloth_weights)
    if is_red:
        for side,sgn in [('L',-1),('R',1)]:
            p=empty('Shorts staging',joints['Leg_'+side],root)
            shell('Tapered black shorts leg',[(-.043,.107,.120),(-.027,.117,.137),(.016,.115,.132),(.064,.104,.112)],black,p,26,.009,cx=-sgn*.049)
            bind_part(p,root,rig,'Leg_'+side)
    # Lay the collar and badge on the actual cloth (no hovering edges after slimming).
    def cloth_depth(x,z):
        hit,loc,_,_=cloth.ray_cast(Vector((x,-1,z)),Vector((0,1,0)))
        return loc.y-.008 if hit else -.113
    for sgn in [-1,1]:
        coords=[(sgn*x,z+shoulder) for x,z in [(.004,.029),(.103,.047),(.150,.017),(.126,-.044),(.073,-.107),(.040,-.083)]]
        cloth_transfer('Ivory collar',path_sample(coords+[coords[0]],4)[:-1],cloth_depth,white,root)
    cz=shoulder-(.217 if is_red else .224)
    for tag,w,h,m,o in [('Ink badge',.036,.058,ink,.002),('Badge inlay',.016,.036,white,.005)]:
        cloth_transfer(tag,[(-w,cz-h),(w,cz-h+.002),(w,cz+h),(-w,cz+h+.002)],lambda x,z:cloth_depth(x,z)-o,m,root)
    head=empty('Head',(0,0,headZ),root)
    orb('Hair cap',(0,.044,.063),(.482,.335,.285),hair,head,.016)
    faceCenter=-.067;faceR=.318;faceW=.475;faceH=.259
    orb('Face',(0,faceCenter,-.009),(faceW,faceR,faceH),skin,head,.020)
    def faceD(x,z):
        return faceCenter-faceR*sqrt(max(.0,1-(x/faceW)**2-((z+.009)/faceH)**2))-.008
    for sg in (-1,1):
        # Short black temples peek out between the forehead seam, cheeks and ears.
        temple=[(sg*x,z) for x,z in [(.328,.142),(.373,.176),(.431,.142),(.462,.090),(.458,.012),(.421,.033),(.389,.084)]]
        cloth_transfer('Black temple lock',path_sample(temple+[temple[0]],3)[:-1],
                       lambda x,z:faceD(x,z)-.010,hair,head,3)
        orb('Ear',(sg*.461,-.048,-.041),(.120,.114,.137),skin,head,.013)
        orb('Inner ear',(sg*.498,-.149,-.046),(.049,.018,.070),ear,head)
        eye=[(sg*x,z) for x,z in [(.121,.014),(.157,.027),(.195,.029),(.239,.018),(.278,-.008)]]
        stroke('Gentle horizontal eye',[(x,faceD(x,z)-.012,z) for x,z in path_sample(eye,4)],.0132,ink,head,True)
        # Two gently blended painted rings follow the cheek as the head turns.
        edge=oval(sg*.293,-.090,.064,.055,-sg*.16)[::2]
        blush=oval(sg*.293,-.090,.053,.044,-sg*.16)[::2]
        cloth_transfer('Pale blush rim',edge,lambda x,z:faceD(x,z)-.010,rose_edge,head,3)
        cloth_transfer('Round pink cheek',blush,lambda x,z:faceD(x,z)-.013,rose,head,3)
    mouth=[(-.080,.016),(-.051,.006),(0,.003),(.054,.008),(.079,.019),
           (.074,-.027),(.049,-.071),(0,-.083),(-.047,-.067),(-.073,-.027)]
    mouth=[(x,z-.032) for x,z in mouth]
    cloth_transfer('Small open smile',path_sample(mouth+[mouth[0]],4)[:-1],lambda x,z:faceD(x,z)-.015,ink,head,4)
    cloth_transfer('Round red tongue',oval(0,-.081,.044,.027)[::2],lambda x,z:faceD(x,z)-.021,tongue,head,3)
    # Profile based on the supplied silhouette: broad rounded crown, fullness at
    # mid-height, then a softer inward taper before the narrow forehead.
    bulb=empty('Bulb',(0,0,.205),head)
    base=[(0,.493,.386),(.045,.514,.411),(.105,.547,.461),(.172,.605,.514),
          (.254,.677,.580),(.346,.760,.645),(.449,.832,.699),(.552,.869,.731),
          (.660,.879,.746),(.760,.858,.725),(.857,.802,.679),(.947,.729,.614),
          (1.064,.633,.536),(1.137,.519,.442),(1.190,.399,.349),
          (1.225,.277,.242),(1.246,.143,.129),(1.253,.004,.003)]
    scale=1 if is_red else .962
    pf=[(z*scale,rx*scale,ry*scale) for z,rx,ry in base]
    def brim(x,y,z,ry):
        front=smoothstep(.02,.95,-y/max(.003,ry))
        # Curve down gently across the center, then wrap behind the ears.
        return z+(-.148+.099*front+.023*front*(min(1,abs(x)/.40)**1.45))*(1-smoothstep(0,.315*scale,z))
    shell('Single-shell lightbulb',pf,yellow,bulb,56,.017)
    # Warp both shells identically. The small seam tube is separate from the exterior contour.
    for o in list(bulb.children):
        for v in o.data.vertices:
            z=v.co.z
            if 'Ink' in o.name:
                # Apply the same lower curve after the tiny ink enlargement.
                za=(z-.5*pf[-1][0])/(1+.034/pf[-1][0])+.5*pf[-1][0]
            else: za=z
            ry=min(pf,key=lambda row:abs(row[0]-za))[2]
            v.co.z+=brim(v.co.x,v.co.y,za,ry)-za
    _,rx,ry=pf[0]
    seam=[]
    for i in range(37):
        a=-2.92+i*(2.70/36);x=rx*cos(a);y=ry*sin(a)
        seam.append((x*1.003,y*1.011,brim(x,y,0,ry)+.004))
    stroke('Thin curved forehead seam',seam,.0108,ink,bulb,True)
    def glass_point(x,z,raise_by):
        for (a,rx,ry),(c,sx,sy) in zip(pf,pf[1:]):
            if a<=z<=c:
                k=(z-a)/(c-a);R=rx+(sx-rx)*k;Y=ry+(sy-ry)*k
                y=-Y*sqrt(max(.01,1-(x/R)**2))
                return x,y-raise_by,brim(x,y,z,Y)
        return x,-.17,z
    for tag,x,z,rx,rz,tilt in [
        ('Large glass highlight',-.405,.936,.229,.077,.92),
        ('Small glass highlight',-.560,.728,.058,.040,.92)]:
        coords=oval(x*scale,z*scale,rx*scale,rz*scale,tilt)
        patch=cloth_transfer(tag,coords,lambda x,z:glass_point(x,z,.015)[1],shine,bulb,3)
        for v in patch.data.vertices:
            v.co.z=glass_point(v.co.x,v.co.z,.015)[2]
    coil=[(-.285,.122),(-.316,.235),(-.382,.292),(-.392,.365),(-.327,.437),
          (-.222,.458),(-.132,.418),(-.104,.354),(-.127,.318),(-.164,.336),(-.164,.383),
          (-.124,.445),(-.035,.483),(.052,.477),(.139,.420),(.170,.352),(.146,.321),
          (.115,.343),(.122,.396),(.184,.446),(.289,.453),(.363,.412),(.391,.348),
          (.351,.285),(.316,.246),(.285,.121)]
    stroke('Hand-drawn orange filament',[glass_point(x*1.06*scale,(.077+z*1.21)*scale,.023) for x,z in path_sample(coil,4)],.016,filament,bulb,True)
    if '--skate-only' not in args:b.ops.export_scene.gltf(filepath=str(P/(out+'.glb')),export_format='GLB',export_yup=True,export_animations=False,export_apply=True)
    sc=b.context.scene;sc.render.engine='BLENDER_WORKBENCH';sc.render.film_transparent=True
    d=sc.display.shading;d.light='STUDIO';d.studio_light='paint.sl';d.color_type='MATERIAL'
    d.show_shadows=False;d.show_cavity=False;d.show_specular_highlight=False;d.show_object_outline=False;d.show_backface_culling=True
    sc.view_settings.view_transform='Standard'
    b.ops.object.camera_add();cam=b.context.object;sc.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=2.92
    sc.render.image_settings.color_mode='RGBA'
    def draw(file,theta,w,h,height=3.0,center=1.36):
        cam.location=(9*sin(theta),-9*cos(theta),height)
        cam.rotation_euler=(Vector((0,0,center))-cam.location).to_track_quat('-Z','Y').to_euler()
        sc.render.resolution_x=w;sc.render.resolution_y=h;sc.render.resolution_percentage=100
        sc.render.filepath=str(file);b.ops.render.render(write_still=True)
    def skate_frames():
        # Same bone transforms as skate-stance.mjs. Negative is the viewer's
        # left in the front portrait, so it is the skater's trailing right.
        params=[('Leg_L',-.275,0,0,-.15),('Leg_R',.275,0,0,.20),('Arm_L',None,-.27,.74,0),('Arm_R',None,-.17,-.68,0)]
        for label,x,rx,ry,rz in params:
            bone=rig.pose.bones[label];bone.rotation_mode='XYZ';bone.rotation_euler=(rx,ry,rz)
            bone.location=(0,0,0) if x is None else (x-joints[label][0],0,0)
        cam.data.ortho_scale=3.055
        for k in range(8):draw(V/(out+'-skate-'+str(k)+'.png'),k*pi/4,176,214,5.5,1.34)
        cam.data.ortho_scale=2.92
        for label,*_ in params:
            bone=rig.pose.bones[label];bone.rotation_euler=(0,0,0);bone.location=(0,0,0)
    skate_frames()
    if '--skate-only' in args:return
    if '--keep-portraits' not in args:draw(P/(out+'.png'),.14,490,600,2.05)
    for k in range(8):draw(V/(out+'-'+str(k)+'.png'),k*pi/4,176,214,5.5)
    for phase in [-1,1]:
        for j,n in enumerate(['Leg_L','Leg_R','Arm_L','Arm_R']):
            bone=rig.pose.bones[n];bone.rotation_mode='XYZ';bone.rotation_euler.x=phase*(1 if j%2==0 else -1)*(.45 if j<2 else -.39)
        for k in range(8):draw(V/(out+'-walk'+str(phase)+'-'+str(k)+'.png'),k*pi/4,176,214,5.5)
        if phase==1:draw(V/(out+'-stride.png'),-.49,390,490,2.7)
    for n in ['Leg_L','Leg_R','Arm_L','Arm_R']:rig.pose.bones[n].rotation_euler.x=0
    draw(V/(out+'-side.png'),pi/2,320,390,1.8)
    draw(V/(out+'-back.png'),pi,320,390,1.8)
if __name__ == "__main__":
    selected={arg for arg in args if arg in {'light','left'}} or {'light','left'}
    for name,is_red in [('light',True),('left',False)]:
        if name in selected:build(is_red)
