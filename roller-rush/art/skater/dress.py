"""Stage 3: fits trims, gear and hair to the draped skater, binds everything and hides covered skin."""
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector
from mathutils.kdtree import KDTree

sys.path.insert(0, str(Path(__file__).parent))
import cloth_tools as cut
import gear
import hair
import parts
import rig
import trims


def pin_ears(body: bpy.types.Object) -> None:
    """Folds the ears toward the skull so they sit under the helmet."""
    region = np.empty(len(body.data.polygons), dtype=np.int32)
    body.data.attributes['region'].data.foreach_get('value', region)
    ears = sorted({i for p, r in zip(body.data.polygons, region) if r == 29 for i in p.vertices})
    co = rig.positions(body.data)
    x = np.abs(co[ears, 0])
    co[ears, 0] = np.sign(co[ears, 0]) * np.where(x > 0.086, 0.086 + (x - 0.086) * 0.42, x)
    rig.place(body.data, co)


def add_bones(armature: bpy.types.Object) -> None:
    bpy.context.view_layer.objects.active = armature
    bpy.ops.object.mode_set(mode='EDIT')
    edit = armature.data.edit_bones
    for name, (parent, head, tail) in hair.bones().items():
        bone = edit.new(name)
        bone.head, bone.tail, bone.parent = head, tail, edit[parent]
    for name, (centre, axis) in gear.axles().items():
        for side, sign in (('L', 1), ('R', -1)):
            flip = Vector((sign, 1, 1))
            bone = edit.new(name + side)
            bone.head = centre * flip
            bone.tail = (centre + axis * 0.05 * sign) * flip
            bone.parent = edit['foot' + side]
    for side in 'LR':
        co = rig.positions(bpy.data.objects['eye' + side].data)
        centre = (co.max(0) + co.min(0)) / 2
        bone = edit.new('eye' + side)
        bone.head, bone.tail = Vector(centre), Vector(centre + [0, -0.04, 0])
        bone.parent = edit['head']
    bpy.ops.object.mode_set(mode='OBJECT')


def borrow_weights(obj: bpy.types.Object, sources: list[bpy.types.Object], rounds: int = 0) -> None:
    """Skins a part like the nearest points of what it is sewn to."""
    points, tables, names = [], [], [g.name for g in bpy.data.objects['body'].vertex_groups]
    for source in sources:
        local = [g.name for g in source.vertex_groups]
        table = rig.weights(source)
        full = np.zeros((len(table), len(names)))
        for j, name in enumerate(local):
            full[:, names.index(name)] = table[:, j]
        points.append(rig.positions(source.data))
        tables.append(full)
    points, table = np.vstack(points), np.vstack(tables)
    tree = KDTree(len(points))
    for i, p in enumerate(points):
        tree.insert(Vector(p), i)
    tree.balance()
    out = np.zeros((len(obj.data.vertices), len(names)))
    for i, v in enumerate(obj.data.vertices):
        for _, j, distance in tree.find_n(v.co, 4):
            out[i] += table[j] / (distance + 1e-4)
    if rounds:
        edges, degree, _ = cut.neighbours(obj.data)
        for _ in range(rounds):
            total = np.zeros_like(out)
            np.add.at(total, edges[:, 0], out[edges[:, 1]])
            np.add.at(total, edges[:, 1], out[edges[:, 0]])
            out = out * 0.4 + 0.6 * total / np.maximum(degree, 1)[:, None]
    rig.assign(obj, names, out)


def settle_waist(obj: bpy.types.Object) -> None:
    """The ribbed hem grips the hips, so bending forward must not lift it off the shorts."""
    names = [g.name for g in obj.vertex_groups]
    if 'hips' not in names:
        obj.vertex_groups.new(name='hips')
        names.append('hips')
    table, co = rig.weights(obj), rig.positions(obj.data)
    grip = rig.smoothstep(1.1, 0.985, co[:, 2]) * (np.abs(co[:, 0]) < 0.19)
    table *= (1 - grip)[:, None]
    table[:, names.index('hips')] += grip
    rig.assign(obj, names, table)


def blend(obj: bpy.types.Object, shares: dict[str, float]) -> None:
    obj.vertex_groups.clear()
    for name, share in shares.items():
        obj.vertex_groups.new(name=name).add(range(len(obj.data.vertices)), share, 'REPLACE')


def hang_hair(locks: list[bpy.types.Object]) -> None:
    """Weights ponytail vertices along and across the three chains."""
    spine = parts.spline(list(hair.SPINE), 60)
    knots = np.linspace(0, len(hair.SPINE) - 1, 60)
    names = ['tail'] + [f'tail{c}{i}' for c in hair.CHAINS for i in range(1, len(hair.SPINE) - 1)]
    for obj in locks:
        co = rig.positions(obj.data)
        nearest = np.linalg.norm((co[:, None, 1:] - spine[None, :, 1:]), axis=2).argmin(1)
        along = knots[nearest]
        table = np.zeros((len(co), len(names)))
        offsets = np.array(list(hair.CHAINS.values()))
        share = np.exp(-((co[:, 0:1] - offsets[None, :]) / 0.024) ** 2) + 1e-6
        share /= share.sum(1, keepdims=True)
        links = len(hair.SPINE) - 2
        for i in range(links + 1):
            # Overlapping tents give each vertex the two links around it.
            weight = np.clip(1 - np.abs(np.clip(along - 0.5, 0, links) - i), 0, 1)
            if i == 0:
                table[:, 0] += weight
                continue
            for c, chain in enumerate(hair.CHAINS):
                table[:, names.index(f'tail{chain}{i}')] += weight * share[:, c]
        rig.assign(obj, names, table)


def hide_skin(body: bpy.types.Object) -> None:
    """Deletes skin that clothing always covers, so it cannot poke through or cost fill rate."""
    region = np.empty(len(body.data.polygons), dtype=np.int32)
    body.data.attributes['region'].data.foreach_get('value', region)
    co = rig.positions(body.data)
    bones = rig.joints()
    doomed = np.zeros(len(body.data.polygons), dtype=bool)
    for i, polygon in enumerate(body.data.polygons):
        centre = co[list(polygon.vertices)].mean(0)
        r = region[i]
        if r in (rig.CHEST, rig.SHOULDER, rig.UPPER_ARM, rig.BELLY, rig.SHIN, rig.ANKLE, *rig.FEET):
            doomed[i] = True
        elif r == rig.THIGH:
            doomed[i] = centre[2] > 0.735 or centre[2] < 0.545
        elif r == rig.FOREARM:
            side = 'L' if centre[0] > 0 else 'R'
            a, b = np.array(bones['fore' + side][1]), np.array(bones['foreTwist' + side][2])
            doomed[i] = (centre - a) @ (b - a) / ((b - a) @ (b - a)) < 0.84
        if r == rig.CHEST and centre[2] > 1.325:
            doomed[i] = False
    bpy.context.view_layer.objects.active = body
    body.data.polygons.foreach_set('select', doomed)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_mode(type='FACE')
    bpy.ops.object.mode_set(mode='OBJECT')
    body.data.polygons.foreach_set('select', doomed)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.delete(type='FACE')
    bpy.ops.object.mode_set(mode='OBJECT')


def bind(obj: bpy.types.Object, armature: bpy.types.Object) -> None:
    obj.parent = armature
    if not any(m.type == 'ARMATURE' for m in obj.modifiers):
        obj.modifiers.new('rig', 'ARMATURE').object = armature


def main() -> None:
    rig.load('cloth')
    body, jacket, shorts = (bpy.data.objects[n] for n in ('body', 'jacket', 'shorts'))
    armature = bpy.data.objects['rig']
    armature.data.pose_position = 'REST'
    for obj in (body, jacket, shorts):
        obj.modifiers.clear()
    pin_ears(body)
    parts.label(jacket, 'jacket')
    parts.label(shorts, 'denim')

    items: list[bpy.types.Object] = []
    for obj in trims.jacket_trims(jacket, shorts):
        borrow_weights(obj, [jacket], 2)
        settle_waist(obj)
        items.append(obj)
    settle_waist(jacket)
    for obj in trims.shorts_trims(shorts):
        borrow_weights(obj, [shorts], 1)
        items.append(obj)

    left = trims.legwear(body)
    for obj in left:
        if obj.name.startswith(('sock', 'knee') ) and 'Buckle' not in obj.name and 'Strap' not in obj.name:
            borrow_weights(obj, [body], 3)
        else:
            blend(obj, {'thighTwistL': 0.38, 'shinL': 0.62})
    hands = trims.handwear(body)
    borrow_weights(hands[0], [body], 1)
    for obj in hands[1:]:
        blend(obj, {'foreTwistL': 0.35, 'handL': 0.65})
    left += hands + gear.skate()
    items += left
    for obj in left:
        items.append(parts.mirrored(obj, obj.name + '.mirror'))
        table = {'L': 'R', 'R': 'L'}
        source = rig.weights(obj)
        names = [g.name[:-1] + table[g.name[-1]] if g.name[-1] in table else g.name for g in obj.vertex_groups]
        rig.assign(items[-1], names, source)
    items += gear.helmet()

    tail = hair.ponytail()
    hang_hair(tail)
    fringe = hair.fringe(body)
    for obj in fringe:
        if obj.name.startswith('sidelock'):
            side = 'L' if rig.positions(obj.data)[:, 0].mean() > 0 else 'R'
            z = rig.positions(obj.data)[:, 2]
            low, high = rig.smoothstep(1.52, 1.46, z), rig.smoothstep(1.47, 1.41, z)
            rig.assign(obj, ['head', 'lock' + side, 'lockTip' + side], np.stack([1 - low, low * (1 - high), low * high], axis=1))
        else:
            parts.rigid(obj, 'head')
    scalp = parts.rigid(hair.scalp(body), 'head')
    band = parts.rigid(hair.scrunchie(), 'tail')
    face = [parts.rigid(o, 'head') for o in hair.face_details(body)]
    items += [*tail, *fringe, scalp, band, *face]
    for side in 'LR':
        items.append(parts.rigid(bpy.data.objects['eye' + side], 'eye' + side))

    for obj in items:
        parts.face_outward(obj)
    add_bones(armature)
    hide_skin(body)
    parts.label(body, 'skin')
    for obj in (body, jacket, shorts, *items):
        bind(obj, armature)
    armature.data.pose_position = 'POSE'
    total = sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in bpy.data.objects if o.type == 'MESH')
    print('S dressed', len(items), 'parts', total, 'triangles', len(armature.data.bones), 'bones')
    rig.save('dressed')


main()
