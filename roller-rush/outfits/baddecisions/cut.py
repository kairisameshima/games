import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.gothnight.cut import studs
from outfits.shared.arms import wrist_sweatband
from outfits.shared.mainstage import fishnets
from outfits.shared.uniform import covered_briefs
from outfits.shared.velvet import drape, mini, neckband
from sew import settle_waist


def slashed_tee(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    hem = 1.071 + 0.15 * x + 0.005 * np.sin(49 * x)
    neck = 1.304 - z + 0.56 * np.abs(x) + 0.32 * x
    keep = np.minimum.reduce([tailor.short_sleeves(co, 0.53), z - hem, neck])
    # The back is cut through in four tapering slots. The front stays lined.
    for row, length in enumerate((0.106, 0.092, 0.076, 0.062)):
        slit = np.hypot((x + 0.007) / length, (z - 1.248 + 0.033 * row + 0.14 * x - 1.6 * x ** 2) / 0.0105)
        keep = np.minimum(keep, np.maximum((slit - 1) * 0.0105, 0.020 - y))
    return keep


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('tourTee', 'suit', (*tailor.TORSO, *tailor.ARMS), [], 0.0095, opening=slashed_tee, frames=0)
    cuffs = [tailor.tape('cutSleeve', 'rib', ring, tailor.arm_axis(ring), 0.012) for ring in tailor.loops(top)
             if abs(ring[:, 0].mean()) > 0.154]
    band, pendant = neckband()
    spikes = parts.rigid(studs(band, 16, 0.0052, 0.008), 'neck')
    body = bpy.data.objects['body']
    belt = tailor.belt(body, width=0.044, ease=0.008)
    sewn_to(body, [belt])
    settle_waist(belt)
    cone = mini(0.748, 0.33)
    turn = np.linspace(0, 2 * np.pi, 160, endpoint=False)
    fall = np.linspace(0, 1, 19)[:, None]
    down = (0.94 - 0.038 * np.cos(turn) - 0.015 * np.sin(turn * 17)) * fall
    offset = 0.007 * (1 + np.sin(13 * turn + fall * 0.8)) * fall ** 2
    skirt, bones = drape(cone, turn, down, offset)
    chain = tailor.hip_chain(belt, skirt)
    sewn_to(skirt, [chain], 1)
    wrist = wrist_sweatband()
    return Clothes([top, *sewn_to(top, cuffs), band, pendant, spikes, belt, skirt, chain,
                    *sewn_to(body, [wrist, studs(wrist, 10, 0.006, 0.009)]), *covered_briefs('trousers')],
                   fishnets(), bones, swinging=[skirt, chain])
