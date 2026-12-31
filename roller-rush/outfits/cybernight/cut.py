import bpy
import numpy as np
from mathutils.bvhtree import BVHTree

import garments as tailor
import parts
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.rave import shades
from outfits.shared.rave_hair import braids
from outfits.shared.suits import strap
from sew import join_thighs, remove_skin

# A high, close neckline; cut only near the spine, so it never reaches into either sleeve.
NECK_Z = 1.288
# Her bare right ribs: a sharp window low on the torso, open toward the front.
RIB_X0, RIB_X1 = -0.139, -0.024
RIB_Y0, RIB_Y1 = -0.13, 0.012
RIB_Z0, RIB_Z1 = 1.041, 1.122
RIB_MID_X, RIB_MID_Z = (RIB_X0 + RIB_X1) / 2, (RIB_Z0 + RIB_Z1) / 2
# A second window over her sleeved left shoulder blade, smaller and higher, open only toward her back.
BACK_X0, BACK_X1 = 0.022, 0.086
BACK_Y0 = 0.020
BACK_Z0, BACK_Z1 = 1.097, 1.219
BACK_MID_X, BACK_MID_Z = (BACK_X0 + BACK_X1) / 2, (BACK_Z0 + BACK_Z1) / 2


def rib_window(co: np.ndarray) -> np.ndarray:
    """Negative inside the bare window over her right ribs."""
    x, y, z = co.T
    return np.maximum.reduce([x - RIB_X1, RIB_X0 - x, y - RIB_Y1, RIB_Y0 - y, z - RIB_Z1, RIB_Z0 - z])


def back_window(co: np.ndarray) -> np.ndarray:
    """Negative inside the window over her left shoulder blade."""
    x, y, z = co.T
    return np.maximum.reduce([x - BACK_X1, BACK_X0 - x, BACK_Y0 - y, z - BACK_Z1, BACK_Z0 - z])


def suit_opening(co: np.ndarray) -> np.ndarray:
    """A high neckline, one long sleeve to the wrist and one bare past the shoulder, and the two windows."""
    x, y, z = co.T
    neck = np.maximum(np.abs(x) - 0.078, NECK_Z - z)
    sleeve = np.where(x > 0, tailor.sleeve_end(co, 0.97), tailor.short_sleeves(co, 0.20))
    return np.minimum(np.minimum(neck, sleeve), np.minimum(rib_window(co), back_window(co)))


def back_cross(tree: BVHTree) -> list[bpy.types.Object]:
    """Two straps crossing in an X over the back window."""
    lines = []
    for left, right in ((BACK_X0, BACK_X1), (BACK_X1, BACK_X0)):
        line = strap(tree, [(left, 0.076, BACK_Z1 + 0.009), (BACK_MID_X, 0.08, BACK_MID_Z), (right, 0.06, BACK_Z0 - 0.009)], 0.005)
        parts.label(line, 'strap')
        lines.append(line)
    return lines


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    join_thighs(body)
    suit = tailor.fitted('bodysuit', 'suit', (*tailor.TORSO, *tailor.ARMS, *tailor.LEGS), [tailor.above(tailor.BOOT_TOP)], 0.0046,
                         opening=suit_opening, hips=0.008, legs=0.007, slack=0.010, bending=9.0, frames=20)
    edges = []
    for loop in tailor.loops(suit):
        middle = loop.mean(0)
        if abs(middle[0] - RIB_MID_X) < 0.07 and abs(middle[2] - RIB_MID_Z) < 0.07:
            closed = parts.resample(loop, 48, 3)
            edges.append(parts.tube('cutoutEdge', 'collar', np.vstack([closed, closed[:2]]), 0.0024, 0.0020, np.array([-1.0, -0.15, 0.1]), 8))
        elif abs(middle[0] - BACK_MID_X) < 0.06 and abs(middle[2] - BACK_MID_Z) < 0.06:
            closed = parts.resample(loop, 48, 3)
            edges.append(parts.tube('cutoutEdge', 'collar', np.vstack([closed, closed[:2]]), 0.0024, 0.0020, np.array([1.0, 0.15, 0.1]), 8))
        elif middle[2] > 1.14 and middle[0] < -0.07:
            edges.append(tailor.tape('sleeveEdge', 'collar', loop, np.array([-0.9, 0, 0.3]), 0.007, 0.0030, 96))
        elif middle[2] > 1.14:
            edges.append(tailor.tape('neckEdge', 'collar', loop, np.array([0, -0.35, 0.94]), 0.007, 0.0032, 96))
    edges = sewn_to(suit, edges, 3)

    tree = parts.surface_tree(body)
    harness = strap(tree, [(-0.013, -0.117, 1.135), (-0.056, -0.110, RIB_MID_Z), (-0.094, -0.059, 1.027)], 0.007)
    parts.label(harness, 'strap')
    point, normal = tailor.front_of(body, -0.056, RIB_MID_Z)
    harness_buckle = tailor.aim(tailor.boss('harnessBuckle', 0.013, 0.010, 0.004, 0.5), point + normal * 0.004, normal)
    accents = sewn_to(body, [harness, harness_buckle, *back_cross(tree)], 2)

    belt = tailor.belt(suit, width=0.040, ease=0.0010)
    buckle = tailor.aim(tailor.boss('buckle', 0.024, 0.018, 0.007, 0.5), *tailor.front_of(belt, 0.0, tailor.WAIST))
    sewn_to(suit, [belt], 3)
    sewn_to(belt, [buckle], 0)

    band, pendant = tailor.choker()
    bpy.data.objects.remove(pendant)
    parts.label(band, 'lining')
    collar = parts.rigid(band, 'neck')

    glasses = [parts.rigid(obj, 'head') for obj in shades()]
    braid_meshes, bones = braids(False)

    clothes = Clothes([suit, *edges, *accents, belt, buckle, collar, *glasses], [*handwear(guards=False), *legwear(suit, socks=False)])
    clothes.bones.update(bones)
    clothes.braids = braid_meshes
    # Leave skin behind the rib window and its piping, not behind the solid belt.
    remove_skin(lambda co: np.minimum(co[:, 2] - 0.75, RIB_Z0 - 0.040 - co[:, 2]))
    return clothes
