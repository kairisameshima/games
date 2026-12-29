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
from closet.uniform import feather, hanging_panel, remove_skin_under_shorts, skirt_cone, stockings, tight_shorts
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist

SHORTS_TOP, SHORTS_HEM = 0.990, 0.795
TAILS_HEM, TAILS_FLARE = 0.480, 0.22
COAT_GAP = 0.006


def corset_opening(co: np.ndarray) -> np.ndarray:
    """A heart line in front. Behind, where the coat hides it, it ends just above the belt, or it would come through the coat when she bends."""
    back = 1.300 - 0.255 * rig.smoothstep(-0.015, 0.035, co[:, 1]) - co[:, 2]
    return np.minimum(devil_cut.sweetheart(co), back)


def coat_opening(co: np.ndarray) -> np.ndarray:
    """Open all the way down in front, wider toward the hem."""
    front = np.where(co[:, 1] < -0.02, np.abs(co[:, 0]) - 0.058 - 0.16 * np.clip(1.25 - co[:, 2], 0, 1), 1.0)
    return np.minimum(front, tailor.sleeve_end(co, 0.88))


def long_coat(corset: bpy.types.Object, under: list[bpy.types.Object]) -> tuple[list[bpy.types.Object], bpy.types.Object, tailor.Bones]:
    """`under` is everything that the coat has to clear."""
    body = tailor.fitted('coat', 'coat', (*tailor.TORSO, *tailor.ARMS), [tailor.above(0.975)], 0.0125, opening=coat_opening, frames=0)
    # The corset spans the hollow of her back, and the coat would dip into it there.
    co = rig.positions(body.data)
    trunk = tailor.armhole(co) > 0
    co[trunk] = parts.clear(co[trunk], parts.surface_tree(*under), COAT_GAP)
    rig.place(body.data, co)
    edges = [tailor.tape('coatEdge', 'lining', loop, np.array([0, -0.3, 0.95]) if abs(loop[:, 0].mean()) < 0.08 else tailor.arm_axis(loop), 0.012, 0.0036, 140) for loop in tailor.loops(body)]
    cuffs = [tailor.tape('cuff', 'lining', loop, tailor.arm_axis(loop), 0.052, 0.0090) for loop in tailor.loops(body) if abs(loop[:, 0].mean()) > 0.1]
    tails, bones = hanging_panel(skirt_cone(corset, TAILS_HEM, TAILS_FLARE, 0.013), np.pi / 2, np.radians(122), 1.0, 0.10, 81)
    parts.label(tails, 'frill')
    return [body, *sewn_to(body, [*edges, *cuffs])], tails, bones


def tricorn() -> list[bpy.types.Object]:
    """The brim is folded up on three sides and leaves a point in front."""
    turn = np.linspace(0, 2 * np.pi, 120, endpoint=False)
    foot = np.array([gear.helmet_point(np.array(a), np.array(0.84), -0.003) for a in turn])
    out = np.stack([np.cos(turn), np.sin(turn), np.zeros(len(turn))], 1)
    corner = (0.5 + 0.5 * np.cos(3 * (turn + np.pi / 2))) ** 1.4
    wide, lift = 0.018 + 0.066 * corner, 0.088 - 0.046 * corner
    profile = [(0.0, 0.0028), (0.35, 0.0028), (0.7, 0.0026), (0.96, 0.0020), (1.0, 0.0), (0.96, -0.0020), (0.7, -0.0026), (0.35, -0.0028), (0.0, -0.0028)]
    # Thickness is measured sideways where the brim stands up.
    rows = [foot + out * (wide * np.sin(share * np.pi / 2) - thick)[:, None] + np.outer(lift * share ** 1.5, tailor.UP) for share, thick in profile]
    brim = parts.grid('tricorn', 'cape', np.array(rows), wrap=True)
    crown = parts.grid('crown', 'cape', np.array([[gear.helmet_point(np.array(a), np.array(t), -0.004) for a in turn[::2]] for t in np.linspace(0.90, 0.04, 14)]), wrap=True, close_ends=True)
    root = gear.helmet_point(np.array(np.radians(28)), np.array(0.70), -0.012)
    plumes = [feather(root + [0, 0.006 * i, 0.004 * i], np.array([0.34 + 0.10 * i, 0.85, 0.62 - 0.22 * i]), np.array([0.75, -0.35, 0.40]), 0.215 - 0.030 * i, 0.027, -0.30) for i in range(3)]
    return [parts.rigid(obj, 'head') for obj in (brim, crown, parts.join('plume', plumes))]


def build() -> Clothes:
    without_jacket_and_shorts()
    corset = tailor.fitted('corset', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [tailor.above(0.972)], 0.0054, opening=corset_opening, hips=0.009, slack=0.004, bending=11.0, frames=14)
    top_edge = [tailor.tape('edge', 'collar', loop, np.array([0, -0.2, 0.98]), 0.010, 0.0034, 96) for loop in tailor.loops(corset) if loop[:, 2].mean() > 1.05]
    shorts = tight_shorts(SHORTS_TOP, SHORTS_HEM)
    coat, tails, bones = long_coat(corset, [corset, *top_edge])
    belt = tailor.belt(corset, width=0.046, ease=0.0045)
    buckle = tailor.aim(tailor.boss('buckle', 0.030, 0.026, 0.008, 0.45), *tailor.front_of(belt, 0.0, tailor.WAIST))
    for obj in (belt, buckle):
        sewn_to(corset, [obj], 3)
        settle_waist(obj)
    for obj in (corset, *coat):
        settle_waist(obj)
    sewn_to(corset, top_edge)
    legs = stockings('collar')
    band, pendant = tailor.choker()
    parts.label(band, 'ribbon')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    clothes = Clothes([corset, *top_edge, *shorts, *coat, tails, belt, buckle, *necklace, *tricorn()], [*legs, *handwear(guards=False)], bones, swinging=[tails])
    remove_skin_under_shorts(SHORTS_TOP, SHORTS_HEM)
    return clothes
