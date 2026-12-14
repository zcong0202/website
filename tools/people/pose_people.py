# Pose the low-poly male (tools/people/src_asset/human_male.blend, user-supplied 2026-12-14) into four figures
# for Breathing Light: man standing (mid-step), woman standing, man sitting (hands on knees), woman sitting (legs crossed).
# The woman is derived from the same mesh (narrower shoulders, wider hips, hair). Rigging is a hand-written linear-blend
# skin (no armature in the source). User asks 2026-12-14: "你在这个基础上改可以吗".
# Run: D:\Blender\blender.exe -b --factory-startup --disable-autoexec src_asset\human_male.blend -P pose_people.py -- <out_dir> <preview_png>
# Output: <out_dir>/{man_stand,woman_stand,man_sit,woman_sit}.glb (metres, Y-up after glTF export, feet at y=0) + preview PNGs.
import bpy, bmesh, sys, math
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index('--') + 1:]
OUT, PREVIEW = argv[0], argv[1]
BEIGE = (0.86, 0.60, 0.42, 1)

src = bpy.data.objects['male']
bpy.context.view_layer.objects.active = src
for m in list(src.modifiers): bpy.ops.object.modifier_apply(modifier=m.name)
REST = [v.co.copy() for v in src.data.vertices]
H = max(v.z for v in REST)                                  # 17.34 units
def zs(lo, hi, xlo, xhi):
    sel = [v for v in REST if lo <= v.z <= hi and xlo <= abs(v.x) <= xhi]
    return sum(v.z for v in sel) / max(1, len(sel))
SH_Z = zs(13.0, 15.5, 2.6, 3.4)                             # arm axis height near the shoulder
ARM_END = max(v.x for v in REST)

# joints (rest, Blender units of the source); P = +x side, N = -x side
J = {'pelvis': Vector((0, 0, 9.3)), 'spine': Vector((0, 0, 11.0)), 'chest': Vector((0, 0, 12.9)),
     'neck': Vector((0, 0, 14.9)), 'head': Vector((0, 0, 15.5)), 'top': Vector((0, 0, H))}
for s, sg in (('P', 1), ('N', -1)):
    J['hip' + s] = Vector((sg * 0.9, 0, 9.2)); J['knee' + s] = Vector((sg * 0.88, 0, 4.85))
    J['ankle' + s] = Vector((sg * 0.88, 0.1, 0.95)); J['toe' + s] = Vector((sg * 0.9, -1.4, 0.2))
    J['sho' + s] = Vector((sg * 1.75, 0, SH_Z)); J['elb' + s] = Vector((sg * 4.85, 0, SH_Z))
    J['wri' + s] = Vector((sg * 7.45, 0, SH_Z)); J['fin' + s] = Vector((sg * ARM_END, 0, SH_Z))
# bones: name -> (head joint, tail joint, parent)
B = {'pelvis': ('pelvis', 'spine', None), 'spine': ('spine', 'chest', 'pelvis'), 'chest': ('chest', 'neck', 'spine'),
     'neck': ('neck', 'head', 'chest'), 'head': ('head', 'top', 'neck')}
for s in 'PN':
    B['thigh' + s] = ('hip' + s, 'knee' + s, 'pelvis'); B['shin' + s] = ('knee' + s, 'ankle' + s, 'thigh' + s)
    B['foot' + s] = ('ankle' + s, 'toe' + s, 'shin' + s)
    B['upper' + s] = ('sho' + s, 'elb' + s, 'chest'); B['fore' + s] = ('elb' + s, 'wri' + s, 'upper' + s)
    B['hand' + s] = ('wri' + s, 'fin' + s, 'fore' + s)
ORDER = ['pelvis', 'spine', 'chest', 'neck', 'head'] + [b + s for s in 'PN' for b in ('thigh', 'shin', 'foot', 'upper', 'fore', 'hand')]

def seg_d(p, a, b):
    ab = b - a; t = max(0, min(1, (p - a).dot(ab) / ab.length_squared)); return (p - (a + ab * t)).length
def allowed(v, bn):
    side = bn[-1] if bn[-1] in 'PN' and bn not in ('spine',) else None
    if bn.startswith(('thigh', 'shin', 'foot')):
        return v.z < 9.9 and abs(v.x) > 0.05 and (v.x > 0) == (side == 'P')
    if bn.startswith(('upper', 'fore', 'hand')):
        return abs(v.x) > 1.25 and v.z > 12.0 and (v.x > 0) == (side == 'P')
    return not (v.z < 8.2 and abs(v.x) > 0.2)               # torso does not reach down the legs
WEIGHTS = []
for v in REST:
    ds = sorted(((seg_d(v, J[B[b][0]], J[B[b][1]]), b) for b in ORDER if allowed(v, b)))[:2]
    if len(ds) == 1 or ds[1][0] > ds[0][0] * 2.2: WEIGHTS.append([(ds[0][1], 1.0)]); continue
    w = [(b, 1 / (d + 0.15) ** 4) for d, b in ds]; t = sum(x for _, x in w)
    WEIGHTS.append([(b, x / t) for b, x in w])

def R(axis, deg): return Matrix.Rotation(math.radians(deg), 4, axis)
def pose_mats(rot):
    M = {}
    for b in ORDER:
        h = J[B[b][0]]; loc = Matrix.Translation(h) @ rot.get(b, Matrix()) @ Matrix.Translation(-h)
        M[b] = (M[B[b][2]] @ loc) if B[b][2] else loc
    return M

def female(co):
    """Shape the woman from the male rest mesh: narrower shoulders and waist, wider hips, small chest."""
    c = co.copy(); ax = abs(c.x); sg = 1 if c.x >= 0 else -1
    if c.z > 12.0: c.x -= sg * min(ax, 2.4) * 0.14 * min(1, (c.z - 12.0) / 0.6)   # narrower shoulders; arms follow, no step
    if 10.2 < c.z <= 12.3 and ax < 2.4: c.x *= 0.86 + (12.3 - c.z) / 2.1 * -0.02
    if 8.0 < c.z <= 10.2: c.x *= 1.12; c.y *= 1.05
    if 5.0 < c.z <= 8.0: c.x *= 1.0 + 0.12 * (c.z - 5.0) / 3.0          # thighs taper back to the knee
    if 12.6 < c.z < 13.9 and c.y < -0.4 and 0.3 < ax < 1.5: c.y -= 0.15
    return c

def build(name, rot, is_f, height, sit):
    me = src.data.copy(); ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    base = [female(c) for c in REST] if is_f else REST
    M = pose_mats(rot)
    for i, v in enumerate(me.vertices):
        p = Vector((0, 0, 0))
        for b, w in WEIGHTS[i]: p += (M[b] @ base[i]) * w
        v.co = p
    if is_f:                                                            # hair: close cap over the crown plus a low bun
        bm = bmesh.new()
        for r, sc_, c in ((1.0, (1.0, 1.08, 0.9), (0, 0.18, 16.62)), (0.5, (1.0, 0.9, 0.85), (0, 1.0, 15.95))):
            g = bmesh.ops.create_uvsphere(bm, u_segments=8, v_segments=6, radius=r)['verts']
            bmesh.ops.scale(bm, vec=sc_, verts=g); bmesh.ops.translate(bm, vec=c, verts=g)
        Mh = M['head']; [setattr(v, 'co', Mh @ v.co) for v in bm.verts]
        hm = bpy.data.meshes.new(name + '_hair'); bm.to_mesh(hm); bm.free()
        bm2 = bmesh.new(); bm2.from_mesh(me); bm2.from_mesh(hm); bm2.to_mesh(me); bm2.free()
    s = height / H
    for v in me.vertices: v.co *= s
    zmin = min(v.co.z for v in me.vertices)
    for v in me.vertices: v.co.z -= zmin
    me.materials.clear()
    mat = bpy.data.materials.new(name + '_mat'); mat.use_nodes = True
    bsdf = mat.node_tree.nodes['Principled BSDF']; bsdf.inputs['Base Color'].default_value = BEIGE; bsdf.inputs['Roughness'].default_value = 0.85
    me.materials.append(mat)
    for p in me.polygons: p.use_smooth = False; p.material_index = 0
    if sit:   # height of the seat contact: lowest point of the buttocks (pelvis-weighted verts)
        seat = min(me.vertices[i].co.z for i, w in enumerate(WEIGHTS) if w[0][0] == 'pelvis' and i < len(REST))
        print(name, 'seat contact z', round(seat, 3))
    print(name, 'height', round(max(v.co.z for v in me.vertices), 3), 'faces', len(me.polygons))
    return ob

ARMS = lambda a, f=0, swing=0: {'upperP': R('Y', a) @ R('Z', -swing), 'upperN': R('Y', -a) @ R('Z', swing),
                                'foreP': R('Z', -f), 'foreN': R('Z', f)}
POSES = {
  'man_stand': ({**ARMS(80, 8, 6), 'upperN': R('Y', -80) @ R('Z', -10), 'foreN': R('Z', 4),
                 'thighP': R('X', -16), 'shinP': R('X', 6), 'footP': R('X', 8),
                 'thighN': R('X', 14), 'shinN': R('X', 22), 'footN': R('X', -10), 'spine': R('X', -2)}, False, 1.76, False),
  'woman_stand': ({**ARMS(82, 6, 3), 'thighP': R('Y', 2), 'thighN': R('Y', -2), 'head': R('X', -3)}, True, 1.64, False),
  'man_sit': ({'upperP': R('Y', 80) @ R('Z', -26), 'upperN': R('Y', -80) @ R('Z', 26),
               'foreP': R('X', 38) @ R('Z', -42), 'foreN': R('X', 38) @ R('Z', 42),
               'spine': R('X', 9), 'chest': R('X', 5), 'head': R('X', -8),
               'thighP': R('Y', -5) @ R('X', -78), 'thighN': R('Y', 5) @ R('X', -78),
               'shinP': R('X', 80), 'shinN': R('X', 80), 'footP': R('X', -4), 'footN': R('X', -4)}, False, 1.76, True),
  'woman_sit': ({'upperP': R('Y', 82) @ R('Z', -12), 'upperN': R('Y', -82) @ R('Z', 12),
                 'foreP': R('X', 42) @ R('Z', -108), 'foreN': R('X', 42) @ R('Z', 108),
                 'spine': R('X', 5), 'head': R('X', 6),
                 'thighN': R('Y', 3) @ R('X', -80), 'shinN': R('X', 80),
                 'thighP': R('Z', -22) @ R('X', -96), 'shinP': R('X', 62) @ R('Y', -8), 'footP': R('X', 20)}, True, 1.64, True),
}
objs = []
for name, (rot, is_f, h, sit) in POSES.items():
    ob = build(name, rot, is_f, h, sit); objs.append(ob)
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
    bpy.ops.export_scene.gltf(filepath=f'{OUT}/{name}.glb', use_selection=True, export_format='GLB', export_apply=True)
src.hide_render = True

# preview
for o in [o for o in bpy.data.objects if o.type in ('CAMERA', 'LIGHT')]: bpy.data.objects.remove(o)
for i, ob in enumerate(objs): ob.location.x = (i - 1.5) * 0.9
bpy.ops.mesh.primitive_cube_add(size=1, location=(0.9, 0.12, 0.25)); bench = bpy.context.object; bench.scale = (2.0, 0.42, 0.5)
fm = bpy.data.materials.new('floor'); fm.use_nodes = True
fm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.35, 0.1, 0.08, 1)
bm_ = bpy.data.materials.new('bench'); bm_.use_nodes = True
bm_.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.5, 0.5, 0.52, 1); bench.data.materials.append(bm_)
bpy.ops.mesh.primitive_plane_add(size=30); bpy.context.object.data.materials.append(fm)
bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 4, 6), rotation=(math.radians(90), 0, 0)); bpy.context.object.data.materials.append(fm)
bpy.ops.object.light_add(type='SUN', rotation=(math.radians(50), math.radians(-25), math.radians(-30))); bpy.context.object.data.energy = 3.5
bpy.ops.object.light_add(type='AREA', location=(-2, -3, 3)); bpy.context.object.data.energy = 300; bpy.context.object.data.size = 4
bpy.ops.object.camera_add(); cam = bpy.context.object; cam.data.lens = 50; bpy.context.scene.camera = cam
sc = bpy.context.scene
eng = [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items]
sc.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in eng else 'BLENDER_EEVEE'
sc.render.resolution_x, sc.render.resolution_y = 1600, 900
sc.world = bpy.data.worlds.new('w'); sc.world.color = (0.25, 0.08, 0.06)
for loc, rot, suffix in (((3.4, -4.6, 1.5), (82, 0, 36), ''), ((0, -6.2, 0.95), (88, 0, 0), '_front'), ((6.2, 0.1, 0.95), (88, 0, 90), '_side')):
    cam.location = loc; cam.rotation_euler = tuple(math.radians(a) for a in rot)
    sc.render.filepath = PREVIEW.replace('.png', suffix + '.png'); bpy.ops.render.render(write_still=True)
print('done')
