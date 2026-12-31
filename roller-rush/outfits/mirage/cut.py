import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.mirage import aviator_goggles, sand_scarf, sun_necklace
from outfits.shared.rave_hair import braids
from outfits.shared.pockets import holster
from outfits.shared.uniform import bind_edges, remove_skin_under_shorts, remove_skin_under_sleeves
from sew import settle_waist

HAREM_TOP = tailor.WAIST + 0.020
# Where the roomy leg draws in to a soft gathered roll, just above the boot.
ROLL_BOTTOM, ROLL_TOP = tailor.BOOT_TOP, tailor.BOOT_TOP + 0.100


def mantle_front() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """A single dropped shoulder and a fringe that sweeps diagonally across the belt."""
    def outline(co: np.ndarray) -> np.ndarray:
        x, y, z = co.T
        hem = z - (1.042 - np.clip(x * 0.56, -0.082, 0.082))
        shoulder = np.where(x < 0, tailor.short_sleeves(co, 0.52), tailor.armhole(co, 0.136, 0.096))
        scoop = np.where(y < -0.03, np.maximum(np.abs(x) - 0.060, 1.266 + 0.80 * np.abs(x) - z), 1.0)
        return np.minimum.reduce([hem, shoulder, scoop])

    top = tailor.fitted('mantle', 'suit', (*tailor.TORSO, *tailor.ARMS), [], 0.019, opening=outline,
                        hips=0.032, slack=0.042, bending=6.0, frames=14)
    hem = min(tailor.loops(top), key=lambda loop: loop[:, 2].mean())
    trim = bind_edges(top, 0.012)
    for i, root in enumerate(parts.resample(hem, 68, 2)):
        if root[1] > -0.021:
            continue
        end = root + [0.009 * np.sin(i), -0.027, -0.057 - 0.012 * np.cos(i)]
        tassel = parts.tube('tassel', 'frill', np.linspace(root, end, 5), 0.0034, 0.002, np.array([0.0, -1.0, 0.0]), 5)
        trim.extend(sewn_to(top, [tassel], 1))
    return top, trim


def cape_fringe(poncho: bpy.types.Object) -> bpy.types.Object:
    """A ragged gauze fringe along the lower hem of the poncho."""
    hem = min(tailor.loops(poncho), key=lambda loop: loop[:, 2].mean())
    ring = parts.resample(hem, 42, 2)
    strips = []
    for i, point in enumerate(ring):
        length = 0.045 + 0.014 * np.sin(i * 1.7)
        path = np.array([point + [0.004 * np.sin(v * 3 + i), 0, -length * v] for v in np.linspace(0, 1, 5)])
        strips.append(parts.tube(f'fringe{i}', 'frill', path, 0.0022, 0.0008, np.array([1.0, 0, 0]), 5))
    return sewn_to(poncho, [parts.join('ponchoFringe', strips)], 0)[0]


def bloused_leg(co: np.ndarray) -> np.ndarray:
    """Draws the voluminous harem leg in just above the boot, gathered into a soft puffed roll."""
    knee, ankle = np.array(rig.joints()['shinL'][1]), np.array(rig.joints()['footL'][1])
    out = co.copy()
    for sign in (1.0, -1.0):
        leg = (co[:, 0] * sign > 0) & (co[:, 2] < knee[2]) & (co[:, 2] > ROLL_BOTTOM - 0.006)
        x, y, z = co[leg].T
        t = np.clip((knee[2] - z) / (knee[2] - ROLL_BOTTOM), 0, 1)
        centre = (knee[:2] + np.outer(t, ankle[:2] - knee[:2])) * [sign, 1]
        offset = np.stack([x, y], 1) - centre
        radius = np.linalg.norm(offset, axis=1)
        way = offset / radius[:, None]
        band = np.clip((z - ROLL_BOTTOM) / (ROLL_TOP - ROLL_BOTTOM), 0, 1)
        cuff = (1 - band) ** 2.2
        puff = np.sin(np.pi * np.clip((band - 0.08) / 0.55, 0, 1)) ** 1.3
        out[leg, :2] = centre + way * np.maximum(radius - 0.026 * cuff + 0.020 * puff, 0.026)[:, None]
    return out


def harem_pants() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """Roomy, voluminous pants, close at the hip and gathered softly into a cuff above the boot."""
    trousers = tailor.fitted('pants', 'trousers', (rig.BELLY, *tailor.LEGS), [tailor.below(HAREM_TOP), tailor.above(tailor.BOOT_TOP)], 0.0120,
                             reshape=bloused_leg, hips=0.009, legs=0.045, slack=0.022, bending=6.0, frames=28)
    edges = []
    for loop in tailor.loops(trousers):
        if loop[:, 2].mean() > 0.9:
            edges.append(tailor.tape('waistband', 'trousers', loop, tailor.UP, 0.018, 0.0032))
        else:
            edges.append(tailor.tape('cuff', 'trousers', loop, tailor.UP, 0.020, 0.0045))
    return trousers, sewn_to(trousers, edges)


def build() -> Clothes:
    without_jacket_and_shorts()
    top, top_edges = mantle_front()
    locks, hair_bones = braids(False)
    poncho, poncho_bones = tailor.cape(top)
    fringe = cape_fringe(poncho)
    trousers, trouser_edges = harem_pants()
    satchel = holster(trousers)
    belt = tailor.belt(trousers, width=0.034, ease=0.0080)
    buckle = tailor.aim(tailor.boss('buckle', 0.022, 0.018, 0.006, 0.5), *tailor.front_of(belt, 0.0, tailor.WAIST))
    for obj in (belt, buckle):
        sewn_to(trousers, [obj], 3)
        settle_waist(obj)
    kneepads = legwear(trousers, socks=False)
    clothes = Clothes([top, *top_edges, poncho, fringe, trousers, *trouser_edges, *satchel, belt, buckle,
                       *sun_necklace(), *sand_scarf(), *aviator_goggles()],
                      [*kneepads, *handwear(guards=False)], {**poncho_bones, **hair_bones}, swinging=[poncho, fringe], braids=locks)
    remove_skin_under_sleeves(lambda co: -co[:, 0])
    remove_skin_under_shorts(HAREM_TOP, tailor.BOOT_TOP)
    return clothes
