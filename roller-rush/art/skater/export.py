"""Stage 6: expressions, vertex masks, draw-call grouping and the final GLB."""
import sys
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.kdtree import KDTree

sys.path[:0] = [str(Path(__file__).parent), str(Path(__file__).parent.parent)]
import gear
import hair
import kit
import parts
import rig
from cloth_tools import neighbours
from coats import GEAR, LACQUERED
from unwrap import coat_of

GLB = (Path(rig.DRAFT) if rig.DRAFT else Path(__file__).parent.parent.parent / 'src' / 'assets') / f'skater_{rig.OUTFIT}.glb'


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

    swap = {'L': 'R', 'R': 'L'}
    groups: dict[str, list[bpy.types.Object]] = {k: [] for k in ('head', 'limbs', 'cloth', 'gear', 'shell', 'hair', 'eyes')}
    for obj in [o for o in bpy.data.objects if o.type == 'MESH' and o is not body]:
        if obj.name.startswith('eye') and 'part' not in obj.data.attributes:
            groups['eyes'].append(obj)
            continue
        coat = coat_of(obj)
        key = 'hair' if coat == 'hair' else 'head' if coat in ('brow', 'lash') else 'shell' if coat in LACQUERED else 'gear' if coat in GEAR else 'cloth'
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
                tone = (abs(hash((member.name, 7))) % 997) / 997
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
        for member in members:
            member.modifiers.clear()
            member.data.materials.clear()
            member.data.materials.append(bpy.data.materials.get(name) or bpy.data.materials.new(name))
            for attribute in [a.name for a in member.data.attributes if a.name in ('coat', 'part', 'region', 'jaw', 'loose', 'sheer', 'source', '.sculpt_face_set', '.sculpt_mask', 'crease_edge')]:
                member.data.attributes.remove(member.data.attributes[attribute])
        joined = parts.join(name, members)
        joined.data.polygons.foreach_set('material_index', np.zeros(len(joined.data.polygons), dtype=np.int32))
        joined.parent = armature
        joined.modifiers.new('rig', 'ARMATURE').object = armature
        finals.append(joined)

    # Stand on the wheels and face the way the game runs.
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
    GLB.parent.mkdir(parents=True, exist_ok=True)
    raw = Path(bpy.app.tempdir) / GLB.name
    bpy.ops.export_scene.gltf(filepath=str(raw), export_format='GLB', use_selection=True, export_apply=False, export_animations=False, export_skins=True,
                              export_influence_nb=4, export_morph=True, export_morph_normal=True, export_try_sparse_sk=True, export_vertex_color='ACTIVE',
                              export_all_vertex_colors=False, export_image_format='NONE', export_rest_position_armature=True, export_extras=True, export_yup=True)
    # The helmet and boots are glossy enough to show coarse normals.
    kit.pack(raw, GLB, position_bits=16, normal_bits=12)
    triangles = {o.name: sum(len(p.vertices) - 2 for p in o.data.polygons) for o in finals}
    print('S exported', GLB.stat().st_size // 1024, 'KB', triangles, sum(triangles.values()))
    rig.save('final')


main()
