import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import parts
import rig
from closet import darkelf_cut, tide_cut
from closet.uniform import coins, covered_briefs, hanging_panel, skirt_cone
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist

VEIL_HEM, VEIL_FLARE, VEIL_ROOM = 0.470, 0.17, 0.002
# Where around her each veil hangs, how far it reaches to both sides, and its share of the full length.
VEILS = ((-90, 19, 0.96), (90, 30, 1.0), (38, 17, 0.86), (142, 17, 0.86))


def arm_ring() -> bpy.types.Object:
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    axis = (elbow - shoulder) / np.linalg.norm(elbow - shoulder)
    ring = tailor.wrap('armRing', 'collar', bpy.data.objects['body'], shoulder + (elbow - shoulder) * 0.56, axis, [(0.0002, -0.007), (0.0032, -0.006), (0.0042, 0), (0.0032, 0.006), (0.0002, 0.007)], 44, 0.040, 0.075)
    return sewn_to(bpy.data.objects['body'], [ring], 1)[0]


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    top = tailor.fitted('top', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0040, opening=tide_cut.top_edges, frames=0)
    loops = tailor.loops(top)
    edges = sewn_to(top, [tailor.tape('edge', 'collar', loop, tailor.UP, 0.0070, 0.0030, 96) for loop in loops])
    chest_coins = coins(top, min(loops, key=lambda loop: loop[:, 2].mean()), 44, 0.0078)
    briefs = covered_briefs('trousers')
    cone = skirt_cone(briefs[0], VEIL_HEM, VEIL_FLARE, VEIL_ROOM)
    veils, bones = [], {}
    for middle, half, length in VEILS:
        veil, bones = hanging_panel(cone, np.radians(middle), np.radians(half), length)
        veils.append(veil)
    belt = tailor.belt(body, width=0.046, ease=0.0070)
    sewn_to(body, [belt], 3)
    settle_waist(belt)
    low = min(tailor.loops(belt), key=lambda loop: loop[:, 2].mean())
    hip_coins = coins(belt, low, 52, 0.0085)
    settle_waist(hip_coins)
    necklace = [parts.rigid(obj, 'neck') for obj in tailor.choker()]
    parts.label(necklace[0], 'collar')
    return Clothes([top, *edges, chest_coins, *tide_cut.straps(), *briefs, *veils, belt, hip_coins, *necklace, *darkelf_cut.forehead_gem()],
                   [arm_ring(), *tide_cut.bangles(), *handwear(guards=False)], bones, swinging=veils)
