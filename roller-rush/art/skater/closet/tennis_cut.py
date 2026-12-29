import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import parts
import rig
from closet.bodice import ankle_sock, behind, close_waist, helmet_band
from closet.uniform import covered_briefs
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import slim_under_skirt

# Middle of the racket's head and the end of its handle, across her back.
RACKET_HEAD, RACKET_GRIP = np.array([-0.048, 0, 1.105]), np.array([0.155, 0, 1.385])
HEAD_HALF = (0.076, 0.096)


def sleeveless(co: np.ndarray) -> np.ndarray:
    """Wide straps over the shoulders, and a V in front."""
    neck = np.where(co[:, 1] < -0.03, np.abs(co[:, 0]) - np.minimum(0.66 * (co[:, 2] - 1.196), 0.058), 1.0)
    return np.minimum(neck, tailor.armhole(co, 0.110, 0.092))


def racket(top: bpy.types.Object) -> bpy.types.Object:
    depth = max(behind(top, x, z)[1] for x, z in ((-0.09, 1.08), (0.0, 1.10), (0.0, 1.20), (0.06, 1.25), (-0.05, 1.17))) + 0.012
    centre, grip = RACKET_HEAD + [0, depth, 0], RACKET_GRIP + [0, depth, 0]
    way = (grip - centre) / np.linalg.norm(grip - centre)
    side, face = np.cross(way, [0, 1.0, 0]), np.array([0, 1.0, 0])
    turn = np.linspace(0, 2 * np.pi, 61)
    rim = centre + np.outer(np.cos(turn) * HEAD_HALF[1], way) + np.outer(np.sin(turn) * HEAD_HALF[0], side)
    foot, throat = centre + way * (HEAD_HALF[1] - 0.004), centre + way * (HEAD_HALF[1] + 0.052)
    pieces = [parts.tube('racketRim', 'chain', rim, 0.0056, 0.0078, face, 10)]
    pieces += [parts.tube('racketThroat', 'chain', np.linspace(foot + side * sign * 0.030 - way * 0.004, throat, 6), 0.0046, 0.0060, face, 8) for sign in (1, -1)]
    pieces.append(parts.tube('racketHandle', 'chain', np.linspace(throat - way * 0.006, grip, 14), lambda t: 0.0080 + 0.0040 * (t > 0.3), lambda t: 0.0076 + 0.0036 * (t > 0.3), face, 10))
    for long_way, across, count in ((way, side, 9), (side, way, 11)):
        reach, spread = (HEAD_HALF[1], HEAD_HALF[0]) if long_way is way else HEAD_HALF
        for v in np.linspace(-0.84, 0.84, count):
            half = reach * np.sqrt(1 - v * v)
            pieces.append(parts.tube('racketString', 'stud', np.array([centre + across * spread * v + long_way * half * end for end in (-1, 0, 1)]), 0.0011, 0.0011, face, 5, caps=False))
    return parts.rigid(parts.join('racket', pieces), 'chest')


def sweatband() -> bpy.types.Object:
    """A thick towelling band above the left wrist."""
    band = tailor.fitted('sweatband', 'lining', (rig.FOREARM,), [], 0.0058, opening=lambda co: np.minimum(tailor.sleeve_end(co, 0.90), -tailor.sleeve_end(co, 0.66)), frames=0)
    return band


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('dressTop', 'suit', tailor.TORSO, [tailor.above(0.962)], 0.0056, opening=sleeveless, hips=0.011, slack=0.006, bending=10.0, frames=16)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        if middle[2] > 1.05:
            edges.append(tailor.tape('edge', 'collar', loop, np.array([np.sign(middle[0]) * 0.93, 0, 0.36]) if abs(middle[0]) > 0.05 else np.array([0, -0.35, 0.94]), 0.011, 0.0034, 96))
    skirt, bones = tailor.skirt(top)
    sash = tailor.belt(top, width=0.034, ease=0.0035)
    close_waist(top, [sash], edges)
    hip = behind(sash, -0.075, tailor.WAIST)
    ball = parts.rigid(tailor.blob('ball', 'duck', [(tuple(hip + [-0.006, 0.020, -0.012]), (0.0270, 0.0270, 0.0270))], 0.0028, 2, 0), 'hips')
    visor = parts.rigid(tailor.peak(), 'head')
    clothes = Clothes([top, *edges, skirt, sash, ball, racket(top), visor, helmet_band(0.80, 0.030, 'belt'), *covered_briefs('trousers')],
                      [*ankle_sock(0.292, False), sweatband(), *handwear(guards=False)], bones, swinging=[skirt])
    slim_under_skirt(tailor.SKIRT_HEM)
    return clothes
