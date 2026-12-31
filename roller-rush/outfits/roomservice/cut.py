import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.serafuku.cut import sakura
from outfits.shared.bow import back_bow
from outfits.shared.uniform import covered_briefs, feather
from outfits.shared.velvet import drape, lined_top, mini, open_coat, open_front
from sew import settle_waist


def robe_edge(co: np.ndarray) -> np.ndarray:
    z = co[:, 2]
    width = np.interp(z, [0.975, 1.06, 1.21, 1.33], [0.039, 0.064, 0.079, 0.042])
    return np.minimum(open_front(co, 0.973, width), tailor.sleeve_end(co, 0.83))


def plumes(ring: np.ndarray) -> bpy.types.Object:
    wrist = ring.mean(0)
    forearm = np.array(rig.joints()['foreL'][1]) * [np.sign(wrist[0]), 1, 1]
    axis = wrist - forearm
    axis /= np.linalg.norm(axis)
    petals = []
    for i, point in enumerate(parts.resample(ring, 24, 2)):
        out = point - wrist
        out /= np.linalg.norm(out)
        along = axis + 0.38 * np.cross(out, axis)
        petals.append(feather(point - 0.009 * axis, along, out, 0.046 + 0.009 * np.sin(i * 2.8), 0.016, 0.44))
    return parts.join('marabou', petals)


def robe() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    silk = open_coat(robe_edge, 0.015, tailor.bell_sleeves)
    trim = []
    for loop in tailor.loops(silk):
        if abs(loop[:, 0].mean()) > 0.18:
            trim.extend([plumes(loop), tailor.tape('cuff', 'lining', loop, tailor.arm_axis(loop), 0.023)])
        else:
            path = parts.resample(loop, 200, 3)
            normals = path - [0, -0.01, 1.165]
            trim.append(parts.tube('silkLapel', 'lining', np.vstack([path, path[0]]), 0.011, 0.0035,
                                   np.vstack([normals, normals[0]]), 10, caps=False, power=0.54))
    return silk, sewn_to(silk, trim)


def build() -> Clothes:
    without_jacket_and_shorts()
    silk, trim = robe()
    camisole = lined_top()
    sash = tailor.belt(bpy.data.objects['body'], width=0.056, ease=0.019)
    sewn_to(silk, [sash])
    settle_waist(sash)
    bow, ends = back_bow(sash)
    cone = mini(0.711, 0.34, room=0.013)
    turn = np.linspace(-1.24, np.pi + 1.24, 146)
    fall = np.linspace(0, 1, 24)[:, None]
    down = fall * (0.90 + 0.09 * np.sin(turn) - 0.20 * np.clip(-np.sin(turn), 0, 1) ** 4)
    folds = 0.008 * fall * (1 + np.sin(11 * turn - fall))
    train, bones = drape(cone, turn, down, folds, closed=False)
    hem, _ = drape(cone, turn, down[-3:], folds[-3:] + 0.002, 'lining', False)
    return Clothes([*camisole, silk, *trim, sash, *bow, train, hem, *sakura(), *covered_briefs('trousers')], [],
                   {**bones, **ends}, swinging=[train, hem, *bow], sealed=(rig.UPPER_ARM,))
