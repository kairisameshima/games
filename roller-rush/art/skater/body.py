"""Stage 1: proportioned body, armature and smooth skin weights."""
import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import rig


def build_armature() -> bpy.types.Object:
    armature = bpy.data.armatures.new('rig')
    obj = bpy.data.objects.new('rig', armature)
    bpy.context.scene.collection.objects.link(obj)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.mode_set(mode='EDIT')
    for name, (parent, head, tail) in rig.joints().items():
        bone = armature.edit_bones.new(name)
        bone.head, bone.tail = head, tail
        bone.use_deform = True
        if parent:
            bone.parent = armature.edit_bones[parent]
    bpy.ops.object.mode_set(mode='OBJECT')
    return obj


def heat_weights(body: bpy.types.Object, armature: bpy.types.Object) -> None:
    """Heat-diffuse against whole limbs, then split each limb into its twist halves."""
    for name in rig.TWISTS.values():
        for side in 'LR':
            armature.data.bones[name + side].use_deform = False
    full = rig.joints()
    bpy.context.view_layer.objects.active = armature
    bpy.ops.object.mode_set(mode='EDIT')
    for name, twist in rig.TWISTS.items():
        for side in 'LR':
            armature.data.edit_bones[name + side].tail = full[twist + side][2]
    bpy.ops.object.mode_set(mode='OBJECT')
    bpy.ops.object.select_all(action='DESELECT')
    body.select_set(True)
    armature.select_set(True)
    bpy.context.view_layer.objects.active = armature
    bpy.ops.object.parent_set(type='ARMATURE_AUTO')

    names = [g.name for g in body.vertex_groups]
    table = rig.weights(body)
    co = rig.positions(body.data)
    for name, twist in rig.TWISTS.items():
        for side in 'LR':
            head, tail = np.array(full[name + side][1]), np.array(full[twist + side][2])
            axis = tail - head
            along = (co - head) @ axis / (axis @ axis)
            share = rig.smoothstep(0.2, 0.85, along)
            j = names.index(name + side)
            names.append(twist + side)
            table = np.column_stack([table, table[:, j] * share])
            table[:, j] *= 1 - share
    rig.assign(body, names, table)

    bpy.context.view_layer.objects.active = armature
    bpy.ops.object.mode_set(mode='EDIT')
    for name in rig.TWISTS:
        for side in 'LR':
            armature.data.edit_bones[name + side].tail = full[name + side][2]
    bpy.ops.object.mode_set(mode='OBJECT')
    for name in rig.TWISTS.values():
        for side in 'LR':
            armature.data.bones[name + side].use_deform = True


def main() -> None:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    body, eyes = rig.append_base('female')
    body.name = 'body'
    region = np.empty(len(body.data.polygons), dtype=np.int32)
    body.data.attributes['.sculpt_face_set'].data.foreach_get('value', region)
    body.data.attributes.new('region', 'INT', 'FACE').data.foreach_set('value', region)
    rig.place(body.data, rig.warp(rig.positions(body.data)))
    body.data.shade_smooth()
    for side, eye in eyes.items():
        eye.name = f'eye{side}'
        rig.place(eye.data, rig.warp(rig.positions(eye.data)))
        eye.data.shade_smooth()
    armature = build_armature()
    heat_weights(body, armature)
    table = rig.weights(body)
    print('S body', len(body.data.vertices), 'unweighted', int((table.sum(1) < 0.5).sum()),
          'height', round(float(rig.positions(body.data)[:, 2].max()), 3))
    rig.save('body')


main()
