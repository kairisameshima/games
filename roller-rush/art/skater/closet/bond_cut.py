import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import parts
import rig
from closet import spy_cut, tide_cut
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import join_thighs, settle_waist, stiffen


def dive_knife() -> list[bpy.types.Object]:
    """In its sheath on the right thigh, with the handle standing out at the top."""
    body = bpy.data.objects['body']
    pieces = spy_cut.holster(body)
    middle = rig.positions(pieces[-1].data).mean(0)
    foot = middle + [-0.002, 0, 0.046]
    handle = parts.tube('knifeHandle', 'hose', np.array([foot + [0, 0, 0.062 * v] for v in np.linspace(0, 1, 8)]), lambda t: 0.0095 + 0.0014 * np.sin(t * 25), 0.0070, np.array([-1.0, 0, 0]), 12)
    # `torus` cannot build a ring around an axis that points exactly up.
    guard = tailor.torus('knifeGuard', 'clasp', foot, np.array([0.02, 0, 1.0]), 0.0110, 0.0034, 0.0034, 20, 8)
    for obj in sewn_to(body, [handle, guard], 0):
        stiffen(obj)
    return [*pieces, handle, guard]


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    join_thighs(body)
    pieces, edges = tide_cut.bikini()
    belt = tailor.belt(body, width=0.042, ease=0.0030)
    buckle = tailor.aim(tailor.boss('buckle', 0.025, 0.024, 0.007, 0.5), *tailor.front_of(belt, 0.0, tailor.WAIST))
    for obj in (belt, buckle):
        sewn_to(body, [obj], 3)
        settle_waist(obj)
    clothes = Clothes([*pieces, *edges, *tide_cut.straps(), belt, buckle, *dive_knife(), spy_cut.visor()], [*tide_cut.bangles(), *handwear(guards=False)])
    tide_cut.remove_skin_under_briefs()
    return clothes
