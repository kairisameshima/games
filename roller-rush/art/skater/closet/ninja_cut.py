import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
import trims
from closet import devil_cut
from closet.kitsune_cut import kimono_top
from closet.uniform import covered_briefs, hanging_panel, skirt_cone, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist

SCARF_LINKS = 5
SCARF_LENGTH = 0.56


def scarf() -> tuple[list[bpy.types.Object], tailor.Bones]:
    """Wound around her neck, with two long ends that stream from the nape."""
    low, high = (np.array(rig.joints()['neck'][i]) for i in (1, 2))
    axis = (high - low) / np.linalg.norm(high - low)
    ring = trims.around(parts.surface_tree(bpy.data.objects['body']), low * 0.80 + high * 0.20, np.array([1.0, 0, 0]), np.cross(axis, [1.0, 0, 0]), 72, 0.06)
    wrap = parts.band('scarf', 'lining', ring, axis, [(0.002, -0.026), (0.016, -0.024), (0.024, -0.010), (0.021, 0.006), (0.026, 0.018), (0.018, 0.032), (0.003, 0.034)])
    parts.rigid(wrap, 'neck')
    pieces, bones = [wrap], {}
    nape = ring[ring[:, 1].argmax()] + [0, 0.020, 0.004]
    for side, sign, length in (('L', 1.0, 1.0), ('R', -1.0, 0.86)):
        share = np.linspace(0, 1, 30)
        fall = SCARF_LENGTH * length * share
        path = nape + np.stack([sign * (0.012 + 0.070 * share), 0.050 * share + 0.030 * np.sin(np.pi * share), -fall], 1)
        half = 0.018 + 0.026 * share
        rows = [path + np.stack([u * half, 0.005 * np.cos(u * 4 + share * 9), np.zeros(30)], 1) for u in np.linspace(-1, 1, 7)]
        end = parts.grid(f'scarfEnd{side}', 'lining', np.array(rows))
        names = [f'ribbonChest_scarf{side}_{i + 1}' for i in range(SCARF_LINKS)]
        devil_cut.chain_weights(end, path, names)
        bones.update(devil_cut.chain_bones(names, 'chest', path))
        pieces.append(end)
    return pieces, bones


def forehead_plate() -> list[bpy.types.Object]:
    turn = np.linspace(0, 2 * np.pi, 80, endpoint=False)
    rows = [np.array([gear.helmet_point(np.array(a), np.array(t), inset) for a in turn]) for t, inset in ((0.86, 0.003), (0.85, -0.0035), (0.78, -0.0042), (0.71, -0.0035), (0.70, 0.003))]
    band = parts.grid('headBand', 'lining', np.array(rows), wrap=True)
    across, up = np.linspace(-0.62, 0.62, 25), np.linspace(0.85, 0.71, 6)
    plate = np.array([[gear.helmet_point(np.array(-np.pi / 2 + a), np.array(t), -0.0085 + 0.004 * (abs(a) > 0.58 or t in (up[0], up[-1]))) for a in across] for t in up])
    return [parts.rigid(obj, 'head') for obj in (band, parts.grid('plate', 'clasp', plate))]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = kimono_top()
    briefs = covered_briefs('trousers')
    cone = skirt_cone(top, 0.640, 0.16)
    front, bones = hanging_panel(cone, -np.pi / 2, np.radians(27), 0.94)
    back, _ = hanging_panel(cone, np.pi / 2, np.radians(48), 1.0)
    sash = tailor.belt(top, width=0.070, ease=0.0045)
    sewn_to(top, [sash], 3)
    for obj in (sash, top):
        settle_waist(obj)
    sewn_to(top, edges)
    sleeves = tailor.fitted('sleeves', 'tights', tailor.ARMS, [], 0.0026, opening=lambda co: np.minimum(tailor.sleeve_end(co, 0.97), -tailor.short_sleeves(co, 0.46)), frames=0)
    bands = sewn_to(sleeves, [tailor.tape('sleeveBand', 'collar', loop, tailor.arm_axis(loop), 0.012) for loop in tailor.loops(sleeves)])
    wrap, scarf_bones = scarf()
    return Clothes([top, *edges, *briefs, front, back, sash, *wrap, *forehead_plate()], [sleeves, *bands, *stockings('collar'), *handwear()], {**bones, **scarf_bones}, swinging=[front, back, *wrap[1:]])
