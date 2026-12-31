import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bob import bob
from outfits.shared.bow import leaf_outline, puffed
from outfits.shared.pockets import pocket_outline
from outfits.shared.suits import bra_opening
from outfits.shared.uniform import bind_edges, covered_briefs, smooth_skirt

SKIRT_HEM, SKIRT_FLARE = 0.722, 0.38
BIB_X = 0.044


def bib_opening(co: np.ndarray) -> np.ndarray:
    """Slant from one shoulder down to the opposite ribs. Close around the waist."""
    x, y, z = co.T
    strap = 0.024 - np.abs(x - 0.085)
    front = 1.176 + 0.69 * x - z
    back = 1.099 + 0.53 * x - z
    panel = np.maximum(strap, np.where(y < -0.024, front, back))
    return np.minimum(panel, tailor.armhole(co, 0.137, 0.109))


def bib_zip(bib: bpy.types.Object, top: float, bottom: float) -> bpy.types.Object:
    """A metal zip down the centre of the bib."""
    surface = parts.surface_tree(bib)
    heights = np.linspace(top, bottom, 40)
    across = np.array([-0.0095, -0.0088, -0.0045, 0.0, 0.0045, 0.0088, 0.0095])
    rows = []
    for z in heights:
        row = []
        for dx in across:
            hit, normal, _, _ = surface.ray_cast(Vector((BIB_X + dx, -0.4, z)), Vector((0, 1, 0)))
            row.append(np.array(hit) + np.array(normal) * 0.003)
        rows.append(row)
    return parts.grid('zip', 'zip', np.array(rows))


def hip_pocket(skirt: bpy.types.Object) -> list[bpy.types.Object]:
    """A patch pocket with a corner of red bandanna tucked into it."""
    tree = parts.surface_tree(skirt)
    hit, normal, _, _ = tree.ray_cast(Vector((0.11, -0.4, 0.850)), Vector((0, 1, 0)))
    out = np.array(normal)
    along = tailor.UP - out * (tailor.UP @ out)
    along /= np.linalg.norm(along)
    across = np.cross(out, along)
    root = np.array(hit)
    pocket = puffed('hipPocket', 'skirt', root, along, across, 0.060, 0.038, 0.006, pocket_outline)
    corner_root = root + along * 0.048 + across * 0.026 + out * 0.017
    corner = puffed('bandannaCorner', 'ribbon', corner_root, -along * 0.86 + across * 0.44, across, 0.124, 0.033, 0.006, leaf_outline, 0.019)
    return sewn_to(skirt, [pocket, corner], 0)


def build() -> Clothes:
    """A white tank under a black denim pinafore, one strap over her left shoulder, a thin chain, and her own ink showing at the sleeve and the thigh."""
    without_jacket_and_shorts()
    tank = tailor.fitted('tank', 'suit', tailor.TORSO, [tailor.above(1.047)], 0.004, opening=bra_opening, frames=0)
    tank_edges = bind_edges(tank, 0.014)
    bib = tailor.fitted('bib', 'trousers', tailor.TORSO, [tailor.above(0.979)], 0.014, opening=bib_opening, frames=0)
    edges = [tailor.tape('bibEdge', 'denim_trim', loop, tailor.UP, 0.012, 0.0040) for loop in tailor.loops(bib)]
    zip_tape = bib_zip(bib, 1.171, 1.014)
    studs = [tailor.aim(tailor.boss('stud', 0.007, 0.007, 0.004, steps=14), *tailor.front_of(bib, x, 1.151)) for x in (0.018, 0.082)]
    skirt, bones = smooth_skirt(bib, SKIRT_HEM, SKIRT_FLARE)
    pocket = hip_pocket(skirt)
    necklace_band, pendant = tailor.choker()
    bpy.data.objects.remove(pendant)
    return Clothes([tank, *tank_edges, bib, *sewn_to(bib, edges), *sewn_to(bib, [zip_tape]), *sewn_to(bib, studs), skirt, *pocket,
                   parts.rigid(necklace_band, 'neck'), *covered_briefs('trousers')],
                   [*legwear(bpy.data.objects['body'], socks=False), *handwear(guards=False)], bones, swinging=[skirt, *pocket], braids=bob(-0.009))
