import bpy
import numpy as np

import garments as tailor
import parts
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.apres import bubble_ponytail, ski_goggles
from outfits.shared.suits import top_edges
from outfits.shared.uniform import covered_briefs, fluff, leg_warmers, remove_skin_under_sleeves, smooth_skirt
from sew import settle_waist

CROP_HEM = 1.085
SKIRT_HEM, SKIRT_FLARE = 0.725, 0.405
WARMER_TOP, WARMER_FLUFF = 0.390, 0.026


def halter_top() -> tuple:
    """A metallic halter bra with a narrow band, well above the belt."""
    top = tailor.fitted('braTop', 'suit', tailor.TORSO, [], 0.0042, opening=top_edges, frames=0)
    edges = [tailor.tape('edge', 'collar', loop, tailor.UP, 0.0075, 0.0034, 96) for loop in tailor.loops(top)]
    return top, sewn_to(top, edges)


def o_ring(top) -> list:
    """The little ring that joins the cups between them."""
    point, out = tailor.front_of(top, 0.0, 1.145)
    ring = tailor.torus('oRing', 'clasp', point + out * 0.004, out, 0.0135, 0.0024, 0.0024, 28, 10)
    return sewn_to(top, [ring], 1)


def halter_strap() -> list:
    """Stands in for the thin strap from the top of the halter around her neck."""
    band, pendant = tailor.choker()
    bpy.data.objects.remove(pendant)
    parts.label(band, 'collar')
    return [parts.rigid(band, 'neck')]


def crop_opening(co: np.ndarray) -> np.ndarray:
    """Cropped short and left open down the middle, over the halter."""
    front = np.where(co[:, 1] < -0.02, np.abs(co[:, 0]) - 0.048, 1.0)
    sleeve = tailor.sleeve_end(co, 0.97)
    hem = co[:, 2] - CROP_HEM
    return np.minimum(np.minimum(front, sleeve), hem)


def crop_jacket() -> tuple:
    """The same puffer cropped to the waist and worn open, fur-edged all the way round."""
    jacket = tailor.fitted('cropJacket', 'coat', (*tailor.TORSO, *tailor.ARMS), [], 0.018, opening=crop_opening,
                           hips=0.020, slack=0.048, bending=6.0, frames=22)
    trim = []
    for loop in tailor.loops(jacket):
        middle = loop.mean(0)
        if abs(middle[0]) > 0.15:
            trim.append(fluff('cuffFur', loop, tailor.arm_axis(loop), 0.015))
        else:
            trim.append(fluff('edgeFur', loop, np.array([0, -0.3, 0.95]), 0.018))
    return jacket, sewn_to(jacket, trim)


def build() -> Clothes:
    """A diamond-quilted mini with a snowflake on the back, a cropped open puffer over a metallic
    halter, fluffy warmers over the skates, and the same goggles and bubble ponytail by day."""
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    top, top_edges_list = halter_top()
    ring = o_ring(top)
    necklace = halter_strap()
    briefs = covered_briefs('trousers')
    skirt, bones = smooth_skirt(briefs[0], SKIRT_HEM, SKIRT_FLARE)
    belt = tailor.belt(body, width=0.042, ease=0.010)
    buckle = tailor.aim(tailor.boss('buckle', 0.020, 0.016, 0.006, 0.5), *tailor.front_of(belt, 0.0, tailor.WAIST))
    for obj in (belt, buckle):
        sewn_to(body, [obj], 3)
        settle_waist(obj)
    jacket, jacket_trim = crop_jacket()
    warmers = leg_warmers(WARMER_TOP, 0.018)
    parts.label(warmers, 'fur')
    cuffs = sewn_to(warmers, [fluff('warmerFur', loop, tailor.UP, WARMER_FLUFF) for loop in tailor.loops(warmers)])

    locks, hair_bones = bubble_ponytail()
    clothes = Clothes([top, *top_edges_list, *ring, *necklace, belt, buckle, skirt, jacket, *jacket_trim, *briefs, *ski_goggles()],
                      [warmers, *cuffs, *legwear(body, socks=False), *handwear(guards=False)],
                      {**bones, **hair_bones}, swinging=[skirt], braids=locks)
    remove_skin_under_sleeves()
    return clothes
