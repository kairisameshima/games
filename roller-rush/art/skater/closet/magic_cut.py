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
from closet import bunny_cut, devil_cut
from closet.kitsune_cut import back_bow
from closet.uniform import covered_briefs, smooth_skirt, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist, slim_under_skirt, stiffen

# The outer skirt, and the ruffled one that shows below it.
OUTER_HEM, OUTER_FLARE = 0.772, 0.46
INNER_HEM, INNER_FLARE = 0.742, 0.36


def star(size: float, depth: float) -> bpy.types.Object:
    """A five-pointed star lying on z = 0, with one point toward +y."""
    turn = np.linspace(0, 2 * np.pi, 10, endpoint=False)
    reach = np.where(np.arange(10) % 2 == 0, size, size * 0.48)
    outline = np.stack([np.sin(turn) * reach, np.cos(turn) * reach], 1)
    dense = np.concatenate([outline + (np.roll(outline, -1, 0) - outline) * v for v in (0.0, 0.25, 0.5, 0.75)], 1).reshape(-1, 2)
    rows = [np.column_stack([dense * scale, np.full(len(dense), depth * rise)]) for scale, rise in ((0.4, -0.9), (1.0, -0.35), (1.0, 0.35), (0.4, 0.9))]
    return parts.grid('star', 'clasp', np.array(rows), wrap=True, close_ends=True)


def chest_bow(top: bpy.types.Object) -> list[bpy.types.Object]:
    point, out = tailor.front_of(top, 0.0, 1.190)
    side, up = np.array([1.0, 0, 0]), np.array([0, 0.25, 0.97])
    wings = [bunny_cut.bow_wing(f'chestWing{tag}', point + out * 0.010, side * sign, up, out, 0.074, 0.060, 0.013) for tag, sign in (('L', 1), ('R', -1))]
    jewel = tailor.aim(tailor.heart('jewel', 0.017, 0.010), point + out * 0.020, out)
    bow = parts.join('chestBow', wings)
    parts.label(bow, 'lining')
    for obj in sewn_to(top, [bow, jewel], 0):
        stiffen(obj)
    return [bow, jewel]


def wand(top: bpy.types.Object) -> bpy.types.Object:
    """Carried across her back, with a star at the upper end."""
    tree = parts.surface_tree(top)
    low, high = np.array([-0.085, 0, 1.050]), np.array([0.140, 0, 1.330])
    depth = max(tree.ray_cast(Vector((*(low + (high - low) * v)[[0]], 0.5, (low + (high - low) * v)[2])), Vector((0, -1, 0)))[0].y for v in (0.1, 0.3, 0.5)) + 0.016
    low[1] = high[1] = depth
    stick = parts.tube('wandStick', 'chain', np.array([low + (high - low) * v for v in np.linspace(0, 1, 12)]), 0.0062, 0.0062, np.array([0, 1.0, 0]), 10)
    tip = star(0.040, 0.009)
    way = (high - low) / np.linalg.norm(high - low)
    rig.place(tip.data, rig.positions(tip.data) @ np.stack([np.cross(way, [0, 1.0, 0]), way, [0, 1.0, 0]]) + high + way * 0.026)
    parts.label(tip, 'chain')
    return parts.rigid(parts.join('wand', [stick, tip]), 'chest')


def tiara() -> bpy.types.Object:
    point = gear.helmet_point(np.array(-np.pi / 2), np.array(0.74), -0.002)
    out = np.array([0, -0.90, 0.43])
    jewel = star(0.030, 0.008)
    side = np.array([1.0, 0, 0])
    rig.place(jewel.data, rig.positions(jewel.data) @ np.stack([side, np.cross(out, side), out]) + point + out * 0.006)
    return parts.rigid(jewel, 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('dressTop', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [tailor.above(0.962)], 0.0054, opening=devil_cut.sweetheart, hips=0.010, slack=0.004, bending=11.0, frames=16)
    edges = [tailor.tape('edge', 'collar', loop, np.array([0, -0.2, 0.98]), 0.010, 0.0034, 96) for loop in tailor.loops(top) if loop[:, 2].mean() > 1.05]
    outer, bones = smooth_skirt(top, OUTER_HEM, OUTER_FLARE, 0.004)
    inner, _ = smooth_skirt(top, INNER_HEM, INNER_FLARE)
    parts.label(inner, 'frill')
    sash = tailor.belt(top, width=0.046, ease=0.0045)
    sewn_to(top, [sash], 3)
    for obj in (sash, top):
        settle_waist(obj)
    sewn_to(top, edges)
    bow, bow_bones = back_bow(sash)
    gloves, bands = devil_cut.long_gloves()
    sewn_to(gloves, bands)
    band, pendant = tailor.choker()
    parts.label(band, 'lining')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    clothes = Clothes([top, *edges, outer, inner, sash, *bow, *chest_bow(top), wand(top), tiara(), *necklace, *covered_briefs('trousers')],
                      [*stockings('collar'), gloves, *bands, *handwear(guards=False)], {**bones, **bow_bones}, swinging=[outer, inner, *bow])
    slim_under_skirt(INNER_HEM)
    return clothes
