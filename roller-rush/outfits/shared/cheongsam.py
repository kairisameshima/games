import bpy
import numpy as np

import garments as tailor
import gear
import hair
import parts
import rig
from outfits.bunny.cut import dress_collar
from outfits.shared.velvet import FRONT


def clasp(centre: np.ndarray, out: np.ndarray) -> list[bpy.types.Object]:
    side = np.cross(tailor.UP, out)
    side /= np.linalg.norm(side)
    up = np.cross(out, side)
    theta = np.linspace(0, 2 * np.pi, 24)
    pieces = []
    for sign in (1, -1):
        for slope in (-0.48, 0, 0.48):
            reach = (0.013 - 0.009 * abs(slope)) * (1 + np.cos(theta))
            loop = centre + np.outer(reach * sign, side) + np.outer(0.003 * np.sin(theta) + slope * reach, up)
            pieces.append(parts.tube('frog', 'clasp', loop, 0.00156, 0.0015, out, 7, caps=False))
    rim = tailor.aim(tailor.boss('stud', 0.009, 0.009, 0.004, steps=20), centre + 0.0015 * out, out)
    stone = tailor.aim(tailor.boss('jade', 0.0064, 0.0064, 0.0037, steps=20), centre + 0.005 * out, out)
    parts.label(stone, 'mask')
    return [*pieces, rim, stone]


def neckpiece() -> list[bpy.types.Object]:
    collar = dress_collar()
    co = rig.positions(collar.data)
    centre = np.array([0, co[:, 1].min() - 0.003, co[:, 2].mean()])
    return [collar, *(parts.rigid(piece, 'neck') for piece in clasp(centre, FRONT))]


def chignon(sign: int) -> list[bpy.types.Object]:
    root = np.array([sign * 0.052, 0.091, 1.458])
    pieces = []
    for i in range(10):
        t = np.linspace(0, 1, 18)
        a = np.pi * (0.2 * i + t * 0.64)
        radius = 0.044 * np.sin(np.pi * (0.09 + 0.87 * t))
        path = root + np.stack([radius * np.cos(a), 0.042 - 0.097 * t, radius * np.sin(a)], 1)
        pieces.append(hair.lock(path, 0.021, 0.016, np.stack([np.cos(a), np.zeros_like(t), np.sin(a)], 1), 0.74, 0.59, 8))
    for side in (-1, 1):
        wisp = parts.spline([[0.085, -0.058, 1.568], [0.089, -0.086, 1.503], [0.094, -0.090, 1.448],
                             [0.080, -0.077, 1.404], [0.073, -0.084, 1.383]], 23)
        pieces.append(hair.lock(wisp * [side, 1, 1], 0.009, 0.006, FRONT))
    shaft = root + np.outer(np.linspace(-0.093, 0.127, 12), [0.83 * sign, 0.23, 0.50])
    pin = parts.tube('pin', 'clasp', shaft, 0.0029, 0.0029, FRONT, 10)
    pearl = gear.revolve('pearl', 'mask', [(0.011 * np.sin(a), 0.011 * np.cos(a)) for a in np.linspace(0, np.pi, 14)], tuple(shaft[-1]), 'Z', 18)
    return [parts.rigid(piece, 'head') for piece in [*pieces, pin, pearl]]
