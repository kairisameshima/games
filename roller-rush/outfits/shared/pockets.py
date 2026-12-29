import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
from dressing import sewn_to
from outfits.shared.bow import puffed
from sew import stiffen

HOLSTER_AT = 0.690


def holster(suit: bpy.types.Object) -> list[bpy.types.Object]:
    """Two straps around the right thigh, and a flat pouch on its outside."""
    centre = np.array([-0.078, -0.018, HOLSTER_AT])
    straps = [tailor.wrap('holsterStrap', 'belt', suit, centre + [0, 0, z], tailor.UP, [(0.0005, -0.009), (0.0036, -0.008), (0.0042, 0), (0.0036, 0.008), (0.0005, 0.009)], 60, 0.085, 0.13) for z in (0.034, -0.034)]
    hit, normal, _, _ = parts.surface_tree(suit).ray_cast(Vector((-0.4, -0.012, HOLSTER_AT)), Vector((1, 0, 0)))
    pouch = tailor.boss('pouch', 0.024, 0.052, 0.022, 0.35)
    out, up = np.array(normal), np.array([0, 0, 1.0])
    side = np.cross(up, out)
    side /= np.linalg.norm(side)
    rig.place(pouch.data, rig.positions(pouch.data) @ np.stack([side, np.cross(out, side), out]) + np.array(hit) + out * 0.004)
    parts.label(pouch, 'sheath')
    sewn_to(suit, [*straps, pouch], 0)
    stiffen(pouch)
    return [*straps, pouch]


# One big cargo pocket on the outside of each thigh, with a flap.
POCKET_BOTTOM, POCKET_HEIGHT, POCKET_WIDTH, POCKET_DEPTH = 0.600, 0.130, 0.110, 0.009
FLAP_LENGTH, FLAP_DEPTH = 0.048, 0.007


def pocket_outline(share: np.ndarray) -> np.ndarray:
    """Half the width of a patch pocket: a plain rectangle, just rounded at its bottom corners."""
    return 1.0 - 0.16 * np.clip(1 - share / 0.08, 0, 1) ** 2


def flap_outline(share: np.ndarray) -> np.ndarray:
    """Half the width of a pocket flap: full at the hinge, a little narrower at its free edge."""
    return 1.0 - 0.22 * share ** 2


def cargo_pocket(trousers: bpy.types.Object, sign: float, bottom: float = POCKET_BOTTOM) -> list[bpy.types.Object]:
    """A big patch pocket with a flap, standing out on the outside of the thigh."""
    tree = parts.surface_tree(trousers)
    hit, normal, _, _ = tree.ray_cast(Vector((sign * 0.34, -0.015, bottom)), Vector((-sign, 0, 0)))
    out = np.array(normal)
    along = tailor.UP - out * (tailor.UP @ out)
    along /= np.linalg.norm(along)
    across = np.cross(out, along)
    root = np.array(hit)
    pocket = puffed('cargoPocket', 'trousers', root, along, across, POCKET_HEIGHT, POCKET_WIDTH / 2, POCKET_DEPTH, pocket_outline)
    flap_root = root + along * (POCKET_HEIGHT - 0.004) + out * (POCKET_DEPTH + 0.003)
    flap = puffed('cargoFlap', 'trousers', flap_root, -along, -across, FLAP_LENGTH, POCKET_WIDTH / 2 * 1.06, FLAP_DEPTH, flap_outline, bend=0.012)
    for obj in (pocket, flap):
        stiffen(obj)
    return sewn_to(trousers, [pocket, flap], 0)
