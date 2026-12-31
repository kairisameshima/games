"""Asymmetric vinyl, twin back chevrons and a single mesh sleeve."""
import bpy
import numpy as np

import garments as tailor
import parts
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bob import bob
from outfits.shared.rave import shades
from outfits.shared.suits import strap
from outfits.shared.uniform import remove_skin_under_cutoffs, tight_shorts
from sew import settle_waist

TOP_HEM = 1.079
SHORTS_TOP, SHORTS_HEM = 1.012, 0.793
FISHNET_LEG_TOP = SHORTS_HEM + 0.012


def top_opening(co: np.ndarray) -> np.ndarray:
    """Wrap under one arm and rise to the opposite shoulder, with a low cut across the back."""
    x, y, z = co.T
    front = 1.285 + 0.61 * x - z
    back = 1.117 - z
    neckline = np.where(y > -0.018, np.maximum(back, 0.83 * x + 1.281 - z - 2.5 * (y + 0.018)), front)
    hem = TOP_HEM + 0.030 * np.clip(-x / 0.105, -1, 1)
    return np.minimum.reduce([neckline, z - hem, tailor.armhole(co, 0.146, 0.107)])


def top_and_trim() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('cropTop', 'coat', tailor.TORSO, [], 0.0050, opening=top_opening, hips=0.010, slack=0.005, bending=10.0, frames=14)
    edges = []
    for loop in tailor.loops(top):
        mid = loop.mean(0)
        if mid[2] < TOP_HEM + 0.02:
            axis = tailor.UP
        elif abs(mid[0]) > 0.07:
            axis = np.array([np.sign(mid[0]) * 0.9, 0, 0.3])
        else:
            axis = np.array([0, -0.3, 0.95])
        edges.append(tailor.tape('topEdge', 'collar', loop, axis, 0.005, 0.0022))
    return top, sewn_to(top, edges, 3)


def belt_and_ring(body: bpy.types.Object) -> list[bpy.types.Object]:
    belt = tailor.belt(body, width=0.035, ease=0.009)
    sewn_to(body, [belt], 3)
    settle_waist(belt)
    point, normal = tailor.front_of(belt, 0.049, tailor.WAIST)
    ring = tailor.torus('oRing', 'clasp', point + normal * 0.006, normal, 0.027, 0.0042, 0.0024, 32, 12)
    straps = []
    tree = parts.surface_tree(body)
    for sign in (-1, 1):
        straps.append(strap(tree, [(0.05, -0.11, 1.013), (sign * 0.072, -0.107, 1.040), (sign * 0.098, -0.064, 1.099)], 0.008))
    return [belt, *sewn_to(belt, [ring], 0), *sewn_to(body, straps, 2)]


def back_chevron(top: bpy.types.Object) -> list[bpy.types.Object]:
    body = bpy.data.objects['body']
    tree = parts.surface_tree(top, body)
    lines = []
    for base in (1.134, 1.217):
        for sign in (-1, 1):
            lines.append(strap(tree, [(0.0, 0.098, base), (sign * 0.070, 0.073, base + 0.046),
                                       (sign * 0.105, 0.014, base + 0.064), (sign * 0.103, -0.086, 1.17)], 0.013))
    return sewn_to(body, lines, 2)


def thigh_band(fishnet: bpy.types.Object) -> bpy.types.Object:
    """Follow the top of the stocking, so the band moves with this thigh only."""
    ring = max(tailor.loops(fishnet), key=lambda row: row[:, 2].mean()).copy()
    ring[:, 2] -= 0.079
    ring[:, :2] += 0.042 * (ring[:, :2] - ring[:, :2].mean(0))
    band = tailor.tape('thighBand', 'belt', ring, tailor.UP, 0.044, 0.005)
    return sewn_to(fishnet, [band], 2)[0]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, top_trim = top_and_trim()
    settle_waist(top)
    hardware = belt_and_ring(bpy.data.objects['body'])
    chevron = back_chevron(top)
    shorts = tight_shorts(SHORTS_TOP, SHORTS_HEM)
    band, pendant = tailor.choker()
    bpy.data.objects.remove(pendant)
    collar = parts.rigid(band, 'neck')
    goggles = [parts.rigid(obj, 'head') for obj in shades()]
    sleeve = tailor.fitted('fishnetSleeve', 'tights', tailor.ARMS, [], 0.0020, opening=lambda co: tailor.sleeve_end(co, 0.97), frames=0)
    fishnet_legs = tailor.fitted('fishnetLegs', 'tights', tailor.LEGS, [tailor.below(FISHNET_LEG_TOP), tailor.above(tailor.BOOT_TOP - 0.03)], 0.0018, frames=0)
    clothes = Clothes(
        [top, *top_trim, *hardware, *chevron, *shorts, sleeve, collar, *goggles],
        [fishnet_legs, thigh_band(fishnet_legs), *legwear(fishnet_legs, socks=False), *handwear(guards=False)],
        braids=bob(0.005),
    )
    remove_skin_under_cutoffs(SHORTS_TOP, SHORTS_HEM)
    return clothes
