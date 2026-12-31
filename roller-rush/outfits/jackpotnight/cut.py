"""Jackpot After Dark: a backless halter under a ruby-black pleated miniskirt, with the croupier's
bow tie worn small and a house card tagged to her hip."""
import bpy
import numpy as np

import garments as tailor
import parts
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bob import bob
from outfits.shared.bodice import helmet_band
from outfits.shared.cards import playing_card
from outfits.shared.jackpot import bow_tie
from outfits.shared.jackpot_motif import CARD_TAG
from outfits.shared.suits import strap
from outfits.shared.uniform import covered_briefs
from sew import settle_waist, stiffen

HALTER_HEM = tailor.WAIST - 0.010
V_POINT = 1.153
NAPE_LOW = 1.323
SASH_WIDTH = 0.076
SKIRT_HEM, SKIRT_FLARE = 0.735, 0.33
FISHNET_TOP = 0.785


def halter_opening(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    front_v = np.where(y < -0.037, np.abs(x) - 0.32 * (z - V_POINT), 1.0)
    drop = np.clip((z - 1.065) / 0.058, 0, 1)
    back = np.maximum(0.080 - 0.100 * drop - y, z - NAPE_LOW)
    return np.minimum.reduce([front_v, back, z - HALTER_HEM, tailor.armhole(co, 0.130, 0.081)])


def halter_and_trim() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    halter = tailor.fitted('halter', 'coat', tailor.TORSO, [], 0.0055, opening=halter_opening, hips=0.010, slack=0.006, bending=10.0, frames=14)
    edges = []
    for loop in tailor.loops(halter):
        mid = loop.mean(0)
        if mid[2] > NAPE_LOW - 0.01:
            axis = tailor.UP
        elif abs(mid[0]) > 0.085:
            axis = np.array([np.sign(mid[0]) * 0.9, 0, 0.25])
        elif mid[2] < HALTER_HEM + 0.02:
            axis = tailor.UP
        else:
            axis = np.array([0, -0.3, 0.95])
        edges.append(tailor.tape('halterEdge', 'collar', loop, axis, 0.006, 0.0026))
    return halter, sewn_to(halter, edges, 3)


def back_straps(halter: bpy.types.Object) -> list[bpy.types.Object]:
    """A pair of fine chains crossing in an X from the nape to the sash."""
    tree = parts.surface_tree(halter, bpy.data.objects['body'])
    lines = []
    for left, right in ((-0.038, 0.038), (0.038, -0.038)):
        lines.append(strap(tree, [(left, 0.072, NAPE_LOW + 0.006), (0.0, 0.088, 1.182), (right * 1.65, 0.077, 1.034)], 0.0045))
    return sewn_to(bpy.data.objects['body'], lines, 2)


def card_tag(sash: bpy.types.Object) -> list[bpy.types.Object]:
    """A single house card hanging from the sash, over her right hip."""
    base, out = tailor.front_of(sash, 0.063, 0.987)
    card = playing_card('houseCard', base + 0.012 * out, np.array([0.94, 0.34, 0]), np.array([0.16, -0.52, -0.84]), out, 7.0, CARD_TAG)
    stiffen(card)
    return sewn_to(sash, [card], 0)


def build() -> Clothes:
    without_jacket_and_shorts()
    halter, halter_trim = halter_and_trim()
    settle_waist(halter)
    sash = tailor.belt(halter, width=SASH_WIDTH, ease=0.0035)
    sewn_to(halter, [sash], 3)
    settle_waist(sash)
    bow = bow_tie(halter)
    straps = back_straps(halter)
    tag = card_tag(sash)
    fishnets = tailor.fitted('fishnetTights', 'tights', tailor.LEGS, [tailor.below(FISHNET_TOP), tailor.above(tailor.BOOT_TOP - 0.03)], 0.0018, frames=0)
    skirt, bones = tailor.skirt(sash, hem=SKIRT_HEM, flare=SKIRT_FLARE)
    panties = covered_briefs('trousers')
    band = helmet_band(0.70, 0.017, 'belt')
    return Clothes(
        [halter, *halter_trim, sash, *bow, *straps, *tag, skirt, *panties, band],
        [fishnets, *legwear(fishnets, socks=False), *handwear(guards=False)],
        bones, swinging=[skirt], braids=bob(-0.004),
    )
