import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
from closet.uniform import bind_edges, remove_skin_under_shorts, stockings, tight_shorts
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts

HALTER_HEM = 1.088
SHORTS_TOP, SHORTS_HEM = 1.018, 0.782
# From the crown of the helmet (0) to its rim (1).
CAP_FOOT = 0.46


def halter_opening(co: np.ndarray) -> np.ndarray:
    neck = np.where(co[:, 1] < -0.03, np.abs(co[:, 0]) - np.clip(0.55 * (co[:, 2] - 1.180), -0.05, 0.046), 1.0)
    return np.minimum(neck, tailor.armhole(co, 0.104, 0.080))


def buttons(shorts: bpy.types.Object) -> list[bpy.types.Object]:
    """Two rows of gold buttons on the front flap, as on the trousers of the navy."""
    rows = [tailor.aim(tailor.boss('button', 0.0066, 0.0066, 0.0036, steps=20), *tailor.front_of(shorts, sign * (0.050 - 0.006 * k), 0.975 - 0.026 * k)) for sign in (1.0, -1.0) for k in range(3)]
    return sewn_to(shorts, rows, 0)


def white_hat() -> bpy.types.Object:
    """The round white cap of a navy rating: a soft crown inside an upright, stitched rim."""
    way = np.linspace(0, 2 * np.pi, 72, endpoint=False)
    foot = gear.helmet_point(way, np.full(len(way), CAP_FOOT))
    middle = foot.mean(0)
    outward = (foot - middle) * [1, 1, 0]
    outward /= np.linalg.norm(outward, axis=1, keepdims=True)
    rows = [foot + outward * 0.012 * v + np.outer(np.full(72, 0.046 * v - 0.004), tailor.UP) for v in np.linspace(0, 1, 7)]
    brim = rows[-1]
    rows += [brim - outward * 0.005 + [0, 0, 0.002], brim - outward * 0.010 - [0, 0, 0.004], brim - outward * 0.014 - [0, 0, 0.020]]
    rows += [middle + (rows[-1] - middle) * [s, s, 0] + [0, 0, 0.034 + z] for s, z in ((0.92, 0.012), (0.70, 0.022), (0.36, 0.027), (0.04, 0.028))]
    # Worn a little on one side.
    tilt = np.radians(9)
    turn = np.array([[np.cos(tilt), 0, np.sin(tilt)], [0, 1, 0], [-np.sin(tilt), 0, np.cos(tilt)]])
    return parts.rigid(parts.grid('whiteHat', 'frill', (np.array(rows) - middle) @ turn.T + middle, wrap=True, close_ends=True), 'head')


def neckerchief() -> list[bpy.types.Object]:
    band, pendant = tailor.choker()
    knot_at = rig.positions(pendant.data).mean(0)
    bpy.data.objects.remove(pendant)
    parts.label(band, 'ribbon')
    knot = tailor.torus('scarfKnot', 'ribbon', knot_at + [0, -0.004, 0.006], np.array([1.0, 0, 0]), 0.0070, 0.0070, 0.008, 18, 10)
    ends = []
    for sign in (1.0, -1.0):
        share = np.linspace(0, 1, 10)
        path = knot_at + np.stack([sign * (0.004 + 0.026 * share), -0.006 - 0.006 * share, 0.004 - 0.046 * share], 1)
        half = 0.004 + 0.011 * np.sin(np.pi * (0.10 + 0.70 * share))
        ends.append(parts.grid('scarfEnd', 'ribbon', np.array([path + np.outer(u * half, [0.86, 0, 0.5 * sign]) for u in np.linspace(-1, 1, 5)])))
    return [parts.rigid(obj, 'neck') for obj in (band, knot, *ends)]


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('halter', 'suit', tailor.TORSO, [tailor.above(HALTER_HEM)], 0.0046, opening=halter_opening, hips=0.007, slack=0.004, bending=12.0, frames=14)
    shorts = tight_shorts(SHORTS_TOP, SHORTS_HEM)
    clothes = Clothes([top, *bind_edges(top, 0.014), *shorts, *buttons(shorts[0]), *neckerchief(), white_hat()], [*stockings('collar'), *handwear(guards=False)])
    remove_skin_under_shorts(SHORTS_TOP, SHORTS_HEM)
    return clothes
