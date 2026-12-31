"""Jackpot: a croupier's waistcoat and bow tie over a dress shirt, tucked into pin-striped tuxedo
trousers. The vest's back carries the four card suits in gold thread."""
import bpy
import numpy as np

import garments as tailor
import parts
import rig
import trims
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bob import bob
from outfits.shared.bodice import helmet_band
from outfits.shared.bow import puffed
from outfits.shared.jackpot import bow_tie
from outfits.shared.uniform import remove_skin_under_sleeves
from sew import settle_waist, stiffen

SHIRT_HEM = tailor.WAIST - 0.015
VEST_HEM = tailor.WAIST - 0.022
VEST_POINT = 1.145
TROUSER_TOP = tailor.WAIST + 0.018


def shirt_and_collar() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """A long-sleeved dress shirt, tucked in, with a stand collar and turned-back cuffs."""
    shirt = tailor.fitted('shirt', 'suit', (*tailor.TORSO, *tailor.ARMS), [tailor.above(SHIRT_HEM)], 0.0046,
                          opening=lambda co: tailor.sleeve_end(co, 0.97), hips=0.009, legs=0.0, slack=0.012, bending=9.0, frames=16)
    collar = trims.stand_collar(tailor.neckline(shirt), 'collar', trims.COLLAR)
    cuffs = [tailor.tape('cuff', 'collar', loop, tailor.arm_axis(loop), 0.022, 0.0036) for loop in tailor.loops(shirt) if abs(loop[:, 0].mean()) > 0.15]
    return shirt, sewn_to(shirt, [collar, *cuffs], 3)


def vest_opening(co: np.ndarray) -> np.ndarray:
    """Open in a deep V to the sternum, sleeveless, cropped at the hip."""
    x, y, z = co.T
    v = np.where(y < -0.024, np.abs(x) - 0.35 * (z - VEST_POINT), 1.0)
    notch = np.clip(0.045 - np.abs(x), 0, 0.045) * (y < -0.024)
    return np.minimum(np.minimum(v, tailor.armhole(co, 0.139, 0.094)), z - VEST_HEM - notch)


def vest_and_trim() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    vest = tailor.fitted('dealerVest', 'coat', tailor.TORSO, [], 0.014, opening=vest_opening, hips=0.017, slack=0.007, bending=10.0, frames=8)
    edges = []
    for loop in tailor.loops(vest):
        mid = loop.mean(0)
        if abs(mid[0]) > 0.085:
            axis = np.array([np.sign(mid[0]) * 0.9, 0, 0.3])
        elif mid[2] < VEST_HEM + 0.02:
            axis = tailor.UP
        else:
            axis = np.array([0, -0.3, 0.95])
        edges.append(tailor.tape('vestEdge', 'collar', loop, axis, 0.007, 0.0028))
    return vest, sewn_to(vest, edges, 3)


def buttons_and_pocket(vest: bpy.types.Object) -> list[bpy.types.Object]:
    """Four gold buttons down the front, a welt pocket low on the left, and its watch chain."""
    buttons = []
    for z in (1.130, 1.109, 1.088, 1.067):
        point, normal = tailor.front_of(vest, 0.0, z)
        buttons.append(tailor.aim(tailor.boss('button', 0.0075, 0.0075, 0.0035, steps=16), point + normal * 0.0035, normal))
    point, normal = tailor.front_of(vest, -0.055, 1.065)
    along = tailor.UP
    across = np.cross(normal, along)
    across /= np.linalg.norm(across)
    pocket = puffed('pocketWelt', 'coat', point + normal * 0.0015, along, across, 0.014, 0.034, 0.0028, lambda t: 1 - 0.08 * t)
    chain_a, _ = tailor.front_of(vest, -0.058, 1.063)
    chain_b, _ = tailor.front_of(vest, -0.015, 1.108)
    path = parts.spline([chain_a, chain_a + [0, -0.012, 0.010], chain_b + [0, -0.010, 0], chain_b], 14)
    chain = parts.tube('pocketChain', 'clasp', path, 0.0013, 0.0013, np.array([0.0, -1.0, 0.0]), 8)
    pieces = [*buttons, pocket, chain]
    for obj in buttons:
        parts.label(obj, 'clasp')
        stiffen(obj)
    return sewn_to(vest, pieces, 1)


def trousers_and_cuffs() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    trousers = tailor.fitted('trousers', 'trousers', (rig.BELLY, *tailor.LEGS), [tailor.below(TROUSER_TOP), tailor.above(tailor.BOOT_TOP)], 0.0058,
                             hips=0.007, legs=0.007, slack=0.012, bending=8.0, frames=20)
    edges = [tailor.tape('waistband' if loop[:, 2].mean() > 0.9 else 'cuff', 'trousers', loop, tailor.UP, 0.016 if loop[:, 2].mean() > 0.9 else 0.009, 0.0030)
             for loop in tailor.loops(trousers)]
    return trousers, sewn_to(trousers, edges)


def build() -> Clothes:
    without_jacket_and_shorts()
    shirt, shirt_trim = shirt_and_collar()
    vest, vest_trim = vest_and_trim()
    settle_waist(vest)
    hardware = buttons_and_pocket(vest)
    bow = bow_tie(vest)
    trousers, trouser_trim = trousers_and_cuffs()
    band = helmet_band(0.62, 0.022, 'belt')
    clothes = Clothes(
        [shirt, *shirt_trim, vest, *vest_trim, *hardware, *bow, trousers, *trouser_trim, band],
        [*legwear(trousers, socks=False), *handwear(guards=False)],
        sealed=(rig.BELLY, rig.THIGH, rig.UPPER_ARM), braids=bob(-0.004),
    )
    remove_skin_under_sleeves()
    return clothes
