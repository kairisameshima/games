import bpy
import numpy as np

import garments as tailor
import parts
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bob import bob
from outfits.shared.lowbattery import drawstring
from outfits.shared.suits import top_edges
from outfits.shared.uniform import ankle_sock, remove_skin_under_shorts, remove_skin_under_sleeves, right_only, stockings, tight_shorts

# A loose, slouchy crop, dropped off the shoulder on her right.
CROP_HEM = 1.107
SHORTS_TOP, SHORTS_HEM = 0.955, 0.790
SHORT_SOCK_TOP = 0.440


def inner_bra() -> tuple:
    """A simple triangle bra under the loose crop top, in its own coat so it paints apart from it."""
    top = tailor.fitted('innerBra', 'lining', tailor.TORSO, [], 0.0040, opening=top_edges, frames=0)
    edges = [tailor.tape('edge', 'collar', loop, tailor.UP, 0.006, 0.0026, 96) for loop in tailor.loops(top)]
    return top, sewn_to(top, edges)


def off_shoulder(co: np.ndarray) -> np.ndarray:
    """A loose crop, cropped short, cut away over her right shoulder and down to a dolman cap on her left."""
    x, z = co[:, 0], co[:, 2]
    neckline = 1.306 - 0.050 * np.clip(x / 0.135, -1, 1) + 0.018 * np.clip(np.abs(x) / 0.13, 0, 1)**2
    return np.minimum(np.minimum(neckline - z, tailor.short_sleeves(co, 0.71)), z - CROP_HEM)


def crop_top() -> tuple:
    """A loose, cropped tee that slips off one shoulder, worn over the bra."""
    top = tailor.fitted('cropTop', 'suit', (*tailor.TORSO, *tailor.ARMS), [], 0.017, opening=off_shoulder,
                        hips=0.010, slack=0.035, bending=8.0, frames=7)
    edges = []
    for loop in tailor.loops(top):
        if np.ptp(loop[:, 2]) < 0.03:
            edges.append(tailor.tape('hem', 'collar', loop, tailor.UP, 0.007, 0.0028, 128))
        else:
            edges.append(tailor.tape('neckEdge', 'collar', loop, np.array([0, -0.3, 0.95]), 0.007, 0.0028, 128))
    return top, sewn_to(top, edges)


def dolphin_shorts() -> tuple:
    """Low-rise dolphin shorts with a lime drawstring bow at the front."""
    shorts = tight_shorts(SHORTS_TOP, SHORTS_HEM, 0.30)
    strings = drawstring(*tailor.front_of(shorts[0], 0.0, SHORTS_TOP - 0.006), 0.070, 0.013)
    return shorts, sewn_to(shorts[0], strings, 1)


def asymmetric_socks() -> list:
    """A tall striped sock pulled up over her left knee, and a slouchy one bunched at her right ankle."""
    tall = stockings('belt')
    short = right_only(ankle_sock(SHORT_SOCK_TOP, frill=False))
    return [*tall, *short]


def build() -> Clothes:
    """An off-shoulder crop top with a battery gauge on the back, over low dolphin shorts, a tall
    striped sock and a slouchy bunched one, with the same gamer headset as by day."""
    without_jacket_and_shorts()
    bra, bra_edges = inner_bra()
    top, top_edges_list = crop_top()
    shorts, shorts_trim = dolphin_shorts()
    band, cup = tailor.headset()
    for obj in (*band, *cup):
        parts.rigid(obj, 'head')
    clothes = Clothes([bra, *bra_edges, top, *top_edges_list, *shorts, *shorts_trim, *band, *asymmetric_socks()],
                      [*cup, *legwear(bpy.data.objects['body'], socks=False), *handwear(guards=False)], braids=bob(0.018))
    remove_skin_under_shorts(SHORTS_TOP, SHORTS_HEM)
    remove_skin_under_sleeves(off_shoulder)
    return clothes
