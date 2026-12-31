import bpy
import numpy as np

import garments as tailor
import gear
import parts
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.bodice import ankle_sock
from outfits.shared.bow import leaf_outline, puffed
from outfits.shared.jewellery import bangles, star_charm
from outfits.shared.suits import strap
from outfits.shared.uniform import covered_briefs
from outfits.shared.velvet import drape, lined_top, mini, neckband, skirt_band


WAIST = 0.941
HEM = 0.766


def butterfly_edge(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    wing = np.exp(-((np.abs(x) - 0.074) / 0.043) ** 2)
    front = np.clip((0.021 - y) / 0.064, 0, 1)
    high = 1.153 + front * (0.032 + 0.070 * wing)
    low = 1.100 - 0.042 * wing * front
    return np.minimum(high - z, z - low)


def butterfly_pin() -> list[bpy.types.Object]:
    root = gear.helmet_point(-0.63, 0.74, 0.004)
    side = np.array([0.58, 0.82, 0])
    up = np.array([-0.22, 0.155, 0.96])
    pieces = []
    for sign in (-1, 1):
        for lift, length, wide in ((1.0, 0.055, 0.018), (-0.85, 0.034, 0.013)):
            pieces.append(puffed('wing', 'ribbon', root, side * sign + up * lift, up, length, wide, 0.006, leaf_outline))
    pieces.append(tailor.aim(star_charm(0.013, 0.005), root + [0.005, -0.003, 0.002], root - gear.HELMET))
    return [parts.rigid(piece, 'head') for piece in pieces]


def build() -> Clothes:
    without_jacket_and_shorts()
    top = lined_top(butterfly_edge, ties=False)
    body = bpy.data.objects['body']
    tree = parts.surface_tree(body)
    ties = [strap(tree, [(s * 0.072, -0.119, 1.238), (s * 0.089, -0.075, 1.297), (s * 0.091, 0, 1.331),
                         (s * 0.071, 0.074, 1.281), (-s * 0.068, 0.069, 1.142)], 0.006) for s in (-1, 1)]
    for tie in ties:
        parts.label(tie, 'collar')
    cone = mini(HEM, 0.19, WAIST, room=0.002)
    turn = np.linspace(0, 2 * np.pi, 168, endpoint=False)
    fall = np.linspace(0, 1, 21)[:, None]
    skirt, bones = drape(cone, turn, fall * (1 - 0.046 * np.cos(2 * turn + 0.3) ** 2),
                         fall ** 1.7 * (0.008 + 0.008 * np.cos(14 * turn)))
    band = skirt_band(cone, 0.029)
    trim = []
    for x in (-0.066, 0.066, 0.0):
        point, normal = tailor.front_of(band, x, WAIST - 0.015)
        trim.append(tailor.aim(tailor.boss('rivet', 0.005, 0.005, 0.003, steps=14) if x else star_charm(0.012, 0.004), point, normal))
    sewn_to(band, trim)
    return Clothes([*top, *sewn_to(body, ties), *neckband(), *butterfly_pin(), skirt, band, *trim, *covered_briefs('trousers')],
                   [*bangles(), *ankle_sock(0.317, True)], bones, swinging=[skirt, band, *trim])
