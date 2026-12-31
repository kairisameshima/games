import numpy as np

import garments as tailor
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.apres import bubble_ponytail, ski_goggles
from outfits.shared.uniform import fluff, remove_skin_under_shorts, remove_skin_under_sleeves

PANTS_TOP = 1.030
JACKET_HEM = 0.900


def ski_pants() -> tuple:
    """Padded ski pants with a high-waisted bib front under the puffer."""
    pants = tailor.fitted('skiPants', 'trousers', (rig.BELLY, *tailor.LEGS), [tailor.below(PANTS_TOP), tailor.above(tailor.BOOT_TOP)], 0.0090,
                          hips=0.016, legs=0.020, slack=0.018, bending=6.5, frames=24)
    edges = []
    for loop in tailor.loops(pants):
        if loop[:, 2].mean() > 0.9:
            edges.append(tailor.tape('waistband', 'trousers', loop, tailor.UP, 0.016, 0.0034))
        else:
            edges.append(tailor.tape('cuff', 'trousers', loop, tailor.UP, 0.012, 0.0040))
    return pants, sewn_to(pants, edges)


def puffer_jacket() -> tuple:
    """A closed, zipped puffer with a long sleeve, a thick fur collar and fur cuffs."""
    jacket = tailor.fitted('jacket', 'coat', (*tailor.TORSO, *tailor.ARMS), [tailor.above(JACKET_HEM)], 0.019,
                           opening=lambda co: tailor.sleeve_end(co, 0.97), hips=0.022, slack=0.050, bending=6.0, frames=24)
    trim = []
    for loop in tailor.loops(jacket):
        middle = loop.mean(0)
        if abs(middle[0]) > 0.15:
            trim.append(fluff('cuffFur', loop, tailor.arm_axis(loop), 0.015))
        elif middle[2] > 1.15:
            trim.append(fluff('collarFur', loop, np.array([0, -0.3, 0.95]), 0.021))
        else:
            trim.append(tailor.tape('hem', 'coat', loop, tailor.UP, 0.009, 0.0032))
    return jacket, sewn_to(jacket, trim)


def build() -> Clothes:
    """A chevron-striped puffer over high-waisted bib ski pants, mirrored goggles pushed up on the
    helmet and a single bubble ponytail down her back."""
    without_jacket_and_shorts()
    pants, pant_edges = ski_pants()
    jacket, jacket_trim = puffer_jacket()
    belt = tailor.belt(jacket, width=0.044, ease=0.0035)
    buckle = tailor.aim(tailor.boss('buckle', 0.022, 0.017, 0.007, 0.5), *tailor.front_of(belt, 0.0, tailor.WAIST))
    sewn_to(jacket, [belt], 3)
    sewn_to(belt, [buckle], 0)

    locks, bones = bubble_ponytail()
    clothes = Clothes([pants, *pant_edges, jacket, *jacket_trim, belt, buckle, *ski_goggles()],
                      [*legwear(pants, socks=False), *handwear(guards=False)], bones, braids=locks)
    remove_skin_under_sleeves()
    remove_skin_under_shorts(PANTS_TOP, tailor.BOOT_TOP)
    return clothes
