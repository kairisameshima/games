import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.cheongsam import chignon, clasp, neckpiece
from outfits.shared.frills import helmet_rose
from outfits.shared.suits import strap, sweetheart
from outfits.shared.uniform import covered_briefs, stockings
from outfits.shared.velvet import hip_frill
from sew import settle_waist


def velvet(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    # Taper the two velvet points to meet the underbody at the waistband.
    behind = rig.smoothstep(-0.060, 0.012, y)
    neck = sweetheart(co) - 0.079 * behind
    side = np.minimum(0.046 + 0.70 * (z - 0.979) - np.abs(x), -y - 0.011)
    waist = np.maximum(side, z - 1.087)
    opening = np.hypot(x / 0.041, (z - 1.005) / 0.120)
    return np.minimum.reduce([neck, waist, 0.046 * (opening - 1)])


def shoulder_ribbons(top: bpy.types.Object) -> list[bpy.types.Object]:
    body = bpy.data.objects['body']
    skin = parts.surface_tree(top, body)
    pieces = []
    for sign in (-1, 1):
        path = [(0.080, -0.094, 1.155), (0.098, -0.113, 1.204), (0.080, -0.101, 1.253),
                (0.049, -0.081, 1.306), (0.022, -0.042, 1.356)]
        ribbon = strap(skin, [(x * sign, y, z) for x, y, z in path], 0.021)
        parts.label(ribbon, 'coat')
        pieces.append(ribbon)
    return sewn_to(body, pieces)


def garters() -> list[bpy.types.Object]:
    stocking, *bands = stockings('rib')
    for band in bands:
        co = rig.positions(band.data)
        co[:, 2] += 0.005 * np.sin(12 * np.arctan2(co[:, 0] - 0.082, -co[:, 1])) * rig.smoothstep(0.631, 0.649, co[:, 2])
        rig.place(band.data, co)
    return [stocking, *bands]


def flounce() -> list[bpy.types.Object]:
    # Keep the ruffle on the hips. The two pointed fronts frame a lace inset.
    pieces = hip_frill(0.052)
    for cloth in pieces:
        p = rig.positions(cloth.data)
        side = rig.smoothstep(0.026, 0.11, np.abs(p[:, 0]))
        front = rig.smoothstep(-0.019, -0.081, p[:, 1])
        p[:, 2] -= 0.018 * (1 - side) * front
        p[:, 0] *= 1 + 0.044 * side
        p[:, 1] += 0.005 * np.sign(p[:, 1])
        rig.place(cloth.data, p)
        tailor.trim(cloth, lambda q: np.maximum(np.abs(q[:, 0]) - 0.036, q[:, 1]))
    return pieces


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('plum', 'suit', tailor.TORSO, [tailor.above(0.970)], 0.0052, opening=velvet, frames=0)
    settle_waist(top)
    ribbons = shoulder_ribbons(top)
    point, out = tailor.front_of(top, 0.0, 1.134)
    knot = sewn_to(top, clasp(point + 0.006 * out, out))
    rose = helmet_rose(-153, 0.68, 0.048)
    return Clothes([top, *ribbons, *neckpiece(), *knot, *flounce(), rose, *covered_briefs('trousers')],
                   garters(), braids=chignon(-1))
