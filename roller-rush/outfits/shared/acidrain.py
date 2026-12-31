"""Shared gear for Acid Rain and its After Dark pair: clear vinyl boot covers and an applied back patch."""
import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
from dressing import sewn_to
from outfits.shared.bow import puffed

BOOT_COVER_TOP = 0.300
BOOT_COVER_EASE = 0.0050


def sheer(obj: bpy.types.Object) -> bpy.types.Object:
    obj.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', np.ones(len(obj.data.vertices), dtype=np.float32))
    return obj


def boot_covers() -> list[bpy.types.Object]:
    """Transparent gaiters sit over intact shins, including on the mirrored side."""
    cover = tailor.fitted('bootCover', 'tights', tailor.LEGS, [tailor.below(BOOT_COVER_TOP), tailor.above(tailor.BOOT_TOP - 0.006)], BOOT_COVER_EASE, frames=0)
    sheer(cover)
    top_loop = max(tailor.loops(cover), key=lambda p: p[:, 2].mean())
    cuff = tailor.tape('bootCuff', 'belt', top_loop, tailor.UP, 0.013, 0.0034)
    pull_root = top_loop[np.argmin(top_loop[:, 1])] + [0, -0.004, -0.004]
    pull = parts.tube('bootPull', 'belt', pull_root + np.outer(np.linspace(0, 1, 6), [0, -0.006, -0.020]), 0.0016, 0.0016, np.array([1.0, 0, 0]), 6)
    tag = tailor.aim(tailor.boss('bootTag', 0.0055, 0.0075, 0.0022, 0.5, 16), pull_root + [0, -0.007, -0.024], np.array([0, -1.0, -0.2]))
    parts.label(tag, 'stud')
    left = [cover, *sewn_to(cover, [cuff, pull, tag])]
    return [*left, *(parts.mirrored(obj, obj.name + 'R') for obj in left)]


def rect_outline(share: np.ndarray) -> np.ndarray:
    """Half width of a patch: a plain rounded rectangle."""
    return 1.0 - 0.3 * np.clip((share - 0.82) / 0.18, 0, 1) ** 2 - 0.3 * np.clip((0.18 - share) / 0.18, 0, 1) ** 2


def back_patch(surface: bpy.types.Object, height: float, width: float, tall: float) -> bpy.types.Object:
    """A flat opaque applique lying on an otherwise sheer coat, for a printed graphic to stand on."""
    tree = parts.surface_tree(surface)
    hit, normal, _, _ = tree.ray_cast(Vector((0, 0.5, height)), Vector((0, -1, 0)))
    out = np.array(normal)
    along = np.array([0.0, 0, 1.0]) - out * (np.array([0.0, 0, 1.0]) @ out)
    along /= np.linalg.norm(along)
    across = np.cross(out, along)
    root = np.array(hit) + out * 0.002 - along * (tall / 2)
    patch = puffed('backPatch', 'lining', root, along, across, tall, width / 2, 0.0028, rect_outline)
    return sewn_to(surface, [patch])[0]
