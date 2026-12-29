import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
from closet.bodice import ankle_sock, bodice, close_waist, solid
from closet.flamenco_cut import arm_ruffle
from closet.frills import tier
from closet.kitsune_cut import back_bow
from closet.uniform import covered_briefs, hanging_panel, skirt_cone, smooth_skirt
from outfits import Clothes, handwear, without_jacket_and_shorts
from sew import slim_under_skirt

SKIRT_HEM, SKIRT_FLARE = 0.768, 0.50
FRILL_HEM, FRILL_FLARE = 0.722, 0.36
SEPALS, CAP_LEAVES = 9, 8


def leaf_cap() -> list[bpy.types.Object]:
    """The green top of a strawberry: pointed leaves from the crown of the helmet, and a bent stem."""
    along, across = np.linspace(0, 1, 11), np.linspace(-1, 1, 7)
    leaves = []
    for k in range(CAP_LEAVES):
        middle = 2 * np.pi * (k + 0.5) / CAP_LEAVES
        reach = 0.62 if k % 2 else 0.52
        half = np.pi / CAP_LEAVES * 1.12 * (1 - along) ** 0.62
        # Lies on the shell and curls up at the tip.
        lift = 0.003 + 0.020 * along ** 3
        sheets = [np.array([gear.helmet_point(middle + half * u, 0.02 + reach * along, 0.0) + np.outer(lift + 0.0035 * abs(u) * (1 - along) + rise, tailor.UP * 0.75 + np.array([np.cos(middle), np.sin(middle), 0]) * 0.66) for u in across]) for rise in (0.0022, 0.0)]
        leaves.append(solid('leaf', 'crest', *sheets))
    crown = gear.helmet_point(np.array(np.pi / 2), np.array(0.0))
    stem = parts.tube('stem', 'crest', parts.spline([crown - [0, 0, 0.004], crown + [0, 0.002, 0.018], crown + [0.006, 0.012, 0.036], crown + [0.016, 0.022, 0.048]], 14), lambda t: 0.0070 - 0.0018 * t, lambda t: 0.0070 - 0.0018 * t, np.array([1.0, 0, 0]), 12)
    return [parts.rigid(parts.join('leafCap', leaves), 'head'), parts.rigid(stem, 'head')]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = bodice()
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE, 0.004)
    # Starts closer in than the red skirt, or the ruffles come through it.
    cone, turn = skirt_cone(top, FRILL_HEM, FRILL_FLARE, -0.010), np.linspace(0, 2 * np.pi, 240, endpoint=False)
    frills = [obj for i, (start, height) in enumerate(((0.52, 0.30), (0.74, 0.26))) for obj in tier(cone, np.ones(len(turn)), turn, start, height, 0.007 + 0.006 * i, 24, i * 2.0)]
    outer = skirt_cone(top, SKIRT_HEM, SKIRT_FLARE, 0.009)
    sepals = [hanging_panel(outer, 2 * np.pi * k / SEPALS + 0.2, np.pi / SEPALS * 1.06, 0.50 if k % 2 else 0.42, 0.90, 13)[0] for k in range(SEPALS)]
    for obj in sepals:
        parts.label(obj, 'cape')
    sash = tailor.belt(top, width=0.038, ease=0.0085)
    close_waist(top, [sash], edges)
    bow, bow_bones = back_bow(sash)
    band, pendant = tailor.choker()
    parts.label(band, 'collar')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    clothes = Clothes([top, *edges, skirt, *frills, *sepals, sash, *bow, *necklace, *leaf_cap(), *covered_briefs('trousers')],
                      [*ankle_sock(0.262, True), *arm_ruffle(0.30, 0.050, 0.020), *handwear(guards=False)], {**bones, **bow_bones}, swinging=[skirt, *frills, *sepals, *bow])
    slim_under_skirt(SKIRT_HEM)
    return clothes
