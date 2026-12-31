import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bodice import ankle_sock
from outfits.shared.uniform import remove_skin_under_sleeves
from sew import join_thighs

# Her leggings are cropped above the ankle, where a crew sock takes over.
LEG_HEM = 0.300
# The keyhole sits between her shoulder blades, held shut by a small snap.
KEYHOLE_Z, KEYHOLE_HALF = 1.195, 0.026
SLEEVE_SHARE = 0.98


def back_of(surface: bpy.types.Object, x: float, z: float) -> tuple[np.ndarray, np.ndarray]:
    """The point of her back at that place, and the way it faces."""
    hit, normal, _, _ = parts.surface_tree(surface).ray_cast(Vector((x, 0.5, z)), Vector((0, -1, 0)))
    return np.array(hit), np.array(normal)


def back_keyhole(co: np.ndarray) -> np.ndarray:
    """A small teardrop keyhole between her shoulder blades, and full-length sleeves."""
    x, y, z = co.T
    height = (z - KEYHOLE_Z) / 0.040
    radius = KEYHOLE_HALF * np.clip(1 - 0.46 * height, 0.45, 1.25)
    hole = np.where(y > 0.015, np.hypot(x / radius, height) - 1, 1.0)
    return np.minimum(hole, tailor.sleeve_end(co, SLEEVE_SHARE))


def unitard() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """A long-sleeved, full-length catsuit, cropped above the ankle, with piped princess seams."""
    suit = tailor.fitted('unitard', 'suit', (*tailor.TORSO, *tailor.ARMS, *tailor.LEGS), [tailor.above(LEG_HEM)], 0.0044,
                         opening=back_keyhole, hips=0.009, legs=0.008, slack=0.008, bending=9.0, frames=18)
    edges = []
    for loop in tailor.loops(suit):
        middle = loop.mean(0)
        if np.ptp(loop[:, 2]) < 0.02 and middle[2] < 0.5:
            axis = tailor.UP
        elif abs(middle[0]) > 0.15 and middle[2] > 0.9:
            axis = tailor.arm_axis(loop)
        elif middle[1] > 0.0 and 1.1 < middle[2] < 1.3 and abs(middle[0]) < 0.08:
            axis = np.array([0, 0.4, 0.9])
        else:
            axis = np.array([0, -0.35, 0.94])
        edges.append(tailor.tape('edge', 'collar', loop, axis, 0.007, 0.0032, 96))
    return suit, sewn_to(suit, edges)


def waist_pouch(belt: bpy.types.Object) -> list[bpy.types.Object]:
    """A small zip pouch riding the belt at the front, for chalk and keys."""
    point, out = tailor.front_of(belt, 0.0, tailor.WAIST)
    side = np.cross(tailor.UP, out)
    side /= np.linalg.norm(side)
    pouch = tailor.boss('pouch', 0.036, 0.030, 0.024, 0.4)
    rig.place(pouch.data, rig.positions(pouch.data) @ np.stack([side, tailor.UP, out]) + point + out * 0.004)
    parts.label(pouch, 'sheath')
    pull = tailor.aim(tailor.boss('zipPull', 0.004, 0.008, 0.003), point + out * (0.024 + 0.004), out)
    return sewn_to(belt, [pouch, pull], 0)


def build() -> Clothes:
    without_jacket_and_shorts()
    join_thighs(bpy.data.objects['body'])
    suit, edges = unitard()
    belt = tailor.belt(suit, width=0.028, ease=0.0010)
    buckle = tailor.aim(tailor.boss('buckle', 0.016, 0.012, 0.005, 0.5), *tailor.front_of(belt, 0.0, tailor.WAIST))
    sewn_to(suit, [belt], 3)
    sewn_to(belt, [buckle], 0)
    point, out = back_of(suit, 0.0, KEYHOLE_Z + 0.048)
    snap = tailor.aim(tailor.boss('snap', 0.0048, 0.0048, 0.003, steps=16), point + out * 0.004, out)
    sewn_to(suit, [snap], 1)
    pouch = waist_pouch(belt)
    socks = ankle_sock(LEG_HEM, False)
    clothes = Clothes([suit, *edges, belt, buckle, snap, *pouch], [*socks, *legwear(suit, socks=False), *handwear(guards=False)],
                      sealed=(rig.BELLY, rig.THIGH, rig.UPPER_ARM))
    remove_skin_under_sleeves()
    return clothes
