import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared import devil_wing
from outfits.shared.arms import long_gloves
from outfits.shared.chains import PathShape, chain_bones, chain_weights
from outfits.shared.suits import leg_line, sweetheart
from outfits.shared.uniform import stockings
from outfits.shared.wings import mirrored_wing, wing
from sew import join_thighs

# The opening below the bust.
CUTOUT_HEIGHT, CUTOUT_HALF = 1.085, 0.027
WING_SIZE = 0.62
TAIL_LINKS = 6


def suit_opening(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    hole = np.where(y < -0.03, np.hypot(x, (z - CUTOUT_HEIGHT) * 0.72) - CUTOUT_HALF, 1.0)
    return np.minimum(np.minimum(sweetheart(co), z - leg_line(x, y)), hole)


def bodysuit() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    suit = tailor.fitted('bodysuit', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER, rig.THIGH), [], 0.0048, opening=suit_opening, hips=0.009, legs=0.010, slack=0.008, bending=9.0, frames=14)
    edges = []
    for loop in tailor.loops(suit):
        middle = loop.mean(0)
        if abs(middle[0]) < 0.02 and np.ptp(loop[:, 0]) < 0.09:
            closed = parts.resample(loop, 60, 3)
            edges.append(parts.tube('cutoutEdge', 'collar', np.vstack([closed, closed[:2]]), 0.0030, 0.0026, np.array([0, -1.0, 0]), 8))
        else:
            edges.append(tailor.tape('edge', 'collar', loop, np.array([0, -0.2, 0.98]) if middle[2] > 1.05 else tailor.UP, 0.007, 0.0032, 96))
    return suit, sewn_to(suit, edges, 3)


def small_wings(suit: bpy.types.Object) -> tuple[list[bpy.types.Object], tailor.Bones]:
    pieces, bones = wing(suit)
    root = np.array([devil_wing.ROOT[0], rig.positions(pieces[-1].data)[:, 1].mean(), devil_wing.ROOT[1]])
    for obj in pieces:
        rig.place(obj.data, root + (rig.positions(obj.data) - root) * WING_SIZE)
    centre = Vector(root)
    bones = {name: (parent, centre + (head - centre) * WING_SIZE, centre + (end - centre) * WING_SIZE) for name, (parent, head, end) in bones.items()}
    twins, twin_bones = mirrored_wing(pieces, bones)
    return [*pieces, *twins], {**bones, **twin_bones}


def heart_tail() -> tuple[bpy.types.Object, tailor.Bones]:
    """A thin tail that curls up behind her and ends in a heart."""
    root = np.array(rig.joints()['hips'][1]) + [0, 0.098, 0.004]
    path = parts.spline([root - [0, 0.03, 0], root + [-0.010, 0.080, -0.050], root + [-0.060, 0.150, -0.150], root + [-0.110, 0.180, -0.230], root + [-0.175, 0.190, -0.215], root + [-0.200, 0.190, -0.130]], 60)
    tail = parts.tube('tail', 'whip', path, lambda t: 0.0110 - 0.0050 * t, lambda t: 0.0110 - 0.0050 * t, np.array([0, 1.0, 0.15]), 12)
    tip = tailor.heart('tailHeart', 0.036, 0.009)
    parts.label(tip, 'whip')
    # Its point sits on the end of the tail.
    co = rig.positions(tip.data)
    rig.place(tip.data, np.stack([-co[:, 0], co[:, 2], co[:, 1]], 1) + path[-1] + [0, 0, 0.026])
    names = [f'tailHips_heart_{i + 1}' for i in range(TAIL_LINKS)]
    chain_weights(tail, path, names)
    parts.rigid(tip, names[-1])
    return parts.join('tail', [tail, tip]), chain_bones(names, 'hips', path)


def ram_horn() -> bpy.types.Object:
    """The left horn curls back, down and forward again beside the helmet."""
    root = gear.helmet_point(np.array(np.radians(-18)), np.array(0.46), 0.008)
    share = np.linspace(0, 1, 44)
    angle, reach = share * np.radians(330), 0.047 * (1 - 0.52 * share)
    path = root + np.stack([0.006 + 0.052 * share ** 0.8, reach * (1 - np.cos(angle)) + 0.004 * share, reach * np.sin(angle) + 0.010 * share], 1)
    thick = PathShape(share, 0.0190 * (1 - share) ** 0.7 + 0.0014 + 0.0008 * np.cos(share * 70) * (1 - share))
    return parts.rigid(parts.tube('horn', 'horn', path, thick, thick, np.array([1.0, 0, 0]), 16), 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    join_thighs(bpy.data.objects['body'])
    suit, edges = bodysuit()
    wings, wing_bones = small_wings(suit)
    tail, tail_bones = heart_tail()
    gloves, bands = long_gloves()
    sewn_to(gloves, bands)
    band, pendant = tailor.choker()
    parts.label(band, 'ribbon')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    return Clothes([suit, *edges, *necklace, tail, *wings], [*stockings('collar'), gloves, *bands, *handwear(guards=False), ram_horn()],
                   {**wing_bones, **tail_bones}, swinging=[tail, *wings])
