import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
from closet import tide_cut
from closet.bodice import bodice, close_waist, helmet_band
from closet.bow import knot, leaf_outline, puffed
from closet.frills import tier
from closet.uniform import covered_briefs, skirt_cone, smooth_skirt, stockings
from outfits import Clothes, handwear, without_jacket_and_shorts
from sew import slim_under_skirt

SKIRT_HEM, SKIRT_FLARE = 0.735, 0.50


def bandana() -> list[bpy.types.Object]:
    """A folded scarf around the helmet, knotted in front with both ends standing up above the crown, where they are seen from behind as well."""
    root = gear.helmet_point(np.array(-np.pi / 2), np.array(0.38), -0.010)
    ends = [puffed('scarfEnd', 'ribbon', root, np.array([sign * 0.98, 0.10, 1.0]), np.array([1.0, 0, -sign * 0.98]), 0.142, 0.041, 0.010, leaf_outline, 0.020 * sign) for sign in (1.0, -1.0)]
    return [helmet_band(0.43, 0.044, 'ribbon'), *(parts.rigid(obj, 'head') for obj in (*ends, knot('ribbon', root, np.array([0, -1.0, 0.75]), 0.020, 0.016)))]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = bodice(0.012)
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE)
    turn = np.linspace(0, 2 * np.pi, 240, endpoint=False)
    petticoat = tier(skirt_cone(top, SKIRT_HEM - 0.056, SKIRT_FLARE - 0.09), np.ones(len(turn)), turn, 0.60, 0.40, 0.022, 26, 0.0)
    belt = tailor.belt(top, width=0.050, ease=0.0050)
    buckle = tailor.aim(tailor.boss('buckle', 0.024, 0.027, 0.007, 0.4), *tailor.front_of(belt, 0.0, tailor.WAIST))
    close_waist(top, [belt, buckle], edges)
    band, pendant = tailor.choker()
    parts.label(band, 'belt')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    clothes = Clothes([top, *edges, *tide_cut.straps(), skirt, *petticoat, belt, buckle, *necklace, *bandana(), *covered_briefs('trousers')],
                   [*stockings('collar'), *handwear(guards=False)], bones, swinging=[skirt, *petticoat])
    slim_under_skirt(SKIRT_HEM)
    return clothes
