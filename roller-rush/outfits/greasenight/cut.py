import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bow import knot, leaf_outline, puffed
from outfits.shared.grease import hair_tie, shop_braid
from outfits.shared.pockets import pocket_outline
from outfits.shared.suits import bra_opening, strap
from outfits.shared.uniform import bind_edges, covered_briefs, smooth_skirt

TOP_HEM = 1.085
SKIRT_HEM, SKIRT_FLARE = 0.712, 0.24


def tank_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('tankTop', 'suit', tailor.TORSO, [tailor.above(TOP_HEM)], 0.0046, opening=bra_opening, hips=0.007, slack=0.004, bending=12.0, frames=14)
    return top, bind_edges(top, 0.016)


def suspenders(top: bpy.types.Object) -> list[bpy.types.Object]:
    """A Y-back harness: one strap from the waistband over each shoulder, joined at a rivet, and down to the skirt behind."""
    body = bpy.data.objects['body']
    tree = parts.surface_tree(top, body)
    joint = np.array(tree.ray_cast((0.0, 0.4, 1.210), (0, -1, 0))[0]) + [0, 0.008, 0]
    rivet = tailor.torus('yokeRivet', 'belt', joint, np.array([0, 1.0, 0]), 0.009, 0.0028, 0.0022, 24, 8)
    pieces = [rivet]
    for sign in (1.0, -1.0):
        pieces.append(strap(tree, [(sign * 0.077, -0.123, 1.012), (sign * 0.096, -0.140, 1.120),
                                    (sign * 0.092, -0.174, 1.205), (sign * 0.084, -0.099, 1.298),
                                    (sign * 0.081, -0.022, 1.355), (sign * 0.074, 0.060, 1.315), tuple(joint)], 0.0125))
    pieces.append(strap(tree, [tuple(joint), (0.0, 0.11, 1.134), (0.0, 0.11, 1.011)], 0.016))
    return sewn_to(body, pieces, 2)


def waist_tie(skirt: bpy.types.Object) -> list[bpy.types.Object]:
    """A sash knotted in front over the skirt's waistband."""
    # The skirt ends at the waist. The top half of the sash must follow the torso.
    body = bpy.data.objects['body']
    sash = tailor.belt(body, width=0.041, ease=0.010)
    knot_point, knot_normal = tailor.front_of(sash, -0.026, tailor.WAIST)
    tie = knot('belt', knot_point + knot_normal * 0.005, knot_normal, 0.016, 0.010)
    return sewn_to(skirt, [sash, tie], 3)


def leg_tie() -> list[bpy.types.Object]:
    """The kerchief hugs the thigh. Its two points fall to either side of the outside seam."""
    body = bpy.data.objects['body']
    centre = np.array([0.094, -0.012, 0.664])
    band = tailor.wrap('bandanaBand', 'ribbon', body, centre, tailor.UP,
                       [(0.0006, -0.017), (0.0055, -0.015), (0.0035, -0.007), (0.006, 0),
                        (0.0035, 0.007), (0.0055, 0.015), (0.0006, 0.017)], 56, 0.075, 0.14)
    hit, normal, _, _ = parts.surface_tree(band).ray_cast(Vector((0.36, -0.134, 0.664)), Vector((-1, 0.46, 0)))
    out = np.array(normal)
    along = np.cross(tailor.UP, out)
    root = np.array(hit) + out * 0.006
    tie = knot('ribbon', root, out, 0.014, 0.011)
    ends = [puffed('bandanaEnd', 'ribbon', root, -tailor.UP + along * lean + out * 0.13,
                   along, length, 0.021, 0.005, leaf_outline, 0.011) for lean, length in ((-0.55, 0.064), (0.48, 0.087))]
    return sewn_to(body, [band, tie, *ends], 2)


def back_pocket(skirt: bpy.types.Object, sign: float) -> list[bpy.types.Object]:
    """A flat patch pocket with the winged-gear badge, on one side of the seat."""
    tree = parts.surface_tree(skirt)
    hit, normal, _, _ = tree.ray_cast(Vector((sign * 0.070, 0.4, 0.800)), Vector((0, -1, 0)))
    out = np.array(normal)
    along = tailor.UP - out * (tailor.UP @ out)
    along /= np.linalg.norm(along)
    across = np.cross(out, along)
    pocket = puffed('backPocket', 'skirt', np.array(hit), along, across, 0.075, 0.042, 0.006, pocket_outline)
    return sewn_to(skirt, [pocket], 0)


def build() -> Clothes:
    """A cropped tank under mustard Y-back braces, a frayed denim mini, and a bandanna tied in her braid and around one thigh."""
    without_jacket_and_shorts()
    top, top_edges = tank_top()
    briefs = covered_briefs('trousers')
    skirt, bones = smooth_skirt(briefs[0], SKIRT_HEM, SKIRT_FLARE)
    pockets = [*back_pocket(skirt, 1.0), *back_pocket(skirt, -1.0)]
    tie = waist_tie(skirt)
    braces = suspenders(top)
    locks, hair_bones = shop_braid()
    thigh_bandana = leg_tie()
    return Clothes([top, *top_edges, skirt, *pockets, *tie, *braces, *hair_tie(), *thigh_bandana, *briefs],
                   [*legwear(bpy.data.objects['body'], socks=False), *handwear(guards=False)],
                   {**bones, **hair_bones}, swinging=[skirt, *pockets], braids=locks)
