import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist

# The halter's hem sits just under the belt, hidden by it rather than baring the midriff.
CROP_Z = tailor.WAIST - 0.010
PANTS_TOP = tailor.WAIST - 0.006
# A long window over the outseam of the left leg, bridged by two fine chains.
WINDOW_TOP, WINDOW_BOTTOM = 0.878, 0.616


def deep_v(co: np.ndarray) -> np.ndarray:
    """A plunging V framed by the points of the collar."""
    x, y, z = co.T
    return np.maximum(y + 0.025, np.abs(x) - np.minimum((z - 1.140) * 0.42, 0.056))


def halter_opening(co: np.ndarray) -> np.ndarray:
    return np.minimum(deep_v(co), tailor.armhole(co, 0.122, 0.102))


def leg_window(co: np.ndarray) -> np.ndarray:
    """Negative inside the long window over the left outseam; positive everywhere else."""
    x, y, z = co.T
    height = (z - WINDOW_BOTTOM) / (WINDOW_TOP - WINDOW_BOTTOM)
    half = 0.039 * np.sin(np.pi * np.clip(height, 0, 1)) ** 0.55
    return np.maximum.reduce([0.105 - x, np.abs(y + 0.013) - half, z - WINDOW_TOP, WINDOW_BOTTOM - z])


def window_bridge(pants: bpy.types.Object) -> list[bpy.types.Object]:
    """Fit two linked arcs on the intact outer thigh before cutting the slit."""
    tree = parts.surface_tree(pants)
    links = []
    for z in (WINDOW_BOTTOM + 0.070, WINDOW_TOP - 0.057):
        path, normal = [], []
        for t in np.linspace(-1, 1, 13):
            hit, out, _, _ = tree.ray_cast((0.23, 0.042 * t - 0.013, z - 0.016 * (1 - t * t)), (-1.0, 0.0, 0.0))
            path.append(np.array(hit) + np.array(out) * 0.003)
            normal.append(np.array(out))
        ahead = np.gradient(path, axis=0)
        ahead /= np.linalg.norm(ahead, axis=1, keepdims=True)
        for i, (point, along, out) in enumerate(zip(path, ahead, normal)):
            links.append(tailor.chain_link(point, along, out if i % 2 else np.cross(along, out)))
    return sewn_to(pants, [parts.join('slitChains', links)], 1)


def build() -> Clothes:
    """Glitterball After Dark: a draped halter and a long chain-bridged window in the flare, in place of the bell-bottomed jumpsuit."""
    without_jacket_and_shorts()

    top = tailor.fitted('halter', 'suit', tailor.TORSO, [tailor.above(CROP_Z)], 0.0058,
                         opening=halter_opening, hips=0.010, slack=0.006, bending=10.0, frames=16)
    lapel = tailor.lapel(top)
    sewn_to(top, [lapel], 4)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        if middle[2] < CROP_Z + 0.015:
            axis = tailor.UP
        elif abs(middle[0]) < 0.05:
            axis = np.array([0.0, -0.2, 0.98])
        else:
            axis = np.array([np.sign(middle[0]) * 0.9, 0.0, 0.4])
        edges.append(tailor.tape('edge', 'collar', loop, axis, 0.008, 0.0032, 96))
    edges = sewn_to(top, edges)

    pants = tailor.fitted('flares', 'suit', (rig.BELLY, *tailor.LEGS), [tailor.below(PANTS_TOP)], 0.0062,
                          reshape=tailor.bell_bottoms, hips=0.012, legs=0.009, hem=0.30, slack=0.02, bending=8.0, frames=20)
    boots = tailor.under_flares(gear.skate(), 0.100)
    tailor.drape_over_boots(pants, boots)
    bridge = window_bridge(pants)
    tailor.trim(pants, leg_window)

    sash = tailor.belt(top, width=0.044, ease=0.004)
    buckle = tailor.aim(tailor.boss('buckle', 0.030, 0.027, 0.0085), *tailor.front_of(sash, 0.0, tailor.WAIST))
    for obj in (sash, buckle):
        sewn_to(pants, [obj], 3)
        settle_waist(obj)
    hip = tailor.hip_chain(sash, pants)
    sewn_to(pants, [hip], 0)

    necklace = [parts.rigid(obj, 'neck') for obj in tailor.choker()]

    return Clothes(
        [top, *edges, pants, *bridge, sash, buckle, hip, *necklace],
        [lapel, *handwear(guards=False)],
        boots=boots,
        sealed=(rig.BELLY,),
        swinging=[hip],
    )
