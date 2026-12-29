import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
import trims
from closet import tennis_cut
from closet.gym_cut import bra_opening, sweatband
from closet.uniform import high_cut_suit
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import borrow_weights

# The legs are cut almost up to the belt.
LEG_CUT = 0.984
WARMER_TOP, WARMER_FOOT = 0.425, 0.146
# Folds from top to bottom, and how far they stand out there.
FOLDS, FOLD_AT_TOP, FOLD_AT_FOOT = 5.5, 0.0080, 0.0210
CUFF = 0.13
# From the inside of the skate's shaft to where the knit lies on it, clear of the laces.
OVER_SHAFT = 0.0165
# Rows of the knit above the shaft that already stand out as far as it does.
SLOPE = (-1, -2, -3, -4)
# Laces and tongue end here, hidden by the knit.
LACED_TO = 0.163


def slouched_warmer(boot: bpy.types.Object) -> bpy.types.Object:
    """A knitted tube pushed down the left leg, so that it lies in folds that get thicker toward the skate and over its shaft. A flat cuff holds it below the knee."""
    body = bpy.data.objects['body']
    skin, shaft, joints = parts.surface_tree(body), parts.surface_tree(boot), rig.joints()
    knee, ankle = np.array(joints['shinL'][1]), np.array(joints['footL'][1])
    turn, shares = np.linspace(0, 2 * np.pi, 40, endpoint=False), np.linspace(0, 1, 66)
    outward = np.stack([np.cos(turn), np.sin(turn), np.zeros(len(turn))], 1)
    heights = WARMER_TOP + (WARMER_FOOT - WARMER_TOP) * shares
    centres = knee + np.outer((knee[2] - heights) / (knee[2] - ankle[2]), ankle - knee)
    on_skin, on_shaft = (np.array([np.linalg.norm(trims.around(tree, centre, np.array([1.0, 0, 0]), np.array([0, 1.0, 0]), len(turn), 0.0) - centre, axis=1) for centre in centres])
                         for tree in (skin, shaft))
    girth = np.maximum(on_skin, on_shaft + OVER_SHAFT * (on_shaft > 0.01))
    # The knit slopes over the upper edge of the shaft instead of dropping behind it.
    girth = np.max([np.roll(girth, shift, 0) for shift in (0, *SLOPE)], axis=0) * (shares > 0.3)[:, None] + girth * (shares <= 0.3)[:, None]
    for _ in range(4):
        girth[1:-1] = 0.5 * girth[1:-1] + 0.25 * (girth[:-2] + girth[2:])
    rows = []
    for share, centre, reach in zip(shares, centres, girth):
        ring = centre + outward * reach[:, None]
        sagging = rig.smoothstep(CUFF * 0.7, CUFF * 1.5, share)
        # Folds are slanted and end at different places around the leg.
        phase = 2 * np.pi * FOLDS * share + 1.1 * np.sin(turn + 0.6) + 0.6 * np.sin(2 * turn + 2.1)
        fold = (0.5 + 0.5 * np.cos(phase)) ** 0.7 * (0.80 + 0.20 * np.sin(turn * 3 + 9 * share))
        closed = 0.007 * rig.smoothstep(0.03, 0.0, share) + 0.006 * rig.smoothstep(0.97, 1.0, share)
        stand = 0.0085 + sagging * (0.002 + (FOLD_AT_TOP + (FOLD_AT_FOOT - FOLD_AT_TOP) * share) * fold) - closed
        rows.append(ring + outward * stand[:, None] - np.outer(sagging * 0.007 * np.sin(phase), [0, 0, 1.0]))
    tube = parts.grid('legWarmer', 'lining', np.array(rows), wrap=True)
    parts.face_outward(tube)
    borrow_weights(tube, [body, boot], 4)
    return tube


def tuck_laces(boots: list[bpy.types.Object]) -> list[bpy.types.Object]:
    """Takes off the bow and the upper end of the tongue, which would come through the knit."""
    kept = []
    for obj in boots:
        name, height = obj.name.split('.')[0], rig.positions(obj.data)[:, 2]
        if name in ('lace', 'eyelet') and height.max() > LACED_TO:
            bpy.data.objects.remove(obj)
            continue
        if name == 'tongue':
            tailor.trim(obj, lambda co: LACED_TO - co[:, 2])
        kept.append(obj)
    return kept


def build() -> Clothes:
    without_jacket_and_shorts()
    leotard, edges = high_cut_suit(bra_opening, hip=LEG_CUT)
    belt = tailor.belt(leotard, width=0.032, ease=0.0010)
    buckle = tailor.aim(tailor.boss('buckle', 0.021, 0.017, 0.007), *tailor.front_of(belt, 0.0, tailor.WAIST))
    sewn_to(leotard, [belt, buckle], 3)
    boots = gear.skate()
    shaft = next(obj for obj in boots if obj.name.split('.')[0] == 'boot')
    boots = tuck_laces(boots)
    return Clothes([leotard, *edges, belt, buckle, sweatband()], [slouched_warmer(shaft), tennis_cut.sweatband(), *handwear(guards=False)], boots=boots)
