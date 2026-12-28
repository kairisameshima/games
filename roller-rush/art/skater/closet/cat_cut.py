import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import parts
import rig
import trims
from closet import devil_cut, tide_cut
from closet.kitsune_cut import collar_with_bell
from closet.uniform import fluff, leg_warmers, remove_skin_under_shorts, tight_shorts
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import blend

SHORTS_TOP, SHORTS_HEM = 0.965, 0.800
TAIL_LINKS = 6
EAR_SIZE = 1.3


def fur_top() -> list[bpy.types.Object]:
    """A strapless band with a roll of fur along both edges."""
    top = tailor.fitted('top', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0040, opening=tide_cut.top_edges, frames=0)
    rolls = [fluff('topFur', loop, tailor.UP, 0.0085) for loop in tailor.loops(top)]
    return [top, *sewn_to(top, rolls, 3)]


def tail() -> tuple[bpy.types.Object, tailor.Bones]:
    """A long tail that rises behind her and bends over at the tip."""
    root = np.array(rig.joints()['hips'][1]) + [0, 0.095, 0.0]
    path = parts.spline([root - [0, 0.03, 0], root + [0.010, 0.075, -0.035], root + [0.050, 0.160, -0.040], root + [0.100, 0.215, 0.060], root + [0.115, 0.225, 0.180], root + [0.160, 0.240, 0.265], root + [0.215, 0.250, 0.250]], 64)
    share = np.linspace(0, 1, 64)
    ragged = np.random.default_rng(3).uniform(-0.0008, 0.0014, 64)
    thick = devil_cut.PathShape(share, 0.0155 + 0.0070 * share + ragged - 0.016 * np.clip((share - 0.90) / 0.10, 0, 1) ** 2)
    obj = parts.tube('tail', 'fur', path, thick, thick, np.array([1.0, 0, 0.2]), 14)
    names = [f'tailHips_cat_{i + 1}' for i in range(TAIL_LINKS)]
    devil_cut.chain_weights(obj, path, names)
    return obj, devil_cut.chain_bones(names, 'hips', path)


def ear() -> bpy.types.Object:
    obj = tailor.cat_ear()
    co = rig.positions(obj.data)
    foot = np.array([co[:, 0].mean(), co[:, 1].mean(), co[:, 2].min()])
    rig.place(obj.data, foot + (co - foot) * EAR_SIZE)
    return parts.rigid(obj, 'head')


def wrist_fur() -> bpy.types.Object:
    wrist, elbow = np.array(rig.joints()['handL'][1]), np.array(rig.joints()['foreL'][1])
    axis = (elbow - wrist) / np.linalg.norm(elbow - wrist)
    side = np.array([0, 1.0, 0])
    ring = trims.around(parts.surface_tree(bpy.data.objects['body']), wrist + axis * 0.014, side, np.cross(axis, side), 48, 0.030)
    roll = fluff('wristFur', ring, axis, 0.0135)
    blend(roll, {'foreTwistL': 0.6, 'handL': 0.4})
    return roll


def build() -> Clothes:
    without_jacket_and_shorts()
    top = fur_top()
    shorts = tight_shorts(SHORTS_TOP, SHORTS_HEM)
    warmers = leg_warmers(0.430, 0.0090)
    cuffs = sewn_to(warmers, [fluff('legFur', loop, tailor.UP, 0.0130) for loop in tailor.loops(warmers) if loop[:, 2].mean() > 0.3])
    swish, bones = tail()
    clothes = Clothes([*top, *shorts, *collar_with_bell(), swish], [warmers, *cuffs, wrist_fur(), *handwear(guards=False), ear()], bones, swinging=[swish])
    remove_skin_under_shorts(SHORTS_TOP, SHORTS_HEM)
    return clothes
