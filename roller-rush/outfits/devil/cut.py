import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.arms import long_gloves
from outfits.shared.chains import Bones, PathShape, chain_bones, chain_weights
from outfits.shared.headwear import helmet_horn
from outfits.shared.suits import sweetheart
from outfits.shared.wings import mirrored_wing, wing
from sew import join_thighs

STOCKING_TOP = 0.668
TAIL_LINKS = 6


def leg_line(co: np.ndarray) -> np.ndarray:
    """Positive above the hem of a swimsuit: higher at the side, and full cover behind."""
    side, behind = rig.smoothstep(0.018, 0.125, np.abs(co[:, 0])), rig.smoothstep(-0.02, 0.05, co[:, 1])
    # Her crotch is at 0.846 m. The front has to end below it, or no fabric joins the front to the back.
    low = 0.836 - 0.038 * behind
    return co[:, 2] - (low + (0.918 - low) * side)


def bodysuit() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    suit = tailor.fitted('bodysuit', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER, rig.THIGH), [], 0.0052, opening=lambda co: np.minimum(sweetheart(co), leg_line(co)), frames=0)
    edges = []
    for loop in tailor.loops(suit):
        middle = loop.mean(0)
        neck = middle[2] > 1.05
        # Between the legs the two trims run side by side, with no room for wide ones.
        edges.append(tailor.tape('edge', 'collar', loop, np.array([0, -0.2, 0.98]) if neck else tailor.UP, 0.010 if neck else 0.006, 0.0034, 96))
    return suit, edges


def buckle(belt: bpy.types.Object) -> bpy.types.Object:
    """A silver heart with two small horns."""
    horns = [parts.tube('point', 'clasp', parts.spline([(sign * 0.009, 0.013, 0.003), (sign * 0.015, 0.021, 0.004), (sign * 0.013, 0.031, 0.004)], 10), lambda t: 0.0042 * (1 - t) + 0.0006, 0.0032,
                        np.array([0, 0, 1.0]), 8) for sign in (1.0, -1.0)]
    return tailor.aim(parts.join('buckle', [tailor.heart('heart', 0.021, 0.008), *horns]), *tailor.front_of(belt, 0.0, tailor.WAIST))


def tail() -> tuple[bpy.types.Object, Bones]:
    """A whip that leaves the small of her back in a wide S and ends in a spade."""
    root = np.array(rig.joints()['hips'][1]) + [0, 0.098, 0.012]
    path = parts.spline([root - [0, 0.03, 0], root + [0.010, 0.075, -0.030], root + [0.050, 0.150, -0.130], root + [0.020, 0.160, -0.270], root + [-0.050, 0.110, -0.370], root + [-0.040, 0.120, -0.470]], 64)
    along = np.linspace(0, 1, 64)
    spade = np.clip((along - 0.88) / 0.12, 0, 1)
    leaf = 0.034 * np.where(spade > 0, np.sin(np.pi * np.clip(spade * 0.86 + 0.14, 0, 1)) ** 0.8, 0) * (spade > 0)
    wide = PathShape(along, 0.0125 * (1 - along) + 0.0060 + leaf)
    flat = PathShape(along, 0.0125 * (1 - along) + 0.0060 - 0.0015 * (spade > 0))
    whip = parts.tube('whip', 'whip', path, wide, flat, np.array([0.0, 1.0, 0.15]), 14)
    names = [f'tailHips_whip_{i + 1}' for i in range(TAIL_LINKS)]
    chain_weights(whip, path, names)
    return whip, chain_bones(names, 'hips', path)


def build() -> Clothes:
    without_jacket_and_shorts()
    join_thighs(bpy.data.objects['body'])
    suit, edges = bodysuit()
    belt = tailor.belt(suit, width=0.042, ease=0.0008)
    sewn_to(suit, [belt, *edges], 3)
    heart = buckle(belt)
    sewn_to(belt, [heart], 0)
    stockings = tailor.fitted('stockings', 'tights', tailor.LEGS, [tailor.below(STOCKING_TOP), tailor.above(tailor.BOOT_TOP - 0.045)], 0.0022, frames=0)
    cuffs = sewn_to(stockings, [tailor.tape('stockingBand', 'collar', loop, tailor.UP, 0.020, 0.0030) for loop in tailor.loops(stockings) if loop[:, 2].mean() > 0.5])
    gloves, bands = long_gloves()
    sewn_to(gloves, bands)
    whip, tail_bones = tail()
    left_wing, left_bones = wing(suit)
    right_wing, right_bones = mirrored_wing(left_wing, left_bones)
    return Clothes([suit, *edges, belt, heart, *(parts.rigid(obj, 'neck') for obj in tailor.choker()), whip, *left_wing, *right_wing],
                   [stockings, *cuffs, gloves, *bands, *handwear(guards=False), helmet_horn()], {**tail_bones, **left_bones, **right_bones},
                   swinging=[whip, *left_wing, *right_wing])
