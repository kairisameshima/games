import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.acidrain import back_patch, boot_covers, sheer
from outfits.shared.bob import bob
from outfits.shared.bow import puffed
from outfits.shared.uniform import bind_edges, remove_skin_under_shorts, skirt_cone

SHORTS_TOP, SHORTS_HEM = 0.998, 0.705
POCKET_ROOT_Z = 0.850
POCKET_SPEC = (0.102, 0.051, 0.009)


def pocket_outline(share: np.ndarray) -> np.ndarray:
    return 1.0 - 0.18 * np.clip((share - 0.80) / 0.20, 0, 1) ** 2


def parka() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('parka', 'coat', (*tailor.TORSO, *tailor.ARMS), [tailor.above(0.984)], 0.019,
                        opening=lambda co: tailor.sleeve_end(co, 0.85), hips=0.021, slack=0.028, bending=7.5, frames=14)
    sheer(top)
    edges = bind_edges(top, 0.014)
    path = np.array([tailor.front_of(top, 0, z)[0] for z in np.linspace(1.00, 1.318, 36)])
    zip_tape = parts.tube('zipper', 'collar', path - [0, 0.002, 0], 0.0072, 0.003, np.array([0, -1.0, 0]), 8)
    return top, [*edges, *sewn_to(top, [zip_tape])]


def storm_flap(under: bpy.types.Object) -> tuple[bpy.types.Object, list[bpy.types.Object], tailor.Bones]:
    """The parka extends over both thighs as one panel, not as two shorts legs."""
    cone = skirt_cone(under, 0.745, 0.16, 0.005)
    turn = np.linspace(0, 2 * np.pi, 120, endpoint=False)
    down = np.linspace(0, 1, len(cone.z))
    rows = cone.at(turn)
    panel = sheer(parts.grid('parkaFlap', 'coat', rows, wrap=True, flip=True))
    bones = tailor.swing(panel, cone, np.tile(turn, len(down)), np.repeat(down, len(turn)))
    hem = tailor.tape('stormHem', 'collar', rows[-1], tailor.UP, 0.015, 0.0035)
    tape = parts.tube('stormZip', 'collar', rows[:, 90] - [0, 0.002, 0], 0.0072, 0.003, np.array([0, -1.0, 0]), 8)
    return panel, sewn_to(panel, [tape, hem]), bones


def front_pocket(jacket: bpy.types.Object) -> list[bpy.types.Object]:
    hit, normal, _, _ = parts.surface_tree(jacket).ray_cast(Vector((0.102, -0.5, POCKET_ROOT_Z)), Vector((0, 1, 0)))
    out = np.array(normal)
    along = tailor.UP - out * (tailor.UP @ out)
    along /= np.linalg.norm(along)
    across = np.cross(out, along)
    root = np.array(hit) - along * (POCKET_SPEC[0] * 0.59) + out * 0.008
    pocket = sheer(puffed('frontPocket', 'coat', root, along, across, *POCKET_SPEC, pocket_outline))
    flap = puffed('frontFlap', 'collar', root + along * (POCKET_SPEC[0] - 0.006) + out * (POCKET_SPEC[2] + 0.003), -along, -across,
                  0.017, POCKET_SPEC[1] * 1.04, 0.003, pocket_outline, bend=0.010)
    return sewn_to(jacket, [pocket, flap, *(parts.mirrored(obj, obj.name + 'R') for obj in (pocket, flap))])


def hood(jacket: bpy.types.Object) -> list[bpy.types.Object]:
    """A loose, dropped hood lying open between her shoulder blades, drawn shut with a cord and toggle."""
    rows = []
    arc = np.linspace(-1.98, 1.98, 43)
    for t in np.linspace(0, 1, 12):
        spread = 0.102 + 0.018 * np.sin(t * np.pi)
        y = 0.129 + 0.012 * np.sin(t * np.pi)
        rows.append(np.stack([np.sin(arc) * spread, np.cos(arc) * y - 0.008, 1.380 - t * 0.087 - (0.050 + 0.02 * t) * np.sin(arc)**2], 1))
    flap = sheer(parts.grid('hoodFlap', 'coat', np.array(rows)))
    piping = parts.tube('hoodTrim', 'collar', rows[0], 0.006, 0.005, tailor.UP, 10)
    return sewn_to(jacket, [flap, piping])


def biker_shorts() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    shorts = tailor.fitted('shorts', 'trousers', (rig.BELLY, rig.THIGH), [tailor.below(SHORTS_TOP), tailor.above(SHORTS_HEM)], 0.0036, hips=0.009, legs=0.007, slack=0.006, bending=9.0, frames=14)
    bands = [tailor.tape('waistband' if loop[:, 2].mean() > 0.8 else 'legHem', 'belt', loop, tailor.UP, 0.022 if loop[:, 2].mean() > 0.8 else 0.009, 0.0030) for loop in tailor.loops(shorts)]
    return shorts, sewn_to(shorts, bands)


def build() -> Clothes:
    without_jacket_and_shorts()
    top, top_edges = parka()
    lining = tailor.fitted('stormSuit', 'suit', tailor.TORSO, [tailor.above(0.974)], 0.005, opening=tailor.armhole, frames=0)
    shorts, shorts_trim = biker_shorts()
    patch = back_patch(top, 1.169, 0.195, 0.15)
    panel, panel_edges, bones = storm_flap(top)
    shell = [top, *top_edges, *hood(top), patch, *boot_covers(), panel, *panel_edges, *front_pocket(panel)]
    clothes = Clothes([lining, shorts, *shorts_trim, *shell], [*legwear(shorts, socks=False), *handwear(guards=False)],
                      bones, swinging=shell, braids=bob(0.006))
    remove_skin_under_shorts(SHORTS_TOP, SHORTS_HEM)
    return clothes
