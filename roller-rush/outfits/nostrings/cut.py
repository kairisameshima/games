import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.jewellery import bangles
from outfits.shared.suits import strap
from outfits.shared.uniform import covered_briefs
from outfits.shared.velvet import drape, mini, transparent
from sew import settle_waist


def cutouts(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    front = rig.smoothstep(0.028, -0.041, y)
    neck = 1.15 + front * (0.13 - 0.075 * rig.smoothstep(0.047, 0.118, np.abs(x)))
    centre = 0.031 + 0.044 * (1 - front)
    side = np.hypot((np.abs(x) - 0.132) / (0.132 - centre), (z - 1.047) / 0.061)
    keyhole = np.hypot(x / 0.021, (z - 1.213) / 0.055)
    return np.minimum.reduce([neck - z, z - 0.981, 0.064 * (side - 1), 0.026 * (keyhole - 1)])


def harness(top: bpy.types.Object) -> list[bpy.types.Object]:
    body = bpy.data.objects['body']
    tree = parts.surface_tree(body, top)
    pieces = []
    for sign in (-1, 1):
        shoulder = [(0.036, -0.12, 1.261), (0.069, -0.086, 1.301), (0.077, 0, 1.329),
                    (0.067, 0.08, 1.291), (-0.082, 0.089, 1.129)]
        top_hip = [(0.051, -0.139, 1.127), (0.090, -0.083, 1.058), (0.109, 0, 1.044), (0.079, 0.070, 1.092), (0.048, 0.108, 1.136)]
        low_hip = [(0.035, -0.139, 0.990), (0.084, -0.080, 1.035), (0.109, 0, 1.044), (0.083, 0.074, 1.026), (0.040, 0.104, 0.992)]
        for guides in (shoulder, top_hip, low_hip):
            pieces.append(strap(tree, [(sign * x, y, z) for x, y, z in guides], 0.0075))
        contact, normal, _, _ = tree.find_nearest((sign * 0.11, -0.044, 1.046))
        anchor = np.array(contact) + np.array(normal) * 0.008
        pieces.append(tailor.torus('waistRing', 'clasp', anchor, np.array(normal), 0.027, 0.0048, 0.0015, 38, 10))
    contact, normal, _, _ = tree.find_nearest((0, -0.100, 1.268))
    pieces.append(tailor.torus('neckRing', 'clasp', np.array(contact) + np.array(normal) * 0.007, np.array(normal), 0.022, 0.004, 0.0018, 36, 10))
    sewn_to(body, pieces)
    for piece in pieces:
        settle_waist(piece)
    return pieces


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('monokini', 'suit', tailor.TORSO, [], 0.005, opening=cutouts, frames=0)
    settle_waist(top)
    straps = harness(top)
    cone = mini(0.625, 0.31, room=0.006)
    turn = np.linspace(-1.91, 2.46, 144)
    down = np.linspace(0, 1, 25)[:, None]
    length = 0.22 + 0.76 * (0.5 + 0.5 * np.cos(turn - 0.46)) ** 1.55
    panel, bones = drape(cone, turn, down * length, 0.009 * down * (1 + np.cos(13 * turn + 1.4 * down)), closed=False)
    return Clothes([top, *straps, transparent(panel), *covered_briefs('trousers')], bangles(), bones, swinging=[panel])
