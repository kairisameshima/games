"""Stage 3: puts an outfit, the gear and the hair on the skater, binds everything and hides covered skin."""
import importlib
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

# The outfits import each other as `outfits.<id>`. Without compiled files their folders hold only what belongs there.
sys.path.insert(0, str(Path(__file__).parent.parent.parent))
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).parent))
import gear
import hair
import parts
import rig
from sew import hang_hair, hide_skin


def pin_ears(body: bpy.types.Object) -> None:
    """Folds the ears toward the skull so they sit under the helmet."""
    region = np.empty(len(body.data.polygons), dtype=np.int32)
    body.data.attributes['region'].data.foreach_get('value', region)
    ears = sorted({i for p, r in zip(body.data.polygons, region) if r == 29 for i in p.vertices})
    co = rig.positions(body.data)
    x = np.abs(co[ears, 0])
    co[ears, 0] = np.sign(co[ears, 0]) * np.where(x > 0.086, 0.086 + (x - 0.086) * 0.42, x)
    rig.place(body.data, co)


def add_bones(armature: bpy.types.Object, extra: dict[str, tuple[str, Vector, Vector]]) -> None:
    bpy.context.view_layer.objects.active = armature
    bpy.ops.object.mode_set(mode='EDIT')
    edit = armature.data.edit_bones
    for name, (parent, head, tail) in extra.items():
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
        if 'briefs' in bpy.data.objects:
            rig.add_brief_bone(armature, side)
        co = rig.positions(bpy.data.objects['eye' + side].data)
        centre = (co.max(0) + co.min(0)) / 2
        bone = edit.new('eye' + side)
        bone.head, bone.tail = Vector(centre), Vector(centre + [0, -0.04, 0])
        bone.parent = edit['head']
    bpy.ops.object.mode_set(mode='OBJECT')


def bind(obj: bpy.types.Object, armature: bpy.types.Object) -> None:
    # Without weights a part would stay behind in the air whenever she leaves the pose it was made in.
    if any(not v.groups for v in obj.data.vertices):
        raise ValueError(f'{obj.name} is not sewn to anything')
    obj.parent = armature
    if not any(m.type == 'ARMATURE' for m in obj.modifiers):
        obj.modifiers.new('rig', 'ARMATURE').object = armature


def mirror_image(obj: bpy.types.Object) -> bpy.types.Object:
    twin = parts.mirrored(obj, obj.name + '.mirror')
    swap = {'L': 'R', 'R': 'L'}
    rig.assign(twin, [g.name[:-1] + swap[g.name[-1]] if g.name[-1] in swap else g.name for g in obj.vertex_groups], rig.weights(obj))
    return twin


def head_of_hair(body: bpy.types.Object, braids: list[bpy.types.Object], *, helmet: bool) -> list[bpy.types.Object]:
    locks = braids or hair.ponytail()
    if not braids:
        hang_hair(locks)
    fringe = hair.fringe(body) if helmet else []
    for obj in fringe:
        if obj.name.startswith('sidelock'):
            side = 'L' if rig.positions(obj.data)[:, 0].mean() > 0 else 'R'
            z = rig.positions(obj.data)[:, 2]
            low, high = rig.smoothstep(1.52, 1.46, z), rig.smoothstep(1.47, 1.41, z)
            rig.assign(obj, ['head', 'lock' + side, 'lockTip' + side], np.stack([1 - low, low * (1 - high), low * high], axis=1))
        else:
            parts.rigid(obj, 'head')
    pieces = [*locks, *fringe, parts.rigid(hair.scalp(body), 'head')]
    if not braids:
        pieces.append(parts.rigid(hair.scrunchie(), 'tail'))
    return [*pieces, *(parts.rigid(o, 'head') for o in hair.face_details(body))]


def main() -> None:
    rig.load('cloth')
    body, armature = bpy.data.objects['body'], bpy.data.objects['rig']
    armature.data.pose_position = 'REST'
    for name in ('body', 'jacket', 'shorts'):
        bpy.data.objects[name].modifiers.clear()
    pin_ears(body)

    collision = body.modifiers.new('collision', 'COLLISION')
    body.collision.thickness_outer = 0.003
    body.collision.cloth_friction = 12
    clothes = importlib.import_module(f'outfits.{rig.OUTFIT}.cut').build()
    body.modifiers.remove(collision)

    left = [*clothes.left, *clothes.boots]
    worn = [*clothes.whole, *left, *(mirror_image(obj) for obj in left), *(gear.helmet() if clothes.helmet else [])]
    loose = [*head_of_hair(body, clothes.braids, helmet=clothes.helmet), *(parts.rigid(bpy.data.objects['eye' + side], 'eye' + side) for side in 'LR')]
    for obj in (*worn, *loose):
        parts.face_outward(obj)
    add_bones(armature, {**hair.bones(ponytail=not clothes.braids), **clothes.bones})
    hide_skin(body, [obj for obj in worn if obj not in clothes.swinging], clothes.sealed)
    parts.label(body, 'skin')
    for obj in (body, *worn, *loose):
        bind(obj, armature)
    armature.data.pose_position = 'POSE'
    total = sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in bpy.data.objects if o.type == 'MESH')
    print('S dressed', rig.OUTFIT, len(worn) + len(loose), 'parts', total, 'triangles', len(armature.data.bones), 'bones')
    rig.save('dressed')


main()
