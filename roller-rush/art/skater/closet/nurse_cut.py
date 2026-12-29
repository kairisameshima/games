import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
from closet.uniform import covered_briefs, slim_under_sleeves, smooth_skirt, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist, slim_under_skirt

SKIRT_HEM, SKIRT_FLARE = 0.745, 0.30
SLEEVE_SHARE = 0.44
BUTTON_HEIGHTS = (1.165, 1.120, 1.075)
# Where the cap sits on the helmet, from the crown (0) to the rim (1).
CAP_FOOT = 0.40


def dress_opening(co: np.ndarray) -> np.ndarray:
    """Short sleeves, and a V in front."""
    neck = np.where(co[:, 1] < -0.03, np.abs(co[:, 0]) - np.minimum(0.72 * (co[:, 2] - 1.192), 0.056), 1.0)
    return np.minimum(neck, tailor.short_sleeves(co, SLEEVE_SHARE))


def dress_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('dressTop', 'coat', (*tailor.TORSO, rig.UPPER_ARM), [tailor.above(0.962)], 0.0060, opening=dress_opening, reshape=tailor.wide_sleeves,
                        hips=0.011, slack=0.004, bending=11.0, frames=18)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        if middle[2] < 1.05:
            continue
        sleeve = abs(middle[0]) > 0.1
        edges.append(tailor.tape('sleeveBand' if sleeve else 'neckEdge', 'collar', loop, tailor.arm_axis(loop) if sleeve else np.array([0, -0.35, 0.94]), 0.014))
    return top, edges


def cap() -> bpy.types.Object:
    """A small folded cap on top of the helmet, tall in front and low behind."""
    way = np.linspace(0, 2 * np.pi, 72, endpoint=False)
    foot = gear.helmet_point(way, np.full(len(way), CAP_FOOT))
    middle = foot.mean(0)
    outward = (foot - middle) * [1, 1, 0]
    outward /= np.linalg.norm(outward, axis=1, keepdims=True)
    height = 0.030 + 0.034 * np.clip(-np.sin(way), 0, 1) ** 1.5
    rows = [foot + outward * 0.010 * v + np.outer(height * v - 0.004, [0, 0, 1.0]) for v in np.linspace(0, 1, 7)]
    brim = rows[-1]
    # Folded over at the top edge, with the crown a little lower inside.
    rows += [brim - outward * 0.004 + [0, 0, 0.0015], brim - outward * 0.008 - [0, 0, 0.006]]
    crown = middle + [0, 0, 0.034]
    rows += [rows[-1] + (crown - rows[-1]) * v for v in (0.35, 0.7, 0.97)]
    return parts.rigid(parts.grid('cap', 'frill', np.array(rows), wrap=True, close_ends=True), 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = dress_top()
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE)
    buttons = [tailor.aim(tailor.boss('button', 0.0070, 0.0070, 0.0036, steps=22), *tailor.front_of(top, 0.0, height)) for height in BUTTON_HEIGHTS]
    sash = tailor.belt(top, width=0.040, ease=0.0030)
    buckle = tailor.aim(tailor.heart('buckle', 0.0215, 0.0080), *tailor.front_of(sash, 0.0, tailor.WAIST))
    for obj in (sash, buckle):
        sewn_to(top, [obj], 3)
        settle_waist(obj)
    settle_waist(top)
    sewn_to(top, edges)
    sewn_to(top, buttons, 0)
    band, pendant = tailor.choker()
    parts.label(band, 'ribbon')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    clothes = Clothes([top, *edges, skirt, sash, buckle, *buttons, *covered_briefs('tights'), *necklace, cap()],
                      [*stockings('collar'), *handwear(guards=False)], bones, swinging=[skirt])
    slim_under_sleeves(SLEEVE_SHARE)
    slim_under_skirt(SKIRT_HEM)
    return clothes
