import bpy
import numpy as np

import garments as tailor
import parts
import rig
import trims
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.bodice import ankle_sock
from outfits.shared.bow import knot, leaf_outline, puffed
from outfits.shared.overtime import NECK_Z, necktie
from outfits.shared.uniform import covered_briefs
from outfits.shared.velvet import FRONT, cuffs, drape_front, mini, neckband, skirt_band
from outfits.sincity.cut import buckle
from sew import settle_waist


def shirt_edges(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    hem = 0.985 + 0.026 * rig.smoothstep(0.084, 0.0, np.abs(x)) * rig.smoothstep(-0.024, -0.081, y)
    return np.minimum(tailor.sleeve_end(co, 0.25), np.maximum(z - hem, np.abs(x) - 0.202))


def shirt_folds(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    crease = np.sin(61 * z - 24 * np.abs(x)) * rig.smoothstep(1.146, 1.036, z)
    gathers = 0.004 * np.maximum(0, np.sin(22 * np.arctan2(x, -y))) + 0.0022 * crease
    puff = rig.smoothstep(1.32, 1.124, z) * rig.smoothstep(0.990, 1.056, z)
    radial = np.stack([x, y + 0.023, np.zeros(len(x))], 1)
    direction = radial / np.maximum(0.01, np.linalg.norm(radial, axis=1, keepdims=True))
    puff *= rig.smoothstep(0.176, 0.137, np.abs(x))
    return co + direction * ((0.020 + gathers) * puff)[:, None]


def shirttails(top: bpy.types.Object, skirt: bpy.types.Object, waist: bpy.types.Object) -> list[bpy.types.Object]:
    blade, neck_knot, *points = necktie(top)
    for point in points:
        vertices = rig.positions(point.data)
        vertices[:, 0] *= 1.55
        vertices[:, 1] -= 0.005
        vertices[:, 2] += rig.smoothstep(1.24, 1.292, vertices[:, 2]) * 0.026
        rig.place(point.data, vertices)
    # The narrow tie ends below the knot in the shirt, so fit it over all three layers.
    co = rig.positions(blade.data)
    surface = parts.surface_tree(top, bpy.data.objects['body'])
    co[:, 1] -= [surface.ray_cast((x, -0.5, z), -FRONT)[0].y for x, _, z in co]
    co[:, 2] = NECK_Z - 0.018 + (co[:, 2] - NECK_Z + 0.018) * 2.36
    co[:, 0] *= 1.28
    co[:, 1] -= 0.033 * rig.smoothstep(1.129, 1.005, co[:, 2])
    rig.place(blade.data, co)
    root = np.array([0.0, -0.017, 1.012])
    ends = [knot('frill', root + FRONT * 0.007, FRONT, 0.023, 0.014)]
    for sign in (1, -1):
        fall = np.array([sign * 0.63, 0.0, -1.0])
        tail = puffed('tail', 'frill', root, fall, np.array([sign, 0, 0]), 0.139, 0.023, 0.007, leaf_outline)
        ends.append(tail)
    return [*sewn_to(top, [neck_knot, *points]), *drape_front([*ends, blade], [top, skirt, waist])]


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    blouse = tailor.fitted('shirt', 'suit', (*tailor.TORSO, *tailor.ARMS), [], 0.009,
                           opening=shirt_edges, reshape=shirt_folds, frames=0)
    settle_waist(blouse)
    collar = trims.stand_collar(tailor.neckline(blouse), 'frill', [(r, z * 0.47) for r, z in trims.COLLAR])
    hem, flare = 0.637, 0.237
    skirt, bones = tailor.skirt(body, hem=hem, flare=flare)
    belt = skirt_band(mini(hem, flare), 0.035)
    sewn_to(body, [collar])
    hardware = buckle(belt)
    shirt = [blouse, collar, *cuffs(blouse, 'collar', 0.047), *shirttails(blouse, skirt, belt)]
    tailor.trim(blouse, lambda p: np.maximum(np.abs(p[:, 0]) - 0.68 * (p[:, 2] - 1.299), p[:, 1] + 0.018))
    return Clothes([*shirt, *neckband(), skirt, belt, *hardware, *covered_briefs('trousers')],
                   ankle_sock(0.376, False), bones, swinging=[skirt, belt, *hardware], sealed=(rig.UPPER_ARM,))
