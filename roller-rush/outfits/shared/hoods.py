import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import sewn_to
from outfits.shared.velvet import FRONT


def raised_hood(trim: str, loft: float) -> list[bpy.types.Object]:
    turn = np.linspace(-np.pi / 2, np.pi * 1.5, 96, endpoint=False)
    face = -np.sin(turn)
    out = np.stack([np.cos(turn), -face, np.zeros(len(turn))], axis=1)
    dome = [gear.HELMET + 1.101 * (gear.helmet_point(turn, s) - gear.HELMET) for s in np.linspace(0.018, 1, 17)]
    # Below the helmet the sides come forward around the cheeks. The opening
    # continues under the hair at the nape rather than through the neck.
    brow = rig.smoothstep(0.42, 0.9, face)
    lip = dome[-1].copy()
    lip[:, 2] = 1.353 + 0.210 * brow + 0.012 * face
    lip[:, 1] -= 0.018 * (1 - brow)
    lip[:, 0] *= 0.88 + 0.16 * brow
    rows = [dome[0] * [0, 0, 1] + [0, gear.HELMET[1], 0], *dome]
    for t in np.linspace(0, 1, 13)[1:]:
        ease = (0.012 + 0.005 * np.sin(9 * turn)) * np.sin(t * np.pi) * (1 - brow)
        rows.append((1 - t) * dome[-1] + t * lip + ease[:, None] * out)
    hood = parts.grid('hood', 'lining', np.array(rows), wrap=True, flip=True)
    tailor.weld(hood)
    path = parts.resample(lip, 152, 2)
    normal = path - gear.HELMET
    normal[:, 2] *= 0.36
    path = np.vstack([path, path[:1]])
    normal = np.vstack([normal, normal[:1]])
    edging = parts.tube('hoodRoll', trim, path, loft, loft * 0.88, normal, 12, caps=False)
    if trim == 'fur':
        parts.shell_mesh(edging, np.random.default_rng(17).uniform(-0.18, 0.28, len(edging.data.vertices)) * loft)
    return [parts.rigid(obj, 'head') for obj in (hood, edging)]


def front_zip(suit: bpy.types.Object, top: float, bottom: float, pull: bpy.types.Object) -> list[bpy.types.Object]:
    face = parts.surface_tree(suit)
    rows = []
    for z in np.linspace(top, bottom, 56):
        row = []
        for x in np.linspace(-0.010, 0.010, 5):
            point, normal, _, _ = face.ray_cast((x, -0.4, z), -FRONT)
            row.append(np.array(point) + 0.003 * np.array(normal))
        rows.append(row)
    tape = parts.grid('zipper', 'zip', np.array(rows))
    anchor = rows[1][2] + [0, -0.006, 0]
    slider = tailor.aim(tailor.boss('slider', 0.008, 0.010, 0.005, 0.52, 16), anchor, FRONT)
    tailor.aim(pull, anchor + [0, -0.009, -0.017], FRONT)
    return sewn_to(suit, [tape, slider, pull])
