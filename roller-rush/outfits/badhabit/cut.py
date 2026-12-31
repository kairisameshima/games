import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.arms import long_gloves
from outfits.shared.bob import bob
from outfits.shared.bodice import helmet_band
from outfits.shared.chains import chain_bones
from outfits.shared.suits import straps, sweetheart
from outfits.shared.suspenders import suspender
from outfits.shared.uniform import covered_briefs, stockings
from sew import settle_waist


VEIL_DROP = 0.525
LINKS = 5


def veil_half(side: str, sign: float) -> tuple[bpy.types.Object, tailor.Bones]:
    # The chapel veil divides into independently moving pennants below the comb.
    u = np.linspace(0, 1, 23)
    v = np.linspace(0, 1, 31)[:, None]
    turn = np.pi / 2 - sign * u * 1.03
    comb = gear.helmet_point(turn, np.full_like(turn, 0.53), -0.005)
    spread = rig.smoothstep(0, 0.41, v)
    pleats = np.cos(6 * np.pi * u) * (0.004 + 0.012 * v)
    rows = np.empty((len(v), len(u), 3))
    rows[..., 0] = comb[:, 0] + sign * (0.019 * spread * u + 0.046 * v ** 1.6)
    rows[..., 1] = comb[:, 1] + (0.062 + 0.056 * u) * spread + pleats + 0.024 * v
    rows[..., 2] = comb[:, 2] - VEIL_DROP * v + 0.081 * v ** 4 * np.abs(2 * u - 1)
    veil = parts.grid('veil' + side, 'cape', rows, flip=sign < 0)
    names = [f'flapHead_veil{side}_{i + 1}' for i in range(LINKS)]
    along = np.clip(v * LINKS - 0.5, 0, LINKS - 1)
    anchor = rig.smoothstep(0.13, 0.0, v)
    weights = np.clip(1 - np.abs(along - np.arange(LINKS)), 0, 1)
    rig.assign(veil, ['head', *names], np.repeat(np.hstack([anchor, weights * (1 - anchor)]), len(u), axis=0))
    tailor.mark_loose(veil, np.repeat(rig.smoothstep(0, 0.9, v), len(u)))
    return veil, chain_bones(names, 'head', rows[:, len(u) // 2])


def suit_edge(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    window = np.hypot(x / 0.036, (z - 1.146) / 0.062) - 1
    back = rig.smoothstep(0, 0.054, y)
    return np.minimum(sweetheart(co) + 0.010 - back * 0.106, np.maximum(0.04 * window, y + 0.03))


def build() -> Clothes:
    without_jacket_and_shorts()
    suit = tailor.fitted('foil', 'suit', tailor.TORSO, [tailor.above(0.966)], 0.0052, opening=suit_edge, frames=0)
    settle_waist(suit)
    edges = [tailor.tape('hem', 'collar', loop, tailor.UP, 0.006, 0.0024, 106)
             for loop in tailor.loops(suit) if np.ptp(loop[:, 0]) > 0.16]
    tab = tailor.aim(tailor.boss('clasp', 0.014, 0.006, 0.003, 0.5), *tailor.front_of(suit, 0, 1.211))
    trim = sewn_to(suit, [*edges, tab])
    left, left_bones = veil_half('L', 1)
    right, right_bones = veil_half('R', -1)
    gloves, cuffs = long_gloves()
    socks = stockings('rib')
    limbs = [gloves, *sewn_to(gloves, cuffs), *handwear(guards=False), *socks, *suspender(socks[0], 0.005)]
    band = helmet_band(0.68, 0.049, 'lining')
    return Clothes([suit, *trim, *straps(), band, left, right, *covered_briefs('trousers')],
                   limbs, {**left_bones, **right_bones}, swinging=[left, right], braids=bob(-0.009))
