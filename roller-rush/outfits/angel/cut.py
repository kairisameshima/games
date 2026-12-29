import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import gear
import parts
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared import devil_wing
from outfits.shared.arms import long_gloves
from outfits.shared.chains import chain_bones, chain_weights
from outfits.shared.suits import sweetheart
from outfits.shared.uniform import feather, high_cut_suit, stockings
from outfits.shared.wings import mirrored_wing

WING_LINKS = 3
# The arm of the wing, metres out from her back and up from where it leaves it.
ARM = [(0.0, 0.060), (0.080, 0.165), (0.185, 0.215), (0.300, 0.190), (0.350, 0.130)]
# Rows of feathers from the longest to the shortest: how many, how long, how wide, and how far in front of the row below.
ROWS = ((15, 0.330, 0.026, 0.000), (13, 0.200, 0.024, 0.006), (12, 0.105, 0.020, 0.012))


def left_wing(suit: bpy.types.Object) -> tuple[list[bpy.types.Object], tailor.Bones]:
    root_x, root_z = devil_wing.ROOT
    back = parts.surface_tree(suit).ray_cast(Vector((root_x, 0.5, root_z + 0.06)), Vector((0, -1, 0)))[0].y - 0.008
    arm = devil_wing.spread(devil_wing.along(ARM, 40), back)
    face = np.array([np.sin(devil_wing.SWEEP), -np.cos(devil_wing.SWEEP), 0.0])
    outward = np.array([np.cos(devil_wing.SWEEP), np.sin(devil_wing.SWEEP), 0.0])
    pieces = [parts.tube('wingArm', 'fur', arm, lambda t: 0.017 - 0.007 * t, lambda t: 0.013 - 0.005 * t, face, 10)]
    for count, length, half, ahead in ROWS:
        for share in np.linspace(0.04, 1, count):
            # Straight down beside her, and outward at the tip of the wing.
            angle = np.radians(-98 + 78 * share ** 1.3)
            way = outward * np.cos(angle) + np.array([0, 0, np.sin(angle)])
            foot = arm[round(share * 39)] - face * (0.004 - ahead) + face * 0.0015 * (share * count % 2)
            pieces.append(feather(foot, way, -face, length * (0.62 + 0.38 * np.sin(np.pi * (0.15 + 0.60 * share))), half, 0.10))
    wing = parts.join('wingL', pieces)
    names = [f'flapChest_wingL_{i + 1}' for i in range(WING_LINKS)]
    middle = devil_wing.spread(devil_wing.along([(0.0, 0.060), (0.140, 0.120), (0.380, 0.040)], 24), back)
    chain_weights(wing, middle, names)
    return [wing], chain_bones(names, 'chest', middle)


def halo() -> bpy.types.Object:
    ring = tailor.torus('halo', 'mask', gear.HELMET + [0, 0.012, 0.200], np.array([0, 0.18, 0.98]), 0.088, 0.0070, 0.0070, 64, 12)
    return parts.rigid(ring, 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    suit, edges = high_cut_suit(sweetheart)
    belt = tailor.belt(suit, width=0.034, ease=0.0008)
    sewn_to(suit, [belt], 3)
    buckle = tailor.aim(tailor.boss('buckle', 0.022, 0.018, 0.008), *tailor.front_of(belt, 0.0, tailor.WAIST))
    sewn_to(belt, [buckle], 0)
    wing, bones = left_wing(suit)
    twin, twin_bones = mirrored_wing(wing, bones)
    gloves, bands = long_gloves()
    sewn_to(gloves, bands)
    necklace = [parts.rigid(obj, 'neck') for obj in tailor.choker()]
    return Clothes([suit, *edges, belt, buckle, halo(), *necklace, *wing, *twin], [*stockings('collar'), gloves, *bands, *handwear(guards=False)], {**bones, **twin_bones}, swinging=[*wing, *twin])
