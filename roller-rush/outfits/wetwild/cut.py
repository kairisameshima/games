import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.bodice import ankle_sock
from outfits.shared.rave import halter_edge
from outfits.shared.uniform import covered_briefs
from outfits.shared.velvet import cuffs, drape, lined_top, mini, open_coat, open_front, transparent


def opening(co: np.ndarray) -> np.ndarray:
    z = co[:, 2]
    gap = 0.057 + 0.027 * rig.smoothstep(1.01, 1.22, z)
    return np.minimum(open_front(co, 0.977, gap), tailor.sleeve_end(co, 0.91))


def rolled_hood() -> list[bpy.types.Object]:
    angle = np.linspace(-0.74, np.pi + 0.74, 81)
    across = np.cos(angle)
    middle = np.sin(angle)
    edge = np.stack([0.124 * across, 0.109 * middle - 0.008, 1.301 - 0.107 * np.maximum(middle, 0) ** 4], 1)
    inside = np.stack([0.075 * across, 0.067 * middle - 0.003, 1.320 + 0.011 * middle], 1)
    rows = []
    for v in np.linspace(0, 1, 16):
        fold = np.sin(v * np.pi) * (0.021 + 0.009 * np.sin(7 * angle - 4 * v))
        rows.append(inside * (1 - v) + edge * v + np.stack([across * fold, middle * fold, 0.74 * fold], 1))
    hood = parts.grid('foldedHood', 'cape', np.array(rows), flip=True)
    border = parts.tube('sealedRim', 'lining', edge, 0.0052, 0.0048, np.array([0, 0, 1]), 8)
    return [hood, border]


def boot_covers() -> list[bpy.types.Object]:
    boots = gear.skate()
    upper = next(obj for obj in boots if obj.name.split('.')[0] == 'boot')
    cover = bpy.data.objects.new('galosh', upper.data.copy())
    bpy.context.scene.collection.objects.link(cover)
    parts.label(cover, 'neoprene')
    parts.shell_mesh(cover, 0.0056)
    return [*boots, parts.rigid(transparent(cover), 'footL')]


def build() -> Clothes:
    without_jacket_and_shorts()
    shell = transparent(open_coat(opening, 0.015))
    trim = cuffs(shell, 'lining', 0.029)
    rim = max(tailor.loops(shell), key=lambda loop: np.ptp(loop[:, 2]))
    path = parts.resample(rim, 260, 2)
    out = path - [0, -0.010, 1.154]
    zipper = parts.tube('stormZip', 'zip', np.vstack([path, path[0]]), 0.0055, 0.0035,
                        np.vstack([out, out[0]]), 8, caps=False)
    trim.extend(sewn_to(shell, [zipper, *rolled_hood()]))
    cone = mini(0.689, 0.39, room=0.014)
    turn = np.linspace(-1.08, np.pi + 1.08, 135)
    fall = np.linspace(0, 1, 24)[:, None]
    length = 0.91 + 0.08 * np.sin(turn) - 0.22 * np.clip(-np.sin(turn), 0, 1) ** 4
    hem = fall * length
    ripple = 0.008 * fall * (1 + np.cos(10 * turn + 1.8 * fall))
    skirt, bones = drape(cone, turn, hem, ripple, closed=False)
    transparent(skirt)
    tape, _ = drape(cone, turn, hem[-2:], ripple[-2:] + 0.0019, 'lining', False)
    return Clothes([*lined_top(halter_edge), shell, *trim, skirt, tape, *covered_briefs('trousers')],
                   ankle_sock(0.271, False), bones, boots=boot_covers(), swinging=[shell, skirt, tape])
