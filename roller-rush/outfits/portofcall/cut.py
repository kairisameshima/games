import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.serafuku.cut import sailor_collar
from outfits.shared.arms import long_gloves
from outfits.shared.bow import knot, puffed, ribbon_outline
from outfits.shared.frills import ruffle
from outfits.shared.rave_hair import braids
from outfits.shared.uniform import covered_briefs, stockings
from outfits.shared.velvet import FRONT, drape, mini, skirt_band


def bow(blouse: bpy.types.Object) -> list[bpy.types.Object]:
    centre = np.array([0.0, -0.029, 1.201])
    pieces = []
    for sign in (-1, 1):
        side = np.array([sign, 0.0, 0.0])
        loop = puffed('taffeta', 'ribbon', centre, side + 0.11 * tailor.UP, tailor.UP,
                      0.111, 0.055, 0.019, ribbon_outline, 0.006 * sign)
        length = 0.164 if sign == 1 else 0.144
        shape = np.array([sign * 0.29, 0.0, -1.0])
        tail = puffed('tail', 'ribbon', centre - 0.007 * FRONT, shape, side, length, 0.026, 0.005, ribbon_outline)
        co = rig.positions(tail.data)
        # Bring both ends over the fluted hem instead of tucking them under it.
        co[:, 1] -= 0.041 * rig.smoothstep(1.177, 1.102, co[:, 2])
        co[:, 2] += (sign * co[:, 0] - 0.035) * 0.52 * rig.smoothstep(1.175, 1.084, co[:, 2])
        rig.place(tail.data, co)
        pieces.extend([loop, tail])
    button = knot('ribbon', centre + 0.013 * FRONT, FRONT, 0.018, 0.015)
    # The wings span the chest and stand free at the tips. Drape them over
    # a vertical profile, not around the outer ribs or into the neckline.
    tree = parts.surface_tree(blouse, bpy.data.objects['body'])
    levels = np.linspace(1.035, 1.272, 45)
    depth = [tree.ray_cast((0.048, -0.5, z), -FRONT)[0].y for z in levels]
    pieces.append(button)
    for piece in pieces:
        co = rig.positions(piece.data)
        co[:, 1] += np.interp(co[:, 2], levels, depth) + 0.009
        rig.place(piece.data, co)
    return sewn_to(blouse, pieces)


def neckline(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    v = z - 1.203 - 1.96 * np.abs(x)
    return np.maximum.reduce([-v, y + 0.002, np.abs(x) - 0.058])


def blouse() -> list[bpy.types.Object]:
    top = tailor.fitted('top', 'suit', (*tailor.TORSO, rig.UPPER_ARM), [tailor.above(1.128)], 0.0082,
                        opening=lambda co: tailor.short_sleeves(co, 0.070), frames=0)
    collar = sailor_collar(top)
    frills = []
    for loop in tailor.loops(top):
        x, _, z = loop.mean(0)
        if abs(x) > 0.1:
            frills.extend(ruffle(loop, tailor.arm_axis(loop), 0.035, 0.027, 12))
        elif z < 1.154:
            frills.extend(ruffle(loop, -tailor.UP, 0.030, 0.018, 27))
    tailor.trim(top, neckline)
    return [top, *sewn_to(top, [*collar, *frills]), *bow(top)]


def pleats() -> tuple[list[bpy.types.Object], tailor.Bones]:
    cone = mini(0.743, 0.319, room=0.0058)
    # Each folded return sits under the previous box pleat and opens toward the hem.
    folds = np.array([(0, 0.0), (0.12, 0.91), (0.23, 0.98), (0.83, 1), (0.86, 0.83), (0.89, 0.11)])
    count = 13
    turn = (np.arange(count)[:, None] + folds[:, 0]).ravel() * (2 * np.pi / count)
    down = np.broadcast_to(np.linspace(0, 1, 24)[:, None], (24, len(turn)))
    depth = np.tile(folds[:, 1], count) * 0.029 * down
    skirt, bones = drape(cone, turn, down, depth)
    band = skirt_band(cone, 0.038)
    eyelets = []
    for sign in (-1, 1):
        point, out = tailor.front_of(band, sign * 0.038, 0.971)
        eyelets.append(tailor.torus('loop', 'clasp', point + 0.005 * out, out, 0.0068, 0.0027, 0.0014, 18, 8))
    return [skirt, band, *sewn_to(band, eyelets)], bones


def build() -> Clothes:
    without_jacket_and_shorts()
    outfit = blouse()
    skirt, bones = pleats()
    hair, braid_bones = braids(False)
    sleeves, trim = long_gloves()
    parts.label(sleeves, 'coat')
    for edge in trim:
        parts.label(edge, 'lining')
    return Clothes([*outfit, *skirt, *covered_briefs('trousers')],
                   [sleeves, *sewn_to(sleeves, trim), *handwear(guards=False), *stockings('rib')],
                   {**bones, **braid_bones}, swinging=skirt, braids=hair)
