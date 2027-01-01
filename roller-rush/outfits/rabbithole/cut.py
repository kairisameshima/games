import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

import garments as tailor
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.bunny.cut import bow_tie, dress_collar, tail_puff
from outfits.shared.chains import chain_bones, chain_weights
from outfits.shared.grease import shop_braid
from outfits.shared.suits import sweetheart
from outfits.shared.uniform import covered_briefs
from outfits.shared.velvet import FRONT, cuffs, hip_frill, lined_top, transparent
from sew import follow

# How far the shrug goes on under the upper edge of the top.
TUCKED = 0.009


def below_edge(co: np.ndarray) -> np.ndarray:
    """How far down from the upper edge of the top."""
    return sweetheart(co) - 0.011 - 0.030 * (1 - rig.smoothstep(0.02, -0.055, co[:, 1]))


def heart_line(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    front = rig.smoothstep(0.02, -0.055, y)
    arch = np.abs(np.abs(x) - 0.057)
    lower = 1.140 + 0.035 * rig.smoothstep(0.01, 0.059, arch) * front
    return np.minimum(below_edge(co), z - lower)


def bolero(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    # It ends just under the edge of the top, and only the sleeves go on below that. Her hips are as wide as the armholes.
    keyhole = z - 1.197 - 0.091 * rig.smoothstep(0.083, 0.035, np.abs(x))
    return np.minimum(tailor.sleeve_end(co, 0.845), np.maximum(np.minimum(keyhole, TUCKED - below_edge(co)), -tailor.armhole(co)))


def skin_gap(points: np.ndarray, skin: BVHTree) -> np.ndarray:
    return np.array([skin.find_nearest(Vector(p))[3] for p in points])


def shrug_under(top: bpy.types.Object, collar: bpy.types.Object) -> bpy.types.Object:
    """Sheer from the neck to the cuffs. The edges of the top and of the collar lie over its own."""
    # So thin a cloth bends like the skin, or that would come through at her shoulders when she lifts her arms.
    shrug = tailor.fitted('bolero', 'coat', (*tailor.TORSO, *tailor.ARMS), [], 0.0056, opening=bolero, frames=0, evens=0)
    cups, skin = parts.surface_tree(top), parts.surface_tree(bpy.data.objects['body'])
    p, ring = rig.positions(shrug.data), rig.positions(collar.data)
    under_top = rig.smoothstep(-0.008, -0.001, below_edge(p)) * rig.smoothstep(-0.008, -0.002, tailor.armhole(p))
    for i in np.nonzero(under_top)[0]:
        hit, normal, _, _ = cups.find_nearest(Vector(p[i]))
        p[i] -= np.array(normal) * max((Vector(p[i]) - hit).dot(normal) + 0.0018, 0) * under_top[i]
    covered = rig.smoothstep(0.012, 0.005, np.array([np.linalg.norm(ring - at, axis=1).min() for at in p]))
    for i in np.nonzero(covered)[0]:
        hit, normal, _, _ = skin.find_nearest(Vector(p[i]))
        p[i] -= np.array(normal) * max((Vector(p[i]) - hit).dot(normal) - 0.0028, 0) * covered[i]
    rig.place(shrug.data, p)
    # Raised arms pull on the top and lift the shrug at the shoulders. What lies together has to move together.
    follow(shrug, top, under_top)
    follow(collar, shrug, rig.smoothstep(0.022, 0.0, skin_gap(ring, skin)))
    return shrug


def satin_ears() -> tuple[list[bpy.types.Object], tailor.Bones]:
    ears, joints = [], {}
    for key, sign, height, turn in (('L', 1, 0.202, 0.056), ('R', -1, 0.142, 0.083)):
        root = np.array([0.042, -0.025, 1.643])
        path = parts.spline([root, root + [0.009, -0.002, 0.079], root + [0.027, 0.002, height - 0.022],
                             root + [0.046, -0.008, height], root + [0.060, -0.033, height - 0.007],
                             root + [0.030 + turn, -turn, height - 0.030]], 43) * [sign, 1, 1]
        ear = parts.tube('ear' + key, 'ribbon', path, lambda t: 0.013 + 0.028 * np.sin(np.pi * t ** 1.42),
                         lambda t: 0.005 + 0.008 * np.sin(np.pi * t), FRONT + [0.3 * sign, 0, 0.09], 16, power=0.57)
        names = [f'tailHead_ear{key}_{i}' for i in range(1, 5)]
        chain_weights(ear, path, names)
        joints.update(chain_bones(names, 'head', path))
        ears.append(ear)
    return ears, joints


def lace_waist() -> list[bpy.types.Object]:
    belt, *ruffles = hip_frill(0.031)
    for piece in [belt, *ruffles]:
        p = rig.positions(piece.data)
        dip = rig.smoothstep(0.035, -0.090, p[:, 1]) * rig.smoothstep(0.148, 0.0, np.abs(p[:, 0]))
        p[:, 2] -= 0.042 * dip
        p[:, 1] -= 0.009 * dip
        rig.place(piece.data, p)
    return [belt, *ruffles]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, *binding = lined_top(heart_line, ties=False)
    collar, tie = dress_collar(0.55), bow_tie()
    shrug = shrug_under(top, collar)
    trim = cuffs(shrug, 'collar', 0.079)
    parts.label(tie, 'ribbon')
    for edge in binding:
        parts.label(edge, 'suit')
    ears, joints = satin_ears()
    tail, bones = tail_puff()
    for puff in tail:
        parts.label(puff, 'fur')
    plait, hair_bones = shop_braid()
    hosiery = tailor.fitted('stockings', 'tights', tailor.LEGS, [tailor.above(tailor.BOOT_TOP - 0.045)], 0.0024,
                            opening=lambda p: 0.698 - p[:, 2] + 0.095 * rig.smoothstep(0.022, 0.153, p[:, 0]), frames=0)
    rim = [tailor.tape('welt', 'rib', loop, tailor.UP, 0.011, 0.0027) for loop in tailor.loops(hosiery) if loop[:, 2].mean() > 0.5]
    return Clothes([top, *binding, transparent(shrug), *trim, tie, collar, *ears, *tail, *lace_waist(), *covered_briefs('trousers')],
                   [hosiery, *sewn_to(hosiery, rim)], {**joints, **bones, **hair_bones}, swinging=[shrug, *tail], braids=plait)
