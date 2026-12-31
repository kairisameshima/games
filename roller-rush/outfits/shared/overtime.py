"""Shared cut helpers for Overtime and its After Dark pair: the pinstripe waistcoat and knotted
blouse, the necktie, the cat-eye glasses, and the little brass key both models wear."""
import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
from dressing import sewn_to
from outfits.shared.bodice import behind
from outfits.shared.bow import bow_wing, knot, puffed
from outfits.shared.uniform import press_front

# Where the waistcoat and the blouse both end, hidden under the belt.
HEM = 0.975
# Height of the top button, where the waistcoat's V stops.
TOP_BUTTON_Z = 1.141
NECK_Z = 1.300


def vest_opening(co: np.ndarray) -> np.ndarray:
    """Sleeveless, kept full over the shoulders, open in a narrow V down to the top button."""
    v = np.where(co[:, 1] < -0.026, np.abs(co[:, 0]) - 0.37 * (co[:, 2] - TOP_BUTTON_Z), 1.0)
    armhole = np.minimum(0.156 - np.abs(co[:, 0]), tailor.armhole(co, 0.136, 0.102))
    return np.minimum(v, armhole)


def necktie(top: bpy.types.Object) -> list[bpy.types.Object]:
    """A collar point either side and a knotted tie between them, pressed flat on the blouse."""
    centre = np.array([0.0, -0.013, NECK_Z - 0.018])
    tie = puffed('tie', 'ribbon', centre, -tailor.UP, np.array([1.0, 0.0, 0.0]), 0.150, 0.019, 0.0045,
                 lambda t: np.minimum(0.46 + 0.6 * t, 7.0 * (1 - t) + 0.02))
    path = centre + np.column_stack([np.zeros(8), np.linspace(-0.003, -0.008, 8), np.linspace(0.020, -0.010, 8)])
    tie_knot = parts.tube('tieKnot', 'ribbon', path, lambda t: 0.020 - 0.009 * t, 0.007, np.array([0.0, -1.0, 0.0]), 14, power=0.62)
    pieces = [tie, tie_knot]
    for sign in (-1, 1):
        pieces.append(puffed('shirtPoint', 'frill', centre + [sign * 0.021, -0.002, 0.014], np.array([sign * 0.12, 0.0, -1.0]),
                             np.array([sign, 0.0, 0.0]), 0.058, 0.017, 0.0035, lambda t: np.minimum(0.95 + t, 1.35 * (1 - t) + 0.02)))
    press_front(top, pieces)
    return pieces


def glasses() -> list[bpy.types.Object]:
    """Thin cat-eye reading glasses: a flared rim either side, a bridge, and temple arms to the ears."""
    a = np.linspace(0, 2 * np.pi, 40, endpoint=False)
    c, s = np.cos(a), np.sin(a)
    rx = 0.0225 * np.sign(c) * np.abs(c) ** 0.55
    rz = 0.0135 * np.sign(s) * np.abs(s) ** 0.60
    wing = 0.0115 * np.clip(np.cos(a - np.radians(58)), 0, 1) ** 2.2
    outline = np.stack([rx + wing, np.zeros_like(a), rz + 0.4 * wing], 1)
    profile = [(-0.0012, -0.0026), (0.0019, -0.0019), (0.0025, 0.0), (0.0019, 0.0019), (-0.0012, 0.0026)]
    centre = np.array([0.032, -0.134, 1.506])
    loop = centre + outline * [1.13, 1, 1.30]
    loop[:, 1] += 0.017 * (loop[:, 0] / 0.066)**2
    rim = parts.band('lensRimL', 'bell', loop, np.array([0.0, -1.0, 0.0]), profile)
    outer = loop[np.argmax(loop[:, 0])]
    temple_path = parts.spline([outer, [0.082, -0.092, 1.510], [0.088, -0.052, 1.501], [0.091, -0.012, 1.493]], 16)
    temple = parts.tube('templeL', 'bell', temple_path, 0.0017, 0.0013, np.array([1.0, 0.0, 0.0]), 8)
    bridge_path = parts.spline([[0.008, -0.134, 1.506], [0.0, -0.137, 1.510], [-0.008, -0.134, 1.506]], 9)
    bridge = parts.tube('bridge', 'bell', bridge_path, 0.0017, 0.0013, np.array([0.0, -1.0, 0.0]), 8)
    rim_r, temple_r = parts.mirrored(rim, 'lensRimR'), parts.mirrored(temple, 'templeR')
    return [parts.rigid(obj, 'head') for obj in (rim, rim_r, temple, temple_r, bridge)]


def key_charm(root: np.ndarray, out: np.ndarray, size: float = 1.0) -> bpy.types.Object:
    """A small old-fashioned key, its bow at `root`, hanging down and facing `out`."""
    down = np.array([0.0, 0.0, -1.0])
    bow_ring = tailor.torus('keyBow', 'clasp', root, out, 0.0085 * size, 0.0022 * size, 0.0020 * size, 20, 10)
    shaft = parts.tube('keyShaft', 'clasp', root + np.outer(np.linspace(0.009, 0.036, 6) * size, down), 0.0022 * size, 0.0015 * size, out, 10)
    tip = root + down * 0.036 * size
    teeth = [parts.tube('keyTooth', 'clasp', np.array([tip, tip + np.array([dx, 0.0, dz]) * size]), 0.0013 * size, 0.0009 * size, out, 6)
             for dx, dz in ((0.0055, -0.0035), (0.0105, 0.0020))]
    return parts.join('key', [bow_ring, shaft, *teeth])


def belt_fob(belt: bpy.types.Object) -> list[bpy.types.Object]:
    """A leather tag on the belt at her left hip, with a little brass key hanging from it."""
    root = behind(belt, 0.092, tailor.WAIST - 0.004)
    out = np.array([0.0, 1.0, 0.0])
    tag = tailor.aim(tailor.boss('fobTag', 0.015, 0.024, 0.004, 0.45), root, out)
    parts.label(tag, 'belt')
    ring = tailor.torus('fobRing', 'clasp', root + [0.0, 0.004, 0.026], out, 0.0048, 0.0014, 0.0014, 16, 8)
    key = key_charm(root + [0.0, 0.004, -0.014], out, 0.85)
    return sewn_to(belt, [tag, ring, key], 0)


def back_bow(sash: bpy.types.Object) -> list[bpy.types.Object]:
    """A small ribbon bow above the tail, with a gold key hanging below the knot."""
    hit, *_ = parts.surface_tree(sash).ray_cast(Vector((0.0, 0.5, tailor.WAIST + 0.006)), Vector((0.0, -1.0, 0.0)))
    centre = np.array(hit) + [0.0, 0.012, 0.0]
    out, side, up = np.array([0.0, 1.0, 0.0]), np.array([1.0, 0.0, 0.0]), np.array([0.0, 0.0, 1.0])
    wings = [bow_wing(f'bowWing{s}', centre, sign * side, up, out, 0.032, 0.026, 0.008) for s, sign in (('L', 1), ('R', -1))]
    knot_obj = knot('ribbon', centre + out * 0.006, out, 0.0095, 0.0065)
    key = key_charm(centre + [0.0, 0.008, -0.018], out, 0.8)
    parts.label(key, 'clasp')
    pieces = [*wings, knot_obj, key]
    for obj in pieces:
        parts.rigid(obj, 'hips')
    return pieces
