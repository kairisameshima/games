import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, without_jacket_and_shorts
from outfits.shared.bob import bob
from outfits.shared.chains import PathShape, chain_bones, chain_weights
from outfits.shared.headwear import helmet_horn
from outfits.shared.hoods import front_zip, raised_hood
from outfits.shared.suspenders import suspender
from outfits.shared.uniform import bind_edges, covered_briefs, stockings
from outfits.shared.velvet import FRONT
from sew import settle_waist


def lop(side: str, sign: float) -> tuple[bpy.types.Object, tailor.Bones]:
    # Broad soft tips hang outside the upper arms. Give the ear its own local
    # front so the heart is visible both from the menu and in the chase camera.
    points = [[0.089, 0, 0.087], [0.146, 0.013, 0.021], [0.163, 0.042, -0.071],
              [0.204, 0.070, -0.147], [0.240, 0.088, -0.227], [0.252, 0.091, -0.283]]
    path = gear.HELMET + parts.spline(np.array(points) * [sign, 1, 1], 46)
    along = np.linspace(0, 1, len(path))
    width = 0.028 + 0.035 * rig.smoothstep(0.26, 0.78, along)
    width *= np.sqrt(1 - np.clip((along - 0.849) / 0.152, 0, 1) ** 2)
    ear = parts.tube('ear' + side, 'cape', path, PathShape(along, width), 0.010, FRONT, 24, power=0.68)
    bones = [f'bunchHead_lop{side}_{i + 1}' for i in range(5)]
    chain_weights(ear, path, bones)
    return ear, chain_bones(bones, 'head', path)


def devil_horn() -> bpy.types.Object:
    horn = helmet_horn()
    points = rig.positions(horn.data)
    root = np.array([0.063, -0.066, 1.649])
    points = root + (points - np.array([0.069, -0.077, 1.621])) * [0.73, 0.83, 0.86]
    points[:, 0] -= 0.044 * rig.smoothstep(1.703, 1.775, points[:, 2])
    rig.place(horn.data, points)
    return horn


def heart_tabs() -> list[bpy.types.Object]:
    leg, band = stockings('rib')
    return [leg, band, *suspender(leg, 0.010, heart=True)]


def build() -> Clothes:
    without_jacket_and_shorts()
    suit = tailor.fitted('romper', 'suit', tailor.TORSO, [tailor.above(0.967)], 0.0053,
                         opening=lambda p: tailor.armhole(p, 0.133, 0.091), frames=0)
    settle_waist(suit)
    trim = bind_edges(suit, 0.015)
    zip_parts = front_zip(suit, 1.319, 0.982, tailor.heart('pull', 0.021, 0.005))
    left, left_bones = lop('L', 1)
    right, right_bones = lop('R', -1)
    return Clothes([suit, *trim, *zip_parts, *raised_hood('frill', 0.010), left, right, *covered_briefs('trousers')],
                   [devil_horn(), *heart_tabs()], {**left_bones, **right_bones}, swinging=[left, right], braids=bob(0.010))
