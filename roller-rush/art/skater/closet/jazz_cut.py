import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
from closet import devil_cut, tide_cut
from closet.bodice import bodice, close_waist, helmet_band
from closet.frills import on_cone
from closet.goth_cut import strap
from closet.uniform import covered_briefs, feather, skirt_cone, smooth_skirt, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import slim_under_skirt

SKIRT_HEM, SKIRT_FLARE = 0.775, 0.30
FRINGE_HEM = 0.700
# Rows of fringe: where they start and how long they are, as shares of the skirt.
FRINGE = ((0.04, 0.38), (0.34, 0.36), (0.62, 0.38))
STRANDS = 66


def fringe(cone: tailor.Cone, start: float, height: float, shift: float) -> bpy.types.Object:
    """A row of loose strands all around her. Every strand is a narrow strip on the bones of the skirt."""
    share = np.linspace(0, 1, 6)
    strands = []
    for k in range(STRANDS):
        middle = 2 * np.pi * (k + shift) / STRANDS
        turn = middle + np.array([-1.0, 0.0, 1.0]) * np.pi / STRANDS * 0.74
        # Uneven ends look like thread.
        length = height * (1 - 0.10 * ((k * 7) % 5) / 4)
        down = np.repeat((start + length * share)[:, None], 3, 1)
        rows = on_cone(cone, turn, down)
        out = 0.0060 + 0.012 * share[:, None] + 0.0030 * np.array([0.0, 1.0, 0.0])
        rows[..., :2] += out[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
        strand = parts.grid('strand', 'frill', rows, flip=True)
        tailor.swing(strand, cone, np.tile(turn, len(share)), down.ravel())
        strands.append(strand)
    return parts.join('fringe', strands)


def pearls(top: bpy.types.Object) -> bpy.types.Object:
    """A long string of pearls that hangs to her waist in front, and a shorter one down her back."""
    tree = parts.surface_tree(top, bpy.data.objects['body'])
    beads = []
    for lines, count in (
        ([(0.050, 0.020, 1.335), (0.066, -0.080, 1.270), (0.052, -0.170, 1.160), (0.0, -0.170, 1.050), (-0.052, -0.170, 1.160), (-0.066, -0.080, 1.270), (-0.050, 0.020, 1.335)], 64),
        ([(0.050, 0.020, 1.335), (0.044, 0.110, 1.270), (0.0, 0.130, 1.150), (-0.044, 0.110, 1.270), (-0.050, 0.020, 1.335)], 42),
    ):
        path, normals = tide_cut.on_skin(tree, parts.spline(np.array(lines), count), 0.0030)
        path = parts.clear(path, tree, 0.0030)
        beads += [tailor.aim(tailor.boss('pearl', 0.0052, 0.0052, 0.0062, steps=10), point, normal) for point, normal in zip(path, normals)]
    return parts.join('pearls', beads)


def headband() -> list[bpy.types.Object]:
    """A band around the helmet with a jewel and three feathers at her left temple."""
    root = gear.helmet_point(np.array(np.radians(-42)), np.array(0.72), -0.003)
    out = (root - gear.HELMET) / np.linalg.norm(root - gear.HELMET)
    plumes = [feather(root + out * 0.002 * k, np.array([0.16 + 0.20 * k, 0.30 + 0.10 * k, 1.0]), np.array([0.75, -0.5, 0.1]), 0.215 - 0.030 * k, 0.026, 0.10) for k in range(3)]
    jewel = tailor.aim(tailor.boss('jewel', 0.021, 0.021, 0.010, steps=24), root + out * 0.003, out)
    return [helmet_band(0.76, 0.024, 'belt'), parts.rigid(parts.join('plumes', plumes), 'head'), parts.rigid(jewel, 'head')]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = bodice()
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE, -0.002)
    cone = skirt_cone(top, FRINGE_HEM, SKIRT_FLARE)
    rows = [fringe(cone, start, height, 0.5 * (i % 2)) for i, (start, height) in enumerate(FRINGE)]
    sash = tailor.belt(top, width=0.030, ease=0.0075)
    close_waist(top, [sash], edges)
    body = bpy.data.objects['body']
    tree = parts.surface_tree(top, body)
    straps = sewn_to(body, [strap(tree, [(sign * 0.064, -0.150, 1.225), (sign * 0.076, -0.075, 1.290), (sign * 0.080, 0.000, 1.318), (sign * 0.070, 0.070, 1.262), (sign * 0.060, 0.100, 1.205)], 0.0050) for sign in (1.0, -1.0)], 2)
    string = sewn_to(body, [pearls(top)], 1)
    gloves, bands = devil_cut.long_gloves()
    sewn_to(gloves, bands)
    clothes = Clothes([top, *edges, *straps, skirt, *rows, sash, *string, *headband(), *covered_briefs('trousers')],
                      [*stockings('collar'), gloves, *bands, *handwear(guards=False)], bones, swinging=[skirt, *rows])
    slim_under_skirt(SKIRT_HEM)
    return clothes
