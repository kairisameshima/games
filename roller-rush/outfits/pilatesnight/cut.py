import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bodice import ankle_sock
from outfits.shared.uniform import covered_briefs, remove_skin_under_sleeves, skirt_cone, smooth_skirt, stamp_id
from sew import settle_waist

HEM, FLARE = 0.749, 0.53


def stretch_top(co: np.ndarray) -> np.ndarray:
    """A straight, high bandeau with a shallow dip behind the shoulders."""
    x, y, z = co.T
    neck = 1.221 + 0.021 * x - 0.054 * rig.smoothstep(-0.03, 0.04, y)
    return np.minimum.reduce((z - 1.102, neck - z, tailor.armhole(co, 0.116, 0.10)))


def bolero(co: np.ndarray) -> np.ndarray:
    """Two wide bands cross behind the neck, continuing into fitted sleeves."""
    x, y, z = co.T
    side = np.abs(x)
    cross = 0.029 - np.abs(np.abs(z - 1.245) - 0.62 * side)
    shoulder = np.minimum(side - 0.055, z - 1.264)
    front = side - 0.111 + 0.33 * (z - 1.18)
    back = np.maximum(cross, shoulder)
    body = np.minimum(np.where(y < -0.009, front, back), z - 1.162)
    # Carry the sleeve into the side panel below the open back, even with the arms raised.
    arm = -tailor.armhole(co, 0.098, 0.076)
    return np.minimum(tailor.sleeve_end(co, 0.96), np.maximum(arm, body))


def wrap(under: bpy.types.Object) -> list[bpy.types.Object]:
    """Rounded overskirt crosses from high on her left hip to just above the opposite hem."""
    cone = skirt_cone(under, HEM, FLARE, 0.009)
    levels = np.linspace(0, 1, len(cone.z))
    across = np.linspace(0, 1, 60)
    turn = np.radians(146 + 186 * across)
    length = 0.16 + 0.80 * np.sin((1 - across) * np.pi / 2) ** 0.62
    down = np.linspace(0, 1, 22)[:, None] * length
    ring = cone.at(turn)
    rows = np.stack([np.stack([np.interp(down[:, j], levels, ring[:, j, axis]) for axis in range(3)], 1) for j in range(len(turn))], 1)
    obj = stamp_id(parts.grid('wrap', 'skirt', rows, flip=True), 11)
    tailor.swing(obj, cone, np.tile(turn, len(down)), down.ravel())
    cord = parts.tube('piping', 'collar', rows[-1], 0.0023, 0.0021, tailor.UP, 8)
    return [obj, *sewn_to(obj, [cord], 0)]


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('bandeau', 'suit', tailor.TORSO, [], 0.0042, opening=stretch_top, frames=0)
    trim = sewn_to(top, [tailor.tape('binding', 'lining', loop, tailor.UP, 0.009) for loop in tailor.loops(top)])
    shrug = tailor.fitted('shrug', 'coat', (*tailor.TORSO, *tailor.ARMS), [], 0.0075, opening=bolero,
                          slack=0.012, bending=10.0, frames=15)
    cuffs = sewn_to(shrug, [tailor.tape('cuff', 'lining', loop, tailor.arm_axis(loop), 0.016)
                            for loop in tailor.loops(shrug) if abs(loop[:, 0].mean()) > 0.21])
    briefs = covered_briefs('trousers')
    skirt, bones = smooth_skirt(briefs[0], HEM, FLARE)
    panels = wrap(briefs[0])
    sash = tailor.belt(bpy.data.objects['body'], width=0.032, ease=0.007)
    sewn_to(bpy.data.objects['body'], [sash], 3)
    settle_waist(sash)
    socks = ankle_sock(0.696, False)
    clothes = Clothes([top, *trim, shrug, *cuffs, sash, skirt, *panels, *briefs],
                      [*socks, *legwear(socks[0], socks=False), *handwear(guards=False)], bones, swinging=[skirt, *panels])
    remove_skin_under_sleeves(bolero)
    return clothes
