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
from closet.uniform import covered_briefs, fluff, hat_cone, smooth_skirt, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist, slim_under_skirt

SKIRT_HEM, SKIRT_FLARE = 0.766, 0.36
# The hat falls over to her left.
HAT_LINE = [(0, -0.026, 1.578), (0, -0.020, 1.655), (0.012, 0.016, 1.728), (0.056, 0.058, 1.758), (0.112, 0.088, 1.728), (0.142, 0.100, 1.664)]
HAT_WIDTH = 0.127


def hat() -> list[bpy.types.Object]:
    cone, _ = hat_cone(HAT_LINE, HAT_WIDTH)
    turn = np.linspace(0, 2 * np.pi, 96, endpoint=False)
    rim = np.array([gear.helmet_point(np.array(a), np.array(0.88), -0.004) for a in turn])
    pompom = tailor.blob('pompom', 'fur', [(HAT_LINE[-1], (0.030, 0.030, 0.030))], 0.004, 1, 0)
    parts.shell_mesh(pompom, np.random.default_rng(9).uniform(-0.002, 0.004, len(pompom.data.vertices)))
    return [cone, *(parts.rigid(obj, 'head') for obj in (fluff('hatFur', rim, tailor.UP, 0.0190), pompom))]


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('dressTop', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [tailor.above(0.962)], 0.0054, opening=devil_cut.sweetheart, hips=0.010, slack=0.004, bending=11.0, frames=16)
    chest_fur = [fluff('chestFur', loop, tailor.UP, 0.0110) for loop in tailor.loops(top) if loop[:, 2].mean() > 1.05]
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE)
    hem = min(tailor.loops(skirt), key=lambda loop: loop[:, 2].mean())
    skirt_fur = sewn_to(skirt, [fluff('skirtFur', hem, tailor.UP, 0.0130)], 0)
    sash = tailor.belt(top, width=0.050, ease=0.0035)
    buckle = tailor.aim(tailor.boss('buckle', 0.031, 0.027, 0.008, 0.45), *tailor.front_of(sash, 0.0, tailor.WAIST))
    for obj in (sash, buckle):
        sewn_to(top, [obj], 3)
        settle_waist(obj)
    settle_waist(top)
    sewn_to(top, chest_fur)
    gloves, bands = devil_cut.long_gloves()
    upper = max(tailor.loops(gloves), key=lambda loop: loop[:, 2].mean())
    for obj in bands:
        bpy.data.objects.remove(obj)
    glove_fur = sewn_to(gloves, [fluff('gloveFur', upper, tailor.arm_axis(upper), 0.0100)])
    legs, *leg_bands = stockings('collar')
    band, pendant = tailor.choker()
    parts.label(band, 'ribbon')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    clothes = Clothes([top, *chest_fur, skirt, *skirt_fur, sash, buckle, *necklace, *covered_briefs('trousers'), *hat()], [legs, *leg_bands, gloves, *glove_fur, *handwear(guards=False)], bones,
                      swinging=[skirt, *skirt_fur])
    slim_under_skirt(SKIRT_HEM)
    return clothes
