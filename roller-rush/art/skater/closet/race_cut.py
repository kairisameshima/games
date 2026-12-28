import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import parts
from closet.uniform import covered_briefs, smooth_skirt, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist

TOP_HEM = 1.095
SKIRT_HEM, SKIRT_FLARE, SKIRT_ROOM = 0.768, 0.26, 0.0020
# Share of the upper arm that stays bare above the arm covers.
COVER_TOP = 0.74


def top_opening(co: np.ndarray) -> np.ndarray:
    """Sleeveless, with a V in front."""
    neck = np.where(co[:, 1] < -0.03, np.abs(co[:, 0]) - np.minimum(0.70 * (co[:, 2] - 1.188), 0.054), 1.0)
    return np.minimum(neck, tailor.armhole(co, 0.110, 0.090))


def cropped_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('cropTop', 'coat', tailor.TORSO, [tailor.above(TOP_HEM)], 0.0050, opening=top_opening, hips=0.008, slack=0.004, bending=12.0, frames=16)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        if abs(middle[0]) > 0.05:
            edges.append(tailor.tape('armhole', 'collar', loop, np.array([np.sign(middle[0]) * 0.93, 0, 0.36]), 0.010))
        elif np.ptp(loop[:, 2]) < 0.02:
            edges.append(tailor.tape('topHem', 'collar', loop, tailor.UP, 0.020, 0.0036))
        else:
            edges.append(tailor.tape('neckEdge', 'collar', loop, np.array([0, -0.35, 0.94]), 0.010))
    return top, sewn_to(top, edges)


def arm_covers() -> list[bpy.types.Object]:
    covers = tailor.fitted('armCovers', 'coat', tailor.ARMS, [], 0.0034,
                           opening=lambda co: np.minimum(tailor.sleeve_end(co, 0.96), -tailor.short_sleeves(co, COVER_TOP)), frames=0)
    bands = [tailor.tape('coverBand', 'collar', loop, tailor.arm_axis(loop), 0.014) for loop in tailor.loops(covers)]
    return [covers, *sewn_to(covers, bands)]


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    top, edges = cropped_top()
    briefs = covered_briefs('trousers')
    # It hangs from the briefs, which span the hollows of her waist. From the skin, it would sink below them there.
    skirt, bones = smooth_skirt(briefs[0], SKIRT_HEM, SKIRT_FLARE, SKIRT_ROOM)
    sash = tailor.belt(body, width=0.044, ease=0.0070)
    buckle = tailor.aim(tailor.boss('buckle', 0.030, 0.019, 0.007, 0.5), *tailor.front_of(sash, 0.0, tailor.WAIST))
    for obj in (sash, buckle):
        sewn_to(body, [obj], 3)
        settle_waist(obj)
    band, pendant = tailor.choker()
    parts.label(band, 'ribbon')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    return Clothes([top, *edges, skirt, sash, buckle, *briefs, *necklace, parts.rigid(tailor.peak(), 'head')],
                   [*arm_covers(), *stockings('collar'), *handwear(guards=False)], bones, swinging=[skirt])
