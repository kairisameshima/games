import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import sewn_to
from outfits.shared.suits import on_skin
from outfits.shared.velvet import FRONT


def suspender(sock: bpy.types.Object, width: float, *, heart: bool = False) -> list[bpy.types.Object]:
    body = bpy.data.objects['body']
    skin = parts.surface_tree(body, sock)
    # The strap continues under the shorts. It must reach the waist when the
    # player changes to a higher leg opening without changing the rig.
    guide = parts.spline([[0.100, -0.103, 0.979], [0.130, -0.104, 0.874], [0.115, -0.125, 0.765],
                          [0.092, -0.116, 0.696], [0.079, -0.109, 0.637]], 64)
    path, normals = on_skin(skin, guide, 0.0032)
    for _ in range(4):
        path[1:-1] = 0.25 * path[:-2] + 0.50 * path[1:-1] + 0.25 * path[2:]
    ribbon = parts.tube('suspender', 'rope', path, width, 0.0017, normals, 8, power=0.46)
    i = int(np.argmin(np.abs(path[:, 2] - 0.712)))
    out = normals[i]
    up = path[i - 1] - path[i + 1]
    up /= np.linalg.norm(up)
    side = np.cross(out, up)
    side /= np.linalg.norm(side)
    c = path[i] + 0.0023 * out
    theta = np.linspace(0, 2 * np.pi, 31)
    u, v = np.cos(theta), np.sin(theta)
    loop = c + np.outer(np.sign(u) * np.abs(u) ** 0.37, side) * (width + 0.0018) + np.outer(np.sign(v) * np.abs(v) ** 0.37, up) * 0.005
    slider = parts.tube('slider', 'clasp', loop, 0.0016, 0.0016, out, 7, caps=False)
    centre = path[-1] + 0.006 * FRONT
    tab = tailor.heart('pull', 0.016, 0.004) if heart else tailor.boss('clip', 0.0068, 0.010, 0.0035, 0.49, 16)
    buckle = tailor.aim(tab, centre, normals[-1])
    return sewn_to(body, [ribbon, slider, buckle], 1)
