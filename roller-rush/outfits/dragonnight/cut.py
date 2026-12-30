import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
import trims
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.dragon.cut import HIP, STOCKING_TOP, Halter, bangle, panel
from outfits.shared.chains import chain_bones, chain_weights
from outfits.shared.uniform import remove_skin_under_shorts
from sew import join_thighs

BUN_RADIUS = 0.038
TASSEL_LENGTH = 0.154


def dress() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    # Keep the mandarin collar closed. The large back opening tapers to meet its band.
    halter = Halter()

    def opening(co: np.ndarray) -> np.ndarray:
        x, y, z = co.T
        depth = np.clip((1.286 - z) / (1.286 - 1.004), 0, 1)
        width = 0.101 * np.sin(np.pi * depth ** 1.1) ** 0.72
        back = np.maximum.reduce([np.abs(x) - width, 0.014 - y, z - 1.286, 1.004 - z])
        return np.minimum(halter(co), back)

    cloth = tailor.fitted('qipao', 'coat', (*tailor.TORSO, rig.THIGH), [tailor.above(HIP)], 0.0052,
                          opening=opening, hips=0.007, slack=0.012, bending=7.0, frames=20)
    collar = trims.stand_collar(tailor.neckline(cloth), 'collar', [(a * 0.90, b * 0.90) for a, b in trims.COLLAR])
    edges = []
    for loop in tailor.loops(cloth):
        x, y, z = loop.mean(0)
        if z > 1.29 and abs(x) < 0.03:
            continue
        axis = tailor.UP if z < 1 else np.array([np.sign(x) * 0.93, 0, 0.36]) if abs(x) > 0.03 else np.array([0, np.sign(y), 0.0])
        edges.append(tailor.tape('edge', 'collar', loop, axis, 0.0072, 0.0028, 96))
    return cloth, [collar, *edges]


def closures(cloth: bpy.types.Object) -> list[bpy.types.Object]:
    """Three paired cord loops with a domed clasp following the diagonal of the collar."""
    pieces = []
    a = np.linspace(0, 2 * np.pi, 23)
    for x, z in ((0.021, 1.203), (0.043, 1.173), (0.063, 1.143)):
        point, normal = tailor.front_of(cloth, x, z)
        along = np.cross(normal, tailor.UP)
        along /= np.linalg.norm(along)
        rise = np.cross(along, normal)
        centre = point + normal * 0.003
        for sign in (-1, 1):
            loop = centre + np.outer(sign * 0.009 * (1 + np.cos(a)), along) + np.outer(np.sin(a) * 0.004, rise)
            pieces.append(parts.tube('frogLoop', 'clasp', loop, 0.0018, 0.0017, normal, 7))
        pieces.append(tailor.aim(tailor.boss('frog', 0.006, 0.006, 0.004, steps=18), centre, normal))
    return sewn_to(cloth, pieces, 2)


def bun(sign: float) -> bpy.types.Object:
    centre = gear.helmet_point(np.array(0.95 if sign > 0 else np.pi - 0.95), np.array(0.56))
    turn = np.linspace(0, np.pi, 17)
    return parts.rigid(gear.revolve('bun', 'mask', [(BUN_RADIUS * np.sin(a), -BUN_RADIUS * 0.90 * np.cos(a)) for a in turn], tuple(centre), 'Z', 28), 'head')


def tassel(sign: float) -> tuple[list[bpy.types.Object], tailor.Bones]:
    """A black silk cord ending in a jade-and-gold drop, hanging from a bun."""
    side = 'L' if sign > 0 else 'R'
    root = gear.helmet_point(0.95 if sign > 0 else np.pi - 0.95, 0.56) + [0, 0.009, -BUN_RADIUS * 0.8]
    way = np.array([0.15 * sign, 0.30, -1.0])
    path = root + np.outer(np.linspace(0, TASSEL_LENGTH, 19), way / np.linalg.norm(way))
    cord = parts.tube('cord', 'ribbon', path, 0.0025, 0.0025, np.array([1.0, 0, 0]), 8)
    drop = gear.revolve('drop', 'clasp', [(0.0095 * np.sin(a), -0.015 * np.cos(a)) for a in np.linspace(0, np.pi, 13)], tuple(path[-1]), 'Z', 16)
    names = [f'ribbonHead_tassel{side}_{i + 1}' for i in range(3)]
    for piece in (cord, drop):
        chain_weights(piece, path, names)
    return [cord, drop], chain_bones(names, 'head', path)


def build() -> Clothes:
    without_jacket_and_shorts()
    cloth, edges = dress()
    sewn_to(cloth, edges)
    frogs = closures(cloth)
    front, front_bones = panel(cloth, 'front', -1.0, 0.082, 0.090, 0.660)
    behind, behind_bones = panel(cloth, 'behind', 1.0, 0.088, 0.104, 0.600)
    join_thighs(bpy.data.objects['body'])
    shorts = tailor.fitted('shorts', 'trousers', (rig.BELLY, rig.THIGH), [tailor.below(0.960), tailor.above(0.790)], 0.0026, frames=0)
    stockings = tailor.fitted('stockings', 'tights', tailor.LEGS, [tailor.below(STOCKING_TOP), tailor.above(tailor.BOOT_TOP - 0.045)], 0.0022, frames=0)
    cuffs = sewn_to(stockings, [tailor.tape('stockingBand', 'collar', loop, tailor.UP, 0.015, 0.0028) for loop in tailor.loops(stockings) if loop[:, 2].mean() > 0.5])
    left_tassel, left_bones = tassel(1.0)
    right_tassel, right_bones = tassel(-1.0)
    band = bangle('armL', 'armTwistL', 0.60, 0.016, 0.0036, {'armL': 0.5, 'armTwistL': 0.5})
    swinging = [*front, *behind, *left_tassel, *right_tassel]
    remove_skin_under_shorts(0.960, 0.790)
    return Clothes([cloth, *edges, *frogs, *swinging, shorts, bun(1.0), bun(-1.0)],
                   [stockings, *cuffs, band], {**front_bones, **behind_bones, **left_bones, **right_bones}, swinging=swinging)
