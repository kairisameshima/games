import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.arms import long_gloves
from outfits.shared.chains import PathShape, chain_bones, chain_weights
from outfits.shared.headwear import helmet_horn
from outfits.shared.jewellery import collar_with_bell
from outfits.shared.suits import straps, top_edges
from outfits.shared.uniform import remove_skin_under_shorts, stockings, tight_shorts

SHORTS_TOP, SHORTS_HEM = 0.960, 0.800
HORN_SIZE = 0.62
TAIL_LINKS = 6


def small_horn() -> bpy.types.Object:
    horn = helmet_horn()
    foot = gear.helmet_point(np.array(np.radians(-28)), np.array(0.44), 0.006)
    rig.place(horn.data, foot + (rig.positions(horn.data) - foot) * HORN_SIZE)
    return horn


def ear() -> bpy.types.Object:
    """The left ear stands out from the helmet and droops at the tip."""
    root = gear.helmet_point(np.array(np.radians(6)), np.array(0.60), 0.008)
    path = parts.spline([root, root + [0.034, 0.000, 0.008], root + [0.070, -0.002, -0.002], root + [0.098, -0.004, -0.026]], 26)
    share = np.linspace(0, 1, 26)
    wide = PathShape(share, 0.026 * np.sin(np.pi * (0.14 + 0.82 * share)) ** 0.7)
    return parts.rigid(parts.tube('cowEar', 'fur', path, wide, lambda t: 0.0070 - 0.0045 * t, np.array([0.1, -1.0, 0.35]), 14), 'head')


def tail() -> tuple[bpy.types.Object, tailor.Bones]:
    """A thin tail that hangs down behind her, with a tuft at the end."""
    root = np.array(rig.joints()['hips'][1]) + [0, 0.095, 0.004]
    path = parts.spline([root - [0, 0.03, 0], root + [0, 0.055, 0.004], root + [0.016, 0.095, -0.075], root + [0.030, 0.100, -0.190], root + [0.010, 0.105, -0.300], root + [0.018, 0.120, -0.385]], 60)
    share = np.linspace(0, 1, 60)
    thick = PathShape(share, 0.0082 - 0.0025 * share + 0.020 * np.sin(np.pi * np.clip((share - 0.76) / 0.24, 0, 1)) ** 0.8)
    obj = parts.tube('tail', 'fur', path, thick, thick, np.array([1.0, 0, 0.1]), 12)
    names = [f'tailHips_cow_{i + 1}' for i in range(TAIL_LINKS)]
    chain_weights(obj, path, names)
    return obj, chain_bones(names, 'hips', path)


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('top', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0038, opening=top_edges, frames=0)
    edges = sewn_to(top, [tailor.tape('edge', 'collar', loop, tailor.UP, 0.0060, 0.0026, 96) for loop in tailor.loops(top)])
    shorts = tight_shorts(SHORTS_TOP, SHORTS_HEM)
    gloves, bands = long_gloves()
    sewn_to(gloves, bands)
    swish, bones = tail()
    clothes = Clothes([top, *edges, *straps(), *shorts, *collar_with_bell(), swish], [*stockings('collar'), gloves, *bands, *handwear(guards=False), small_horn(), ear()], bones, swinging=[swish])
    remove_skin_under_shorts(SHORTS_TOP, SHORTS_HEM)
    return clothes
