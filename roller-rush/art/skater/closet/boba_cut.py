import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
from closet.bodice import ankle_sock, bodice, close_waist
from closet.kitsune_cut import back_bow
from closet.uniform import covered_briefs, skirt_cone, smooth_skirt
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import slim_under_skirt

SKIRT_HEM, SKIRT_FLARE = 0.760, 0.46
# Share of the way down from the top (0) to the hem (1), bead count and radius: piled thicker and bigger
# toward the hem, like tapioca settled in the bottom of a cup.
PEARL_ROWS = ((1.00, 15, 0.026), (0.93, 13, 0.023), (0.84, 11, 0.020), (0.74, 9, 0.016))
STRAW_RADIUS = 0.020


def ring_at(cone: tailor.Cone, down_share: float, turn: np.ndarray) -> np.ndarray:
    """A ring of points on `cone`, `down_share` of the way from its top (0) to its hem (1)."""
    heights = np.linspace(0, 1, len(cone.z))
    ring = cone.at(turn)
    return np.array([[np.interp(down_share, heights, ring[:, i, a]) for a in range(3)] for i in range(len(turn))])


def pearl_hem(cone: tailor.Cone) -> list[bpy.types.Object]:
    """Big, glossy tapioca pearls piled in the lower third of the skirt, denser and bigger at the hem."""
    beads = []
    for i, (down, count, radius) in enumerate(PEARL_ROWS):
        turn = np.linspace(0, 2 * np.pi, count, endpoint=False) + i * 0.35
        ring = ring_at(cone, down, turn)
        beads += [tailor.blob('pearl', 'duck', [(tuple(p), (radius, radius, radius * 0.92))], 0.0040, 1, 0) for p in ring]
    return beads


def lid_dome() -> list[bpy.types.Object]:
    """A domed cup lid over the crown of the helmet, with a visible rim."""
    root = gear.helmet_point(np.array(0.0), np.array(0.0))
    up, side, across = np.array([0.0, 0.0, 1.0]), np.array([1.0, 0.0, 0.0]), np.array([0.0, 1.0, 0.0])
    a = np.linspace(0, 2 * np.pi, 40, endpoint=False)
    rows = []
    for v in np.linspace(0, 1, 10):
        lat = np.pi / 2 * v
        radius = 0.112 * np.cos(lat) ** 0.6
        height = 0.042 * np.sin(lat) ** 0.9
        rows.append(root + up * height + np.outer(np.cos(a) * radius, side) + np.outer(np.sin(a) * radius, across))
    dome = parts.rigid(parts.grid('lidDome', 'frill', np.array(rows), wrap=True, close_ends=True), 'head')
    rim = parts.rigid(parts.grid('lidRim', 'frill', np.array([rows[0] - up * 0.004, rows[0] + up * 0.004]), wrap=True), 'head')
    return [dome, rim]


def straw() -> bpy.types.Object:
    """A thick striped straw through the lid, tilted up and to the side."""
    foot = gear.helmet_point(np.array(np.radians(35)), np.array(0.16))
    path = parts.spline([foot, foot + [0.020, -0.010, 0.060], foot + [0.034, -0.016, 0.130], foot + [0.044, -0.020, 0.200]], 20)
    return parts.rigid(parts.tube('straw', 'crest', path, STRAW_RADIUS, STRAW_RADIUS, np.array([1.0, 0, 0.1]), 14), 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = bodice()
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE, 0.004)
    cone = skirt_cone(top, SKIRT_HEM, SKIRT_FLARE, 0.011)
    beads = sewn_to(skirt, pearl_hem(cone), 1)
    sash = tailor.belt(top, width=0.034, ease=0.008)
    close_waist(top, [sash], edges)
    bow, bow_bones = back_bow(sash)
    band, pendant = tailor.choker()
    parts.label(band, 'collar')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    clothes = Clothes([top, *edges, skirt, *beads, sash, *bow, *necklace, *lid_dome(), straw(), *covered_briefs('trousers')],
                      [*ankle_sock(0.262, True), *handwear(guards=False)], {**bones, **bow_bones}, swinging=[skirt, *bow])
    slim_under_skirt(SKIRT_HEM)
    return clothes
