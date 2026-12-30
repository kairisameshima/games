import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bloom import back_of
from outfits.shared.headwear import visor
from outfits.shared.pockets import holster
from outfits.shared.suits import strap
from sew import join_thighs

# The deep V closes to a point here, well below the sternum, and opens toward the collar.
NECK_LOW_Z = 1.085
# Keep the side windows between the waistband and the bust, well inside the resting forearms.
SIDE_Z0, SIDE_Z1 = 1.034, 1.116
BACK_Z0, BACK_Z1 = 1.026, 1.220


def side_windows(co: np.ndarray) -> np.ndarray:
    """Negative in a narrow keyhole at each side of the ribs."""
    x, y, z = co.T
    return np.maximum.reduce([np.abs(np.abs(x) - 0.105) - 0.044, -0.063 - y, y - 0.018, SIDE_Z0 - z, z - SIDE_Z1])


def open_back(co: np.ndarray) -> np.ndarray:
    """Negative in a wide teardrop up her spine, open only on the back."""
    x, y, z = co.T
    width = np.interp(z, [BACK_Z0, 1.072, 1.153, BACK_Z1], [0.011, 0.040, 0.062, 0.054])
    return np.maximum.reduce([0.014 - y, np.abs(x) - width, BACK_Z0 - z, z - BACK_Z1])


def suit_opening(co: np.ndarray) -> np.ndarray:
    """A deep V in front closing well below the sternum, both sleeves long, the ribs and the back cut open."""
    x, y, z = co.T
    neck = np.maximum(y + 0.020, np.abs(x) - np.minimum(0.34 * (z - NECK_LOW_Z), 0.043))
    sleeve = tailor.sleeve_end(co, 0.97)
    return np.minimum(np.minimum(neck, sleeve), np.minimum(side_windows(co), open_back(co)))


def rib_bridges(body: bpy.types.Object) -> list[bpy.types.Object]:
    """A tactical strap and a silvery buckle bridging each keyhole at the ribs."""
    tree = parts.surface_tree(body)
    zc = (SIDE_Z0 + SIDE_Z1) / 2
    out = []
    for sign in (1.0, -1.0):
        line = strap(tree, [(sign * 0.064, -0.082, zc + 0.019), (sign * 0.111, -0.022, zc), (sign * 0.086, 0.042, zc - 0.019)], 0.0060)
        parts.label(line, 'strap')
        hit, outward, _, _ = tree.ray_cast(Vector((sign * 0.154, -0.022, zc)), Vector((-sign, 0, 0)))
        point, normal = np.array(hit), np.array(outward)
        buckle = tailor.aim(tailor.boss('sideBuckle', 0.0105, 0.0085, 0.0034, 0.45), point + normal * 0.005, normal)
        out.extend([line, buckle])
    return sewn_to(body, out, 2)


def back_lacing(body: bpy.types.Object) -> list[bpy.types.Object]:
    """Two tactical straps crossing the open back, met by a silvery buckle between the shoulder blades."""
    tree = parts.surface_tree(body)
    top_z, bot_z = BACK_Z1 - 0.020, BACK_Z0 + 0.015
    out_x = 0.058
    lines = []
    for sign in (1.0, -1.0):
        line = strap(tree, [(sign * out_x, 0.050, top_z), (0.0, 0.082, (top_z + bot_z) / 2), (-sign * out_x, 0.050, bot_z)], 0.0040)
        parts.label(line, 'strap')
        lines.append(line)
    point, normal = back_of(body, 0.0, (top_z + bot_z) / 2)
    buckle = tailor.aim(tailor.boss('backBuckle', 0.009, 0.009, 0.0032, 0.5), point + normal * 0.004, normal)
    return sewn_to(body, [*lines, buckle], 2)


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    join_thighs(body)
    suit = tailor.fitted('catsuit', 'suit', (*tailor.TORSO, *tailor.ARMS, *tailor.LEGS), [tailor.above(tailor.BOOT_TOP)], 0.0046,
                         opening=suit_opening, hips=0.008, legs=0.007, slack=0.010, bending=9.0, frames=20)
    side_mid_z = (SIDE_Z0 + SIDE_Z1) / 2
    edges = []
    for loop in tailor.loops(suit):
        middle = loop.mean(0)
        if 0.06 < abs(middle[0]) < 0.15 and abs(middle[2] - side_mid_z) < 0.055:
            closed = parts.resample(loop, 44, 3)
            edges.append(parts.tube('cutoutEdge', 'collar', np.vstack([closed, closed[:2]]), 0.0022, 0.0018, np.array([np.sign(middle[0]), -0.1, 0.1]), 8))
        elif middle[1] > 0.01 and abs(middle[0]) < 0.10 and BACK_Z0 - 0.02 < middle[2] < BACK_Z1 + 0.02:
            closed = parts.resample(loop, 56, 3)
            edges.append(parts.tube('cutoutEdge', 'collar', np.vstack([closed, closed[:2]]), 0.0022, 0.0018, np.array([0, 1.0, 0.1]), 8))
        elif np.ptp(loop[:, 2]) > 0.14 and abs(middle[0]) < 0.06:
            edges.append(tailor.tape('neckEdge', 'collar', loop, np.array([0, -0.35, 0.94]), 0.011, 0.0034, 96))
    edges = sewn_to(suit, edges, 3)

    belt = tailor.belt(suit, width=0.038, ease=0.0010)
    buckle = tailor.aim(tailor.boss('buckle', 0.024, 0.018, 0.007, 0.5), *tailor.front_of(belt, 0.0, tailor.WAIST))
    sewn_to(suit, [belt], 3)
    sewn_to(belt, [buckle], 0)
    pull = tailor.aim(tailor.boss('zipPull', 0.0055, 0.0120, 0.004), *tailor.front_of(suit, 0.0, NECK_LOW_Z - 0.014))
    sewn_to(suit, [pull], 0)

    return Clothes([suit, *edges, belt, buckle, pull, *holster(suit), *rib_bridges(body), *back_lacing(body), visor()],
                   [*legwear(suit, socks=False), *handwear(guards=False)], sealed=(rig.UPPER_ARM, rig.THIGH))
