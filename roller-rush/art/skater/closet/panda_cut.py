import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
from closet import devil_cut
from closet.bodice import bodice, close_waist
from closet.frills import tier
from closet.uniform import covered_briefs, skirt_cone, smooth_skirt, stockings
from outfits import Clothes, handwear, without_jacket_and_shorts
from sew import slim_under_skirt

SKIRT_HEM, SKIRT_FLARE = 0.760, 0.46
TRIM_START, TRIM_HEIGHT = 0.90, 0.12
TAIL_LINKS = 7
# A disc about 9 cm across and 3 cm thick, standing upright. EAR_T of 0.36 puts it about 40 degrees of
# polar angle down from the crown (gear.helmet_point turns azimuth and t into a quarter ellipse, so t*1.24
# is the share of a right angle); azimuth 0 is the side of the head, where cat and bunny ears also sit.
EAR_RADIUS, EAR_THICK, EAR_AZ, EAR_T = 0.045, 0.015, 0.0, 0.36


def tail() -> tuple[bpy.types.Object, tailor.Bones]:
    """A big ringed tail that leaves the dress at the small of her back, sweeps out behind her at hip height,
    then rises and hooks over at the tip, well clear of the ponytail. Thick and fluffy in the middle, tapering
    to a dark point."""
    # The skirt's hem is at SKIRT_HEM, well below the hips: starting the tail there, instead of at the hips
    # themselves, keeps its thick root from passing through the skirt's cloth. From there it keeps moving
    # further behind her and further to one side (y and x both keep rising, with no reversal that would put
    # a cusp in the spline, where the tube's cross section would collapse flat).
    root = np.array(rig.joints()['hips'][1]) + [0, 0.22, -0.19]
    path = parts.spline([root - [0, 0.03, 0.01], root + [0.00, 0.10, 0.05], root + [0.03, 0.20, 0.14], root + [0.08, 0.30, 0.24],
                         root + [0.13, 0.38, 0.36], root + [0.16, 0.44, 0.48], root + [0.18, 0.47, 0.58]], 72)
    share = np.linspace(0, 1, 72)
    bulge = np.sin(np.pi * share) ** 0.7
    taper = np.clip((share - 0.88) / 0.12, 0, 1) ** 2
    thick = devil_cut.PathShape(share, np.maximum(0.0015, (0.020 + 0.050 * bulge) * (1 - 0.92 * taper)))
    tangent = np.gradient(path, axis=0)
    tangent /= np.linalg.norm(tangent, axis=1, keepdims=True)
    face = np.broadcast_to(np.array([1.0, 0, 0.15]), path.shape)
    up = face - tangent * (face * tangent).sum(1, keepdims=True)
    up /= np.linalg.norm(up, axis=1, keepdims=True)
    side = np.cross(tangent, up)
    angles = np.linspace(0, 2 * np.pi, 26, endpoint=False)
    lobes = 1 + 0.035 * np.cos(8 * angles)
    speckle = np.random.default_rng(11).uniform(0.96, 1.04, (72, 26))
    rows = [path[i] + np.outer(np.cos(angles) * thick(t) * lobes * speckle[i], side[i]) + np.outer(np.sin(angles) * thick(t) * lobes * speckle[i], up[i])
            for i, t in enumerate(share)]
    # No end caps: the root is hidden below the skirt's hem, and the tip is already a point.
    obj = parts.grid('tail', 'fur', np.array(rows), wrap=True, close_ends=False)
    names = [f'tailHips_panda_{i + 1}' for i in range(TAIL_LINKS)]
    devil_cut.chain_weights(obj, path, names)
    return obj, devil_cut.chain_bones(names, 'hips', path)


def round_ear() -> bpy.types.Object:
    """A round upright ear standing on the side of the helmet, like a teddy bear's: a thick disc facing
    forward and a little outward, with a clear gap to its twin on the other side."""
    root = gear.helmet_point(np.array(np.radians(EAR_AZ)), np.array(EAR_T)) + np.array([0, 0, 0.012])
    outward = root - gear.HELMET
    outward = outward / np.linalg.norm(outward)
    face = outward * 0.55 + np.array([0, -0.6, 0.10])
    face = face / np.linalg.norm(face)
    up = np.array([0.0, 0.0, 1.0]) - face * (np.array([0.0, 0.0, 1.0]) @ face)
    up = up / np.linalg.norm(up)
    across = np.cross(up, face)
    a = np.linspace(0, 2 * np.pi, 28, endpoint=False)
    rows = [root + face * EAR_THICK * v + np.outer(np.cos(a) * EAR_RADIUS, across) + np.outer(np.sin(a) * EAR_RADIUS, up) for v in (-1.0, -0.55, 0.0, 0.55, 1.0)]
    return parts.rigid(parts.grid('ear', 'headset', np.array(rows), wrap=True, close_ends=True), 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = bodice()
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE, 0.004)
    cone = skirt_cone(top, SKIRT_HEM, SKIRT_FLARE, 0.009)
    turn = np.linspace(0, 2 * np.pi, 240, endpoint=False)
    trim = tier(cone, np.ones(len(turn)), turn, TRIM_START, TRIM_HEIGHT, 0.006, 20, 0.0)
    for obj in trim:
        parts.label(obj, 'frill')
    sash = tailor.belt(top, width=0.034, ease=0.008)
    close_waist(top, [sash], edges)
    band, pendant = tailor.choker()
    parts.label(band, 'collar')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    swish, tail_bones = tail()
    clothes = Clothes([top, *edges, skirt, *trim, sash, *necklace, swish, *covered_briefs('trousers')],
                      [*stockings('collar'), *handwear(guards=False), round_ear()],
                      {**bones, **tail_bones}, swinging=[skirt, *trim, swish])
    slim_under_skirt(SKIRT_HEM)
    return clothes
