import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import parts
from closet import devil_cut, spy_cut
from closet.uniform import high_cut_suit, right_only, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts

JACKET_HEM = 1.120


def jacket_opening(co: np.ndarray) -> np.ndarray:
    """Cropped and open in front, with one long sleeve. The other arm is bare metal."""
    front = np.where(co[:, 1] < -0.02, np.abs(co[:, 0]) - 0.052, 1.0)
    sleeve = np.where(co[:, 0] > 0, tailor.sleeve_end(co, 0.93), tailor.short_sleeves(co, 0.20))
    # Her elbows hang lower than the hem, so only the body of the jacket is cropped.
    hem = np.where(tailor.armhole(co) > 0, co[:, 2] - JACKET_HEM, 1.0)
    return np.minimum(np.minimum(front, sleeve), hem)


def jacket() -> list[bpy.types.Object]:
    cloth = tailor.fitted('openJacket', 'coat', (*tailor.TORSO, *tailor.ARMS), [], 0.0125, opening=jacket_opening, frames=0)
    edges = [tailor.tape('jacketEdge', 'lining', loop, np.array([0, -0.3, 0.95]) if abs(loop[:, 0].mean()) < 0.08 else tailor.arm_axis(loop), 0.010, 0.0034, 128) for loop in tailor.loops(cloth)]
    return [cloth, *sewn_to(cloth, edges)]


def metal_arm() -> list[bpy.types.Object]:
    """The right arm, made for the left side and mirrored."""
    shell = tailor.fitted('metalArm', 'trousers', tailor.ARMS, [], 0.0024, opening=lambda co: np.minimum(tailor.sleeve_end(co, 0.98), -tailor.short_sleeves(co, 0.10)), frames=0)
    rings = sewn_to(shell, [tailor.tape('armRing', 'lining', loop, tailor.arm_axis(loop), 0.008, 0.0030) for loop in tailor.loops(shell)])
    return right_only([shell, *rings])


def build() -> Clothes:
    without_jacket_and_shorts()
    suit, edges = high_cut_suit(devil_cut.sweetheart)
    belt = tailor.belt(suit, width=0.040, ease=0.0010)
    buckle = tailor.aim(tailor.boss('buckle', 0.024, 0.018, 0.007, 0.5), *tailor.front_of(belt, 0.0, tailor.WAIST))
    sewn_to(suit, [belt], 3)
    sewn_to(belt, [buckle], 0)
    band, pendant = tailor.choker()
    bpy.data.objects.remove(pendant)
    parts.label(band, 'lining')
    return Clothes([suit, *edges, belt, buckle, *metal_arm(), *jacket(), parts.rigid(band, 'neck'), spy_cut.visor()], [*stockings('lining'), *handwear(guards=False)])
