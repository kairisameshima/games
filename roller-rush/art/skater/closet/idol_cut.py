import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import parts
import rig
from closet import devil_cut
from closet.uniform import covered_briefs, hanging_panel, right_only, skirt_cone, smooth_skirt, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist, slim_under_skirt

SKIRT_HEM, SKIRT_FLARE = 0.772, 0.42
TRAIN_HEM, TRAIN_FLARE = 0.500, 0.24


def one_shoulder(co: np.ndarray) -> np.ndarray:
    """A heart line over the bust, and one broad strap over her left shoulder."""
    x, z = co[:, 0], co[:, 2]
    strap = np.minimum(0.030 - np.abs(x - 0.084), z - 1.19)
    return np.minimum(np.maximum(devil_cut.sweetheart(co), strap), tailor.armhole(co, 0.112, 0.096))


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('dressTop', 'suit', tailor.TORSO, [tailor.above(0.962)], 0.0054, opening=one_shoulder, hips=0.010, slack=0.004, bending=11.0, frames=16)
    edges = [tailor.tape('edge', 'collar', loop, np.array([0, -0.2, 0.98]) if abs(loop[:, 0].mean()) < 0.05 else np.array([0.93, 0, 0.36]), 0.009, 0.0034, 110)
             for loop in tailor.loops(top) if loop[:, 2].mean() > 1.05]
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE, 0.007)
    # A train that hangs from under the skirt and is open in front of her right leg.
    train, _ = hanging_panel(skirt_cone(top, TRAIN_HEM, TRAIN_FLARE, -0.002), np.radians(62), np.radians(98), 1.0, 0.42, 61)
    parts.label(train, 'frill')
    sash = tailor.belt(top, width=0.044, ease=0.0075)
    buckle = tailor.aim(tailor.heart('buckle', 0.024, 0.009), *tailor.front_of(sash, 0.0, tailor.WAIST))
    for obj in (sash, buckle):
        sewn_to(top, [obj], 3)
        settle_waist(obj)
    settle_waist(top)
    sewn_to(top, edges)
    gloves, bands = devil_cut.long_gloves()
    glove = right_only([gloves, *sewn_to(gloves, bands)])
    band, cup = tailor.headset()
    head = [parts.rigid(obj, 'head') for obj in (*band, *tailor.microphone())]
    choker, pendant = tailor.choker()
    parts.label(choker, 'ribbon')
    necklace = [parts.rigid(obj, 'neck') for obj in (choker, pendant)]
    clothes = Clothes([top, *edges, skirt, train, sash, buckle, *glove, *head, *necklace, *covered_briefs('trousers')],
                      [*stockings('collar'), *handwear(guards=False), *(parts.rigid(obj, 'head') for obj in cup)], bones, swinging=[skirt, train])
    slim_under_skirt(SKIRT_HEM)
    return clothes
