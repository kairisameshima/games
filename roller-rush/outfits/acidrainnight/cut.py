import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.acidrain import back_patch, boot_covers, sheer
from outfits.shared.bob import bob
from outfits.shared.suits import straps, top_edges
from outfits.shared.uniform import covered_briefs, smooth_skirt

CROP_HEM = 1.075
JACKET_GAP = 0.055
JACKET_EASE = 0.022

SKIRT_HEM, SKIRT_FLARE = 0.723, 0.54


def crop_opening(co: np.ndarray) -> np.ndarray:
    """Cropped short under the bust and left open down the middle, over the bikini top."""
    front = np.where(co[:, 1] < -0.02, np.abs(co[:, 0]) - JACKET_GAP, 1.0)
    sleeve = tailor.sleeve_end(co, 0.90)
    hem = np.where(np.abs(co[:, 0]) > 0.175, 1.0, co[:, 2] - CROP_HEM)
    return np.minimum(np.minimum(front, sleeve), hem)


def crop_jacket() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    jacket = tailor.fitted('cropJacket', 'coat', (*tailor.TORSO, *tailor.ARMS), [], JACKET_EASE, opening=crop_opening, hips=0.016, slack=0.065, bending=5.5, frames=20)
    sheer(jacket)
    trim = []
    for loop in tailor.loops(jacket):
        middle = loop.mean(0)
        axis = tailor.arm_axis(loop) if abs(middle[0]) > 0.15 else np.array([0, -0.3, 0.95])
        trim.append(tailor.tape('edge', 'collar', loop, axis, 0.016, 0.0030))
    return jacket, sewn_to(jacket, trim)


def bikini_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('bikiniTop', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0036, opening=top_edges, frames=0)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        axis = tailor.UP if abs(middle[0]) < 0.03 else np.array([np.sign(middle[0]) * 0.75, 0.0, 0.66])
        edges += sewn_to(top, [tailor.tape('edge', 'collar', loop, axis, 0.0055, 0.0024, 96)])
    return top, edges


def hip_pouch(skirt: bpy.types.Object) -> list[bpy.types.Object]:
    hit, normal, _, _ = parts.surface_tree(skirt).ray_cast(Vector((-0.38, -0.059, 0.939)), Vector((1, 0, 0)))
    out = np.array(normal)
    along = tailor.UP - out * (tailor.UP @ out)
    along /= np.linalg.norm(along)
    across = np.cross(out, along)
    root = np.array(hit)
    pouch = tailor.boss('hipPouch', 0.054, 0.042, 0.017, 0.4, 24)
    rig.place(pouch.data, rig.positions(pouch.data) @ np.stack([across, along, out]) + root + out * 0.004)
    parts.label(pouch, 'lining')
    return sewn_to(skirt, [pouch])


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    jacket, jacket_trim = crop_jacket()
    top, top_edges_trim = bikini_top()
    sash = tailor.belt(body, width=0.046, ease=0.009)
    sewn_to(body, [sash], 3)
    briefs = covered_briefs('trousers')
    skirt, bones = smooth_skirt(sash, SKIRT_HEM, SKIRT_FLARE, 0.0025)
    hem = min(tailor.loops(skirt), key=lambda row: row[:, 2].mean())
    piping = tailor.tape('vinylHem', 'collar', hem, tailor.UP, 0.016, 0.0032)
    sewn_to(skirt, [piping])
    patch = back_patch(jacket, 1.210, 0.192, 0.149)
    shell = [jacket, *jacket_trim, patch, sheer(skirt), piping, *hip_pouch(skirt), *boot_covers()]
    return Clothes([*shell, top, *top_edges_trim, *straps(), sash, *briefs],
                   [*legwear(body, socks=False), *handwear(guards=False)], bones, swinging=shell, braids=bob(0.006))
