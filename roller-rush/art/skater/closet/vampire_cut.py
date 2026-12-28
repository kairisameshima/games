import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import parts
import rig
from closet import bunny_cut, devil_cut
from closet.uniform import stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import join_thighs


def suit_opening(co: np.ndarray) -> np.ndarray:
    """Sleeveless, high at the hips, and open in a deep V in front."""
    x, y, z = co.T
    neck = np.where(y < -0.03, np.abs(x) - np.clip(0.42 * (z - 1.135), -0.05, 0.050), 1.0)
    return np.minimum(np.minimum(neck, tailor.armhole(co, 0.110, 0.090)), z - bunny_cut.leg_line(x, y))


def bodysuit() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    suit = tailor.fitted('bodysuit', 'suit', (*tailor.TORSO, rig.THIGH), [], 0.0048, opening=suit_opening, hips=0.009, legs=0.010, slack=0.008, bending=9.0, frames=14)
    edges = []
    for loop in tailor.loops(suit):
        middle = loop.mean(0)
        if middle[2] < 1.0:
            axis = tailor.UP
        else:
            axis = np.array([np.sign(middle[0]) * 0.93, 0, 0.36]) if abs(middle[0]) > 0.05 else np.array([0, -0.35, 0.94])
        edges.append(tailor.tape('edge', 'collar', loop, axis, 0.007, 0.0032, 96))
    return suit, sewn_to(suit, edges, 3)


def fan_collar() -> bpy.types.Object:
    """Stands up beside her neck and is low behind it, where the hair falls."""
    way = np.radians(np.linspace(-38, 218, 65))
    height = 0.034 + 0.060 * np.abs(np.cos(way)) ** 1.4
    rows = []
    for v in np.linspace(0, 1, 9):
        radius = 0.078 + 0.040 * v ** 1.3
        rows.append(np.stack([radius * 1.05 * np.cos(way), 0.006 + radius * 0.95 * np.sin(way), 1.305 + 0.012 * np.sin(way) + height * v], 1))
    rows = np.array(rows)
    rows[0] = parts.clear(rows[0], parts.surface_tree(bpy.data.objects['body']), 0.006)
    return parts.rigid(parts.grid('fanCollar', 'lining', rows), 'chest')


def fang() -> bpy.types.Object:
    path = np.array([[0.0125, -0.1215, 1.4425], [0.0126, -0.1255, 1.4370], [0.0124, -0.1258, 1.4300]])
    return parts.rigid(parts.tube('fang', 'teeth', path, lambda t: 0.0024 * (1 - t) + 0.0003, lambda t: 0.0020 * (1 - t) + 0.0003, np.array([0, -1.0, 0]), 8), 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    join_thighs(bpy.data.objects['body'])
    suit, edges = bodysuit()
    belt = tailor.belt(suit, width=0.036, ease=0.0008)
    sewn_to(suit, [belt], 3)
    buckle = tailor.aim(tailor.boss('buckle', 0.017, 0.022, 0.008), *tailor.front_of(belt, 0.0, tailor.WAIST))
    sewn_to(belt, [buckle], 0)
    cape, bones = tailor.cape(suit)
    gloves, bands = devil_cut.long_gloves()
    sewn_to(gloves, bands)
    band, pendant = tailor.choker()
    parts.label(band, 'ribbon')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    return Clothes([suit, *edges, belt, buckle, cape, fan_collar(), *necklace], [*stockings('collar'), gloves, *bands, *handwear(guards=False), fang()], bones, swinging=[cape])
