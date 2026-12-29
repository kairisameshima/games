import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
from closet import nurse_cut
from closet.bodice import ankle_sock, close_waist
from closet.frills import tier
from closet.kitsune_cut import back_bow
from closet.maid_cut import apron
from closet.uniform import covered_briefs, skirt_cone, slim_under_sleeves, smooth_skirt
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import slim_under_skirt

SKIRT_HEM, SKIRT_FLARE = 0.742, 0.50
CHERRIES = (((0.052, -0.106, 1.640), 0.0165), ((0.082, -0.084, 1.628), 0.0150))


def cherries() -> list[bpy.types.Object]:
    """A pair of cherries on the hat, joined by their stems."""
    knot = np.array([0.060, -0.074, 1.690])
    pieces = []
    for place, radius in CHERRIES:
        pieces.append(tailor.blob('cherry', 'duck', [(place, (radius, radius, radius * 0.94))], 0.0020, 2, 0))
        pieces.append(parts.tube('cherryStem', 'crest', parts.spline([np.array(place) + [0, 0, radius * 0.8], (np.array(place) + knot) / 2 + [0.004, -0.002, 0.014], knot], 10), 0.0016, 0.0016, np.array([0, 1.0, 0]), 8))
    return [parts.rigid(obj, 'head') for obj in pieces]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = nurse_cut.dress_top()
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE)
    cone, turn = skirt_cone(top, SKIRT_HEM, SKIRT_FLARE), np.linspace(0, 2 * np.pi, 240, endpoint=False)
    petticoat = tier(skirt_cone(top, SKIRT_HEM - 0.022, SKIRT_FLARE - 0.10), np.ones(len(turn)), turn, 0.62, 0.38, 0.018, 26, 0.0)
    panel = apron(cone)
    buttons = [tailor.aim(tailor.boss('button', 0.0070, 0.0070, 0.0036, steps=22), *tailor.front_of(top, 0.0, height)) for height in nurse_cut.BUTTON_HEIGHTS]
    tag = tailor.aim(tailor.boss('nameTag', 0.0230, 0.0095, 0.0030, 0.35), *tailor.front_of(top, 0.066, 1.190))
    sash = tailor.belt(top, width=0.044, ease=0.0050)
    close_waist(top, [sash], edges)
    sewn_to(top, [*buttons, tag], 0)
    bow, bow_bones = back_bow(sash)
    clothes = Clothes([top, *edges, skirt, *petticoat, panel, sash, *bow, *buttons, tag, nurse_cut.cap(), *cherries(), *covered_briefs('trousers')],
                      [*ankle_sock(0.262, True), *handwear(guards=False)], {**bones, **bow_bones}, swinging=[skirt, *petticoat, panel, *bow])
    slim_under_sleeves(nurse_cut.SLEEVE_SHARE)
    slim_under_skirt(SKIRT_HEM)
    return clothes
