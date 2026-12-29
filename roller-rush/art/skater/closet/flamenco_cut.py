import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
import trims
from closet import devil_cut
from closet.frills import helmet_rose, on_cone, ruffle, tier
from closet.uniform import covered_briefs, skirt_cone, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist, slim_under_skirt

# The skirt is long behind and ends high above her knees in front.
SKIRT_HEM, SKIRT_FLARE, SKIRT_FRONT = 0.455, 0.40, 0.40
# How high that leaves the hem in front.
FRONT_HEM = 0.745
TIERS = ((0.24, 0.26), (0.44, 0.29), (0.68, 0.32))


def skirt(under: bpy.types.Object) -> tuple[list[bpy.types.Object], tailor.Bones]:
    cone = skirt_cone(under, SKIRT_HEM, SKIRT_FLARE, 0.003)
    turn = np.linspace(0, 2 * np.pi, 240, endpoint=False)
    # Highest in front of her left thigh, as if she held it up there.
    behind = 0.5 - 0.5 * np.cos(turn - np.radians(280))
    length = SKIRT_FRONT + (1 - SKIRT_FRONT) * behind ** 1.25
    down = np.linspace(0, 1, 18)[:, None] * length[None, :] * 0.94
    base = parts.grid('skirt', 'skirt', on_cone(cone, turn, down), wrap=True, flip=True)
    bones = tailor.swing(base, cone, np.tile(turn, len(down)), down.ravel())
    ruffles = [obj for i, (start, height) in enumerate(TIERS) for obj in tier(cone, length, turn, start, height, 0.027 + 0.009 * i, 22, i * 2.0)]
    return [base, *ruffles], bones


def arm_ruffle(share: float, length: float, depth: float) -> list[bpy.types.Object]:
    """Around the left upper arm, `share` of the way down."""
    body = bpy.data.objects['body']
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    axis = (elbow - shoulder) / np.linalg.norm(elbow - shoulder)
    side = np.array([0, 1.0, 0])
    ring = trims.around(parts.surface_tree(body), shoulder + (elbow - shoulder) * share, side, np.cross(axis, side), 60, 0.040, 0.075)
    return sewn_to(body, [tailor.tape('armBand', 'collar', ring, axis, 0.010, 0.0034), *ruffle(ring, axis, length, depth, 13)], 1)


def comb() -> bpy.types.Object:
    """A tall comb that stands up behind the top of the helmet."""
    root = gear.helmet_point(np.array(np.pi / 2), np.array(0.36), 0.006)
    turn = np.radians(np.linspace(-68, 68, 49))
    # Scalloped along the top.
    reach = 0.122 + 0.009 * np.abs(np.cos(turn * 6.6))
    outline = [np.stack([np.sin(turn) * reach * v, np.full(49, 0.018 * v ** 2), np.cos(turn) * reach * v], 1) for v in (0.22, 0.42, 0.62, 0.80, 0.93, 1.0)]
    front, back = [root + row - [0, 0.0022, 0] for row in outline], [root + row + [0, 0.0022, 0] for row in outline]
    return parts.rigid(parts.grid('comb', 'clasp', np.array([*front, *back[::-1]])), 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('dressTop', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [tailor.above(0.962)], 0.0054, opening=devil_cut.sweetheart, hips=0.010, slack=0.004, bending=11.0, frames=16)
    neck = next(loop for loop in tailor.loops(top) if loop[:, 2].mean() > 1.05)
    edges = [tailor.tape('edge', 'collar', neck, np.array([0, -0.2, 0.98]), 0.010, 0.0034, 96), *ruffle(neck, -tailor.UP, 0.062, 0.021, 19)]
    cloth, bones = skirt(top)
    sash = tailor.belt(top, width=0.046, ease=0.0035)
    sewn_to(top, [sash], 3)
    for obj in (sash, top):
        settle_waist(obj)
    sewn_to(top, edges)
    band, pendant = tailor.choker()
    parts.label(band, 'collar')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    clothes = Clothes([top, *edges, *cloth, sash, *necklace, helmet_rose(-30, 0.60, 0.060), comb(), *covered_briefs('trousers')],
                      [*stockings('collar'), *arm_ruffle(0.34, 0.052, 0.020), *handwear(guards=False)], bones, swinging=cloth)
    slim_under_skirt(FRONT_HEM)
    return clothes
