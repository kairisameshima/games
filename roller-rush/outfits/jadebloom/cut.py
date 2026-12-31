import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.cheongsam import chignon, neckpiece
from outfits.shared.frills import helmet_rose
from outfits.shared.jewellery import bangles
from outfits.shared.suits import strap
from outfits.shared.uniform import covered_briefs
from outfits.shared.velvet import FRONT, drape, mini
from sew import settle_waist


def petal(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    high = 1.177 + 0.075 * rig.smoothstep(0.009, 0.081, np.abs(x))
    high -= 0.095 * rig.smoothstep(0.078, 0.12, np.abs(x))
    waist = 0.071 + 0.052 * rig.smoothstep(0, 0.083, np.abs(z - 1.048))
    side = np.minimum(waist - np.abs(x), -y - 0.008)
    back = np.minimum(0.992 - z, z - 0.969)
    return np.maximum(np.minimum(high - z, side), back)


def halter(top: bpy.types.Object) -> list[bpy.types.Object]:
    body = bpy.data.objects['body']
    tree = parts.surface_tree(top, body)
    ties = []
    for sign in (-1, 1):
        for guides in ([(0.077, -0.124, 1.236), (0.068, -0.092, 1.275), (0.041, -0.048, 1.327), (0.032, -0.041, 1.354)],
                       [(0.088, -0.057, 1.142), (0.112, 0.001, 1.136), (0.077, 0.083, 1.122), (0, 0.103, 1.120)]):
            ties.append(strap(tree, [(x * sign, y, z) for x, y, z in guides], 0.0052))
    pearl = tailor.aim(tailor.boss('pendant', 0.0048, 0.010, 0.004, steps=16), np.array([0, -0.095, 1.277]), FRONT)
    points = parts.spline([[0, -0.052, 1.344], [0, -0.081, 1.308], [0, -0.095, 1.277]], 16)
    cord = parts.tube('chain', 'clasp', points, 0.0016, 0.0014, FRONT, 7)
    return sewn_to(body, [*ties, cord, pearl])


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('silk', 'suit', tailor.TORSO, [tailor.above(0.969)], 0.0056, opening=petal, frames=0)
    settle_waist(top)
    ties = halter(top)
    cone = mini(0.687, -0.050, room=0.007)
    across = np.linspace(-1, 1, 77)
    down = np.linspace(0, 1, 26)[:, None]
    # Both halves use the same skirt chains so they turn together at the hips.
    width = 1.0 - 0.14 * np.abs(across) ** 7
    drapes = []
    for sign, length in ((-1, 0.87), (1, 1.0)):
        turn = sign * np.pi / 2 + across * 0.845
        short = 0.030 * np.sin(across * np.pi)
        cloth, bones = drape(cone, turn, down * (width * length - short), 0.003 * down * (1 + np.cos(8 * across + down)), closed=False)
        drapes.append(cloth)
    comb = [helmet_rose(-31, 0.68, 0.040), helmet_rose(-9, 0.71, 0.024)]
    return Clothes([top, *ties, *neckpiece(), *drapes, *comb, *covered_briefs('trousers')], bangles(),
                   bones, braids=chignon(1), swinging=drapes)
