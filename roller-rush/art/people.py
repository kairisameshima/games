"""Onlookers and strollers for the promenade, dressed and posed with the skater's own body, cloth and rig tools.

blender -b --python art/people.py -- [wardrobe] [name ...]
`wardrobe` rebuilds the draped clothes. Names limit the export to those people, for previews.
"""
import math
import sys
from collections.abc import Callable
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

ART = Path(__file__).parent
sys.path[:0] = [str(ART), str(ART / 'skater')]
import cloth
import cloth_tools as cut
import kit
import look
import rig

WORK = Path('/tmp/rr-art/people')
OUTPUT = ART.parent / 'src' / 'assets' / 'people.glb'
MALE_HEIGHT = 1.79
TRIANGLES = 5200

SKINS = {'fair': 0xE0A988, 'tan': 0xC98C66, 'olive': 0xB9805A, 'brown': 0x8C5637, 'deep': 0x5E3826}


# --- Bodies -------------------------------------------------------------------------------------------------------

def male_shape() -> tuple[np.ndarray, dict[str, np.ndarray]]:
    """Positions of the male body and eyes, scaled to height and with a slightly smaller head."""
    body, eyes = rig.append_base('male')
    shapes = {'body': rig.positions(body.data), **{side: rig.positions(eye.data) for side, eye in eyes.items()}}
    scale = MALE_HEIGHT / np.ptp(shapes['body'][:, 2])
    pivot = np.array([0, -0.02, MALE_HEIGHT * 0.835])
    for name, co in shapes.items():
        co = co * scale
        head = rig.smoothstep(MALE_HEIGHT * 0.81, MALE_HEIGHT * 0.86, co[:, 2]) if name == 'body' else np.ones(len(co))
        shapes[name] = pivot + (co - pivot) * (1 - 0.1 * head)[:, None]
    for obj in (body, *eyes.values()):
        bpy.data.objects.remove(obj)
    return shapes.pop('body'), shapes


def cast(gender: str) -> None:
    """Loads the rigged skater body. For men, moves its vertices and joints onto the male shape."""
    rig.load('body')
    if gender == 'female':
        return
    body, armature = bpy.data.objects['body'], bpy.data.objects['rig']
    before = rig.positions(body.data)
    after, eyes = male_shape()
    rig.place(body.data, after)
    for side, co in eyes.items():
        eye = bpy.data.objects['eye' + side]
        old = rig.positions(eye.data)
        middle, target = (old.max(0) + old.min(0)) / 2, (co.max(0) + co.min(0)) / 2
        rig.place(eye.data, target + (old - middle) * np.ptp(co[:, 0]) / np.ptp(old[:, 0]))
    move = after - before
    bpy.context.view_layer.objects.active = armature
    bpy.ops.object.mode_set(mode='EDIT')
    for bone in armature.data.edit_bones:
        for end in ('head', 'tail'):
            point = np.array(getattr(bone, end))
            # A joint travels with the ring of skin around it.
            share = np.exp(-(np.linalg.norm(before - point, axis=1) / 0.055) ** 2) + 1e-9
            setattr(bone, end, Vector(point + (share[:, None] * move).sum(0) / share.sum()))
    bpy.ops.object.mode_set(mode='OBJECT')


def marks() -> dict[str, float]:
    bones = bpy.data.objects['rig'].data.bones
    hip, knee = bones['thighL'].head_local.z, bones['shinL'].head_local.z
    co = rig.positions(bpy.data.objects['body'].data)
    fork = co[(np.abs(co[:, 0]) < 0.008) & (co[:, 2] > knee + 0.1), 2].min()
    return {'hip': hip, 'knee': knee, 'ankle': bones['footL'].head_local.z, 'waist': hip + 0.125, 'crotch': float(fork),
            'neck': bones['neck'].head_local.z, 'shoulder': bones['armL'].head_local.z}


# --- Wardrobe -----------------------------------------------------------------------------------------------------

def cut_sleeve(obj: bpy.types.Object, side: str, share: float) -> None:
    """Shortens one sleeve. `share` runs from the shoulder (0) to the wrist (1)."""
    bones = bpy.data.objects['rig'].data.bones
    shoulder, elbow, wrist = (Vector(bones[n + side].head_local) for n in ('arm', 'fore', 'hand'))
    point = shoulder.lerp(elbow, share * 2) if share < 0.5 else elbow.lerp(wrist, share * 2 - 1)
    normal = (shoulder - elbow if share < 0.5 else elbow - wrist).normalized()

    bm = bmesh.new()
    bm.from_mesh(obj.data)
    # Hips lie beyond the plane too, so only faces that hug the arm may be cut.
    faces = [f for f in bm.faces if limb_distance(f.calc_center_median(), shoulder, elbow, wrist) < 0.088 and f.calc_center_median().x * shoulder.x > 0]
    geometry = list({*faces, *(e for f in faces for e in f.edges), *(v for f in faces for v in f.verts)})
    bmesh.ops.bisect_plane(bm, geom=geometry, plane_co=point, plane_no=normal, clear_inner=True, dist=1e-5)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    bm.to_mesh(obj.data)
    bm.free()


def limb_distance(p: Vector, shoulder: Vector, elbow: Vector, wrist: Vector) -> float:
    def to_segment(a: Vector, b: Vector) -> float:
        t = min(max((p - a).dot(b - a) / (b - a).length_squared, 0), 1)
        return (p - a.lerp(b, t)).length
    return min(to_segment(shoulder, elbow), to_segment(elbow, wrist))


def shear_cut(obj: bpy.types.Object, axis: int, limit: Callable[[np.ndarray], np.ndarray], sign: float = 1.0) -> None:
    """Removes cloth where coordinate `axis` times `sign` exceeds `limit(position)`, leaving a smooth curved edge.

    Shearing the mesh turns the curve into a plane, which cuts cleanly, and the shear is then undone.
    """
    co = rig.positions(obj.data)
    co[:, axis] = co[:, axis] * sign - limit(co)
    rig.place(obj.data, co)
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    normal = Vector([-1.0 if i == axis else 0.0 for i in range(3)])
    bmesh.ops.bisect_plane(bm, geom=[*bm.verts, *bm.edges, *bm.faces], plane_co=(0, 0, 0), plane_no=normal, clear_inner=True, dist=1e-6)
    bm.to_mesh(obj.data)
    bm.free()
    co = rig.positions(obj.data)
    co[:, axis] = (co[:, axis] + limit(co)) * sign
    rig.place(obj.data, co)


def scoop(front: float, back: float, half: float) -> Callable[[np.ndarray], np.ndarray]:
    """Neckline height as a U in x, lower at the front than behind."""
    base = marks()['neck']

    def height(co: np.ndarray) -> np.ndarray:
        behind = rig.smoothstep(-0.045, 0.035, co[:, 1])
        return base - front + (front - back) * behind + 0.09 * np.minimum((np.abs(co[:, 0]) / half) ** 3, 9)
    return height


def armhole(inset: float) -> Callable[[np.ndarray], np.ndarray]:
    """Outer limit in x for a sleeveless top, opening out below the armpit."""
    shoulder = np.array(bpy.data.objects['rig'].data.bones['armL'].head_local)

    def reach(co: np.ndarray) -> np.ndarray:
        return shoulder[0] - inset + 3.0 * np.maximum(shoulder[2] - 0.082 - co[:, 2], 0) ** 1.0
    return reach


def top(name: str, sleeve: float, hem: float, ease: float, loose: float, neck: tuple[float, float, float] | None = None, frames: int = 34) -> bpy.types.Object:
    """Shirt, tank, hoodie or dress bodice. `hem` is height above the hip joint. `neck` scoops the neckline (front, back, half width)."""
    m = marks()
    # A hem below the fork would follow the legs apart.
    lowest = max(m['hip'] + hem, m['crotch'] + 0.03)
    regions = [rig.CHEST, rig.BELLY, rig.SHOULDER] + ([rig.UPPER_ARM] if sleeve else []) + ([rig.FOREARM] if sleeve > 0.5 else [])
    planes = [(Vector((0, 0, lowest)), Vector((0, 0, 1))), (Vector((0, -0.02, m['neck'] + 0.03)), Vector((0, 0.42, -1)).normalized())]
    if hem < 0.03:
        regions.append(rig.THIGH)
    obj = cut.cut_from_body(name, tuple(regions), planes)
    if neck:
        shear_cut(obj, 2, scoop(*neck))
    if sleeve > 0:
        for side in 'LR':
            cut_sleeve(obj, side, sleeve)
    else:
        for sign in (1.0, -1.0):
            shear_cut(obj, 0, armhole(0.016), sign)
    edges, degree, border = cut.neighbours(obj.data)
    co = cut.relax(rig.positions(obj.data), edges, degree, np.where(border, 0.0, 0.9), 22)
    rig.place(obj.data, co)
    shoulder = abs(bpy.data.objects['rig'].data.bones['armL'].head_local.x)
    away = np.abs(co[:, 0]) > shoulder + 0.012
    collar = rig.smoothstep(m['shoulder'] - 0.03, m['shoulder'] + 0.05, co[:, 2])
    along_arm = rig.smoothstep(shoulder - 0.02, shoulder + 0.07, np.abs(co[:, 0]))
    clearance = ease * (along_arm * 1.15 + (1 - along_arm) * (1 - 0.72 * collar)) + 0.004
    cloth.push_out(obj, clearance)
    if loose > 0:
        skin = rig.positions(bpy.data.objects['body'].data)
        trunk = skin[(np.abs(skin[:, 0]) < shoulder + 0.02) & (skin[:, 2] > lowest - 0.03) & (skin[:, 2] < m['shoulder'])]
        chest = m['shoulder'] - 0.12
        grip = np.where(away, 0, rig.smoothstep(chest + 0.09, chest - 0.02, co[:, 2]))
        cloth.hull_out(obj, grip, trunk, np.full(len(co), loose), hang=0.05)
    pins = np.where((collar > 0.5) | (sleeve == 0) & (co[:, 2] > m['shoulder'] - 0.09), border * 1.0, 0.0)
    cloth.drape(obj, pins, 0.015, 0.0, 3.5, frames, stiffness=30)
    tidy_hem(obj, lowest + 0.05)
    return obj


def bottom(name: str, hem: float, flare: float, frames: int = 24) -> bpy.types.Object:
    """Shorts or trousers. `hem` is an absolute height."""
    m = marks()
    planes = [(Vector((0, 0, m['waist'])), Vector((0, 0, -1))), (Vector((0, 0, hem)), Vector((0, 0, 1)))]
    regions = (rig.BELLY, rig.THIGH, rig.CHEST) + ((rig.SHIN, rig.ANKLE) if hem < m['knee'] + 0.02 else ())
    obj = cut.cut_from_body(name, regions, planes)
    edges, degree, border = cut.neighbours(obj.data)
    co = cut.relax(rig.positions(obj.data), edges, degree, np.where(border, 0, 0.9), 14)
    rig.place(obj.data, co)
    skin = rig.positions(bpy.data.objects['body'].data)
    skin = skin[(np.abs(skin[:, 0]) < 0.22) & (skin[:, 2] < m['waist'] + 0.06)]
    seat = co[:, 2] > m['crotch'] + 0.012
    seam = rig.smoothstep(0.012, 0.085, np.abs(co[:, 0]))
    grip = np.where(seat, rig.smoothstep(m['crotch'], m['crotch'] + 0.1, co[:, 2]) * (1 - seam) + seam, 0)
    cloth.hull_out(obj, grip, skin, np.full(len(co), 0.008))
    if flare > 0:
        width = flare * rig.smoothstep(m['crotch'], m['crotch'] - 0.16, co[:, 2]) + 0.006
        for sign in (1, -1):
            leg = (co[:, 0] * sign > 0) & ~seat
            inner = rig.smoothstep(0.01, 0.09, np.abs(co[:, 0]))
            cloth.hull_out(obj, leg, skin[skin[:, 0] * sign > 0.004], width * (0.3 + 0.7 * inner))
        rig.place(obj.data, cut.relax(rig.positions(obj.data), edges, degree, np.where(border, 0.15, 0.8), 7))
    cloth.push_out(obj, np.full(len(co), 0.005))
    if flare > 0:
        cloth.drape(obj, np.where(co[:, 2] > m['waist'] - 0.004, 1.0, 0.0), 0.0, 0.0, 9.0, frames, stiffness=45)
    return obj


def skirt(name: str, hem: float, flare: float) -> bpy.types.Object:
    """A soft cone from the waist, with folds that deepen toward the hem."""
    m = marks()
    around, down = 72, 16
    skin = rig.positions(bpy.data.objects['body'].data)
    ring = skin[np.abs(skin[:, 2] - m['waist'] + 0.01) < 0.012]
    ring = ring[np.abs(ring[:, 0]) < 0.2]
    middle, half = (ring.max(0) + ring.min(0)) / 2, np.ptp(ring, axis=0) / 2
    vertices, faces = [], []
    for j in range(down + 1):
        t = j / down
        z = m['waist'] + 0.004 + (hem - m['waist']) * t
        for i in range(around):
            a = 2 * np.pi * i / around
            fold = 1 + 0.075 * t ** 1.3 * np.sin(a * 11 + 0.6 * np.sin(a * 3)) + 0.03 * t * np.sin(a * 5 + 1)
            hips = 0.034 * np.sin(np.pi * min(t * 1.25, 1)) + flare * t
            vertices.append((middle[0] + np.cos(a) * (half[0] + 0.008 + hips) * fold, middle[1] + np.sin(a) * (half[1] + 0.012 + hips * 1.05) * fold, z))
    for j in range(down):
        for i in range(around):
            a, b = j * around + i, j * around + (i + 1) % around
            faces.append((a, a + around, b + around, b))
    return rig.object_from(name, np.array(vertices), faces)


UNTUCKED = ('tee', 'big', 'shirt', 'tank', 'hoodie')


def tidy_hem(obj: bpy.types.Object, below: float) -> None:
    """Draping leaves the free edge ragged. Smooths it along its own length and eases the rows above to match."""
    mesh = obj.data
    edges, degree, border = cut.neighbours(mesh)
    co = rig.positions(mesh)
    hem = border & (co[:, 2] < below)
    rim = edges[hem[edges[:, 0]] & hem[edges[:, 1]]]
    count = np.bincount(rim.ravel(), minlength=len(co)).astype(float)
    level = co[:, 2].copy()
    for _ in range(40):
        total = np.zeros(len(co))
        np.add.at(total, rim[:, 0], level[rim[:, 1]])
        np.add.at(total, rim[:, 1], level[rim[:, 0]])
        level = np.where(hem & (count > 0), 0.3 * level + 0.7 * total / np.maximum(count, 1), level)
    lift = level - co[:, 2]
    for _ in range(4):
        total = np.zeros(len(co))
        np.add.at(total, edges[:, 0], lift[edges[:, 1]])
        np.add.at(total, edges[:, 1], lift[edges[:, 0]])
        lift = np.where(hem, lift, total / degree)
    co[:, 2] += lift
    rig.place(mesh, cut.relax(co, edges, degree, np.where(hem, 0.0, rig.smoothstep(below + 0.03, below - 0.03, co[:, 2])), 3))


def clear_layer(obj: bpy.types.Object, under: list[bpy.types.Object]) -> None:
    """Moves a shirt outside whatever it hangs over."""
    graph = bpy.context.evaluated_depsgraph_get()
    co = rig.positions(obj.data)
    for layer in under:
        tree = BVHTree.FromObject(layer, graph)
        for i, p in enumerate(co):
            point, normal, _, distance = tree.find_nearest(Vector(p), 0.06)
            if point is not None:
                gap = (Vector(p) - point).dot(normal)
                if gap < 0.011:
                    co[i] = np.array(Vector(p) + normal * (0.011 - gap))
    rig.place(obj.data, co)


def pouch(name: str, hoodie: bpy.types.Object) -> bpy.types.Object:
    """The front pocket of a hoodie, puffed out by the hands inside."""
    co = rig.positions(hoodie.data)
    base = co[:, 2].min() + 0.035
    bm = bmesh.new()
    bm.from_mesh(hoodie.data)
    doomed = [f for f in bm.faces if not (abs(f.calc_center_median().x) < 0.135 and base < f.calc_center_median().z < base + 0.17 and f.normal.y < -0.3)]
    bmesh.ops.delete(bm, geom=doomed, context='FACES')
    for v in bm.verts:
        height = (v.co.z - base) / 0.17
        rim = min(1, max(0, height * 6), max(0, (1.06 - height) * 6))
        v.co += v.normal * (0.004 + 0.04 * rim)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.shade_smooth()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def hood(name: str) -> bpy.types.Object:
    """A folded hood: a roll around the neck that swells and drops behind."""
    m = marks()
    around, sides = 25, 10
    vertices, faces = [], []
    for i in range(around):
        a = (i / (around - 1) - 0.5) * 2 * math.radians(158)
        rear = math.cos(a / 2) ** 2
        middle = np.array([math.sin(a) * (0.078 + 0.012 * rear), 0.004 + math.cos(a) * (0.066 + 0.03 * rear), m['neck'] + 0.012 - 0.038 * (1 - rear) - 0.02 * rear])
        out = np.array([math.sin(a), math.cos(a), 0])
        end = min(i, around - 1 - i, 3) / 3
        for j in range(sides):
            b = 2 * math.pi * j / sides
            vertices.append(middle + out * math.cos(b) * (0.014 + 0.026 * rear) * (0.4 + 0.6 * end) + np.array([0, 0, math.sin(b) * (0.02 + 0.034 * rear) * (0.4 + 0.6 * end)]))
    for i in range(around - 1):
        for j in range(sides):
            a, b = i * sides + j, i * sides + (j + 1) % sides
            faces.append((a, a + sides, b + sides, b))
    return rig.object_from(name, np.array(vertices), faces)


def shoes(name: str, height: float, puff: float) -> list[bpy.types.Object]:
    """Closed shoe over each foot plus a flat sole."""
    m = marks()
    upper = []
    for sign, side in ((1, 'L'), (-1, 'R')):
        obj = cut.cut_from_body(f'{name}{side}', (*rig.FEET, rig.ANKLE, rig.SHIN), [(Vector((0, 0, height)), Vector((0, 0, -1))), (Vector((0, 0, 0)), Vector((sign, 0, 0)))])
        edges, degree, border = cut.neighbours(obj.data)
        co = cut.relax(rig.positions(obj.data), edges, degree, np.where(border, 0.2, 1.0), 40)
        rig.place(obj.data, co)
        cloth.push_out(obj, np.full(len(co), puff))
        co = rig.positions(obj.data)
        co[:, 2] = np.maximum(co[:, 2], 0.012)
        rig.place(obj.data, co)
        upper.append(obj)
        outline = co[co[:, 2] < 0.05][:, :2]
        centre = outline.mean(0)
        angles = np.linspace(0, 2 * np.pi, 22, endpoint=False)
        rays = np.stack([np.cos(angles), np.sin(angles)])
        reach = ((outline - centre) @ rays).max(0)
        gaps = np.cos(angles[:, None] - angles[None, :])
        radius = np.where(gaps > 0.05, reach[None, :] / np.maximum(gaps, 0.05), np.inf).min(1) + 0.004
        rim = centre + (rays * radius).T
        vertices = [(*p, z) for z in (0.0, 0.026) for p in rim]
        count = len(rim)
        faces = [tuple(reversed(range(count))), tuple(range(count, 2 * count))] + [(i, (i + 1) % count, (i + 1) % count + count, i + count) for i in range(count)]
        upper.append(rig.object_from(f'{name}Sole{side}', np.array(vertices), faces, smooth=False))
    return upper


def build_wardrobe(gender: str) -> None:
    """Drapes every garment of one gender on the resting body and stores them together."""
    cast(gender)
    body = bpy.data.objects['body']
    armature = bpy.data.objects['rig']
    armature.data.pose_position = 'REST'
    collision = body.modifiers.new('collision', 'COLLISION')
    body.collision.thickness_outer = 0.003
    body.collision.cloth_friction = 12
    m = marks()
    thigh = m['hip'] - m['knee']
    if gender == 'female':
        made = [top('tee', 0.3, 0.05, 0.008, 0.012), top('tank', 0, 0.135, 0.004, 0.0, neck=(0.052, 0.02, 0.066), frames=10),
                top('bodice', 0, 0.1, 0.005, 0.0, neck=(0.07, 0.05, 0.07), frames=10), top('big', 0.42, -0.06, 0.016, 0.03),
                bottom('shorts', m['hip'] - thigh * 0.46, 0.018), bottom('leggings', m['ankle'] + 0.03, 0), skirt('skirt', m['knee'] + 0.03, 0.13)]
    else:
        made = [top('shirt', 0.4, 0.0, 0.013, 0.014), top('tank', 0, 0.02, 0.006, 0.01, neck=(0.05, 0.02, 0.075), frames=14), top('hoodie', 0.94, 0.02, 0.018, 0.02), hood('hood'),
                bottom('shorts', m['knee'] + 0.05, 0.026), bottom('trousers', m['ankle'], 0.02)]
    for obj in made:
        if obj.name in UNTUCKED:
            clear_layer(obj, [other for other in made if other.name in ('shorts', 'trousers')])
    if gender == 'male':
        made.append(pouch('pouch', next(obj for obj in made if obj.name == 'hoodie')))
    made += shoes('shoe', m['ankle'] - 0.008, 0.007)
    body.modifiers.remove(collision)
    for obj in made:
        cloth.carry_weights(obj, 8)
        obj.parent = armature
        obj.modifiers.new('rig', 'ARMATURE').object = armature
        print('S', gender, obj.name, len(obj.data.vertices))
    armature.data.pose_position = 'POSE'
    WORK.mkdir(parents=True, exist_ok=True)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(WORK / f'{gender}.blend'))


# --- Hair, hats and things in hands -------------------------------------------------------------------------------

def head_frame() -> tuple[np.ndarray, float]:
    """Centre and radius of the skull, measured from the scalp."""
    co = rig.positions(bpy.data.objects['body'].data)
    crown = co[:, 2].max()
    ring = co[(co[:, 2] > crown - 0.12) & (np.abs(co[:, 0]) < 0.12)]
    middle = (ring.max(0) + ring.min(0)) / 2
    return np.array([0, middle[1], crown - 0.118]), float(np.ptp(ring[:, 0]) / 2)


def scalp(name: str, volume: float, low: float, fringe: float, rough: float = 0.0) -> bpy.types.Object:
    """Hair mass grown from the skull. `low` is how far it reaches down the back, in skull radii below the centre."""
    obj = cut.cut_from_body(name, tuple(rig.HEAD) + (rig.NECK,), [(Vector((0, 0, marks()['neck'] - 0.05)), Vector((0, 0, 1)))])
    centre, radius = head_frame()
    co = rig.positions(obj.data)
    q = (co - centre) / radius
    # Hairline: high over the brow, in front of the ears, then down to the nape.
    front = rig.smoothstep(0.35, -0.75, q[:, 1])
    line = -low * (1 - front) + fringe * front
    keep = q[:, 2] > line
    keep &= ~((np.abs(q[:, 0]) > 0.93) & (q[:, 2] < 0.0))
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bm.verts.ensure_lookup_table()
    bmesh.ops.delete(bm, geom=[bm.verts[i] for i in np.nonzero(~keep)[0]], context='VERTS')
    bm.to_mesh(obj.data)
    bm.free()
    edges, degree, border = cut.neighbours(obj.data)
    co = cut.relax(rig.positions(obj.data), edges, np.maximum(degree, 1), np.where(border, 0.3, 1.0), 16)
    away = co - centre
    away /= np.linalg.norm(away, axis=1, keepdims=True)
    depth = np.where(border, 0.15, 1.0)
    for _ in range(3):
        total = np.zeros(len(co))
        np.add.at(total, edges[:, 0], depth[edges[:, 1]])
        np.add.at(total, edges[:, 1], depth[edges[:, 0]])
        depth = np.where(border, 0.15, total / np.maximum(degree, 1))
    angle = np.arctan2(co[:, 0] - centre[0], -(co[:, 1] - centre[1]))
    waves = 1 + rough * (np.sin(angle * 9 + co[:, 2] * 40) * 0.6 + np.sin(angle * 17 - co[:, 2] * 70) * 0.4)
    rig.place(obj.data, co + away * (volume * depth * waves)[:, None])
    return obj


def locks(volume: float) -> bpy.types.Object:
    """A side parting: two flat locks swept from the hairline to behind the ears."""
    centre, r = head_frame()
    tree = BVHTree.FromObject(bpy.data.objects['body'], bpy.context.evaluated_depsgraph_get())
    paths = (((0.2, -0.82, 0.98), (0.5, -0.92, 0.72), (0.82, -0.7, 0.42), (1.0, -0.25, 0.12), (1.0, 0.2, -0.2), (0.86, 0.6, -0.42)),
             ((0.26, -0.8, 1.02), (-0.12, -0.98, 0.82), (-0.55, -0.92, 0.6), (-0.9, -0.55, 0.3), (-1.0, -0.05, 0.02), (-0.92, 0.45, -0.32)))
    widths = np.array([0.1, 0.27, 0.34, 0.33, 0.26, 0.06]) * r
    steps, sides = 16, 8
    vertices, faces = [], []
    for path in paths:
        points = []
        for x, y, z in path:
            way = Vector((x, y, z)).normalized()
            hit = tree.ray_cast(Vector(centre) + way * r * 3, -way)[0]
            points.append(np.array(hit) + np.array(way) * volume)
        points = np.array(points)
        where = np.linspace(0, len(path) - 1, steps)
        line = np.stack([np.interp(where, range(len(path)), points[:, k]) for k in range(3)], axis=1)
        for _ in range(3):
            line[1:-1] = 0.5 * line[1:-1] + 0.25 * (line[:-2] + line[2:])
        wide = np.interp(where, range(len(path)), widths)
        first = len(vertices)
        for j in range(steps):
            along = line[min(j + 1, steps - 1)] - line[max(j - 1, 0)]
            along /= np.linalg.norm(along)
            out = line[j] - centre
            out -= along * (out @ along)
            out /= np.linalg.norm(out)
            across = np.cross(along, out)
            for i in range(sides):
                a = 2 * np.pi * i / sides
                vertices.append(line[j] + across * np.cos(a) * wide[j] + out * (np.sin(a) * wide[j] * 0.32 - (np.cos(a) * wide[j]) ** 2 * 3.2))
        for j in range(steps - 1):
            for i in range(sides):
                a, b = first + j * sides + i, first + j * sides + (i + 1) % sides
                faces.append((a, b, b + sides, a + sides))
    return face_outward(rig.object_from('locks', np.array(vertices), faces))


class Outfit:
    """Collects the posed parts of one person as coloured kit geometry."""

    def __init__(self, name: str) -> None:
        self.name = name
        self.parts: list[tuple[bpy.types.Object, str, float]] = []

    def add(self, obj: bpy.types.Object, finish: str, tint: np.ndarray | int, keep: float) -> None:
        """`tint` is one colour or one per vertex. `keep` is this part's share of the triangle budget."""
        mesh = obj.data
        colours = np.tile(np.array(kit.srgb(tint)), (len(mesh.vertices), 1)) if isinstance(tint, int) else tint
        dye = np.column_stack([colours, np.ones(len(colours))]).astype(np.float32)
        # Hair and shoes are cut from the body, which may already be dyed.
        if 'dye' in mesh.attributes:
            mesh.attributes.remove(mesh.attributes['dye'])
        mesh.attributes.new('dye', 'FLOAT_COLOR', 'POINT').data.foreach_set('color', dye.ravel())
        self.parts.append((obj, finish, keep))


def tint_face(co: np.ndarray, skin: int, lips: int, blush: int, gender: str) -> np.ndarray:
    """Skin colour per vertex in the resting pose, with lips, cheeks and a shaded jaw for men."""
    body = bpy.data.objects['body']
    out = np.tile(np.array(kit.srgb(skin)), (len(co), 1))
    region = np.empty(len(body.data.polygons), dtype=np.int32)
    body.data.attributes['region'].data.foreach_get('value', region)
    mouth = sorted({i for p, r in zip(body.data.polygons, region) if r in (47, 48) for i in p.vertices})
    rest = rig.positions(body.data)
    lip = rest[mouth]
    lip = lip[lip[:, 1] < lip[:, 1].min() + 0.035]
    centre = (lip.max(0) + lip.min(0)) / 2
    spread = np.ptp(lip, axis=0) / 2 + 1e-4
    near = np.exp(-(((co - centre) / (spread * [1, 1.6, 0.95])) ** 2).sum(1) ** 1.6)
    near *= co[:, 1] < centre[1] + spread[1]
    colour = np.array(kit.srgb(lips))
    out += (colour - out) * (near * 0.8)[:, None]
    cheek = np.stack([np.abs(co[:, 0]), co[:, 1], co[:, 2]], axis=1) - (centre + [spread[0] * 1.65, 0.012, 0.035])
    glow = np.exp(-(np.linalg.norm(cheek, axis=1) / 0.024) ** 2)
    out += (np.array(kit.srgb(blush)) - out) * (glow * 0.4)[:, None]
    if gender == 'male':
        jaw = np.exp(-(((co - centre - [0, 0.02, -0.02]) / [0.07, 0.07, 0.05]) ** 2).sum(1)) * (1 - near)
        out *= (1 - 0.22 * jaw)[:, None]
    return out


def eyeball(side: str, iris: int) -> np.ndarray:
    obj = bpy.data.objects['eye' + side]
    co = rig.positions(obj.data)
    middle, radius = (co.max(0) + co.min(0)) / 2, np.ptp(co[:, 0]) / 2
    q = (co - middle) / radius
    r = np.hypot(q[:, 0], q[:, 2])
    front = q[:, 1] < 0
    out = np.tile(np.array(kit.srgb(0xF2ECE6)), (len(co), 1))
    out[front & (r < 0.52)] = kit.srgb(iris)
    out[front & (r < 0.26)] = kit.srgb(0x0B0A10)
    return out


def brows(tint: int) -> bpy.types.Object:
    """Two tapered strokes laid on the brow ridge."""
    tree = BVHTree.FromObject(bpy.data.objects['body'], bpy.context.evaluated_depsgraph_get())
    vertices, faces = [], []
    for side in 'LR':
        co = rig.positions(bpy.data.objects['eye' + side].data)
        eye, radius = (co.max(0) + co.min(0)) / 2, np.ptp(co[:, 0]) / 2
        sign = 1 if side == 'L' else -1
        first = len(vertices)
        for i in range(7):
            t = i / 6
            x = eye[0] + sign * radius * (-0.85 + 1.95 * t)
            z = eye[2] + radius * (1.16 + 0.34 * np.sin(np.pi * min(1, t * 0.9)) - 0.12 * t)
            for w in (0.5, -0.5):
                width = radius * (0.34 - 0.2 * t)
                hit = tree.ray_cast(Vector((x, -0.5, z + w * width)), Vector((0, 1, 0)))[0]
                vertices.append((x, (hit.y if hit else eye[1] - radius) - 0.0035, z + w * width))
        for i in range(6):
            a = first + i * 2
            faces.append((a, a + 1, a + 3, a + 2) if sign > 0 else (a, a + 2, a + 3, a + 1))
    obj = rig.object_from('brows', np.array(vertices), faces)
    solid = obj.modifiers.new('thick', 'SOLIDIFY')
    solid.thickness, solid.offset = 0.003, 1
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier='thick')
    return obj


def undress_hidden_skin(garments: list[bpy.types.Object]) -> None:
    """Deletes skin that clothes always cover and tucks in the strip just inside each hem."""
    body = bpy.data.objects['body']
    graph = bpy.context.evaluated_depsgraph_get()
    trees = [BVHTree.FromObject(obj, graph) for obj in garments]
    co, normal = rig.positions(body.data), cut.normals_of(body.data)
    covered = np.zeros(len(co), dtype=bool)
    for i, (p, n) in enumerate(zip(co, normal)):
        point, out = Vector(p), Vector(n)
        for tree in trees:
            near, facing, _, _ = tree.find_nearest(point, 0.045)
            # Skin deep in an armpit faces its own arm, so also accept anything on the inner side of nearby cloth.
            covered[i] |= bool(tree.ray_cast(point, out, 0.11)[0] or (near is not None and (point - near).dot(facing) < 0.002))
    edges, _, _ = cut.neighbours(body.data)
    deep = covered.copy()
    for _ in range(3):
        shallow = np.zeros(len(co), dtype=bool)
        np.logical_or.at(shallow, edges[:, 0], ~deep[edges[:, 1]])
        np.logical_or.at(shallow, edges[:, 1], ~deep[edges[:, 0]])
        deep &= ~shallow
    co[covered] -= normal[covered] * 0.006
    rig.place(body.data, co)
    bm = bmesh.new()
    bm.from_mesh(body.data)
    bm.verts.ensure_lookup_table()
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if all(deep[v.index] for v in f.verts)], context='FACES')
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    bm.to_mesh(body.data)
    bm.free()


def ride_on(obj: bpy.types.Object, bone: str) -> bpy.types.Object:
    """Binds a rigid part to one bone."""
    armature = bpy.data.objects['rig']
    obj.vertex_groups.clear()
    obj.vertex_groups.new(name=bone).add(range(len(obj.data.vertices)), 1.0, 'REPLACE')
    obj.parent = armature
    if not any(m.type == 'ARMATURE' for m in obj.modifiers):
        obj.modifiers.new('rig', 'ARMATURE').object = armature
    return obj


def lathe(name: str, profile: list[tuple[float, float]], centre: np.ndarray, tilt: float = 0.0, squash: float = 1.0, sides: int = 26) -> bpy.types.Object:
    turn = np.array(Matrix.Rotation(tilt, 3, 'X'))
    vertices, faces = [], []
    # Hats are drawn from the crown down, everything else from the base up.
    rising = profile[-1][1] > profile[0][1]
    for r, z in profile:
        for i in range(sides):
            a = 2 * np.pi * i / sides
            vertices.append(turn @ np.array([np.cos(a) * r, np.sin(a) * r * squash, z]) + centre)
    for j in range(len(profile) - 1):
        for i in range(sides):
            a, b = j * sides + i, j * sides + (i + 1) % sides
            faces.append((a, b, b + sides, a + sides) if rising else (a, a + sides, b + sides, b))
    return rig.object_from(name, np.array(vertices), faces)


def face_outward(obj: bpy.types.Object) -> bpy.types.Object:
    """Makes winding consistent. The game hides back faces, Blender's preview does not."""
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(obj.data)
    bm.free()
    return obj


def straw_hat() -> list[bpy.types.Object]:
    centre, r = head_frame()
    return [lathe('hat', [(r * 0.02, r * 1.34), (r * 0.7, r * 1.3), (r * 1.02, r * 1.02), (r * 1.13, r * 0.52), (r * 1.15, r * 0.34), (r * 1.6, r * 0.27), (r * 2.15, r * 0.12),
                         (r * 2.17, r * 0.08), (r * 1.6, r * 0.2), (r * 1.1, r * 0.27)], centre + [0, 0.012, 0], -0.14, 1.12)]


def bucket_hat() -> list[bpy.types.Object]:
    centre, r = head_frame()
    return [lathe('hat', [(r * 0.02, r * 1.3), (r * 0.82, r * 1.27), (r * 0.97, r * 1.12), (r * 1.13, r * 0.46), (r * 1.17, r * 0.36), (r * 1.62, r * -0.14), (r * 1.6, r * -0.18), (r * 1.1, r * 0.3)],
                  centre + [0, 0.008, 0], -0.08, 1.14)]


def cap() -> list[bpy.types.Object]:
    """A baseball cap worn backwards."""
    centre, r = head_frame()
    dome = lathe('hat', [(r * 0.02, r * 1.3), (r * 0.42, r * 1.25), (r * 0.8, r * 1.02), (r * 1.02, r * 0.62), (r * 1.09, r * 0.24), (r * 1.05, r * 0.2)], centre + [0, 0.006, 0], -0.1, 1.17)
    vertices, faces = [], []
    for j in range(5):
        t = j / 4
        for i in range(11):
            a = (i / 10 - 0.5) * 2.1
            vertices.append((np.sin(a) * r * (1.08 + 0.05 * t), np.cos(a) * r * (1.12 + 0.8 * t * np.cos(a * 0.75)), r * (0.16 - 0.24 * t - 0.16 * (np.sin(a) ** 2) * (0.4 + t))))
    for j in range(4):
        for i in range(10):
            a = j * 11 + i
            faces.append((a, a + 1, a + 12, a + 11))
    brim = rig.object_from('brim', np.array(vertices) + centre, faces)
    solid = brim.modifiers.new('thick', 'SOLIDIFY')
    solid.thickness = 0.006
    bpy.context.view_layer.objects.active = brim
    bpy.ops.object.modifier_apply(modifier='thick')
    return [dome, face_outward(brim)]


def bun(size: float, lift: float) -> bpy.types.Object:
    centre, r = head_frame()
    at = centre + [0, r * (1.05 - 0.4 * lift), r * (0.35 + 0.9 * lift)]
    profile = [(r * size * math.sin(math.pi * i / 8) + 1e-4, -r * size * 0.86 * math.cos(math.pi * i / 8)) for i in range(9)]
    return lathe('bun', profile[::1], at, 0.5, 1.0, 14)


def tail(length: float, height: float) -> bpy.types.Object:
    """Ponytail tied `height` skull radii above the centre of the head."""
    centre, r = head_frame()
    start = centre + [0, r * 1.05, r * height]
    rings, sides = 9, 10
    vertices, faces = [], []
    for j in range(rings):
        t = j / (rings - 1)
        middle = start + [0.006 * np.sin(t * 5), r * (0.42 * np.sin(np.pi * min(1, t * 1.2)) + 0.12 * t), -length * t ** 1.15]
        wide = r * (0.16 + 0.34 * np.sin(np.pi * (0.08 + 0.86 * t)) ** 0.8) * (1 if j < rings - 1 else 0.25)
        for i in range(sides):
            a = 2 * np.pi * i / sides
            vertices.append(middle + [np.cos(a) * wide, np.sin(a) * wide * 0.72, 0])
    for j in range(rings - 1):
        for i in range(sides):
            a, b = j * sides + i, j * sides + (i + 1) % sides
            faces.append((a, a + sides, b + sides, b))
    return face_outward(rig.object_from('ponytail', np.array(vertices), faces))


def block(name: str, size: tuple[float, float, float], centre: np.ndarray, turn: Matrix | None = None, bevel: float = 0.004) -> bpy.types.Object:
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    bmesh.ops.bevel(bm, geom=bm.edges, offset=bevel, segments=1, affect='EDGES')
    if turn is not None:
        bmesh.ops.transform(bm, matrix=turn, verts=bm.verts)
    bmesh.ops.translate(bm, vec=centre, verts=bm.verts)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    return obj


# --- People -------------------------------------------------------------------------------------------------------

def arm(side: str, swing: float, out: float, bend: float) -> dict[str, tuple[float, float, float]]:
    """Swings an arm forward and sideways from the resting pose, then bends the elbow."""
    s = 1 if side == 'L' else -1
    return {'arm' + side: (-swing, s * (24 - out), 0), 'fore' + side: (-bend, 0, 0)}


def fist(side: str, curl: float) -> dict[str, tuple[float, float, float]]:
    s = 1 if side == 'L' else -1
    return {f'{f}{t}{side}': (0, s * curl, 0) for f in ('index', 'middle', 'ring', 'pinky') for t in ('', 'Tip')}


RELAXED = {**arm('L', 4, 9, 16), **arm('R', 0, 9, 14), **fist('L', 26), **fist('R', 26)}
SITTING = {'thighL': (-84, -7, 0), 'thighR': (-80, 8, 0), 'shinL': (80, 0, 0), 'shinR': (68, 0, 0), 'footL': (4, 0, 0), 'footR': (12, 0, 0), 'spine': (7, 0, 0), 'chest': (5, 0, 0), 'neck': (-6, 0, 0)}

Point = tuple[float, float, float]
# Hand goals: (joint, wrist offset from it, direction the elbow points, direction the fingers point). Offsets are for the shorter body.
Goal = tuple[str, Point, Point, Point]

PEOPLE: dict[str, dict] = {
    'person_stand_a': {
        'gender': 'female', 'skin': 'tan', 'lips': 0xB8443F, 'iris': 0x4A6B3A, 'hair': 0x3A1F16, 'wear': {'bodice': 0xF25C54, 'skirt': 0xF25C54, 'shoe': 0xF3E3C8}, 'style': 'tail', 'hat': 'straw', 'hat_tint': 0xE8C883,
        'pose': {**RELAXED, **fist('R', 34), 'hips': (0, 5, 0), 'spine': (0, -6, 0), 'chest': (-3, -3, -6), 'head': (-4, 7, 8), 'thighL': (-12, -4, 0), 'shinL': (20, 0, 0), 'thighR': (0, -4, 0)},
        'hands': {'R': ('head', (-0.2, -0.07, 0.06), (-1, 0, -0.1), (0.35, -0.05, 0.9)), 'L': ('hips', (0.185, 0.0, 0.05), (1, 0.6, 0), (-0.4, -0.75, -0.35))},
    },
    'person_stand_b': {
        'gender': 'male', 'skin': 'olive', 'lips': 0xA65A48, 'iris': 0x5A3A22, 'hair': 0x1E1713, 'wear': {'shirt': 0x1FB6B0, 'shorts': 0xF0B54A, 'shoe': 0xF6F1E8}, 'style': 'crop', 'hold': 'phone',
        'pose': {**fist('R', 44), **fist('L', 44), 'spine': (-4, 0, 0), 'neck': (6, 0, 0), 'head': (4, 0, 0), 'thighL': (-7, -6, 0), 'thighR': (4, 6, 0), 'shinL': (8, 0, 0)},
        'hands': {'R': ('neck', (-0.07, -0.27, -0.11), (-0.7, 0.1, -1), (0.15, -0.3, 0.9)), 'L': ('neck', (0.07, -0.27, -0.11), (0.7, 0.1, -1), (-0.15, -0.3, 0.9))},
    },
    'person_stand_c': {
        'gender': 'male', 'skin': 'fair', 'lips': 0xB9695A, 'iris': 0x3B6A8C, 'hair': 0x9A5B2C, 'wear': {'hoodie': 0x7B5CC4, 'hood': 0x6A4CB0, 'pouch': 0x7050BA, 'trousers': 0x3C4B66, 'shoe': 0xF4F0EA}, 'style': 'crop', 'hat': 'cap_back', 'hat_tint': 0xF0544F,
        'pose': {**fist('L', 30), **fist('R', 30), 'hips': (0, -5, 0), 'spine': (6, 6, 0), 'chest': (4, 3, 0), 'neck': (4, 0, 0), 'head': (0, -5, -14), 'thighR': (-14, 6, 0), 'shinR': (24, 0, 0), 'footR': (-6, 0, 0), 'thighL': (0, 5, 0)},
        'hands': {'R': ('hips', (-0.13, -0.15, 0.1), (-0.8, 0.8, 0), (0.95, -0.1, -0.15)), 'L': ('hips', (0.13, -0.15, 0.1), (0.8, 0.8, 0), (-0.95, -0.1, -0.15))},
    },
    'person_lean': {
        'gender': 'male', 'skin': 'deep', 'lips': 0x7C4238, 'iris': 0x3A2418, 'hair': 0x14100F, 'wear': {'tank': 0xF7F2E6, 'trousers': 0xC9A878, 'shoe': 0x2D3350}, 'style': 'crop',
        'pose': {**fist('L', 40), **fist('R', 40), 'hips': (-12, 0, 0), 'spine': (-3, 0, 0), 'chest': (5, 0, 0), 'neck': (9, 0, 0), 'head': (4, 0, 16), 'thighL': (-18, -5, 0), 'shinL': (12, 0, 0), 'footL': (-4, 0, 0), 'thighR': (-8, 6, 0), 'shinR': (4, 0, 0)},
        'hands': {'R': ('hips', (-0.29, 0.2, 0.09), (-0.3, 1, 0.1), (-0.5, 0.5, -0.6)), 'L': ('hips', (0.29, 0.2, 0.09), (0.3, 1, 0.1), (0.5, 0.5, -0.6))},
    },
    'person_sit_a': {
        'gender': 'female', 'skin': 'deep', 'lips': 0x8E3B45, 'iris': 0x3B2415, 'hair': 0x17100F, 'wear': {'tee': 0xFFC640, 'shorts': 0x4C6EA8, 'shoe': 0xF25C54}, 'style': 'bun', 'hold': 'cone',
        'pose': {**SITTING, **fist('R', 54), **fist('L', 20), 'head': (4, 0, -10)},
        'hands': {'R': ('head', (-0.13, -0.22, -0.14), (-0.7, 0, -1), (0.45, -0.3, 0.5)), 'L': ('shinL', (0.0, 0.1, 0.075), (1, 0.4, 0.2), (-0.1, -1, -0.15))},
    },
    'person_sit_b': {
        'gender': 'male', 'skin': 'fair', 'lips': 0xB4685C, 'iris': 0x4C7391, 'hair': 0xD9D3CB, 'wear': {'shirt': 0xF4EBDD, 'shorts': 0x5C7F6A, 'shoe': 0x8A5A3C}, 'style': 'crop', 'hat': 'bucket', 'hat_tint': 0x3E8E8A, 'hold': 'cup',
        'pose': {**SITTING, **fist('R', 50), **fist('L', 24), 'spine': (-2, 0, 0), 'head': (2, 0, 18)},
        'hands': {'R': ('neck', (-0.13, -0.27, -0.17), (-0.8, 0.1, -1), (0.25, -0.9, 0.15)), 'L': ('neck', (0.45, 0.13, -0.16), (0.2, 0.7, -1), (1, 0.05, -0.35))},
    },
    'person_cheer': {
        'gender': 'female', 'skin': 'brown', 'lips': 0xA04048, 'iris': 0x4A2C18, 'hair': 0x2A1512, 'wear': {'big': 0x23B7C9, 'shorts': 0xF7F2E6, 'shoe': 0xFFC640}, 'style': 'bun', 'cheers': True,
        'pose': {**fist('L', 6), **fist('R', 6), 'clavL': (0, -14, 0), 'clavR': (0, 14, 0), 'spine': (-5, 0, 0), 'chest': (-7, 0, 0), 'head': (-6, 0, 0), 'thighL': (-4, -8, 0), 'thighR': (2, 9, 0)},
        'hands': {'R': ('head', (-0.27, -0.06, 0.3), (-1, 0.1, -0.5), (-0.1, 0, 1)), 'L': ('head', (0.3, -0.03, 0.26), (1, 0.1, -0.5), (0.15, 0, 1))},
    },
    'person_stand_d': {
        'gender': 'female', 'skin': 'fair', 'lips': 0xC25A58, 'iris': 0x4E86A6, 'hair': 0xD9A441, 'wear': {'tee': 0x66CFC2, 'skirt': 0x39487E, 'shoe': 0xF25C54}, 'style': 'tail',
        'pose': {**RELAXED, **fist('R', 4), 'clavR': (0, 10, 0), 'hips': (0, -5, 0), 'spine': (0, 6, 0), 'chest': (-2, 4, 0), 'head': (-3, -6, -6), 'thighR': (-10, 4, 0), 'shinR': (18, 0, 0), 'thighL': (0, 4, 0)},
        'hands': {'R': ('neck', (-0.27, -0.12, 0.2), (-1, 0.1, -0.6), (-0.12, -0.1, 1))},
    },
    'person_stand_e': {
        'gender': 'male', 'skin': 'brown', 'lips': 0x86483A, 'iris': 0x3A2418, 'hair': 0x171110, 'wear': {'hoodie': 0xE8623A, 'hood': 0xC94F2B, 'shorts': 0x343A5C, 'shoe': 0xF4F0EA}, 'style': 'crop',
        'pose': {**fist('L', 22), **fist('R', 22), 'hips': (0, 4, 0), 'spine': (-3, -4, 0), 'neck': (3, 0, 0), 'head': (2, 4, 8), 'thighL': (-4, -8, 0), 'thighR': (2, 7, 0), 'shinL': (6, 0, 0)},
        'hands': {'R': ('neck', (0.09, -0.225, -0.25), (-0.9, -0.1, -0.6), (0.95, 0.1, 0.12)), 'L': ('neck', (-0.09, -0.27, -0.21), (0.9, -0.1, -0.6), (-0.95, 0.1, 0.05))},
    },
    'person_clap': {
        'gender': 'male', 'skin': 'tan', 'lips': 0xAA5E4C, 'iris': 0x55703F, 'hair': 0x5A3A22, 'wear': {'tank': 0xFFC640, 'trousers': 0x3F5F94, 'shoe': 0xF6F1E8}, 'style': 'crop', 'cheers': True,
        'pose': {**fist('L', 8), **fist('R', 8), 'spine': (4, 0, 0), 'chest': (2, 0, 0), 'head': (-6, 0, 0), 'thighL': (-6, -7, 0), 'thighR': (-2, 7, 0), 'shinL': (8, 0, 0), 'shinR': (4, 0, 0)},
        'hands': {'R': ('neck', (-0.05, -0.31, -0.14), (-0.8, 0.1, -1), (0.12, -0.6, 0.7)), 'L': ('neck', (0.05, -0.31, -0.14), (0.8, 0.1, -1), (-0.12, -0.6, 0.7))},
    },
    'person_sit_c': {
        'gender': 'female', 'skin': 'olive', 'lips': 0xB0504C, 'iris': 0x5A3D22, 'hair': 0x5B3420, 'wear': {'big': 0xF4EBDD, 'leggings': 0x3B3560, 'shoe': 0x23B7C9}, 'style': 'bun',
        'pose': {**SITTING, **fist('R', 24), **fist('L', 24), 'spine': (16, 0, 0), 'chest': (10, 0, 0), 'neck': (-14, 0, 0), 'head': (-6, 0, 12)},
        'hands': {'R': ('shinR', (0.03, 0.1, 0.085), (-1, 0.5, 0.1), (0.3, -0.9, -0.1)), 'L': ('shinL', (-0.03, 0.12, 0.09), (1, 0.5, 0.1), (-0.3, -0.9, -0.1))},
    },
    'person_walk_d': {
        'gender': 'male', 'skin': 'fair', 'lips': 0xB9695A, 'iris': 0x3B6A8C, 'hair': 0x7A4A26, 'wear': {'hoodie': 0x3FA37C, 'hood': 0x338A68, 'shorts': 0x8A6B4A, 'shoe': 0x2D3350}, 'style': 'crop', 'hat': 'cap_back', 'hat_tint': 0x2D3350, 'pose': RELAXED, 'walks': True,
    },
    'person_walk_e': {
        'gender': 'female', 'skin': 'deep', 'lips': 0x8E3B45, 'iris': 0x3B2415, 'hair': 0x17100F, 'wear': {'big': 0xF58A6B, 'shorts': 0xF7F2E6, 'shoe': 0xF4F0EA}, 'style': 'tail', 'hat': 'straw', 'hat_tint': 0xF3E3C8, 'pose': RELAXED, 'walks': True,
    },
    'person_walk_a': {
        'gender': 'female', 'skin': 'fair', 'lips': 0xC4564F, 'iris': 0x3F7A63, 'hair': 0xC8732E, 'wear': {'tank': 0xF7F2E6, 'shorts': 0x3F62A0, 'shoe': 0xF4F0EA}, 'style': 'tail', 'hold': 'tote', 'pose': RELAXED, 'walks': True,
    },
    'person_walk_b': {
        'gender': 'male', 'skin': 'brown', 'lips': 0x86483A, 'iris': 0x3A2418, 'hair': 0x171110, 'wear': {'shirt': 0xF7D9C4, 'trousers': 0x46618C, 'shoe': 0xB9774A}, 'style': 'crop', 'pose': RELAXED, 'walks': True,
    },
    'person_walk_c': {
        'gender': 'female', 'skin': 'olive', 'lips': 0xB44E4C, 'iris': 0x53381F, 'hair': 0x21140F, 'wear': {'tank': 0xFA4F78, 'leggings': 0x2E2B4F, 'shoe': 0x22C3BD}, 'style': 'bun', 'pose': RELAXED, 'walks': True,
    },
}
SHARES = {'bodice': 0.11, 'skirt': 0.16, 'tee': 0.16, 'tank': 0.12, 'big': 0.18, 'shirt': 0.18, 'hoodie': 0.24, 'hood': 0.03, 'pouch': 0.02, 'shorts': 0.12, 'leggings': 0.12, 'trousers': 0.16}
HATS: dict[str, Callable[[], list[bpy.types.Object]]] = {'straw': straw_hat, 'bucket': bucket_hat, 'cap_back': cap}


def fold_colour(obj: bpy.types.Object, tint: int) -> np.ndarray:
    """Cloth colour with hollows darkened, which reads as folds at a distance."""
    co, normal = rig.positions(obj.data), cut.normals_of(obj.data)
    edges, degree, _ = cut.neighbours(obj.data)
    smooth = co.copy()
    for _ in range(4):
        total = np.zeros_like(smooth)
        np.add.at(total, edges[:, 0], smooth[edges[:, 1]])
        np.add.at(total, edges[:, 1], smooth[edges[:, 0]])
        smooth = total / np.maximum(degree, 1)[:, None]
    hollow = ((smooth - co) * normal).sum(1)
    shade = np.clip(1 - hollow * 70, 0.72, 1.16)
    return np.array(kit.srgb(tint))[None, :] * shade[:, None]


def aim(bone: bpy.types.PoseBone, current: Vector, wanted: Vector) -> None:
    """Turns a bone about its own joint by the shortest rotation from `current` to `wanted`."""
    joint = Matrix.Translation(bone.head)
    bone.matrix = joint @ current.rotation_difference(wanted).to_matrix().to_4x4() @ joint.inverted() @ bone.matrix
    bpy.context.view_layer.update()


def reach(side: str, goal: Goal, scale: float) -> None:
    """Two-bone solve that puts a wrist at its goal, then points the hand."""
    bones = bpy.data.objects['rig'].pose.bones
    anchor, offset, elbow_way, finger_way = goal
    upper, lower, hand = bones['arm' + side], bones['fore' + side], bones['hand' + side]
    target = bones[anchor].head + Vector(offset) * scale
    first, second = (lower.head - upper.head).length, (hand.head - lower.head).length
    line = target - upper.head
    span = min(max(line.length, abs(first - second) + 0.01), (first + second) * 0.995)
    line.normalize()
    along = (first ** 2 - second ** 2 + span ** 2) / (2 * span)
    pole = Vector(elbow_way)
    pole = (pole - line * pole.dot(line)).normalized()
    elbow = line * along + pole * math.sqrt(max(first ** 2 - along ** 2, 0))
    aim(upper, lower.head - upper.head, elbow)
    aim(lower, hand.head - lower.head, upper.head + line * span - lower.head)
    aim(hand, bones['middle' + side].head - hand.head, Vector(finger_way))


def grip(side: str) -> Vector:
    """Where a held object sits: just inside the curled fingers, in the current pose."""
    armature = bpy.data.objects['rig']
    wrist, knuckle = (armature.data.bones[n + side].head_local for n in ('hand', 'middle'))
    rest = wrist.lerp(knuckle, 0.8) + Vector((-0.028 if side == 'L' else 0.028, -0.006, 0))
    return armature.pose.bones['hand' + side].matrix @ armature.data.bones['hand' + side].matrix_local.inverted() @ rest


def rod(name: str, a: Vector, b: Vector, width: float, depth: float) -> bpy.types.Object:
    turn = (b - a).to_track_quat('Z', 'Y').to_matrix().to_4x4()
    return block(name, (width, depth, (b - a).length), np.array(a.lerp(b, 0.5)), turn, 0.0015)


def props(outfit: Outfit, hold: str) -> None:
    """Things in hands, built directly in the posed space."""
    bones = bpy.data.objects['rig'].pose.bones
    if hold == 'phone':
        at = grip('L').lerp(grip('R'), 0.5) + Vector((0, -0.01, 0.045))
        outfit.add(block('phone', (0.078, 0.01, 0.158), np.array(at), (bones['head'].head - at).to_track_quat('Y', 'Z').to_matrix().to_4x4()), 'gloss', 0x14131A, 0.01)
    elif hold == 'cone':
        at = np.array(grip('R'))
        outfit.add(lathe('cone', [(0.002, -0.07), (0.03, 0.05), (0.028, 0.054), (0.001, 0.05)], at, 0, 1.0, 12), 'cloth', 0xD9A05B, 0.012)
        outfit.add(lathe('scoop', [(0.036 * math.sin(math.pi * i / 6) + 1e-4, -0.036 * math.cos(math.pi * i / 6)) for i in range(7)], at + [0, 0, 0.075], 0, 1.0, 12), 'skin', 0xFFC2D1, 0.02)
    elif hold == 'cup':
        at = np.array(grip('R'))
        outfit.add(lathe('cup', [(0.001, -0.06), (0.027, -0.06), (0.037, 0.055), (0.039, 0.062), (0.001, 0.062)], at, 0, 1.0, 14), 'gloss', 0xF25C54, 0.016)
        outfit.add(rod('straw', Vector(at + [0, 0, 0.06]), Vector(at + [0.012, -0.016, 0.125]), 0.006, 0.006), 'gloss', 0xF7F2E6, 0.006)
    else:
        m = marks()
        shoulder = bpy.data.objects['rig'].data.bones['armL'].head_local
        middle = np.array([0.186, 0.115, m['hip'] + 0.03])
        outfit.add(block('tote', (0.06, 0.29, 0.31), middle, bevel=0.018), 'cloth', 0xF2C14E, 0.016)
        for y in (-0.08, 0.08):
            outfit.add(rod('strap', Vector((0.186, middle[1] + y, middle[2] + 0.14)), Vector((shoulder.x - 0.015, shoulder.y + 0.01 + y * 0.15, shoulder.z + 0.045)), 0.02, 0.006), 'cloth', 0xD9A23A, 0.006)


def dress(name: str) -> Outfit:
    who = PEOPLE[name]
    bpy.ops.wm.open_mainfile(filepath=str(WORK / f'{who["gender"]}.blend'))
    armature, body = bpy.data.objects['rig'], bpy.data.objects['body']
    armature.data.pose_position = 'REST'
    outfit = Outfit(name)
    worn = who['wear']
    outfit.add(body, 'skin', tint_face(rig.positions(body.data), SKINS[who['skin']], who['lips'], 0xC9604C, who['gender']), 0.34)
    for side in 'LR':
        outfit.add(ride_on(bpy.data.objects['eye' + side], 'head'), 'gloss', eyeball(side, who['iris']), 0.02)
    outfit.add(ride_on(brows(who['hair']), 'head'), 'hair', who['hair'], 0.012)

    long, hat = who['style'] != 'crop', who.get('hat')
    volume = (0.02 if long else 0.014) * (0.45 if hat else 1)
    hair = scalp('hair', volume, 0.55 if long else 0.42, 0.4 if long else 0.52, 0.07 if long else 0.12)
    outfit.add(ride_on(hair, 'head'), 'hair', fold_colour(hair, who['hair']), 0.08)
    if long:
        outfit.add(ride_on(locks(0.01 if hat else 0.014), 'head'), 'hair', who['hair'], 0.06)
    if who['style'] == 'bun':
        outfit.add(ride_on(bun(0.5, 0.8 if name != 'person_walk_c' else 0.45), 'head'), 'hair', who['hair'], 0.03)
    if who['style'] == 'tail':
        outfit.add(ride_on(tail(0.26, -0.12 if hat else 0.45), 'head'), 'hair', who['hair'], 0.035)
    if hat:
        for part in HATS[hat]():
            outfit.add(ride_on(part, 'head'), 'cloth', who['hat_tint'], 0.07)

    garments = []
    for garment, tint in worn.items():
        if garment == 'shoe':
            for side in 'LR':
                garments.append(bpy.data.objects['shoe' + side])
                outfit.add(garments[-1], 'cloth', tint, 0.03)
                outfit.add(bpy.data.objects['shoeSole' + side], 'rubber', 0xF4EFE4 if tint != 0xF4F0EA else 0xF25C54, 0.012)
            continue
        garments.append(bpy.data.objects[garment])
        outfit.add(garments[-1], 'cloth', fold_colour(garments[-1], tint), SHARES[garment])
    undress_hidden_skin(garments)
    armature.data.pose_position = 'POSE'
    look.strike(armature, who['pose'])
    for side, goal in who.get('hands', {}).items():
        reach(side, goal, 1.07 if who['gender'] == 'male' else 1.0)
    if 'hold' in who:
        props(outfit, who['hold'])
    return outfit


LIMBS = (('L', 1, 3), ('R', 2, 4))
WALKING_TORSO, CHEERING = 5, 6
FINGERS = ('hand', 'index', 'middle', 'ring', 'pinky', 'thumb')
# How far each part follows when someone turns to watch the skater go by.
TURN = {'spine': 0.12, 'chest': 0.32, 'clav': 0.32, 'arm': 0.32, 'fore': 0.32, **dict.fromkeys(FINGERS, 0.32), 'neck': 0.62, 'head': 1.0}
HELD_TURN = 0.32


def walk_codes(obj: bpy.types.Object) -> np.ndarray:
    """Per vertex (limb code, reach along it) for the walk shader, from the skin weights."""
    names = [g.name for g in obj.vertex_groups]
    table, co = rig.weights(obj), rig.positions(obj.data)
    bones = bpy.data.objects['rig'].data.bones
    out = np.tile([float(WALKING_TORSO), 0.0], (len(co), 1))
    for side, leg_code, arm_code in LIMBS:
        for code, prefix, start, end in ((leg_code, ('thigh', 'shin', 'foot'), 'thigh', None), (arm_code, ('arm', 'fore', *FINGERS), 'arm', 'middleTip')):
            columns = [i for i, n in enumerate(names) if n.endswith(side) and n.startswith(prefix)]
            if not columns:
                continue
            share = table[:, columns].sum(1)
            head = np.array(bones[start + side].head_local)
            tip = np.array(bones[end + side].tail_local) if end else np.array([head[0], head[1], 0])
            axis = tip - head
            along = np.clip((co - head) @ axis / (axis @ axis), 0, 1) * share
            chosen = along > np.maximum(out[:, 1], 0.004)
            out[chosen, 0] = code
            out[chosen, 1] = along[chosen]
    return out


def turn_codes(obj: bpy.types.Object, who: dict) -> np.ndarray:
    """Per vertex (still or cheering, share of a turn toward the skater)."""
    code = float(CHEERING if who.get('cheers') else 0)
    if not obj.vertex_groups:
        return np.tile([code, HELD_TURN], (len(obj.data.vertices), 1))
    share = []
    for group in obj.vertex_groups:
        bone = next((name for name in sorted(TURN, key=len, reverse=True) if group.name.startswith(name)), None)
        amount = TURN[bone] if bone else 0.0
        # A hand resting on the hat has to go where the head goes.
        if who.get('hands', {}).get(group.name[-1], ('',))[0] == 'head' and not who.get('cheers') and 'hold' not in who:
            amount = {'arm': 0.45, 'fore': 0.8, **dict.fromkeys(FINGERS, 1.0)}.get(bone, amount)
        share.append(amount)
    return np.column_stack([np.full(len(obj.data.vertices), code), rig.weights(obj) @ np.array(share)])


def freeze(outfit: Outfit) -> bpy.types.Object:
    """Applies the pose, spends the triangle budget and merges everything into one kit asset."""
    who = PEOPLE[outfit.name]
    graph = bpy.context.evaluated_depsgraph_get()
    pieces = []
    for obj, finish, keep in outfit.parts:
        codes = walk_codes(obj) if who.get('walks') else turn_codes(obj, who)
        mesh = bpy.data.meshes.new_from_object(obj.evaluated_get(graph))
        piece = bpy.data.objects.new(obj.name + '.piece', mesh)
        bpy.context.scene.collection.objects.link(piece)
        mesh.attributes.new('limb', 'FLOAT2', 'POINT').data.foreach_set('vector', codes.astype(np.float32).ravel())
        bpy.ops.object.select_all(action='DESELECT')
        piece.select_set(True)
        bpy.context.view_layer.objects.active = piece
        triangles = sum(len(p.vertices) - 2 for p in mesh.polygons)
        wanted = TRIANGLES * keep
        if triangles > wanted * 1.05:
            modifier = piece.modifiers.new('budget', 'DECIMATE')
            modifier.ratio = wanted / triangles
            modifier.use_collapse_triangulate = True
            if obj.name == 'body':
                protect_likeness(piece, modifier)
            bpy.ops.object.modifier_apply(modifier='budget')
        piece.data.materials.clear()
        piece.data.materials.append(kit.material(finish))
        piece.data.shade_smooth()
        pieces.append(piece)
    bpy.ops.object.select_all(action='DESELECT')
    for piece in pieces:
        for attribute in [a.name for a in piece.data.attributes if a.name in ('region', '.sculpt_face_set', '.sculpt_mask', 'crease_edge')]:
            piece.data.attributes.remove(piece.data.attributes[attribute])
        piece.select_set(True)
    bpy.context.view_layer.objects.active = pieces[0]
    bpy.ops.object.join()
    person = bpy.context.object
    person.name = person.data.name = outfit.name
    person.vertex_groups.clear()
    ground(person)
    mesh = person.data
    # Kit convention: `Col` per corner, UVs, and the walk map as a second UV set.
    dye = np.empty(len(mesh.vertices) * 4, dtype=np.float32)
    mesh.attributes['dye'].data.foreach_get('color', dye)
    limb = np.empty(len(mesh.vertices) * 2, dtype=np.float32)
    mesh.attributes['limb'].data.foreach_get('vector', limb)
    corner = np.empty(len(mesh.loops), dtype=np.int32)
    mesh.loops.foreach_get('vertex_index', corner)
    for name in [layer.name for layer in mesh.uv_layers]:
        mesh.uv_layers.remove(mesh.uv_layers[name])
    # Nothing people wear has a texture, so the first set stays at zero. Coarse steps keep the file small.
    mesh.uv_layers.new(name='UVMap').data.foreach_set('uv', np.zeros(len(corner) * 2, dtype=np.float32))
    mesh.uv_layers.new(name='Rig').data.foreach_set('uv', (np.round(limb.reshape(-1, 2)[corner] * 64) / 64).ravel())
    for attribute in ('dye', 'limb'):
        mesh.attributes.remove(mesh.attributes[attribute])
    layer = mesh.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER')
    layer.data.foreach_set('color', dye.reshape(-1, 4)[corner].ravel())
    for obj in list(bpy.data.objects):
        if obj is not person:
            bpy.data.objects.remove(obj)
    return person


def protect_likeness(piece: bpy.types.Object, modifier: bpy.types.Modifier) -> None:
    """Spends the skin's triangles on the face first, then on the hands."""
    co = rig.positions(piece.data)
    names = [g.name for g in piece.vertex_groups]
    table = rig.weights(piece)
    head = table[:, names.index('head')]
    depth = co[head > 0.5][:, 1]
    face = head * rig.smoothstep(np.quantile(depth, 0.6), np.quantile(depth, 0.15), co[:, 1])
    fingers = table[:, [i for i, n in enumerate(names) if n.startswith(('index', 'middle', 'ring', 'pinky', 'thumb', 'hand'))]].sum(1)
    # Decimate removes most where the weight is high.
    spend = 1 - np.maximum(0.93 * face, 0.55 * fingers)
    group = piece.vertex_groups.new(name='spend')
    for i, value in enumerate(spend):
        group.add([i], float(value), 'REPLACE')
    modifier.vertex_group = 'spend'
    modifier.vertex_group_factor = 6


def ground(person: bpy.types.Object) -> None:
    """Puts the lowest point on the floor and the neck over the origin, the axis people turn about."""
    co = rig.positions(person.data)
    neck = bpy.data.objects['rig'].pose.bones['neck'].head
    co -= [neck.x, neck.y, co[:, 2].min()]
    rig.place(person.data, co)


def main() -> None:
    args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    if 'wardrobe' in args or not (WORK / 'male.blend').exists():
        for gender in ('female', 'male'):
            build_wardrobe(gender)
    names = [a for a in args if a in PEOPLE]
    for name in names or list(PEOPLE):
        person = freeze(dress(name))
        kit.bake_occlusion([person])
        tint = person.data.color_attributes['Col'].data
        values = np.empty(len(tint) * 4, dtype=np.float32)
        tint.foreach_get('color', values)
        steps = np.tile([255, 255, 255, 48], len(tint))
        tint.foreach_set('color', (np.round(values * steps) / steps).astype(np.float32))
        bpy.ops.wm.save_as_mainfile(filepath=str(WORK / f'{name}.blend'))
        print('S', name, kit.triangles([person])[name], [round(v, 2) for v in person.dimensions])
    if names:
        return
    kit.reset()
    for name in PEOPLE:
        with bpy.data.libraries.load(str(WORK / f'{name}.blend')) as (source, target):
            target.objects = [name]
        person = bpy.data.objects[name]
        bpy.context.scene.collection.objects.link(person)
        # Every file brings its own copy of each finish, renamed on arrival. The game matches finishes by name.
        for slot in person.material_slots:
            slot.material = kit.material(slot.material.name.split('.')[0])
    kit.export(OUTPUT, [bpy.data.objects[name] for name in PEOPLE])


if __name__ == '__main__':
    main()
