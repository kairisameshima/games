import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.goth.cut import garter_straps
from outfits.shared.frills import helmet_rose
from outfits.shared.uniform import covered_briefs, stockings
from outfits.shared.velvet import FRONT, drape, lined_top, mini, neckband, skirt_band
from sew import settle_waist


def corset() -> list[bpy.types.Object]:
    band = tailor.fitted('underbust', 'coat', (rig.BELLY, rig.CHEST), [tailor.above(0.974), tailor.below(1.118)], 0.009, frames=0)
    settle_waist(band)
    details = [tailor.tape('piping', 'collar', loop, tailor.UP, 0.008, 0.0028, 92) for loop in tailor.loops(band)]
    tree = parts.surface_tree(band)
    levels = np.linspace(1.005, 1.104, 6)
    edges = []
    for sign in (-1, 1):
        side = []
        for z in levels:
            x = sign * (0.023 + 0.009 * ((z - 1.044) / 0.06) ** 2)
            point, out, _, _ = tree.ray_cast((x, 0.5, z), FRONT)
            centre = np.array(point) + 0.0026 * np.array(out)
            eye = tailor.torus('eyelet', 'clasp', centre, np.array(out), 0.0043, 0.00135, 0.0004, 16, 7)
            details.append(eye)
            side.append(centre)
        edges.append(side)
    for i in range(len(levels) - 1):
        for side in (0, 1):
            path = np.linspace(edges[side][i], edges[1 - side][i + 1], 13)
            path[:, 1] += (0.005 + side * 0.003) * np.sin(np.linspace(0, np.pi, len(path)))
            details.append(parts.tube('satinLace', 'rope', path, 0.0028, 0.0015, -FRONT, 6))
    for z in levels:
        stud = tailor.aim(tailor.boss('busk', 0.010, 0.0036, 0.003, power=0.46, steps=12), *tailor.front_of(band, 0, z))
        details.append(stud)
    return [band, *sewn_to(band, details)]


def buckle(band: bpy.types.Object) -> list[bpy.types.Object]:
    point, out = tailor.front_of(band, -0.055, 0.966)
    x = np.cross(tailor.UP, out)
    x /= np.linalg.norm(x)
    z = np.cross(out, x)
    a = np.linspace(0, 2 * np.pi, 60)
    ring = np.stack([np.cos(a), np.sin(a)], 1)
    u, v = (np.sign(ring) * np.abs(ring) ** 0.38).T
    centre = point + 0.008 * out
    path = centre + 0.033 * np.outer(u, x) + 0.020 * np.outer(v, z)
    frame = parts.tube('buckle', 'clasp', path, 0.0048, 0.0032, out, 8, caps=False)
    prong = parts.tube('prong', 'clasp', np.linspace(centre - 0.006 * x, centre + 0.036 * x, 6), 0.0026, 0.0032, out, 7)
    return sewn_to(band, [frame, prong])


def build() -> Clothes:
    without_jacket_and_shorts()
    cone = mini(0.752, 0.236, room=0.011)
    turn = np.linspace(0, 2 * np.pi, 152, endpoint=False)
    fall = np.linspace(0, 1, 20)[:, None]
    slit = np.maximum(np.cos(turn + 2.10), 0) ** 34
    length = 0.965 - 0.18 * slit - 0.034 * np.cos(2 * turn)
    skirt, bones = drape(cone, turn, fall * length, 0.003 * fall * np.sin(8 * turn))
    belt = skirt_band(cone, 0.048, 'lining')
    hardware = buckle(belt)
    hosiery = stockings('rib')
    tights = [*hosiery, *garter_straps(hosiery[0])]
    return Clothes([*lined_top(), *corset(), *neckband(), helmet_rose(-27.0, 0.65, 0.047), skirt, belt, *hardware,
                    *covered_briefs('trousers')], tights, bones, swinging=[skirt, belt, *hardware])
