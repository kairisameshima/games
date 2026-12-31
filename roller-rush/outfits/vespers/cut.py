import bpy
import numpy as np

import garments as tailor
import parts
import rig
import trims
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.badhabit.cut import veil_half
from outfits.shared.bob import bob
from outfits.shared.bodice import helmet_band
from outfits.shared.frills import ruffle
from outfits.shared.uniform import covered_briefs
from outfits.shared.velvet import drape, mini, transparent
from sew import settle_waist


def wimple(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    front = rig.smoothstep(0.06, -0.070, y)
    edge = 1.254 + (1.123 + 1.16 * np.abs(x) - 1.254) * front
    return np.minimum(z - edge, tailor.short_sleeves(co, 0.072))


def bib() -> list[bpy.types.Object]:
    top = tailor.fitted('yoke', 'suit', (*tailor.TORSO, rig.UPPER_ARM), [], 0.012, opening=wimple, frames=0)
    collar = trims.stand_collar(tailor.neckline(top), 'collar', [(x * 0.98, z * 0.84) for x, z in trims.COLLAR])
    trim = []
    for loop in tailor.loops(top):
        x, _, z = loop.mean(0)
        if z < 1.30 and abs(x) < 0.06:
            trim.extend(ruffle(loop, -tailor.UP, 0.041, 0.021, 32))
            trim.append(tailor.tape('piping', 'belt', loop, tailor.UP, 0.013, 0.004, 146))
    return [top, *sewn_to(top, trim), *sewn_to(bpy.data.objects['body'], [collar])]


def bodice(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    side = 0.056 + 0.43 * (z - 1.027)
    front = np.minimum(side - np.abs(x), -y - 0.018)
    return np.minimum(np.maximum(front, z - 1.115), tailor.armhole(co, 0.112, 0.083))


def sleeve_shape(co: np.ndarray) -> np.ndarray:
    elbow, wrist = np.array(rig.joints()['foreL'][1]), np.array(rig.joints()['handL'][1])
    length = np.linalg.norm(wrist - elbow)
    direction = (wrist - elbow) / length
    along = (co - elbow) @ direction / length
    axis = elbow + np.outer(length * along, direction)
    swell = rig.smoothstep(-0.18, 0.67, along) * rig.smoothstep(0.91, 0.66, along)
    return co + (co - axis) * (0.55 * swell)[:, None]


def sleeves() -> tuple[list[bpy.types.Object], list[bpy.types.Object]]:
    left = tailor.fitted('sleeve', 'coat', tailor.ARMS, [], 0.0064, opening=lambda co: tailor.sleeve_end(co, 0.92),
                         reshape=sleeve_shape, frames=0)
    twin = parts.mirrored(left, 'rightSleeve')
    swap = {'L': 'R', 'R': 'L'}
    rig.assign(twin, [g.name[:-1] + swap[g.name[-1]] if g.name[-1] in swap else g.name for g in left.vertex_groups], rig.weights(left))
    wrist = max(tailor.loops(left), key=lambda loop: loop[:, 0].mean())
    axis = np.array(rig.joints()['handL'][1]) - np.array(rig.joints()['foreL'][1])
    axis /= np.linalg.norm(axis)
    pieces = [tailor.tape('cuff', 'belt', wrist, axis, 0.021, 0.005), *ruffle(wrist, axis, 0.036, 0.010, 12)]
    return [transparent(left), transparent(twin)], sewn_to(left, pieces)


def bands() -> list[bpy.types.Object]:
    body = bpy.data.objects['body']
    thigh = tailor.wrap('garter', 'belt', body, np.array([0.083, -0.013, 0.672]), tailor.UP,
                        [(0.001, -0.008), (0.004, -0.006), (0.004, 0.006), (0.001, 0.008)], 64, 0.08, 0.136)
    return sewn_to(body, [thigh])


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    shell = tailor.fitted('shell', 'sock', tailor.TORSO, [tailor.above(0.973)], 0.0042, opening=bodice, frames=0)
    settle_waist(shell)
    yoke = bib()
    arms, wrists = sleeves()
    ties = [tailor.wrap('tie', 'belt', body, np.array([0, -0.023, z]), tailor.UP,
                        [(0.005, -0.004), (0.009, 0), (0.005, 0.004)], 92, 0.115) for z in (1.044, 0.984)]
    sewn_to(body, ties)
    for tie in ties:
        settle_waist(tie)
    cone = mini(0.492, 0.080, room=0.006)
    u = np.linspace(-1, 1, 67)
    down = np.linspace(0, 1, 31)[:, None]
    panels = []
    for sign, half, length in [(-1, 0.431, 0.94), (1, 0.72, 1)]:
        turn = sign * np.pi / 2 + half * u
        folds = 0.009 * down * (1 + np.cos(11 * u + 2 * down))
        panel, bones = drape(cone, turn, down * (length - 0.093 * u ** 4), folds, closed=False)
        panels.append(transparent(panel))
    left, left_bones = veil_half('L', 1)
    right, right_bones = veil_half('R', -1)
    headband = helmet_band(0.645, 0.044, 'collar')
    free = [*panels, left, right, *arms, transparent(shell)]
    return Clothes([*yoke, *ties, headband, *free, *covered_briefs('trousers')],
                   [*wrists, *bands()], {**bones, **left_bones, **right_bones}, swinging=free, braids=bob(0.006))
