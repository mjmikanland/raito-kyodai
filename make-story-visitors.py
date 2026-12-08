"""Game-ready storybook visitors and mobile directional renders."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from importlib.util import spec_from_file_location,module_from_spec
sys.dont_write_bytecode=True
spec=spec_from_file_location('character_core',Path(__file__).with_name('make-characters.py'))
core=module_from_spec(spec);spec.loader.exec_module(core)
from math import sin,cos,pi,sqrt
from mathutils import Vector
b=core.b
orb,shell,empty,mat,stroke=core.orb,core.shell,core.empty,core.mat,core.stroke
dest=Path(__file__).resolve().parent/'dist'/'characters'/'visitors'
renders=dest.parent.parent.parent/'.character-views';renders.mkdir(exist_ok=True)
ink=core.ink
skin=mat('Apricot paper skin','F1C29E',.87,.19)
cheek=mat('Warm pink blush','EE9E9B',.85,.17)
nose=mat('Shade of cheek','D99980',.93,.13)
cream=mat('Ivory cotton','FAE7BE',.93,.13)
paper=mat('Soft ivory collar','FFF4D9',.91,.12)
rose=mat('Dusty rose bag trim','CC817E',.84,.15)
sage=mat('Muted sage','83A66E',.88,.16)
gold=mat('Honey ochre','D3A262',.89,.13)
slate=mat('Inky slate cotton','597477',.88,.13)
steel=mat('Matte metal','AEC5BE',.83,.11)
hair=[mat('Dark cocoa hair','493237',.90,.13),mat('Chestnut brown hair','694749',.89,.14),mat('Soft dark bob','4A3D46',.90,.13)]
hairlight=[mat('Hair sweep','704E4D',.93,.13),mat('Warm hair sweep','865A51',.93,.13),mat('Warm hair sweep','6F5251',.93,.13)]
fabric=[mat('Blueberry floral dress','50617E',.90,.16),mat('Forget-me-not blue overalls','6CA6BC',.91,.13),mat('Dusty indigo skirt','566483',.90,.15)]
shoe=[mat('Biscuit brown flats','A47765'),cream,mat('Soft caramel flats','9F7763')]
chalk=mat('Soft seam line','CBD7BD',.92,.17)
color_pair=[cream,paper,cream]
def joinshade(name,loc,size,m,p,edge=0):return orb(name,loc,size,m,p,edge)
def facialx(x,z):
    return -.068-.202*sqrt(max(.045,1-(x/.284)**2-((z+.014)/.251)**2))-.006
def face_patch(name,x,z,rx,rz,m,p):
    return core.cloth_transfer(name,core.oval(x,z,rx,rz)[::2],lambda a,b:facialx(a,b)-.006,m,p,2)
def line_on_face(name,coords,r,m,p):
    stroke(name,[(x,facialx(x,z)-.006,z) for x,z in core.path_sample(coords,3)],r,m,p,True)
def decal(name,loc,r,m,parent):
    b.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,location=loc)
    o=b.context.object;o.name=name;o.parent=parent;o.scale=(r,.006,r);o.data.materials.append(m)
    for face in o.data.polygons:face.use_smooth=True
def petal(parent,x,y,z,r):
    for a in [0,pi*.5,pi,pi*1.5]:
        decal('Painted flower petal',(x+sin(a)*r*.52,y,z+cos(a)*r*.52),r*.47,cream,parent)
    decal('Gold flower center',(x,y-.003,z),r*.31,gold,parent)
def coords_on(skirt,z,a):
    for (l,rx,ry),(u,R,Y) in zip(skirt,skirt[1:]):
        if l<=z<=u:
            f=(z-l)/(u-l);return sin(a)*(rx+(R-rx)*f),-cos(a)*(ry+(Y-ry)*f),z
    return 0,0,z
def dress_print(root,style,skirt):
    if style==0:
        for i,(z,a) in enumerate([(.50,-.73),(.58,.16),(.70,.71),(.83,-.36),(.74,2.6),(.51,2.9),(.83,-2.45),(.58,-1.35)]):
            x,y,_=coords_on(skirt,z,a)
            p=empty('Small stitched blossom',(x*1.023,y*1.045,z),root);p.rotation_euler.z=a
            petal(p,0,0,0,.028 if i%3 else .036)
    if style==2:
        for z in [.29,.40,.52,.65,.79]:
            pts=[]
            for i in range(57):
                x,y,_=coords_on(skirt,z,i*pi/28);pts.append((x*1.012,y*1.013,z))
            stroke('Faint check pattern',pts,.0035,slate,root,True)
        for i in range(12):
            a=i*pi/6
            pts=[(x*1.015,y*1.017,z) for x,y,z in [coords_on(skirt,.24+k*.056,a) for k in range(12)]]
            stroke('Muted check stripe',pts,.0038,hairlight[2],root,True)
def modeling(style,key):
    b.ops.object.select_all(action='SELECT');b.ops.object.delete(use_global=False)
    root=empty(key.capitalize(),(0,0,0))
    child=style==1;adult=style==0;headZ=1.363 if child else 1.697
    hip=.523 if child else .777
    waist=.712 if child else .981
    shoulder=1.045 if child else 1.389
    empty('Shoulder height',(0,0,shoulder),root)
    if adult:
        skirt=[(.317,.327,.181),(.353,.348,.187),(.426,.344,.183),(.60,.298,.161),(.74,.257,.148),(.88,.212,.133),(1.04,.176,.12)]
    elif style==2:
        skirt=[(.187,.320,.190),(.233,.351,.203),(.310,.345,.202),(.48,.297,.183),(.64,.254,.164),(.82,.205,.143),(1.02,.180,.125)]
    if not child:
        shell('Rounded skirt',skirt,fabric[style],root,28,.011);dress_print(root,style,skirt)
    body=[(waist-.04,.169,.109),(waist,.192,.124),(waist+.10,.181,.129),
          (shoulder-.11,.188,.142),(shoulder-.033,.196,.115),(shoulder+.037,.147,.102),(shoulder+.058,.077,.086)]
    shirt=mat('Sky-blue undershirt','A9D0D6') if child else color_pair[style] if style==2 else fabric[style]
    shell('Softly tailored shirt',body,shirt,root,32,.012)
    if child:
        shell('Overalls bib and hips',[(.45,.148,.104),(.487,.175,.125),(.55,.18,.134),(.665,.173,.123),(.779,.136,.124),(.917,.115,.10)],fabric[1],root,28,.009)
        for sg in [-1,1]:
            stroke('Buttoned overall strap',[(sg*.152,-.064,1.087),(sg*.113,-.123,1.00),(sg*.082,-.115,.864)],.024,fabric[1],root)
            orb('Brass pin',(sg*.09,-.135,.91),(.019,.010,.019),gold,root)
        orb('Apron pocket',(0,-.124,.711),(.084,.028,.082),slate,root)
    else:
        shell('Soft waist band',[(.946,.202,.146),(.957,.212,.152),(.992,.209,.149),(1.010,.199,.141)],sage if adult else slate,root,26,.005)
        for sign in [-1,1]:
            r=orb('Petal collar',(sign*.058,-.099,shoulder-.010),(.065,.033,.043),paper if adult else  hairlight[2],root)
            r.rotation_euler.y=sign*.26
        if style==2:
            for z in [1.138,1.208,1.267]:orb('Knit button',(0,-.132,z),(.013,.010,.013),gold,root)
    joints=[]
    for sg,l in [(-1,'L'),(1,'R')]:
        lx=sg*(.083 if child else .105); leg=empty('Leg_'+l,(lx,0,hip),root);joints.append(leg)
        tall=hip-.079
        shell('Rounded leg',[(-tall,.038,.039),(-tall+.027,.058,.064),(-tall*.53,.063,.064),(-.10,.072,.077),(0,.063,.069)],fabric[1] if child else skin,leg,22,.008)
        orb('Round toe shoe',(0,-.060,.067-hip),(.079,.125,.063),shoe[style],leg,.009)
        arm=empty('Arm_'+l,(sg*.143,0,shoulder-.061),root);joints.append(arm)
        holder=empty('Sleeve angle',(0,0,0),arm);holder.rotation_euler.y=-sg*(.20 if child else .15)
        h=.30 if child else .389
        shell('Rounded sleeve',[(-h+.077,.045,.044),(-h+.106,.053,.051),(-.168,.061,.060),(-.064,.079,.067),(0,.073,.058),(.030,.040,.041)],shirt,holder,25,.008)
        orb('Hand',(0,-.006,-h+.047),(.051,.047,.063),skin,holder,.008)
        if sg<0 and style<2:
            grip=empty('Litter tongs',(0,-.041,-h+.039),holder);grip.rotation_euler.x=.31 if child else -.49
            if adult:grip.rotation_euler.y=.39
            orb('Sage handle',(0,0,-.012),(.047,.033,.068),sage,grip,.006)
            length=.395 if child else .615
            for s in [-1,1]:
                stroke('Long tong rail',[(s*.023,-.012,-.060),(s*.036,-.018,-length*.56),(s*.052,-.032,-length*.88)],.013,steel,grip)
                stroke('Wide rounded tong jaw',[(s*.052,-.032,-length*.87),(s*.064,-.039,-length*.96),(s*.055,-.054,-length)],.018,paper,grip)
        if sg>0 and style==2:
            pouch=empty('Handbag',(0,-.034,-h+.035),holder)
            stroke('Bag handle',[(-.050,0,-.111),(-.047,0,.00),(.048,0,0),(.057,0,-.112)],.012,rose,pouch)
            bag=orb('Cinnamon satchel',(.006,0,-.165),(.106,.068,.102),gold,pouch,.008)
            orb('Soft rose satchel flap',(.006,-.046,-.131),(.104,.036,.054),rose,pouch,.004)
    head=empty('Portrait',(0,0,headZ),root)
    orb('Neck',(0,0,-.275),(.106,.092,.103),skin,head,.008)
    orb('Soft rounded face',(0,-.068,-.014),(.284,.202,.251),skin,head,.012)
    # Back hair and an outlined cap; the face remains open all the way to the ears.
    orb('Rounded hair crown',(0,.020,.072),(.301,.236,.241),hair[style],head,.012)
    # Pull the crown behind the facial surface. Side strands provide the visible fringe.
    cap=next(o for o in head.children if o.name=='Rounded hair crown');cap.location.y=.065
    rim=next(o for o in head.children if o.name=='Rounded hair crown Ink');rim.location.y=.065
    if child or adult:
        if child:
            orb('Long rounded hair',(0,.135,-.176),(.221,.146,.482),hair[style],head,.009)
        else:
            orb('Shoulder-length hair',(0,.133,-.063),(.231,.157,.247),hair[style],head,.009)
            for s in [-1,1]:
                o=orb('Shoulder-length curled ends',(s*.188,.090,-.161),(.058,.108,.140),hair[style],head,.007)
                o.rotation_euler.y=s*.15
    else:orb('Rounded bob',(0,.124,-.068),(.276,.130,.242),hair[style],head,.011)
    # A sculpted forelock across the forehead; individual hems keep the cast recognizable.
    front=[
      [(-.227,.105),(-.189,.122),(-.140,.080),(-.069,.063),(.010,.082),(.078,.111),(.153,.127),(.217,.106)],
      [(-.220,.102),(-.172,.075),(-.118,.069),(-.063,.081),(-.021,.072),(.055,.068),(.115,.073),(.178,.078),(.220,.105)],
      [(-.220,.098),(-.160,.105),(-.106,.077),(-.046,.067),(.027,.098),(.092,.127),(.162,.105),(.219,.073)]
    ][style]
    crown=[(.193,.155),(.160,.188),(.116,.215),(.062,.234),(0,.243),(-.073,.229),(-.134,.208),(-.183,.169),(-.217,.131)]
    orb('Forelock volume',(0,-.095,.171),(.222,.119,.084),hair[style],head)
    pts=front+crown
    core.cloth_transfer('Forehead-covering bangs',core.path_sample(pts+[pts[0]],4)[:-1],
                        lambda x,z:facialx(x,z)-.026,hair[style],head,4)
    for j,piece in enumerate([[(-.145,.167),(-.111,.153),(-.073,.135)],[(-.032,.185),(.013,.163),(.049,.134)]]):
        stroke('Soft brush fringe highlight',[(x,facialx(x,z)-.032,z) for x,z in core.path_sample(piece,4)],.0045,hairlight[style],head,True)
    for sg in [-1,1]:
        orb('Soft ear',(sg*.271,-.057,-.054),(.056,.063,.077),skin,head,.008)
        if style==2:
            o=orb('Bob side curl',(sg*.249,-.053,-.043),(.054,.101,.209),hair[style],head,.008);o.rotation_euler.y=-sg*.136
        else:
            o=orb('Side strand',(sg*.223,-.092,.106),(.064,.119,.104),hair[style],head,.006);o.rotation_euler.y=-sg*.35
        face_patch('Soft circular blush',sg*.164,-.085,.038,.029,cheek,head)
        if style==2:
            cr=core.oval(sg*.116,-.011,.076,.049,-sg*.04)[::2]
            stroke('Plum round spectacles',[(x,facialx(x,z)-.020,z) for x,z in [*cr,cr[0]]],.010,hair[2],head,True)
            orb('Gentle open eye',(sg*.109,facialx(sg*.109,-.009)-.009,-.009),(.015,.011,.021),ink,head)
        else:
            line_on_face('Quiet smiling eye',[(sg*x,z) for x,z in [(.074,.014),(.091,.031),(.119,.034),(.148,.018)]],.0095,ink,head)
    line_on_face('Small friendly smile',[(-.054,-.091),(-.028,-.11),(0,-.116),(.028,-.111),(.052,-.091)],.009,ink,head)
    if style==2:line_on_face('Spectacle bridge',[(-.042,-.018),(0,-.002),(.042,-.018)],.008,hair[2],head)
    if child:
        shell('Ivory cap',[(.204,.244,.198),(.218,.282,.228),(.255,.280,.227),(.298,.230,.189),(.338,.137,.120),(.352,.006,.006)],cream,head,42,.009)
        orb('Rounded cap brim',(0,-.156,.212),(.225,.151,.034),paper,head,.008)
    elif adult:
        for s in [-1,1]:
            o=orb('Ivory ribbon bow',(s*.105,.294,.127),(.107,.040,.053),cream,head,.007);o.rotation_euler.y=s*.27
        orb('Ribbon knot',(0,.328,.128),(.044,.031,.046),gold,head,.006)
    b.ops.export_scene.gltf(filepath=str(dest/(key+'.glb')),export_format='GLB',export_yup=True,export_animations=False,export_apply=True)
    sc=b.context.scene;sc.render.engine='BLENDER_WORKBENCH';sc.render.film_transparent=True
    d=sc.display.shading;d.light='STUDIO';d.studio_light='paint.sl';d.color_type='MATERIAL'
    d.show_shadows=False;d.show_cavity=False;d.show_specular_highlight=False;d.show_object_outline=False;d.show_backface_culling=True
    sc.view_settings.view_transform='Standard'
    b.ops.object.camera_add();cam=b.context.object;sc.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=2.32 if not child else 1.97
    sc.render.image_settings.color_mode='RGBA'
    top=1.03 if not child else .86
    def draw(p,angle,width,height,lift):
        cam.location=(8*sin(angle),-8*cos(angle),lift);cam.rotation_euler=(Vector((0,0,top))-cam.location).to_track_quat('-Z','Y').to_euler()
        sc.render.resolution_x=width;sc.render.resolution_y=height;sc.render.resolution_percentage=100
        sc.render.filepath=str(p);b.ops.render.render(write_still=True)
    draw(renders/(key+'-portrait.png'),-.18,380,480,2.0)
    for step in range(3):
        wave=[0,-1,1][step]
        for j,o in enumerate(joints):o.rotation_euler.x=wave*([.39,-.23,-.39,.23][j])
        for angle in range(8):draw(renders/(f'{key}-{step}-{angle}.png'),angle*pi/4,128,156,4)
keys=['kurari','ai','maisy']
chosen=set(sys.argv[sys.argv.index('--')+1:]) if '--' in sys.argv else set(keys)
for j,n in enumerate(keys):
    if n in chosen:modeling(j,n)
