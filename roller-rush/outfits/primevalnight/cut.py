import bpy
import numpy as np

import garments as tailor
import parts
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.primeval import back_harness, bando_top, cat_eye_glasses, cat_necklace, jaguar_badge
from outfits.shared.uniform import covered_briefs, hanging_panel, skirt_cone, smooth_skirt
from sew import settle_waist

HEM, FLARE, ROOM = 0.630, 0.33, 0.0055
UNDER_HEM, UNDER_FLARE = 0.716, 0.26
# The two suede points flank the slit at the left hip, leaving the jaguar hem on show.
PETALS = ((154.0, 153.0, 0.62, 0.48, 'skirt'), (303.0, 54.0, 0.92, 0.92, 'frill'))


def petal_wrap(briefs: bpy.types.Object) -> tuple[list[bpy.types.Object], bpy.types.Object, dict]:
    """Overlapping suede petals wrapped around the hip, uneven like a tied sarong, over a shorter leopard underskirt."""
    cone = skirt_cone(briefs, HEM, FLARE, ROOM)
    petals, bones = [], {}
    for middle, half, length, point, coat in PETALS:
        petal, petal_bones = hanging_panel(cone, np.radians(middle), np.radians(half), length, point, 81)
        parts.label(petal, coat)
        petals.append(petal)
        bones.update(petal_bones)
    under, under_bones = smooth_skirt(briefs, UNDER_HEM, UNDER_FLARE, 0.0)
    parts.label(under, 'trousers')
    bones.update(under_bones)
    return petals, under, bones


def hip_fringe(belt: bpy.types.Object) -> tuple[bpy.types.Object, np.ndarray, np.ndarray]:
    """A knot of suede fringe trailing from the hip, where the longest petal is tied."""
    root, out = tailor.front_of(belt, 0.088, tailor.WAIST)
    root += 0.009 * out
    along = np.array([0.0, 0.0, -1.0])
    across = np.cross(out, along)
    strips = []
    for i in range(9):
        side = (i / 8 - 0.5) * 2
        start = root + across * side * 0.020
        length = 0.078 + 0.012 * np.sin(i * 2.1)
        path = np.array([start + along * v * length + out * (v * 0.046 + 0.0035 * np.sin(v * 4)) for v in np.linspace(0, 1, 6)])
        strips.append(parts.tube(f'fringe{i}', 'skirt', path, 0.0026, 0.0009, out, 6))
    return parts.join('hipFringe', strips), root, out


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    top, top_edges = bando_top()
    briefs = covered_briefs('trousers')
    petals, under, bones = petal_wrap(briefs[0])
    belt = tailor.belt(body, width=0.028, ease=0.013)
    fringe, hip_root, hip_out = hip_fringe(belt)
    clasp = tailor.aim(jaguar_badge(0.020), hip_root, hip_out)
    for obj in (belt, clasp):
        sewn_to(body, [obj], 3)
        settle_waist(obj)
    sewn_to(body, [fringe], 2)
    kneepads = legwear(body, socks=False)
    clothes = Clothes([top, *top_edges, *petals, under, belt, clasp, fringe, *briefs, *cat_necklace(), *cat_eye_glasses(), *back_harness()],
                      [*kneepads, *handwear(guards=False)], bones, swinging=[*petals, under])
    return clothes
