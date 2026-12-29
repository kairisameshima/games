import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
from closet.bodice import behind, close_waist
from closet.uniform import covered_briefs, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import slim_under_skirt

# Kinds of the plush pieces, for the painter.
PLUSH, PLUSH_EYE, PLUSH_NOSE, PLUSH_EAR = 0, 1, 2, 3


def plush_bunny(top: bpy.types.Object) -> list[bpy.types.Object]:
    """A backpack in the shape of a bunny's head. Its ears hang down to both sides."""
    root = behind(top, 0.0, 1.098)
    middle = root + [0, 0.030, 0]

    def lump(offset: tuple[float, float, float], size: tuple[float, float, float]) -> tuple[tuple[float, ...], tuple[float, float, float]]:
        return tuple(middle + offset), size

    head = tailor.blob('plush', 'duck', [lump((0, 0, 0), (0.088, 0.044, 0.072)), lump((0.050, 0.004, -0.022), (0.034, 0.034, 0.034)), lump((-0.050, 0.004, -0.022), (0.034, 0.034, 0.034)),
                                         *(lump((s * (0.062 + 0.034 * v), 0.004, 0.066 - 0.120 * v * v), (0.024, 0.017, 0.030)) for s in (1, -1) for v in np.linspace(0, 1, 6))], 0.0042, 5, PLUSH)
    eyes = [tailor.blob('plushEye', 'duck', [lump((x, 0.041, -0.010), (0.0100, 0.0060, 0.0125))], 0.0018, 1, PLUSH_EYE) for x in (0.040, -0.040)]
    nose = tailor.blob('plushNose', 'duck', [lump((0, 0.046, -0.024), (0.0085, 0.0050, 0.0060))], 0.0016, 1, PLUSH_NOSE)
    return [parts.rigid(obj, 'chest') for obj in (head, *eyes, nose)]


def ears() -> list[bpy.types.Object]:
    """Two long plush ears beside the band of the headset. The right one flops over."""
    out = []
    for sign, line in ((1.0, [(0, 0, -0.010), (0.016, 0.004, 0.060), (0.034, 0.010, 0.125), (0.044, 0.018, 0.180)]), (-1.0, [(0, 0, -0.010), (0.018, 0.0, 0.056), (0.050, -0.006, 0.092), (0.094, -0.012, 0.066)])):
        root = gear.helmet_point(np.array(0.0), np.array(0.40), 0.0) * [sign, 1, 1]
        path = root + parts.spline(line, 12) * [sign, 1, 1]
        width = 0.017 + 0.013 * np.sin(np.pi * np.linspace(0.06, 0.90, 12)) ** 0.8
        ear = tailor.blob('bunnyEar', 'duck', [(tuple(point), (half, 0.0115, half)) for point, half in zip(path, width)], 0.0036, 4, PLUSH_EAR)
        out.append(parts.rigid(ear, 'head'))
    return out


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('dressTop', 'suit', (*tailor.TORSO, *tailor.ARMS), [tailor.above(0.962)], 0.0054, opening=lambda co: tailor.sleeve_end(co, 0.97), hips=0.011, slack=0.006, bending=10.0, frames=16)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        if abs(middle[0]) > 0.15:
            edges.append(tailor.tape('cuff', 'collar', loop, tailor.arm_axis(loop), 0.016, 0.0034))
        elif middle[2] > 1.05:
            edges.append(tailor.tape('neckEdge', 'collar', loop, np.array([0, -0.35, 0.94]), 0.012, 0.0034))
    skirt, bones = tailor.skirt(top)
    sash = tailor.belt(top, width=0.042, ease=0.0032)
    buckle = tailor.aim(tailor.heart('buckle', 0.0235, 0.0085), *tailor.front_of(sash, 0.0, tailor.WAIST))
    chain = tailor.hip_chain(sash, skirt)
    clips = [tailor.aim(tailor.heart('clip', 0.0125, 0.0055), *tailor.front_of(top, x, 1.222)) for x in (0.058, -0.058)]
    close_waist(top, [sash, buckle], edges)
    sewn_to(top, clips, 0)
    sewn_to(skirt, [chain], 0)
    band, cup = tailor.headset()
    head = [*(parts.rigid(obj, 'head') for obj in (*band, *tailor.microphone())), *ears()]
    necklace = [parts.rigid(obj, 'neck') for obj in tailor.choker()]
    clothes = Clothes([top, *edges, *clips, skirt, sash, buckle, chain, *plush_bunny(top), *head, *necklace, *covered_briefs('trousers')],
                      [*stockings('collar'), *handwear(guards=False), *(parts.rigid(obj, 'head') for obj in cup)], bones, swinging=[skirt, chain])
    slim_under_skirt(tailor.SKIRT_HEM)
    return clothes
