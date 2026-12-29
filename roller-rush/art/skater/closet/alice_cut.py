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
import trims
from closet import maid_cut
from closet.bodice import close_waist, helmet_band
from closet.bow import knot, puffed, ribbon_outline
from closet.bunny_cut import card_outline, tag_local
from closet.frills import ruffle, tier
from closet.kitsune_cut import back_bow
from closet.uniform import covered_briefs, skirt_cone, slim_under_sleeves, smooth_skirt, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import slim_under_skirt

SKIRT_HEM, SKIRT_FLARE = 0.750, 0.50
# Space between her and the skirt. The apron lies on top of it.
SKIRT_ROOM, APRON_ROOM = 0.030, 0.036
RABBIT_SCALE = 1.55
# A small card tucked against the rabbit's belly. Shared with alice_paint.py: keep both files matching.
CARD_W, CARD_H, CARD_THICK = 0.040, 0.056, 0.0020
# Where the headband and the bow sit on the crown, from the top (0) to the rim (1).
BAND_T = 0.30
# Kinds stored in the plush rabbit's `coat` attribute, for the painter.
PLUSH, PLUSH_EYE, PLUSH_NOSE = 0, 1, 2


def shoulder_frill(top: bpy.types.Object, sign: float) -> list[bpy.types.Object]:
    """A short gathered ruffle where the puffed sleeve swells out from the shoulder."""
    side = 'L' if sign > 0 else 'R'
    bones = rig.joints()
    shoulder, elbow = np.array(bones['arm' + side][1]), np.array(bones['fore' + side][1])
    axis = (elbow - shoulder) / np.linalg.norm(elbow - shoulder)
    across = np.cross(axis, [0, 1.0, 0]) if abs(axis[1]) < 0.9 else np.cross(axis, [1.0, 0, 0])
    across /= np.linalg.norm(across)
    perp = np.cross(axis, across)
    perp /= np.linalg.norm(perp)
    ring = trims.around(parts.surface_tree(top), shoulder + axis * 0.016, across, perp, 28, 0.054)
    return ruffle(ring, axis, 0.030, 0.020, 9)


def helmet_bow() -> list[bpy.types.Object]:
    """A big stiff bow on the crown, whose loops point up to both sides."""
    root = gear.helmet_point(np.array(np.pi / 2), np.array(BAND_T), -0.006)
    out = root - gear.HELMET
    out /= np.linalg.norm(out)
    loops = [puffed('bowLoop', 'cape', root, np.array([sign, 0.06, 0.52]), np.array([0, -0.25, 1.0]), 0.140, 0.062, 0.016, ribbon_outline)
             for sign in (1.0, -1.0)]
    band = helmet_band(BAND_T, 0.022, 'ribbon')
    return [band, *(parts.rigid(obj, 'head') for obj in (*loops, knot('cape', root, out, 0.026, 0.028)))]


def card(name: str, base: np.ndarray, side: np.ndarray, up: np.ndarray, out: np.ndarray) -> bpy.types.Object:
    """A small flat playing card."""
    outline = card_outline(CARD_W, CARD_H, 0.0035)
    rows = [base + outline[:, 0, None] * side + outline[:, 1, None] * up + out * rise for rise in (-CARD_THICK / 2, CARD_THICK / 2)]
    obj = parts.grid(name, 'crest', np.array(rows), wrap=True, close_ends=True)
    tag_local(obj, base, side, up, 0.0, CARD_W / 2, CARD_H)
    return obj


def lump(root: np.ndarray, offset: tuple[float, float, float], size: tuple[float, float, float]) -> tuple[tuple[float, ...], tuple[float, float, float]]:
    """One ellipsoid of a plush blob, `offset` from `root`."""
    return tuple(root + offset), size


def plush_rabbit(sash: bpy.types.Object, skirt: bpy.types.Object) -> list[bpy.types.Object]:
    """A small plush rabbit hanging by a loop from the belt at her right hip, its card turned to read from behind."""
    hit, normal, _, _ = parts.surface_tree(sash).ray_cast(Vector((-0.112, 0.5, tailor.WAIST)), Vector((0, -1, 0)))
    root = np.array(hit) + np.array(normal) * 0.020

    head = tailor.blob('rabbitHead', 'duck', [lump(root, (0, 0.006, -0.038), (0.034, 0.030, 0.034)), lump(root, (0, 0.028, -0.052), (0.015, 0.014, 0.012))], 0.0030, 4, PLUSH)
    body = tailor.blob('rabbitBody', 'duck', [
        lump(root, (0, 0.004, -0.115), (0.046, 0.040, 0.050)),
        lump(root, (0.030, 0.000, -0.160), (0.017, 0.020, 0.017)),
        lump(root, (-0.030, 0.000, -0.160), (0.017, 0.020, 0.017)),
        lump(root, (0, -0.034, -0.145), (0.018, 0.018, 0.018)),
    ], 0.0034, 5, PLUSH)
    eyes = [tailor.blob('rabbitEye', 'duck', [lump(root, (x, 0.030, -0.045), (0.0055, 0.0040, 0.0060))], 0.0014, 1, PLUSH_EYE) for x in (0.012, -0.012)]
    nose = tailor.blob('rabbitNose', 'duck', [lump(root, (0, 0.034, -0.054), (0.0060, 0.0040, 0.0045))], 0.0012, 1, PLUSH_NOSE)

    ears = []
    for sign in (1.0, -1.0):
        path = parts.spline([tuple(root + (sign * 0.016, 0.004, -0.018)), tuple(root + (sign * 0.038, 0.014, -0.070)),
                             tuple(root + (sign * 0.046, 0.020, -0.130)), tuple(root + (sign * 0.040, 0.022, -0.185))], 14)
        width = np.linspace(0.019, 0.007, 14)
        ears.append(tailor.blob(f'rabbitEar{"L" if sign > 0 else "R"}', 'duck', [(tuple(point), (w, 0.009, w)) for point, w in zip(path, width)], 0.0024, 3, PLUSH))

    belly = card('rabbitCard', root + np.array([0, 0.054, -0.132]), np.array([1.0, 0, 0]), np.array([0, 0, 1.0]), np.array([0, 1.0, 0]))

    clear_tree = parts.surface_tree(skirt)
    pieces = [head, body, *eyes, nose, *ears, belly]
    for obj in pieces:
        co = root + (rig.positions(obj.data) - root) * RABBIT_SCALE
        push = np.clip(parts.clear(co, clear_tree, 0.004) - co, -0.045, 0.045)
        rig.place(obj.data, co + push)
    return [parts.rigid(obj, 'hips') for obj in pieces]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = maid_cut.dress_top()
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE, SKIRT_ROOM)
    turn = np.linspace(0, 2 * np.pi, 240, endpoint=False)
    petticoat_a = tier(skirt_cone(top, SKIRT_HEM - 0.028, SKIRT_FLARE - 0.08), np.ones(len(turn)), turn, 0.66, 0.34, 0.018, 28, 0.0)
    petticoat_b = tier(skirt_cone(top, SKIRT_HEM - 0.048, SKIRT_FLARE - 0.14), np.ones(len(turn)), turn, 0.76, 0.24, 0.020, 24, 0.3)
    panel = maid_cut.apron(skirt_cone(top, SKIRT_HEM, SKIRT_FLARE, APRON_ROOM))
    sash = tailor.belt(top, width=0.046, ease=0.0048)
    close_waist(top, [sash], edges)
    bow, bow_bones = back_bow(sash)
    frills = [*shoulder_frill(top, 1.0), *shoulder_frill(top, -1.0)]
    sewn_to(top, frills, 1)
    head_bow = helmet_bow()
    rabbit = plush_rabbit(sash, skirt)
    clothes = Clothes([top, *edges, skirt, *petticoat_a, *petticoat_b, panel, sash, *bow, *frills, *head_bow, *rabbit, *covered_briefs('trousers')],
                      [*stockings('collar'), *handwear(guards=False)], {**bones, **bow_bones}, swinging=[skirt, *petticoat_a, *petticoat_b, panel, *bow])
    slim_under_sleeves(maid_cut.SLEEVE_SHARE)
    slim_under_skirt(SKIRT_HEM)
    return clothes
