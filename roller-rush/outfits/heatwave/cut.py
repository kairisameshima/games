import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
import trims
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.gal.cut import hoop_earring
from outfits.shared.bodice import close_waist
from outfits.shared.headwear import perched_shades
from outfits.shared.uniform import covered_briefs, remove_skin_under_sleeves, skirt_cone, stamp_id

# A high, almost-closed mock neck and short sleeves to just past the shoulder.
NECK_Z, NECK_HALF, SLEEVE_SHARE = 1.235, 0.018, 0.58
PLEAT_HEM = 0.715
# Degrees around her where the wrap panel opens, just past her right hip, and how far it reaches from there
# (her left, over the back, to past her left hip) before the pleats show again. 0 is her left, 90 the back.
WRAP_OPEN, WRAP_SPAN = 185.0, 179.0
# Share of the way along the opening where the hem is at its shortest, and where it is longest.
WRAP_WAY, WRAP_LENGTHS = [0.0, 0.18, 0.46, 0.74, 1.0], [0.86, 0.93, 0.86, 0.65, 0.23]


def mock_neck(co: np.ndarray) -> np.ndarray:
    """A small notch at the throat and short sleeves."""
    notch = np.where(co[:, 1] < -0.03, np.abs(co[:, 0]) - np.minimum(0.9 * (co[:, 2] - NECK_Z), NECK_HALF), 1.0)
    return np.minimum(notch, tailor.short_sleeves(co, SLEEVE_SHARE))


def rashguard() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """A snug, short-sleeved top with a stand collar, zipped to a high neck."""
    top = tailor.fitted('rashguard', 'suit', (*tailor.TORSO, rig.UPPER_ARM), [tailor.above(0.962)], 0.0050,
                        opening=mock_neck, hips=0.011, slack=0.005, bending=11.0, frames=16)
    collar = trims.stand_collar(tailor.neckline(top), 'collar', [(a * 0.55, b * 0.55) for a, b in trims.COLLAR])
    cuffs = [tailor.tape('sleeveCuff', 'collar', loop, tailor.arm_axis(loop), 0.010) for loop in tailor.loops(top) if abs(loop[:, 0].mean()) > 0.1]
    return top, [collar, *cuffs]


def sun_pendant(top: bpy.types.Object) -> list[bpy.types.Object]:
    """Gold pull just below the zipper opening."""
    chest, out = tailor.front_of(top, 0.0, 1.222)
    medallion = tailor.aim(tailor.boss('medallion', 0.010, 0.014, 0.004, steps=24), chest + out * 0.009, out)
    return sewn_to(top, [medallion], 1)


def wrap_mini(under: bpy.types.Object) -> list[bpy.types.Object]:
    """The wrap uses the pleats' full-length cone so both layers bend together."""
    cone = skirt_cone(under, PLEAT_HEM, room=0.010)
    levels = np.linspace(0, 1, len(cone.z))
    way = np.linspace(0, 1, 90)
    turn = np.radians(WRAP_OPEN + WRAP_SPAN * way)
    length = np.interp(way, WRAP_WAY, WRAP_LENGTHS)
    share = np.linspace(0, 1, 16)[:, None]
    down = length[None, :] * share
    around = cone.at(turn)
    rows = np.stack([np.stack([np.interp(down[:, j], levels, around[:, j, axis]) for axis in range(3)], 1) for j in range(len(turn))], 1)
    rows[..., :2] += (0.0020 + 0.0035 * share)[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
    cloth = stamp_id(parts.grid('wrap', 'skirt', rows, flip=True), 11.0)
    tailor.swing(cloth, cone, np.tile(turn, 16), down.ravel())
    edge_line = np.vstack([rows[1:, 0], rows[-1, 1:-1], rows[::-1, -1][:-1]])
    hem = parts.tube('wrapHem', 'lining', edge_line, 0.0030, 0.0020, tailor.UP, 8)
    sewn_to(cloth, [hem], 0)
    return [cloth, hem]


def fanny_pack(suit: bpy.types.Object, belt: bpy.types.Object) -> list[bpy.types.Object]:
    """A small zip pouch riding the belt over her right hip."""
    hit, normal, _, _ = parts.surface_tree(suit).ray_cast(Vector((-0.40, -0.06, tailor.WAIST - 0.006)), Vector((1.0, 0, 0)))
    out = np.array(normal)
    side = np.cross(tailor.UP, out)
    side /= np.linalg.norm(side)
    pouch = tailor.boss('pouch', 0.040, 0.034, 0.028, 0.4)
    rig.place(pouch.data, rig.positions(pouch.data) @ np.stack([side, tailor.UP, out]) + np.array(hit) + out * 0.004)
    parts.label(pouch, 'sheath')
    pull = tailor.aim(tailor.boss('zipPull', 0.004, 0.009, 0.003), np.array(hit) + out * (0.028 + 0.004), out)
    return sewn_to(belt, [pouch, pull], 0)


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = rashguard()
    pleats, bones = tailor.skirt(top, hem=PLEAT_HEM, flare=0.42)
    belt = tailor.belt(top, width=0.028, ease=0.0012)
    close_waist(top, [belt], edges)
    wrap = wrap_mini(top)
    pouch = fanny_pack(top, belt)
    pendant = sun_pendant(top)
    buckle = tailor.aim(tailor.boss('sun', 0.024, 0.024, 0.006, steps=24), *tailor.front_of(belt, 0, tailor.WAIST))
    sewn_to(belt, [buckle], 0)
    clothes = Clothes([top, *edges, belt, buckle, pleats, *wrap, *pouch, *pendant, *perched_shades(), *covered_briefs('trousers')],
                      [hoop_earring(), *handwear(guards=False), *legwear(bpy.data.objects['body'], socks=False)], bones, swinging=[pleats, *wrap])
    remove_skin_under_sleeves()
    return clothes
