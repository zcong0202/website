# Build four low-poly faceted people for the Breathing Light 3D bus stop (C1Station).
# Method: a joint skeleton -> Skin modifier -> Subdivision -> Decimate (collapse, triangulate) -> flat shading.
# No downloaded assets. Style after user reference screenshots 2026-12-14 (beige, faceted, archviz figures).
# Run:  D:\Blender\blender.exe -b --factory-startup -P build_people.py -- <out_dir> <preview_png>
# Output: <out_dir>/{man_stand,woman_stand,man_sit,woman_sit}.glb and one preview render. Safe to rerun.
import bpy, sys, math

argv = sys.argv[sys.argv.index('--') + 1:]
OUT, PREVIEW = argv[0], argv[1]
RS = 1.4    # radius scale: Subdivision 2 shrinks the Skin hull by about a third
BEIGE = (0.86, 0.58, 0.40, 1)   # warm beige under AgX, like the reference

# joints in three.js space (x right, y up, z toward the viewer), metres; figure faces +z
def V(x, y, z): return (x, -z, y)          # three.js -> Blender (z up)

# name: (pos, radius_x, radius_y)
def man_stand():
    J = {
      'pelvis': ((0, .98, 0), .155, .11), 'waist': ((0, 1.13, .01), .145, .1), 'chest': ((0, 1.33, .015), .17, .115),
      'neck': ((0, 1.5, .01), .055, .055), 'chin': ((0.0, 1.545, 0.045), .065, .07), 'head': ((0.0, 1.62, 0.03), .1, .11), 'top': ((0.0, 1.695, 0.020), .085, .09),
      'shL': ((-.2, 1.44, 0), .065, .065), 'shR': ((.2, 1.44, 0), .065, .065),
      'slL': ((-.215, 1.33, -.01), .062, .062), 'slR': ((.215, 1.33, .01), .062, .062),        # T-shirt sleeve edge
      'elL': ((-.235, 1.11, -.04), .043, .043), 'elR': ((.225, 1.11, .05), .043, .043),
      'wrL': ((-.24, .86, -.01), .033, .033), 'wrR': ((.2, .87, .12), .033, .033),
      'haL': ((-.24, .77, 0), .042, .028), 'haR': ((.19, .78, .15), .042, .028),
      'hiL': ((-.1, .95, 0), .1, .1), 'hiR': ((.1, .95, 0), .1, .1),
      'knL': ((-.11, .52, .06), .068, .068), 'knR': ((.12, .52, -.05), .068, .068),
      'anL': ((-.11, .09, -.02), .055, .055), 'anR': ((.13, .12, -.16), .055, .055),
      'toL': ((-.12, .03, .13), .045, .035), 'toR': ((.14, .03, -.04), .045, .035),
    }
    return J
def woman_stand():
    J = {
      'pelvis': ((0, .93, 0), .165, .11), 'waist': ((0, 1.08, .005), .12, .09), 'chest': ((0, 1.27, .02), .15, .115),
      'neck': ((0, 1.42, .01), .048, .048), 'chin': ((0.0, 1.455, 0.035), .065, .07), 'head': ((0.0, 1.53, 0.02), .1, .11), 'top': ((0.0, 1.605, 0.010), .085, .09),
      'hair': ((0, 1.5, -.05), .085, .07),
      'shL': ((-.17, 1.37, 0), .055, .055), 'shR': ((.17, 1.37, 0), .055, .055),
      'elL': ((-.2, 1.05, -.01), .038, .038), 'elR': ((.2, 1.05, -.01), .038, .038),
      'wrL': ((-.21, .82, .02), .03, .03), 'wrR': ((.21, .82, .03), .03, .03),
      'haL': ((-.21, .74, .03), .038, .025), 'haR': ((.21, .74, .04), .038, .025),
      'hiL': ((-.095, .9, 0), .105, .1), 'hiR': ((.095, .9, 0), .105, .1),
      'knL': ((-.08, .49, .02), .062, .062), 'knR': ((.09, .49, .03), .062, .062),
      'anL': ((-.08, .08, -.01), .045, .045), 'anR': ((.1, .08, .0), .045, .045),
      'toL': ((-.1, .03, .12), .04, .03), 'toR': ((.13, .03, .12), .04, .03),
    }
    return J
def man_sit():
    J = {
      'pelvis': ((0, .64, -.05), .16, .12), 'waist': ((0, .79, -.06), .145, .1), 'chest': ((0, 1.0, -.055), .17, .115),
      'neck': ((0, 1.16, -.04), .055, .055), 'chin': ((0.0, 1.205, 0.005), .065, .07), 'head': ((0.0, 1.28, -0.01), .1, .11), 'top': ((0.0, 1.355, -0.020), .085, .09),
      'shL': ((-.2, 1.1, -.06), .065, .065), 'shR': ((.2, 1.1, -.06), .065, .065),
      'slL': ((-.22, .99, -.04), .062, .062), 'slR': ((.22, .99, -.04), .062, .062),
      'elL': ((-.25, .84, .06), .043, .043), 'elR': ((.25, .84, .06), .043, .043),
      'wrL': ((-.18, .66, .3), .033, .033), 'wrR': ((.18, .66, .3), .033, .033),
      'haL': ((-.16, .62, .38), .042, .028), 'haR': ((.16, .62, .38), .042, .028),
      'hiL': ((-.1, .6, -.02), .1, .1), 'hiR': ((.1, .6, -.02), .1, .1),
      'knL': ((-.14, .6, .42), .068, .068), 'knR': ((.14, .6, .42), .068, .068),
      'anL': ((-.16, .09, .46), .055, .055), 'anR': ((.16, .09, .46), .055, .055),
      'toL': ((-.17, .03, .6), .045, .035), 'toR': ((.17, .03, .6), .045, .035),
    }
    return J
def woman_sit():
    J = {
      'pelvis': ((0, .64, -.04), .17, .12), 'waist': ((0, .78, -.05), .12, .09), 'chest': ((0, .97, -.04), .15, .115),
      'neck': ((0, 1.11, -.02), .048, .048), 'chin': ((0.0, 1.145, 0.035), .065, .07), 'head': ((0.0, 1.22, 0.02), .1, .11), 'top': ((0.0, 1.295, 0.010), .085, .09),
      'hair': ((0, 1.19, -.04), .085, .07),
      'shL': ((-.17, 1.06, -.04), .055, .055), 'shR': ((.17, 1.06, -.04), .055, .055),
      'elL': ((-.2, .84, .02), .038, .038), 'elR': ((.2, .84, .02), .038, .038),
      'wrL': ((-.07, .72, .26), .03, .03), 'wrR': ((.08, .72, .27), .03, .03),
      'haL': ((-.02, .71, .32), .038, .025), 'haR': ((.03, .71, .33), .038, .025),
      'hiL': ((-.095, .6, -.02), .11, .1), 'hiR': ((.095, .6, -.02), .11, .1),
      # legs crossed: right over left
      'knL': ((-.09, .6, .42), .066, .066), 'knR': ((.02, .7, .42), .066, .066),
      'anL': ((-.1, .09, .44), .045, .045), 'anR': ((-.13, .33, .56), .045, .045),
      'toL': ((-.11, .03, .58), .04, .03), 'toR': ((-.17, .28, .69), .04, .03),
    }
    return J

EDGES = [('pelvis', 'waist'), ('waist', 'chest'), ('chest', 'neck'), ('neck', 'chin'), ('chin', 'head'), ('head', 'top'),
         ('chest', 'shL'), ('chest', 'shR'), ('pelvis', 'hiL'), ('pelvis', 'hiR')]
for s in 'LR':
    EDGES += [('hi' + s, 'kn' + s), ('kn' + s, 'an' + s), ('an' + s, 'to' + s), ('el' + s, 'wr' + s), ('wr' + s, 'ha' + s)]

def build(name, J, ratio):
    E = list(EDGES)
    for s in 'LR':
        if 'sl' + s in J: E += [('sh' + s, 'sl' + s), ('sl' + s, 'el' + s)]
        else: E += [('sh' + s, 'el' + s)]
    if 'hair' in J: E += [('head', 'hair')]
    names = list(J)
    me = bpy.data.meshes.new(name)
    me.from_pydata([V(*J[n][0]) for n in names], [(names.index(a), names.index(b)) for a, b in E], [])
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    sk = ob.modifiers.new('skin', 'SKIN'); sk.branch_smoothing = 0.6
    for i, n in enumerate(names):
        d = me.skin_vertices[0].data[i]; d.radius = (J[n][1] * RS, J[n][2] * RS); d.use_root = (n == 'pelvis')
    ob.modifiers.new('sub', 'SUBSURF').levels = 2
    dec = ob.modifiers.new('dec', 'DECIMATE'); dec.ratio = ratio; dec.use_collapse_triangulate = True
    bpy.context.view_layer.objects.active = ob; ob.select_set(True)
    for m in list(ob.modifiers): bpy.ops.object.modifier_apply(modifier=m.name)
    bpy.ops.object.shade_flat()
    mat = bpy.data.materials.new(name + '_mat'); mat.use_nodes = True
    mat.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = BEIGE
    mat.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.85
    ob.data.materials.append(mat)
    ob.select_set(False)
    return ob

bpy.ops.wm.read_factory_settings(use_empty=True)
figs = [('man_stand', man_stand()), ('woman_stand', woman_stand()), ('man_sit', man_sit()), ('woman_sit', woman_sit())]
objs = []
for name, J in figs:
    ob = build(name, J, 0.07)
    print(name, 'tris', sum(len(p.vertices) - 2 for p in ob.data.polygons))
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True)
    bpy.ops.export_scene.gltf(filepath=f'{OUT}/{name}.glb', use_selection=True, export_format='GLB', export_apply=True)
    objs.append(ob)

# preview: four figures in a row on a warm backdrop, like the reference
for i, ob in enumerate(objs): ob.location.x = (i - 1.5) * 0.85
bpy.ops.mesh.primitive_cube_add(size=1, location=(0.85, 0.05, 0.52)); b = bpy.context.object; b.scale = (1.9, 0.45, 0.06)
bpy.ops.mesh.primitive_plane_add(size=20, location=(0, 0, 0))
floor = bpy.context.object; fm = bpy.data.materials.new('floor'); fm.use_nodes = True
fm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.35, 0.1, 0.08, 1); floor.data.materials.append(fm)
bpy.ops.mesh.primitive_plane_add(size=20, location=(0, 3, 5), rotation=(math.radians(90), 0, 0))
wall = bpy.context.object; wall.data.materials.append(fm)
bpy.ops.object.light_add(type='SUN', rotation=(math.radians(50), math.radians(-25), math.radians(-30))); bpy.context.object.data.energy = 3.5
bpy.ops.object.light_add(type='AREA', location=(-2, -3, 3)); bpy.context.object.data.energy = 300; bpy.context.object.data.size = 4
bpy.ops.object.camera_add(location=(3.2, -4.4, 1.5), rotation=(math.radians(82), 0, math.radians(36)))
cam = bpy.context.object; cam.data.lens = 50; bpy.context.scene.camera = cam
sc = bpy.context.scene; sc.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items] else 'BLENDER_EEVEE'
sc.render.resolution_x, sc.render.resolution_y = 1600, 900
sc.world = bpy.data.worlds.new('w'); sc.world.color = (0.25, 0.08, 0.06)
sc.render.filepath = PREVIEW
bpy.ops.render.render(write_still=True)
cam.location = (0, -6.0, 1.0); cam.rotation_euler = (math.radians(88), 0, 0)
sc.render.filepath = PREVIEW.replace('.png', '_front.png')
bpy.ops.render.render(write_still=True)
print('done')
