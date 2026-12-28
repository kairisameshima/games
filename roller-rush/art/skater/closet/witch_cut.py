import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
from closet import devil_cut, tide_cut
from closet.uniform import covered_briefs, smooth_skirt, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist

SKIRT_HEM, SKIRT_FLARE = 0.752, 0.38
# The middle line of the hat, from inside the brim to its bent tip, and how wide it starts.
HAT_LINE = [(0, -0.026, 1.578), (0, -0.024, 1.660), (0, -0.004, 1.745), (0.012, 0.044, 1.815), (0.040, 0.104, 1.838), (0.066, 0.146, 1.812)]
HAT_WIDTH = 0.128


def dress_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('dressTop', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [tailor.above(0.962)], 0.0054, opening=devil_cut.sweetheart, hips=0.010, slack=0.004, bending=11.0, frames=16)
    return top, [tailor.tape('edge', 'collar', loop, np.array([0, -0.2, 0.98]), 0.010, 0.0034, 96) for loop in tailor.loops(top) if loop[:, 2].mean() > 1.05]


def pointed_hat() -> list[bpy.types.Object]:
    """A tall cone over the helmet that bends back near the top, with a wide brim and a buckled band."""
    path = parts.spline(HAT_LINE, 34)
    share = np.linspace(0, 1, len(path))
    tangent = np.gradient(path, axis=0)
    tangent /= np.linalg.norm(tangent, axis=1, keepdims=True)
    turn = np.linspace(0, 2 * np.pi, 64, endpoint=False)
    rows = []
    for point, along, v in zip(path, tangent, share):
        ahead = np.cross(along, [1.0, 0, 0])
        ahead /= np.linalg.norm(ahead)
        side = np.cross(ahead, along)
        # Soft felt sags into a few creases where it bends.
        radius = HAT_WIDTH * (1 - v) ** 0.92 + 0.003 + 0.004 * np.sin(v * 34) * np.sin(np.pi * v)
        rows.append(point + np.outer(np.cos(turn) * radius, side) + np.outer(np.sin(turn) * radius * 1.12, ahead))
    # The brim dips toward her nape, so the foot of the cone follows the helmet down to it.
    foot = [np.array([gear.helmet_point(np.array(a), np.array(t), -0.004) for a in turn]) for t in (0.92, 0.84, 0.76)]
    cone = parts.grid('hat', 'coat', np.array([*foot, *rows[1:]]), wrap=True, close_ends=True)
    brim = tide_cut.brim()
    parts.label(brim, 'coat')
    band = [row + (row - row.mean(0)) * out for row, out in ((rows[1], -0.02), (rows[1], 0.045), (rows[3], 0.045), (rows[3], -0.02))]
    ribbon = parts.grid('hatBand', 'ribbon', np.array(band), wrap=True)
    front = min(band[1] * 0.5 + band[2] * 0.5, key=lambda point: point[1])
    buckle = tailor.aim(tailor.boss('hatBuckle', 0.017, 0.015, 0.005, 0.5), front, np.array([0, -0.93, 0.36]))
    return [parts.rigid(obj, 'head') for obj in (cone, brim, ribbon, buckle)]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = dress_top()
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE)
    sash = tailor.belt(top, width=0.050, ease=0.0035)
    buckle = tailor.aim(tailor.boss('buckle', 0.025, 0.023, 0.007, 0.5), *tailor.front_of(sash, 0.0, tailor.WAIST))
    for obj in (sash, buckle):
        sewn_to(top, [obj], 3)
        settle_waist(obj)
    settle_waist(top)
    sewn_to(top, edges)
    gloves, bands = devil_cut.long_gloves()
    sewn_to(gloves, bands)
    band, pendant = tailor.choker()
    parts.label(band, 'ribbon')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    return Clothes([top, *edges, skirt, sash, buckle, *covered_briefs('trousers'), *necklace, *pointed_hat()],
                   [*stockings('collar'), gloves, *bands, *handwear(guards=False)], bones, swinging=[skirt])
