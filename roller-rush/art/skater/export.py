"""Stage 6: expressions, vertex masks, draw-call grouping and the final GLB."""
import sys
import zlib
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
from mathutils.geometry import barycentric_transform
from mathutils.kdtree import KDTree

sys.path[:0] = [str(Path(__file__).parent), str(Path(__file__).parent.parent)]
import gear
import hair
import kit
import parts
import rig
import sew
from cloth_tools import neighbours
from coats import GEAR, LACQUERED
from garments import BRIEF_BINDING
from unwrap import coat_of

GLB = rig.OUTFITS / rig.OUTFIT / f'skater_{rig.OUTFIT}.glb'


class Eye:
    """Lid opening measured from the mesh, as pitch angles around the eyeball for each column."""

    def __init__(self, side: str, skin: bpy.types.Object) -> None:
        ball = bpy.data.objects['eye' + side]
        co = rig.positions(ball.data)
        self.centre = (co.max(0) + co.min(0)) / 2
        self.radius = float(np.ptp(co[:, 0]) / 2)
        lid_tree, ball_tree = parts.surface_tree(skin), parts.surface_tree(ball)
        self.columns = np.linspace(-0.88, 0.88, 15) * self.radius
        self.upper, self.lower = [], []
        for dx in self.columns:
            limits = []
            for direction in (1, -1):
                height = 0.0
                for height in np.arange(0, self.radius, 0.0004):
                    start = Vector((self.centre[0] + dx, -0.4, self.centre[2] + direction * height))
                    a, b = (t.ray_cast(start, Vector((0, 1, 0)))[0] for t in (lid_tree, ball_tree))
                    if a is not None and (b is None or a.y < b.y):
                        break
                depth = np.sqrt(max(self.radius ** 2 - dx ** 2 - height ** 2, 1e-6))
                limits.append(np.arctan2(direction * height, depth))
            self.upper.append(limits[0])
            self.lower.append(limits[1])

    def blink(self, co: np.ndarray, reach: float) -> np.ndarray:
        offset = co - self.centre
        distance = np.linalg.norm(offset, axis=1)
        pitch = np.arctan2(offset[:, 2], -offset[:, 1])
        top = np.interp(offset[:, 0], self.columns, self.upper)
        bottom = np.interp(offset[:, 0], self.columns, self.lower)
        active = (distance < self.radius * reach) & (offset[:, 1] < self.radius * 0.35)
        active = active * (1 - rig.smoothstep(self.radius * 0.95, self.radius * 1.32, np.abs(offset[:, 0])))
        gap = np.maximum(top - bottom, 0)
        middle = bottom + gap * 0.5
        above = pitch >= middle
        fall = np.where(above, 1 - rig.smoothstep(0.0, 0.85, pitch - top), 1 - rig.smoothstep(0.0, 0.5, bottom - pitch))
        angle = np.where(above, -gap * 0.9, gap * 0.12) * fall * active
        c, s = np.cos(angle), np.sin(angle)
        forward, up = -offset[:, 1], offset[:, 2]
        turned = np.stack([offset[:, 0], -(forward * c - up * s), forward * s + up * c], axis=1)
        # Lids thicken over the cornea as they close.
        return turned - offset + np.outer(np.abs(angle) * 0.0016, [0, -1.0, 0])

    def clear(self, co: np.ndarray, moved: np.ndarray) -> np.ndarray:
        """Keeps moving lid skin outside the eyeball."""
        offset = moved - self.centre
        distance = np.linalg.norm(offset, axis=1)
        inside = (distance < self.radius * 1.015) & (np.linalg.norm(moved - co, axis=1) > 1e-5)
        moved = moved.copy()
        moved[inside] = self.centre + offset[inside] / distance[inside, None] * self.radius * 1.015
        return moved


LID_REACH = 1.42
# Where the skin of the head ends and the skin of the body begins.
NECKLINE = 1.3


def lid_motion(co: np.ndarray, eyes: list[Eye], mesh: bpy.types.Mesh) -> np.ndarray:
    """How the skin of the head moves when both eyes close."""
    blink = np.zeros_like(co)
    for eye in eyes:
        near = np.sign(eye.centre[0]) == np.where(co[:, 0] >= 0, 1.0, -1.0)
        blink += eye.blink(co, LID_REACH) * near[:, None]
    # The corners of the eye tear unless neighbouring skin moves together.
    edges, degree, _ = neighbours(mesh)
    for _ in range(4):
        total = np.zeros_like(blink)
        np.add.at(total, edges[:, 0], blink[edges[:, 1]])
        np.add.at(total, edges[:, 1], blink[edges[:, 0]])
        blink = 0.45 * blink + 0.55 * total / np.maximum(degree, 1)[:, None]
    blink *= 1.12
    for eye in eyes:
        blink = eye.clear(co, co + blink) - co
    return blink


def ride_along(co: np.ndarray, skin: np.ndarray, motion: np.ndarray) -> np.ndarray:
    """Motion for lashes, copied from the skin they grow out of."""
    tree = KDTree(len(skin))
    for i, p in enumerate(skin):
        tree.insert(p, i)
    tree.balance()
    out = np.zeros_like(co)
    for i, p in enumerate(co):
        found = tree.find_n(p, 6)
        share = np.array([1 / (distance + 1e-4) ** 2 for _, _, distance in found])
        out[i] = share @ motion[[index for _, index, _ in found]] / share.sum()
    return out


def expressions(obj: bpy.types.Object, blink: np.ndarray, jaw: np.ndarray) -> None:
    co = rig.positions(obj.data)
    ax = np.abs(co[:, 0])
    sign = np.where(co[:, 0] >= 0, 1.0, -1.0)
    mirror = np.stack([ax, co[:, 1], co[:, 2]], axis=1)

    def pull(at: tuple, by: tuple, width: float) -> np.ndarray:
        weight = np.exp(-(np.linalg.norm(mirror - np.array(at), axis=1) / width) ** 2)
        move = np.outer(weight, by)
        move[:, 0] *= sign
        return move

    smile = pull((0.034, -0.106, 1.4415), (0.0065, 0.0025, 0.0095), 0.016) + pull((0.054, -0.108, 1.47), (0.0025, -0.0035, 0.0055), 0.023)
    smile += pull((0.041, -0.108, 1.489), (0, -0.0006, 0.0028), 0.013) + pull((0, -0.119, 1.4407), (0, 0.0012, -0.0008), 0.02)
    hinge = np.array([0, -0.01, 1.452])
    drop = co - hinge
    turn = np.array(Matrix.Rotation(0.24, 3, 'X'))
    shout = (drop @ turn.T - drop) * jaw[:, None] + pull((0.04, -0.12, 1.548), (0, -0.0006, 0.005), 0.024)
    focus = pull((0.022, -0.132, 1.543), (-0.0022, -0.0012, -0.0052), 0.017) + pull((0.062, -0.11, 1.549), (0, 0, -0.0016), 0.017)
    obj.shape_key_add(name='Basis')
    for name, delta in (('blink', blink), ('smile', smile), ('shout', shout), ('focus', focus + 0.2 * blink)):
        key = obj.shape_key_add(name=name)
        key.data.foreach_set('co', (co + delta).astype(np.float32).ravel())
        key.value = 0


def jaw_weight(body: bpy.types.Object) -> np.ndarray:
    region = np.empty(len(body.data.polygons), dtype=np.int32)
    body.data.attributes['region'].data.foreach_get('value', region)
    co = rig.positions(body.data)
    lower, upper = np.zeros(len(co), bool), np.zeros(len(co), bool)
    for polygon, r in zip(body.data.polygons, region):
        if r == 48:
            lower[list(polygon.vertices)] = True
        elif r in (47, 45):
            upper[list(polygon.vertices)] = True
    front = rig.smoothstep(0.01, -0.075, co[:, 1])
    weight = front * rig.smoothstep(1.462, 1.425, co[:, 2]) * rig.smoothstep(1.352, 1.385, co[:, 2])
    weight = np.where(co[:, 2] > 1.4405, weight * 0.25, weight)
    weight[lower] = np.maximum(weight[lower], rig.smoothstep(-0.03, -0.09, co[lower, 1]))
    weight[upper & ~lower] *= 0.12
    return weight


def paint_masks(obj: bpy.types.Object, value: np.ndarray) -> None:
    layer = obj.data.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT')
    layer.data.foreach_set('color', value.astype(np.float32).ravel())
    obj.data.color_attributes.active_color = layer


def loose_cloth(obj: bpy.types.Object, coat: str) -> np.ndarray:
    """Red: how freely the cloth ripples in the wind. Green: phase offset so panels do not move in step. Blue: sheer cloth."""
    co = rig.positions(obj.data)
    x, y, z = co.T
    out = np.zeros((len(co), 4))
    out[:, 3] = 1
    if coat == 'jacket':
        sleeve = np.abs(x) > 0.17
        back = rig.smoothstep(-0.03, 0.05, y) * rig.smoothstep(1.02, 1.08, z) * rig.smoothstep(1.27, 1.2, z)
        out[:, 0] = np.where(sleeve, 0.55 * rig.smoothstep(0.96, 1.03, z) * rig.smoothstep(1.2, 1.13, z), 0.75 * back)
    elif coat == 'denim':
        out[:, 0] = 0.45 * rig.smoothstep(0.83, 0.7, z)
    elif coat == 'denim_trim':
        out[:, 0] = np.where(z < 0.75, 0.45, 0)
    elif 'loose' in obj.data.attributes:
        loose = np.empty(len(co), dtype=np.float32)
        obj.data.attributes['loose'].data.foreach_get('value', loose)
        out[:, 0] = loose
    out[:, 1] = (np.sin(z * 31 + x * 17) * 0.5 + 0.5)
    if 'sheer' in obj.data.attributes:
        sheer = np.empty(len(co), dtype=np.float32)
        obj.data.attributes['sheer'].data.foreach_get('value', sheer)
        out[:, 2] = sheer
    return out


def _round_upper_thighs(obj: bpy.types.Object, co: np.ndarray) -> None:
    # Use one continuous displacement for skin, fabric and binding so their seams stay closed.
    x, y, z = co.T
    hip_x, hip_y, _ = bpy.data.objects['rig'].data.bones['thighL'].head_local
    height = rig.smoothstep(0.760, 0.865, z) * rig.smoothstep(0.975, 0.865, z)
    amount = 0.045 * height * rig.smoothstep(0.020, 0.065, np.abs(x))
    x += (x - np.sign(x) * hip_x) * amount
    y += (y - hip_y) * amount
    rig.place(obj.data, co)


def _support_gusset(names: list[str], weights: np.ndarray, co: np.ndarray, body: bool) -> None:
    x, y, z = co.T
    waist = rig.smoothstep(0.985, 0.917, z)
    # In a split, opposite leg turns buckle the center. Anchor the same strip
    # on the skin and fabric to the pelvis so the leg openings stay aligned.
    front = rig.smoothstep(0.045, -0.080, y) * rig.smoothstep(0.085, 0.010, np.abs(x))
    # Carry the lower edge across the pelvis rather than stretching its corners down each thigh.
    bridge = rig.smoothstep(0.075, 0.016, np.abs(x)) * rig.smoothstep(0.890, 0.837, z)
    anchor = np.maximum(0.56 * front, 0.26 * bridge) * waist * rig.smoothstep(0.755, 0.830, z)
    weights *= 1 - anchor[:, None]
    weights[:, names.index('hips')] += anchor

    # Keep the same longitudinal tension on the insert and its supporting surface.
    width = 0.068 + 0.032 * rig.smoothstep(0.837, 0.948, z)
    strip = rig.smoothstep(width, 0.012, np.abs(x))
    strip *= rig.smoothstep(0.888 + 0.053 * front, 0.846 + 0.030 * front, z)
    pelvis = 0.57 - 0.19 * rig.smoothstep(-0.105, 0.076, y) + 0.24 * rig.smoothstep(0.840, 0.945, z)
    left = rig.smoothstep(-0.092, 0.092, x)
    if body:
        # Fade from the moving inner thigh to the arch without a hinged row at the hem.
        arch = rig.smoothstep(0.812, 0.865, z - 0.018 * rig.smoothstep(-0.015, 0.055, y))
        # The low center of the seat is still pelvis, even at thigh height.
        rear = rig.smoothstep(0.002, 0.043, y)
        core = rig.smoothstep(0.012 + 0.031 * rear, 0.004 + 0.016 * rear, np.abs(x))
        core *= rig.smoothstep(0.828, 0.843, z + 0.007 * rear)
        arch += (1 - arch) * core
        strip *= arch
        release = 0.47 * rig.smoothstep(0.065, 0.018, np.abs(x)) * rig.smoothstep(0, 0.010, np.abs(x))
        release *= rig.smoothstep(0.755, 0.806, z) * (1 - arch)
        weights *= 1 - release[:, None]
        weights[:, names.index('thighL')] += release * (x > 0)
        weights[:, names.index('thighR')] += release * (x < 0)
    else:
        # Fade the half-angle seat support into the opening on each side.
        seat = rig.smoothstep(0.025, 0.080, y) * rig.smoothstep(0.132, 0.050, np.abs(x))
        support = seat * waist * (0.14 + 0.34 * rig.smoothstep(0.836, 0.888, z))
        weights *= 1 - support[:, None]
        weights[:, names.index('briefL')] += support * left
        weights[:, names.index('briefR')] += support * (1 - left)
    weights *= 1 - strip[:, None]
    if not body:
        # Let the opening rotate with the thigh, but keep the front seam flush.
        support = strip * 0.32 * rig.smoothstep(0, 0.024, np.abs(x)) * rig.smoothstep(-0.095, -0.050, y)
        weights[:, names.index('briefL')] += support * (x > 0)
        weights[:, names.index('briefR')] += support * (x <= 0)
        strip -= support
    weights[:, names.index('hips')] += strip * pelvis
    weights[:, names.index('thighL')] += strip * (1 - pelvis) * left
    weights[:, names.index('thighR')] += strip * (1 - pelvis) * (1 - left)


# A shared garment with no per-outfit gusset bones of its own, rounded and weighted the same way as the body.
BODY_LIKE = ('body', 'spats')


def support_hip_bend(obj: bpy.types.Object, gusseted: bool) -> None:
    """Give the upper thigh and the layers sewn to it the same correction before packing."""
    names = [group.name for group in obj.vertex_groups]
    if 'thighL' not in names and 'thighR' not in names:
        return
    co = rig.positions(obj.data)
    lower_thigh, upper_thigh = 0.70, 0.82
    hip, waist = 0.915, 0.98
    if co[:, 2].max() <= lower_thigh or co[:, 2].min() >= waist:
        return
    if gusseted and (obj.name in BODY_LIKE or obj.name.startswith('briefs')):
        _round_upper_thighs(obj, co)
        if obj.name.startswith('briefsHem'):
            # _ease_openings assigns all rows directly from the finished panel.
            return
    if obj.name.startswith('briefsHem'):
        # Every row of the rolled binding follows its first row, which coincides with the panel.
        rows = co.reshape(len(BRIEF_BINDING), -1, 3)
        rows[1:] = rows[0]
    x, _, z = co.T
    # Blending opposite rotations flattens the upper leg. Follow its own thigh more
    # closely, leaving the central strip shared and the waistband free to stay put.
    support = 0.50 * rig.smoothstep(lower_thigh, upper_thigh, z) * rig.smoothstep(waist, hip, z)
    inner_leg = 0.040
    if gusseted:
        # Spread the transition across the front crease when both knees rise together.
        inner_leg += 0.035 * rig.smoothstep(0.035, -0.075, co[:, 1])
    support *= rig.smoothstep(0, inner_leg, np.abs(x))
    weights = rig.weights(obj)
    leg_groups = [i for i, name in enumerate(names) if name in ('thighL', 'thighR', 'briefL', 'briefR')]
    support *= weights[:, leg_groups].any(axis=1)
    if not support.any():
        return
    for bone, side in (('thighL', x > 0), ('thighR', x < 0)):
        if bone in names:
            selected = side & (support > 0)
            weights[selected] *= 1 - support[selected, None]
            weights[selected, names.index(bone)] += support[selected]
    if gusseted and (obj.name in BODY_LIKE or obj.name.startswith('briefs')):
        _support_gusset(names, weights, co, obj.name in BODY_LIKE)
    rig.assign(obj, names, weights)


def _ease_openings(panel: bpy.types.Object) -> None:
    """Spread local thigh pull around each elastic opening, not across the gusset."""
    co = rig.positions(panel.data)
    names = [group.name for group in panel.vertex_groups]
    weights = rig.weights(panel)
    index = {tuple(point): i for i, point in enumerate(co)}
    seams = []
    delta = np.zeros_like(weights)
    for hem in bpy.data.objects:
        if not hem.name.startswith('briefsHem'):
            continue
        rim = rig.positions(hem.data).reshape(len(BRIEF_BINDING), -1, 3)[0]
        loop = [index[tuple(point)] for point in rim]
        seams.append((hem, loop))
        band = weights[loop]
        # Keep the front crease fitted; the outer arc needs less easing than the inner one.
        lateral = np.abs(rim[:, 0])[:, None]
        inner = rig.smoothstep(0.070, 0.030, lateral)
        outer = rig.smoothstep(0.070, 0.115, lateral)
        for step in range(1, 141):
            band = 0.5 * band + 0.25 * (np.roll(band, 1, axis=0) + np.roll(band, -1, axis=0))
            if step == 32:
                fitted = band
            elif step == 64:
                rounded = band
        eased = fitted + outer * (rounded - fitted) + inner * (band - fitted)
        delta[loop] = eased - weights[loop]

    # Carry the change into adjacent fabric, keeping both rims and the waist fixed.
    edges, degree, border = neighbours(panel.data)
    interior = ~border
    for _ in range(12):
        total = np.zeros_like(delta)
        np.add.at(total, edges[:, 0], delta[edges[:, 1]])
        np.add.at(total, edges[:, 1], delta[edges[:, 0]])
        delta[interior] = total[interior] / degree[interior, None]
    weights = np.maximum(weights + delta, 0)
    weights /= weights.sum(axis=1, keepdims=True)

    # The rear can follow the half-angle control; the front needs full leg clearance.
    x, y, z = co.T
    ease = 0.12 * rig.smoothstep(0.010, 0.075, y) * rig.smoothstep(0.986, 0.910, z)
    ease *= rig.smoothstep(0.010, 0.050, np.abs(x))
    for side in 'LR':
        thigh = names.index('thigh' + side)
        shift = weights[:, thigh] * ease
        weights[:, thigh] -= shift
        weights[:, names.index('brief' + side)] += shift
    rig.assign(panel, names, weights)
    for hem, loop in seams:
        rig.assign(hem, names, np.tile(weights[loop], (len(BRIEF_BINDING), 1)))


def _refine_proximal_thigh_fold(body: bpy.types.Object) -> None:
    """Refine the hips and thighs, keeping the closely spaced inner fold out of the smoothing pass."""
    mesh = bmesh.new()
    mesh.from_mesh(body.data)
    mesh.normal_update()
    edges = [e for e in mesh.edges if e.is_manifold and all(.692 < v.co.z < .985 and .025 < abs(v.co.x) < .19 for v in e.verts)]
    bmesh.ops.subdivide_edges(mesh, edges=edges, cuts=1, use_grid_fill=True, smooth=.85)
    mesh.normal_update()
    mesh.to_mesh(body.data)
    mesh.free()
    body.data.update()
    rig.assign(body, [g.name for g in body.vertex_groups], rig.weights(body))


def _apply_calibrated_gusset_fit(panel: bpy.types.Object) -> None:
    """Move each rolled binding with its matching panel border so the seam stays closed."""
    data_path = Path(__file__).parent / 'egirl_fit.npz'
    data = np.load(data_path)
    ix, reference, delta = data['ix'], data['p'].astype(np.float64), data['delta'].astype(np.float64)
    co = rig.positions(panel.data)
    assert np.allclose(co[ix], reference)
    co[ix] += delta
    rig.place(panel.data, co)
    lookup = {tuple(v): d for v, d in zip(reference, delta)}
    for hem in bpy.data.objects:
        if not hem.name.startswith('briefsHem'):
            continue
        rows = rig.positions(hem.data).reshape(len(BRIEF_BINDING), -1, 3)
        rows += np.array([lookup[tuple(v)] for v in rows[0]])
        rig.place(hem.data, rows.reshape(-1, 3))


def _transfer_calibrated_briefs(obj: bpy.types.Object, key: str) -> None:
    """Transfer the shared mesh and weights. Sample the outfit's own atlas per triangle
    so corners on opposite sides of a UV seam keep their respective placements."""
    coat = coat_of(obj)
    mesh = obj.data
    old = rig.positions(mesh)
    tris = mesh.loop_triangles
    faces = np.array([t.vertices[:] for t in tris])
    points = old[faces]
    uv = np.array([[mesh.uv_layers.active.data[i].uv[:] for i in t.loops] for t in tris])
    data = np.load(Path(__file__).parent / 'briefs_master.npz')
    p, f, w = data[f'{key}_p'].astype(np.float64), data[f'{key}_f'].astype(np.int64), data[f'{key}_w'].astype(np.float64)
    names = [str(n) for n in data[f'{key}_names']]
    tree = BVHTree.FromPolygons(old.tolist(), faces.tolist(), all_triangles=True)
    ix = np.array([tree.find_nearest(Vector(v))[2] for v in p[f].mean(1)])
    base = points[ix, 0]
    basis = points[ix, 1:] - base[:, None, :]
    ab = (p[f] - base[:, None, :]) @ np.linalg.pinv(basis)
    bar = np.maximum(0, np.concatenate([1 - ab.sum(2, keepdims=True), ab], axis=2))
    bar /= bar.sum(2, keepdims=True)
    tex = bar @ uv[ix]
    # Share texture coordinates between neighbouring faces. Split only at atlas
    # seams, or the phone simplifier has to keep almost the entire garment.
    mapped = []
    for v in p:
        near, _, face, _ = tree.find_nearest(Vector(v))
        mapped.append(barycentric_transform(near, *map(Vector, points[face]), *[Vector((u, t, 0)) for u, t in uv[face]])[:2])
    shared = np.array(mapped)[f]
    local = np.linalg.norm(shared - tex, axis=2) < .008
    tex[local] = shared[local]
    tex[:, :, 0] += {'brief': 2, 'left': 4, 'right': 6}[key]
    new = bpy.data.meshes.new(obj.name)
    new.from_pydata(p.tolist(), [], f.tolist())
    new.shade_smooth()
    new.uv_layers.new(name='UVMap').data.foreach_set('uv', tex.astype('f').ravel())
    obj.data = new
    parts.label(obj, coat)
    rig.assign(obj, names, w)


def _tag_brief_tiles() -> None:
    """Push the panel and its two leg bindings into their own disjoint UV tile, keeping every
    other coordinate untouched. One runtime path then restores the atlas UVs before drawing,
    whether this outfit's briefs are gusseted or not."""
    for obj in bpy.data.objects:
        if obj.name == 'briefs':
            offset = 2.0
        elif obj.name.startswith('briefsHem'):
            offset = 4.0 if rig.positions(obj.data)[:, 0].mean() > 0 else 6.0
        else:
            continue
        layer = obj.data.uv_layers.active
        uv = np.empty(len(layer.data) * 2, dtype=np.float32)
        layer.data.foreach_get('uv', uv)
        uv[0::2] += offset
        layer.data.foreach_set('uv', uv)


def main() -> None:
    rig.load('packed')
    armature = bpy.data.objects['rig']
    armature.data.pose_position = 'REST'
    body = bpy.data.objects['body']
    mirrored = [o for o in bpy.data.objects if '.mirror' in o.name]
    paired = {o.name.replace('.mirror', '') for o in mirrored}
    for obj in mirrored:
        bpy.data.objects.remove(obj)
    eyes = [Eye(side, body) for side in 'LR']
    if 'briefL' in armature.data.bones:
        panel = bpy.data.objects['briefs']
        native_gusset = panel.get('gusset', False)
        if not native_gusset:
            # Only a panel cut with its own gusset already has this support from hide_skin.
            co = rig.positions(body.data)
            sew._support_pelvis(body, np.zeros(len(body.data.polygons), dtype=bool), co)
            rig.place(body.data, co)
            panel['gusset'] = True
        for obj in bpy.data.objects:
            if obj.type == 'MESH':
                support_hip_bend(obj, True)
        _refine_proximal_thigh_fold(body)
        if native_gusset:
            _ease_openings(panel)
            _apply_calibrated_gusset_fit(panel)
            _tag_brief_tiles()
        else:
            sides = {hem: ('left' if rig.positions(hem.data)[:, 0].mean() > 0 else 'right')
                     for hem in bpy.data.objects if hem.name.startswith('briefsHem')}
            _transfer_calibrated_briefs(panel, 'brief')
            for hem, side in sides.items():
                _transfer_calibrated_briefs(hem, side)

    swap = {'L': 'R', 'R': 'L'}
    groups: dict[str, list[bpy.types.Object]] = {k: [] for k in ('head', 'limbs', 'cloth', 'gear', 'shell', 'hair', 'eyes', 'lens')}
    for obj in [o for o in bpy.data.objects if o.type == 'MESH' and o is not body]:
        if obj.name.startswith('eye') and 'part' not in obj.data.attributes:
            groups['eyes'].append(obj)
            continue
        coat = coat_of(obj)
        key = coat if coat in ('hair', 'lens') else 'head' if coat in ('brow', 'lash') else 'shell' if coat in LACQUERED else 'gear' if coat in GEAR else 'cloth'
        members = [obj]
        if obj.name in paired:
            table, names = rig.weights(obj), [g.name for g in obj.vertex_groups]
            twin = parts.mirrored(obj, obj.name + '.twin')
            rig.assign(twin, [n[:-1] + swap[n[-1]] if n[-1] in swap else n for n in names], table)
            members.append(twin)
        for member in members:
            if key == 'cloth':
                paint_masks(member, loose_cloth(member, coat))
            elif key == 'hair':
                co = rig.positions(member.data)
                along = np.clip((co[:, 2].max() - co[:, 2]) / max(np.ptp(co[:, 2]), 1e-4), 0, 1)
                tone = zlib.crc32(member.name.encode()) % 997 / 997
                # Blue marks her left half, for a split dye. Every lock keeps one colour down to its tip.
                half = co[:, 0] > 0 if member.name.startswith('scalp') else np.full(len(co), co[:, 0].mean() > 0)
                paint_masks(member, np.stack([along, np.full(len(co), tone), half, np.ones(len(co))], axis=1))
            elif key == 'head':
                paint_masks(member, np.tile([0, 0, 1.0 if coat == 'lash' else 0.5, 1], (len(member.data.vertices), 1)))
            groups[key].append(member)

    # Split the skin so that only the head pays for morph targets.
    jaw = jaw_weight(body)
    normals = np.array([v.normal for v in body.data.vertices])
    body.data.attributes.new('source', 'INT', 'POINT').data.foreach_set('value', np.arange(len(normals), dtype=np.int32))
    for name, upper in (('head', True), ('limbs', False)):
        piece = bpy.data.objects.new('skin_' + name, body.data.copy())
        bpy.context.scene.collection.objects.link(piece)
        for group in body.vertex_groups:
            piece.vertex_groups.new(name=group.name)
        piece.data.attributes.new('jaw', 'FLOAT', 'POINT').data.foreach_set('value', jaw.astype(np.float32))
        paint_masks(piece, np.tile([0, 0, 0, 1.0], (len(normals), 1)))
        mesh = bmesh.new()
        mesh.from_mesh(piece.data)
        bmesh.ops.delete(mesh, geom=[f for f in mesh.faces if (f.calc_center_median().z > NECKLINE) != upper], context='FACES')
        bmesh.ops.delete(mesh, geom=[v for v in mesh.verts if not v.link_faces], context='VERTS')
        mesh.to_mesh(piece.data)
        mesh.free()
        # Both sides of the cut keep the shading they had in one piece, or bare skin would show a seam.
        source = np.empty(len(piece.data.vertices), dtype=np.int32)
        piece.data.attributes['source'].data.foreach_get('value', source)
        piece.data.normals_split_custom_set_from_vertices(normals[source])
        groups[name].insert(0, piece)
    bpy.data.objects.remove(body)
    skin_head = groups['head'][0]
    values = np.empty(len(skin_head.data.vertices), dtype=np.float32)
    skin_head.data.attributes['jaw'].data.foreach_get('value', values)
    skin_co = rig.positions(skin_head.data)
    lids = lid_motion(skin_co, eyes, skin_head.data)
    for obj in groups['head']:
        if obj is skin_head:
            expressions(obj, lids, values)
            continue
        co = rig.positions(obj.data)
        # A blink leaves the brows alone.
        expressions(obj, ride_along(co, skin_co, lids) if obj.name.startswith('lash') else np.zeros_like(co), np.zeros(len(co)))

    finals = []
    for name, members in groups.items():
        if not members:
            continue
        for member in members:
            member.modifiers.clear()
            member.data.materials.clear()
            member.data.materials.append(bpy.data.materials.get(name) or bpy.data.materials.new(name))
            for attribute in [a.name for a in member.data.attributes if a.name in ('coat', 'part', 'region', 'jaw', 'loose', 'sheer', 'source', 'lying', '.sculpt_face_set', '.sculpt_mask', 'crease_edge')]:
                member.data.attributes.remove(member.data.attributes[attribute])
        joined = parts.join(name, members)
        joined.data.polygons.foreach_set('material_index', np.zeros(len(joined.data.polygons), dtype=np.int32))
        joined.parent = armature
        joined.modifiers.new('rig', 'ARMATURE').object = armature
        finals.append(joined)

    pack_skinned(armature, finals, GLB)
    rig.save('final')


def pack_skinned(armature: bpy.types.Object, finals: list[bpy.types.Object], path: Path) -> None:
    """Stand on the wheels and face the way the game runs, even for separate garments."""
    move = Matrix.Rotation(np.pi, 4, 'Z') @ Matrix.Translation((0, 0, gear.SOLE_DROP))
    armature.data.transform(move)
    for obj in finals:
        obj.data.transform(move, shape_keys=True)
    armature.data.pose_position = 'POSE'
    # Labels left over from the file the body came from.
    for obj in finals:
        for owner in (obj, obj.data):
            for key in list(owner.keys()):
                del owner[key]
    bpy.ops.object.select_all(action='DESELECT')
    for obj in (armature, *finals):
        obj.select_set(True)
    bpy.context.view_layer.objects.active = armature
    path.parent.mkdir(parents=True, exist_ok=True)
    raw = Path(bpy.app.tempdir) / path.name
    bpy.ops.export_scene.gltf(filepath=str(raw), export_format='GLB', use_selection=True, export_apply=False, export_animations=False, export_skins=True,
                              export_influence_nb=4, export_morph=True, export_morph_normal=True, export_try_sparse_sk=True, export_vertex_color='ACTIVE',
                              export_all_vertex_colors=False, export_image_format='NONE', export_rest_position_armature=True, export_extras=True, export_yup=True)
    # The helmet and boots are glossy enough to show coarse normals.
    kit.pack(raw, path, position_bits=16, normal_bits=12)
    triangles = {o.name: sum(len(p.vertices) - 2 for p in o.data.polygons) for o in finals}
    print('S exported', path.stat().st_size // 1024, 'KB', triangles, sum(triangles.values()))


if __name__ == '__main__':
    main()
