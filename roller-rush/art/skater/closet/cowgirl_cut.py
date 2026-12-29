import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
from closet.magic_cut import star
from closet.uniform import bind_edges, curled_brim, remove_skin_under_shorts, tight_shorts
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts

SHIRT_HEM = 1.092
SHORTS_TOP, SHORTS_HEM = 0.985, 0.800
CHAPS_TOP = 0.735
FRINGES = 26


def shirt_opening(co: np.ndarray) -> np.ndarray:
    neck = np.where(co[:, 1] < -0.03, np.abs(co[:, 0]) - np.clip(0.60 * (co[:, 2] - 1.150), -0.05, 0.054), 1.0)
    return np.minimum(neck, tailor.short_sleeves(co, 0.36))


def shirt() -> list[bpy.types.Object]:
    """Knotted below the bust."""
    top = tailor.fitted('shirt', 'suit', (*tailor.TORSO, rig.UPPER_ARM), [tailor.above(SHIRT_HEM)], 0.0056, opening=shirt_opening, reshape=tailor.wide_sleeves, hips=0.009, slack=0.006, bending=8.0, frames=16)
    point, out = tailor.front_of(top, 0.0, SHIRT_HEM + 0.016)
    knot = [tailor.torus('knot', 'suit', point + out * 0.010, np.array([1.0, 0, 0]), 0.0085, 0.0085, 0.010, 20, 12)]
    for sign in (1.0, -1.0):
        share = np.linspace(0, 1, 12)
        path = point + out * 0.012 + np.stack([sign * 0.052 * share, -0.010 * share, -0.012 - 0.058 * share ** 1.2], 1)
        half = 0.006 + 0.017 * np.sin(np.pi * (0.10 + 0.72 * share))
        knot.append(parts.grid('tie', 'suit', np.array([path + np.outer(u * half, [0.55, 0, 0.83 * sign]) for u in np.linspace(-1, 1, 5)])))
    return [top, *bind_edges(top, 0.010), *sewn_to(top, knot, 0)]


def chaps() -> list[bpy.types.Object]:
    """Leather over the front and the outside of the left leg, open behind, with a fringe down the side."""
    leather = tailor.fitted('chaps', 'trousers', tailor.LEGS, [tailor.below(CHAPS_TOP), tailor.above(tailor.BOOT_TOP - 0.005)], 0.0100,
                            opening=lambda co: 0.030 + 0.55 * (np.abs(co[:, 0]) - 0.076) - 0.85 * (co[:, 1] + 0.012), frames=0)
    parts.label(leather, 'coat')
    tree = parts.surface_tree(leather)
    strips = []
    for i, z in enumerate(np.linspace(CHAPS_TOP - 0.02, tailor.BOOT_TOP + 0.05, FRINGES)):
        hit, normal, _, _ = tree.ray_cast(Vector((0.35, -0.010, z)), Vector((-1, 0, 0)))
        if hit is None:
            continue
        root, out = np.array(hit), np.array(normal)
        length = 0.050 + 0.008 * np.sin(i * 2.3)
        path = np.array([root + out * (0.002 + 0.020 * np.sin(v * 1.5)) + [0, 0.012 * v, -length * v ** 1.2] for v in np.linspace(0, 1, 7)])
        strips.append(parts.tube('strip', 'coat', path, 0.0050, 0.0010, np.array([1.0, 0, 0]), 6))
    garter = tailor.wrap('garter', 'belt', bpy.data.objects['body'], np.array([0.078, -0.018, CHAPS_TOP - 0.010]), tailor.UP, [(0.002, -0.011), (0.0125, -0.010), (0.0140, 0), (0.0125, 0.010), (0.002, 0.011)], 56, 0.085, 0.13)
    return [leather, *sewn_to(leather, [parts.join('fringe', strips)], 0), *sewn_to(bpy.data.objects['body'], [garter], 2)]


def hat() -> list[bpy.types.Object]:
    """A crown with a crease along the top, over the helmet."""
    turn = np.linspace(0, 2 * np.pi, 72, endpoint=False)
    rows = [np.array([gear.helmet_point(np.array(a), np.array(t), -0.005) for a in turn]) for t in (0.92, 0.80, 0.68)]
    foot = rows[-1]
    middle = foot.mean(0)
    for size, rise in ((0.99, 0.030), (0.97, 0.062), (0.90, 0.084), (0.76, 0.092), (0.50, 0.084), (0.22, 0.074)):
        ring = middle + (foot - middle) * [size, size, 0]
        # Pinched in front, and hollow along the middle line.
        dent = np.exp(-((ring[:, 0]) / 0.030) ** 2) * (0.026 if size < 0.95 else 0.0)
        ring[:, 2] = middle[2] + rise + 0.010 * np.sin(turn) - dent
        rows.append(ring)
    crown = parts.grid('hat', 'coat', np.array(rows), wrap=True, close_ends=True)
    band = parts.grid('hatBand', 'belt', np.array([middle + (rows[1] - middle) * [s, s, 1] + [0, 0, z] for s, z in ((0.99, -0.006), (1.03, -0.005), (1.03, 0.012), (0.98, 0.013))]), wrap=True)
    return [parts.rigid(obj, 'head') for obj in (crown, band)] + [curled_brim(0.084, 0.046)]


def spur() -> list[bpy.types.Object]:
    """A star on a short arm behind the heel of the left boot."""
    heel = np.array([0.056, 0.036, 0.108])
    arm = parts.tube('spurArm', 'clasp', np.array([heel + [0, 0.036 * v, 0.006 * v] for v in np.linspace(0, 1, 6)]), 0.0040, 0.0040, np.array([0, 0, 1.0]), 8)
    wheel = star(0.0190, 0.0030)
    # The star stands upright and points back.
    rig.place(wheel.data, rig.positions(wheel.data) @ np.array([[0, 1.0, 0], [0, 0, 1.0], [1.0, 0, 0]]) + heel + [0, 0.042, 0.007])
    return [parts.rigid(obj, 'footL') for obj in (arm, wheel)]


def build() -> Clothes:
    without_jacket_and_shorts()
    top = shirt()
    shorts = tight_shorts(SHORTS_TOP, SHORTS_HEM)
    belt = tailor.belt(bpy.data.objects['body'], width=0.036, ease=0.0060)
    buckle = tailor.aim(tailor.boss('buckle', 0.030, 0.021, 0.007), *tailor.front_of(belt, 0.0, tailor.WAIST))
    sewn_to(bpy.data.objects['body'], [belt, buckle], 3)
    left = [*chaps(), *spur(), *handwear(guards=False)]
    remove_skin_under_shorts(SHORTS_TOP, SHORTS_HEM)
    return Clothes([*top, *shorts, belt, buckle, *hat()], left)
