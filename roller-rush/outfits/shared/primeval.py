"""Shared between Roller Rush (`primeval`) and its After Dark pair (`primevalnight`):
the leopard-print bando top, the gold jaguar medallion reused as badge/buckle/pendant,
cat-eye sunglasses pushed up on the helmet, and the bare-back harness worn at night.
"""
import bpy
import numpy as np

import garments as tailor
import parts
from dressing import sewn_to
from outfits.shared.headwear import perched_shades
from outfits.shared.suits import crossed_front, on_skin
from outfits.shared.uniform import bind_edges

# Bares the midriff well above the waist, whether worn under the jacket or alone.
BANDO_HEM = 1.100


def bando_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """A cross-wrapped leopard-print bando, bound at every open edge."""
    top = tailor.fitted('bando', 'suit', tailor.TORSO, [tailor.above(BANDO_HEM)], 0.0046, opening=crossed_front,
                        hips=0.007, slack=0.004, bending=12.0, frames=14)
    return top, bind_edges(top, 0.012)


def jaguar_badge(size: float = 0.018, power: float = 0.6) -> bpy.types.Object:
    """A small domed gold medallion stamped with a snarling cat head. Reused as the helmet pin,
    the necklace pendant, the belt buckle and the hip clasp of the After Dark wrap skirt."""
    return tailor.boss('jaguarBadge', size, size * 0.86, size * 0.34, power, 28)


def cat_eye_glasses() -> list[bpy.types.Object]:
    return perched_shades(upsweep=0.128)


def cat_necklace(size: float = 0.016) -> list[bpy.types.Object]:
    """The choker band with a jaguar medallion hanging at the chest instead of the usual heart."""
    band, old_pendant = tailor.choker()
    bpy.data.objects.remove(old_pendant)
    point, out = tailor.front_of(bpy.data.objects['body'], 0.0, 1.150)
    badge = tailor.aim(jaguar_badge(size), point + out * 0.006, out)
    return [parts.rigid(band, 'neck'), parts.rigid(badge, 'neck')]


def back_harness() -> list[bpy.types.Object]:
    """Two straps crossing low across her bare back, from each shoulder blade to the opposite hip,
    for the After Dark look."""
    body = bpy.data.objects['body']
    tree = parts.surface_tree(body)
    straps = []
    for sign in (1.0, -1.0):
        guide = np.array([(sign * 0.073, 0.085, 1.270), (sign * 0.024, 0.070, 1.140), (-sign * 0.065, 0.090, 1.005)])
        path, normals = on_skin(tree, parts.spline(guide, 30), 0.0040)
        straps.append(parts.tube('harnessStrap', 'strap', path, 0.0055, 0.0017, normals, 8))
    return sewn_to(body, straps, 2)
