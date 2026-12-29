import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
from closet import nurse_cut
from closet.bodice import ankle_sock, close_waist, solid
from closet.bow import knot, loop_outline, puffed
from closet.frills import tier
from closet.pinup_cut import neckerchief
from closet.uniform import covered_briefs, skirt_cone, slim_under_sleeves, smooth_skirt
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import slim_under_skirt

SKIRT_HEM, SKIRT_FLARE = 0.625, 0.44


def helmet_bow() -> list[bpy.types.Object]:
    """A large bow at the back of the helmet. Its tails lie on the shell on both sides of the ponytail."""
    root, face = gear.helmet_point(np.array(np.pi / 2), np.array(0.30), -0.012), np.array([0, 1.0, 0.55])
    loops = [puffed('bowLoop', 'cape', root, np.array([sign, 0.10, 0.34]), np.array([0, -0.35, 1.0]), 0.128, 0.058, 0.020, loop_outline) for sign in (1.0, -1.0)]
    along, across = np.linspace(0, 1, 11), np.linspace(-1, 1, 5)
    tails = []
    for sign in (1.0, -1.0):
        middle = np.pi / 2 + sign * (0.10 + 0.72 * along)
        half = 0.09 + 0.10 * along
        sheets = [np.array([gear.helmet_point(middle + v * half, 0.32 + 0.44 * along - 0.05 * np.abs(v) * (along > 0.95), -0.004 - rise) for v in across]) for rise in (0.0030, 0.0)]
        tails.append(solid('bowTail', 'cape', *sheets))
    return [parts.rigid(obj, 'head') for obj in (*loops, *tails, knot('cape', root, face, 0.020, 0.024))]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = nurse_cut.dress_top()
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE)
    turn = np.linspace(0, 2 * np.pi, 240, endpoint=False)
    petticoat = tier(skirt_cone(top, SKIRT_HEM - 0.024, SKIRT_FLARE - 0.07), np.ones(len(turn)), turn, 0.74, 0.26, 0.016, 30, 0.0)
    buttons = [tailor.aim(tailor.boss('button', 0.0066, 0.0066, 0.0036, steps=22), *tailor.front_of(top, 0.0, height)) for height in nurse_cut.BUTTON_HEIGHTS]
    belt = tailor.belt(top, width=0.052, ease=0.0050)
    buckle = tailor.aim(tailor.boss('buckle', 0.024, 0.027, 0.007, 0.4), *tailor.front_of(belt, 0.0, tailor.WAIST))
    close_waist(top, [belt, buckle], edges)
    sewn_to(top, buttons, 0)
    clothes = Clothes([top, *edges, skirt, *petticoat, belt, buckle, *buttons, *neckerchief(), *helmet_bow(), *covered_briefs('trousers')],
                      [*ankle_sock(0.262, True), *handwear(guards=False)], bones, swinging=[skirt, *petticoat])
    slim_under_sleeves(nurse_cut.SLEEVE_SHARE)
    slim_under_skirt(SKIRT_HEM)
    return clothes
