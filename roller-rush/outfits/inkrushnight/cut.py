import bpy
import numpy as np

import garments as tailor
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bob import bob
from outfits.shared.bow import knot
from outfits.shared.uniform import bind_edges, remove_skin_under_shorts, shorts_panel
from sew import settle_waist

TOP_HEM = 1.072
SHORTS_TOP, SHORTS_HEM = tailor.WAIST + 0.020, 0.786


def halter_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """A laced leather halter, cropped above the navel, bare at the shoulders and open down the back."""
    def neckline(co: np.ndarray) -> np.ndarray:
        x, y, z = co.T
        v = np.where(y < -0.032, np.abs(x) - 0.35 * (z - 1.181), 1.0)
        back = np.maximum.reduce([1.112 - z, z - 1.327, 0.021 - y])
        return np.minimum.reduce([back, v, tailor.armhole(co, 0.128, 0.081)])

    top = tailor.fitted('halterTop', 'suit', tailor.TORSO, [tailor.above(TOP_HEM)], 0.0052, opening=neckline, hips=0.008, slack=0.006, bending=11.0, frames=16)
    return top, bind_edges(top, 0.015)


def cutoffs() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """Denim cut off short, with a raw, frayed hem at each leg."""
    shorts = shorts_panel('shorts', SHORTS_TOP, SHORTS_HEM, room=0.90)
    waistband = [tailor.tape('waistband', 'belt', loop, tailor.UP, 0.016, 0.0030) for loop in tailor.loops(shorts) if loop[:, 2].mean() > 0.9]
    remove_skin_under_shorts(SHORTS_TOP, SHORTS_HEM)
    return shorts, sewn_to(shorts, waistband)


def waist_tie(shorts: bpy.types.Object) -> list[bpy.types.Object]:
    """A drawstring knot at the front, and a loop of chain dropped over one hip."""
    sash = tailor.belt(shorts, width=0.034, ease=0.004)
    point, normal = tailor.front_of(sash, 0.015, tailor.WAIST - 0.010)
    tie = knot('belt', point + normal * 0.006, normal, 0.013, 0.010)
    pieces = sewn_to(shorts, [sash, tie], 3)
    for obj in pieces:
        settle_waist(obj)
    chain = tailor.hip_chain(sash, shorts)
    return [*pieces, *sewn_to(shorts, [chain], 0)]


def build() -> Clothes:
    """A laced leather halter over denim cutoffs, a hip chain, and her own ink showing at the sleeve, the thigh and her open back."""
    without_jacket_and_shorts()
    top, top_edges = halter_top()
    shorts, shorts_edges = cutoffs()
    belt_pieces = waist_tie(shorts)
    return Clothes([top, *top_edges, shorts, *shorts_edges, *belt_pieces],
                   [*legwear(bpy.data.objects['body'], socks=False), *handwear(guards=False)], braids=bob(-0.009))
