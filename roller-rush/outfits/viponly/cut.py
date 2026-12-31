import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.gothnight.cut import platform_boots
from outfits.shared.headwear import forehead_gem
from outfits.shared.jewellery import bangles, star_charm
from outfits.shared.uniform import covered_briefs, fluff
from outfits.shared.velvet import drape, lined_top, mini, neckband, open_coat, open_front, skirt_band


def shrug_edge(co: np.ndarray) -> np.ndarray:
    x, _, z = co.T
    opening = open_front(co, 1.159, 0.110 - 0.055 * rig.smoothstep(1.212, 1.320, z))
    # The shrug ends below the shoulder, but its sleeves drop further over each arm.
    return np.minimum(tailor.short_sleeves(co, 0.77), np.maximum(opening, np.abs(x) - 0.148))


def plush() -> list[bpy.types.Object]:
    shrug = open_coat(shrug_edge, 0.021)
    p = rig.positions(shrug.data)
    dense = rig.smoothstep(0.102, 0.172, np.abs(p[:, 0]))
    parts.shell_mesh(shrug, 0.008 * dense + np.random.default_rng(23).uniform(-0.002, 0.005, len(p)))
    parts.label(shrug, 'fur')
    rolls = []
    for loop in tailor.loops(shrug):
        if abs(loop[:, 0].mean()) > 0.17:
            rolls.append(fluff('foxCuff', loop, tailor.arm_axis(loop), 0.023))
        else:
            path = parts.resample(loop, 164, 3)
            normal = path - [0, -0.01, 1.225]
            normal /= np.linalg.norm(normal, axis=1, keepdims=True)
            trim = parts.tube('plushCollar', 'fur', np.vstack([path, path[0]]), 0.021, 0.018,
                              np.vstack([normal, normal[0]]), 10, caps=False)
            parts.shell_mesh(trim, np.random.default_rng(74).uniform(-0.003, 0.005, len(trim.data.vertices)))
            rolls.append(trim)
    return [shrug, *sewn_to(shrug, rolls)]


def build() -> Clothes:
    without_jacket_and_shorts()
    cone = mini(0.750, 0.31)
    turn = np.linspace(-1.18, 2 * np.pi - 0.46, 178)
    share = (turn - turn.min()) / np.ptp(turn)
    fall = np.linspace(0, 1, 23)[:, None]
    length = 1 - 0.22 * np.cos(turn + 0.72) ** 2 - 0.39 * share ** 11
    folds = 0.004 + 0.004 * np.sin(8 * turn + 1.2 * fall)
    wrap, bones = drape(cone, turn, fall * length, 0.010 * share ** 8 + fall * folds, closed=False)
    band = skirt_band(cone, 0.026)
    point, normal = tailor.front_of(band, 0.081, 0.978)
    brooch = tailor.aim(star_charm(0.028, 0.008), point + 0.010 * normal, normal)
    sewn_to(band, [brooch])
    return Clothes([*lined_top(), *plush(), *forehead_gem(), *neckband(), wrap, band, brooch, *covered_briefs('trousers')],
                   bangles(), bones, boots=platform_boots(), swinging=[wrap, band, brooch])
