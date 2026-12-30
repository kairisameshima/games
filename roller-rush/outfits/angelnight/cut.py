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
from outfits.shared.chains import chain_bones, chain_weights
from outfits.shared.jewellery import bangles
from outfits.shared.suits import strap, sweetheart
from outfits.shared.uniform import feather, high_cut_suit
from outfits.shared.wings import mirrored_wing

WING_LINKS = 3
# Drooping instead of swept up: a fallen wing hangs low at its tip rather than curling skyward.
ARM = [(0.0, 0.048), (0.078, 0.118), (0.168, 0.118), (0.282, 0.062), (0.360, -0.028)]
# Four ragged tiers instead of three: long torn primaries, shrinking and thinning toward the shoulder.
ROWS = ((16, 0.360, 0.027, 0.000), (13, 0.232, 0.025, 0.007), (11, 0.142, 0.020, 0.013), (9, 0.074, 0.016, 0.018))

# The back opens in a tall diamond from near her nape to the small of her back.
WINDOW_Z, WINDOW_SPAN, WINDOW_WIDTH = 1.105, 0.100, 0.082
BOOT_HEM = 0.640


def open_back(co: np.ndarray) -> np.ndarray:
    """`sweetheart` in front; a bare diamond window behind, from her nape to her waist."""
    x, _, z = co.T
    taper = WINDOW_WIDTH * (1 - np.clip(np.abs(z - WINDOW_Z) / WINDOW_SPAN, 0, 1))
    inside = taper - np.abs(x)
    return np.minimum(sweetheart(co), np.maximum(-inside, 0.004 - co[:, 1]))


def dark_wing() -> tuple[list[bpy.types.Object], tailor.Bones]:
    # The roots are inside the diamond opening. A ray at the suit would strike its front.
    root_x, root_z = devil_wing.ROOT
    back = parts.surface_tree(bpy.data.objects['body']).ray_cast(Vector((root_x, 0.5, root_z + ARM[0][1])), Vector((0, -1, 0)))[0].y - 0.004
    arm = devil_wing.spread(devil_wing.along(ARM, 40), back)
    face = np.array([np.sin(devil_wing.SWEEP), -np.cos(devil_wing.SWEEP), 0.0])
    outward = np.array([np.cos(devil_wing.SWEEP), np.sin(devil_wing.SWEEP), 0.0])
    pieces = [parts.tube('wingArm', 'fur', arm, lambda t: 0.017 - 0.007 * t, lambda t: 0.013 - 0.005 * t, face, 10)]
    for count, length, half, ahead in ROWS:
        for share in np.linspace(0.04, 1, count):
            # Straight down beside her, and outward at the tip of the wing.
            angle = np.radians(-86 + 68 * share ** 1.25)
            way = outward * np.cos(angle) + np.array([0, 0, np.sin(angle)])
            foot = arm[round(share * 39)] - face * (0.004 - ahead) + face * 0.0015 * (share * count % 2)
            pieces.append(feather(foot, way, -face, length * (0.60 + 0.40 * np.sin(np.pi * (0.15 + 0.60 * share))), half, 0.12))
    wing = parts.join('wingL', pieces)
    names = [f'flapChest_wingL_{i + 1}' for i in range(WING_LINKS)]
    middle = devil_wing.spread(devil_wing.along([(0.0, 0.048), (0.140, 0.100), (0.360, 0.010)], 24), back)
    chain_weights(wing, middle, names)
    return [wing], chain_bones(names, 'chest', middle)


def broken_halo() -> list[bpy.types.Object]:
    """Three shards of a shattered halo, drifting apart above her head instead of one unbroken ring."""
    centre = gear.HELMET + np.array([0, 0.012, 0.200])
    axis = np.array([0, 0.18, 0.98])
    axis = axis / np.linalg.norm(axis)
    side = np.cross(axis, tailor.UP)
    side /= np.linalg.norm(side)
    up = np.cross(side, axis)
    shards = []
    for start, length, drift in ((6, 146, (0.004, -0.006, 0.002)), (166, 92, (-0.012, 0.008, -0.016)), (272, 58, (0.016, -0.004, 0.020))):
        a = np.radians(np.linspace(start, start + length, 22))
        path = centre + np.outer(np.cos(a), side) * 0.088 + np.outer(np.sin(a), up) * 0.088 + np.array(drift)
        shards.append(parts.rigid(parts.tube('haloShard', 'mask', path, 0.0068, 0.0068, axis, 10), 'head'))
    return shards


def back_filigree(suit: bpy.types.Object) -> list[bpy.types.Object]:
    """Crossed metal cords bridge the open back, and a ring closes it at the nape."""
    tree = parts.surface_tree(bpy.data.objects['body'])
    cords = [strap(tree, points, 0.0040) for points in (
        [(-0.062, 0.05, 1.185), (0.0, 0.09, 1.105), (0.062, 0.05, 1.025)],
        [(0.062, 0.05, 1.185), (0.0, 0.09, 1.105), (-0.062, 0.05, 1.025)],
    )]
    ring = tailor.torus('backRing', 'clasp', np.array([0, 0.065, 1.198]), np.array([0, 0.95, 0.31]), 0.016, 0.0032, 0.0032, 32, 10)
    return sewn_to(suit, [*cords, ring], 2)


def thigh_boots() -> list[bpy.types.Object]:
    """Glossy thigh-high boots for the left leg, folded over at the top and cinched with a gold strap."""
    shaft = tailor.fitted('bootShaft', 'trousers', tailor.LEGS, [tailor.below(BOOT_HEM), tailor.above(tailor.BOOT_TOP - 0.045)], 0.0046, frames=0)
    top_loop = max(tailor.loops(shaft), key=lambda loop: loop[:, 2].mean())
    cuff = tailor.tape('bootCuff', 'collar', top_loop, tailor.UP, 0.032, 0.0036)
    centre = top_loop.mean(0) - 0.059 * tailor.UP
    strap_ring = tailor.wrap('bootStrap', 'belt', shaft, centre, tailor.UP,
                             [(-0.0020, -0.009), (0.0022, -0.008), (0.0032, 0), (0.0022, 0.008), (-0.0020, 0.009)], 48, 0.06)
    buckle = tailor.aim(tailor.boss('bootBuckle', 0.014, 0.011, 0.005, 0.5), *tailor.front_of(strap_ring, centre[0], centre[2]))
    return [shaft, *sewn_to(shaft, [cuff, strap_ring, buckle])]


def build() -> Clothes:
    without_jacket_and_shorts()
    suit, edges = high_cut_suit(open_back)
    belt = tailor.belt(suit, width=0.034, ease=0.0008)
    sewn_to(suit, [belt], 3)
    buckle = tailor.aim(tailor.boss('buckle', 0.022, 0.018, 0.008), *tailor.front_of(belt, 0.0, tailor.WAIST))
    sewn_to(belt, [buckle], 0)
    filigree = back_filigree(suit)
    wing, bones = dark_wing()
    twin, twin_bones = mirrored_wing(wing, bones)
    necklace = [parts.rigid(obj, 'neck') for obj in tailor.choker()]
    boots = thigh_boots()
    gloves, bands = long_gloves()
    sewn_to(gloves, bands)
    return Clothes([suit, *edges, belt, buckle, *filigree, *broken_halo(), *necklace, *wing, *twin],
                   [*boots, gloves, *bands, *bangles(), *handwear(guards=False)], {**bones, **twin_bones}, swinging=[*wing, *twin])
