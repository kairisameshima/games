"""Short tucked haircut: layered ends keep necklines, hoods and wing pins clear."""
import bpy
import numpy as np

import hair
import parts


def bob(flick: float) -> list[bpy.types.Object]:
    locks = []
    for i, turn in enumerate(np.linspace(-1.70, 1.70, 21)):
        out = np.array([np.sin(turn), np.cos(turn), 0])
        side = np.array([out[1], -out[0], 0])
        root = np.array([0.0, -0.026, 1.544]) + out * (0.085 + 0.014 * out[1]**2)
        drop = 0.151 - 0.029 * abs(out[0])**2 + 0.006 * np.sin(i * 3.7)
        path = parts.spline([root, root + out * 0.010 - [0, 0, 0.066],
                             root + out * 0.014 + side * 0.010 - [0, 0, drop * 0.72],
                             root + out * flick + side * 0.018 - [0, 0, drop]], 13)
        locks.append(parts.rigid(hair.lock(path, 0.023, 0.013, out, 0.82, 0.68, 8), 'head'))
    return locks
