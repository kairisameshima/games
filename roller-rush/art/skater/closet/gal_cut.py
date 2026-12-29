import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import parts
import rig
from closet import tide_cut
from closet.uniform import fluff, leg_warmers, remove_skin_under_shorts, tight_shorts
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts

SHORTS_TOP, SHORTS_HEM = 0.960, 0.800


def halter_top() -> list[bpy.types.Object]:
    top = tailor.fitted('top', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0038, opening=tide_cut.top_edges, frames=0)
    edges = [tailor.tape('edge', 'collar', loop, tailor.UP, 0.0060, 0.0026, 96) for loop in tailor.loops(top)]
    return [top, *sewn_to(top, edges), *tide_cut.straps()]


def hoop_earring() -> bpy.types.Object:
    """A large gold ring below the left side of the helmet."""
    hoop = tailor.torus('hoop', 'clasp', np.array([0.099, -0.036, 1.424]), np.array([0.97, -0.24, 0]), 0.0200, 0.0021, 0.0021, 36, 10)
    return parts.rigid(hoop, 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    top = halter_top()
    shorts = tight_shorts(SHORTS_TOP, SHORTS_HEM, 0.25)
    warmers = leg_warmers(0.400, 0.0110)
    cuffs = sewn_to(warmers, [fluff('legFur', loop, tailor.UP, 0.0140) for loop in tailor.loops(warmers) if loop[:, 2].mean() > 0.3])
    band, pendant = tailor.choker()
    parts.label(band, 'lining')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    clothes = Clothes([*top, *shorts, tide_cut.waist_chain(), *necklace, *tide_cut.hibiscus()],
                      [warmers, *cuffs, *tide_cut.bangles(), hoop_earring(), *handwear(guards=False)])
    remove_skin_under_shorts(SHORTS_TOP, SHORTS_HEM)
    return clothes
