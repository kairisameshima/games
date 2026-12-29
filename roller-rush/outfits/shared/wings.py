import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
from dressing import sewn_to
from outfits.shared import devil_wing
from outfits.shared.chains import Bones, chain_bones, chain_weights

WING_LINKS = 3
# How far the ends of a wing sink into the suit.
WING_DEPTH = 0.010


def wing(suit: bpy.types.Object) -> tuple[list[bpy.types.Object], Bones]:
    """The left wing of a bat, at the small of her back: an arm with a claw, four fingers, and skin between them that is cut out in arcs."""
    root_x, root_z = devil_wing.ROOT
    hit, normal, _, _ = parts.surface_tree(suit).ray_cast(Vector((root_x, 0.5, root_z)), Vector((0, -1, 0)))
    back = hit.y - WING_DEPTH
    rows, per_panel = 16, 11
    lines = [*devil_wing.FINGERS, devil_wing.ARM]
    along = np.linspace(0, 1, devil_wing.SAMPLES)
    columns = []
    for i, (first, second) in enumerate(zip(lines[:-1], lines[1:])):
        for share in np.linspace(0, 1, per_panel)[(1 if i else 0):]:
            # Deepest halfway between two fingers.
            end = 1 - 0.24 * np.sin(np.pi * share) ** 0.8
            t = np.linspace(0.015, end, rows)
            flat = np.stack([np.interp(t, along, first[:, axis]) * (1 - share) + np.interp(t, along, second[:, axis]) * share for axis in range(2)], 1)
            # The skin is slack between the fingers.
            columns.append(devil_wing.spread(flat, back) + np.outer(0.016 * np.sin(np.pi * share) * np.sin(np.pi * t), [0, 1.0, 0]))
    skin = parts.grid('wingL', 'cape', np.array(columns).transpose(1, 0, 2))
    names = [f'flapHips_wingL_{i + 1}' for i in range(WING_LINKS)]
    middle = devil_wing.spread(devil_wing.along([(0.0, 0.0), (0.130, 0.110), (0.300, 0.130), (0.480, 0.110)], 24), back)
    chain_weights(skin, middle, names)
    face = np.array([0, 1.0, 0])
    bones = [parts.tube('wingArm', 'whip', devil_wing.spread(devil_wing.along([(-0.010, -0.006), devil_wing.ELBOW, devil_wing.WRIST], 14), back), lambda t: 0.0135 - 0.0055 * t, lambda t: 0.0135 - 0.0055 * t, face, 10),
             parts.tube('claw', 'whip', devil_wing.spread(devil_wing.bowed(devil_wing.WRIST, devil_wing.CLAW, (-0.016, 0.0))[::3], back), lambda t: 0.0085 * (1 - t) + 0.0006, lambda t: 0.0085 * (1 - t) + 0.0006, face, 8)]
    bones += [parts.tube('wingFinger', 'whip', devil_wing.spread(finger, back), lambda t: 0.0068 * (1 - t) + 0.0012, lambda t: 0.0068 * (1 - t) + 0.0012, face, 8) for finger in devil_wing.FINGERS]
    for bone in bones:
        chain_weights(bone, middle, names)
    socket = tailor.aim(tailor.boss('wingSocket', 0.024, 0.032, 0.013), np.array(hit) - np.array(normal) * 0.002, np.array(normal))
    parts.label(socket, 'whip')
    sewn_to(suit, [socket], 0)
    return [skin, *bones, socket], chain_bones(names, 'hips', middle)


def mirrored_wing(pieces: list[bpy.types.Object], bones: Bones) -> tuple[list[bpy.types.Object], Bones]:
    """The right wing has bones of its own, which the usual mirroring does not make."""
    flip = Vector((-1, 1, 1))
    twins = []
    for obj in pieces:
        twin = parts.mirrored(obj, obj.name.replace('wingL', 'wingR') if 'wingL' in obj.name else obj.name + 'R')
        rig.assign(twin, [g.name.replace('wingL', 'wingR') for g in obj.vertex_groups], rig.weights(obj))
        twins.append(twin)
    return twins, {name.replace('wingL', 'wingR'): (parent.replace('wingL', 'wingR'), head * flip, end * flip) for name, (parent, head, end) in bones.items()}
