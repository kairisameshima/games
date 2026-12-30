"""Pigtails that come forward over each shoulder, leaving the back of the outfit clear."""
import bpy
import numpy as np

import hair
import parts
from outfits.shared.chains import Bones, PathShape, chain_bones, chain_weights

# Behind the ear, over the shoulder, clear of the fitted chest, then back toward the waist.
CONTROLS = [(0.077, 0.023, 1.507), (0.104, 0.009, 1.449), (0.113, -0.070, 1.367),
            (0.137, -0.122, 1.317), (0.136, -0.166, 1.230), (0.142, -0.160, 1.124), (0.123, -0.150, 1.068)]


def tie(path: np.ndarray, t: float, radius: float) -> bpy.types.Object:
    i = round(t * (len(path) - 1))
    tangent = path[i + 1] - path[i - 1]
    tangent /= np.linalg.norm(tangent)
    line = path[i] + np.outer([-0.008, -0.006, -0.001, 0.001, 0.006, 0.008], tangent)
    size = PathShape(np.linspace(0, 1, len(line)), radius * np.array([0.86, 1.08, 1, 1, 1.08, 0.86]))
    return parts.tube('braidTie', 'scrunchie', line, size, size, np.array([1.0, 0.3, 0.0]), 12)


def bubbles(path: np.ndarray) -> list[bpy.types.Object]:
    t = np.linspace(0, 1, len(path))
    # Four rounded puffs, with the bands at the valleys, not the wide part of the hair.
    knots = np.array([0.105, 0.310, 0.505, 0.688, 0.867])
    phase = np.interp(t, knots, np.arange(len(knots)))
    width = (0.018 + 0.017 * np.abs(np.sin(phase * np.pi)) ** 0.72) * (1.1 - 0.34 * t)
    width += np.interp(t, [0, 0.105, 0.867, 0.92, 1], [0.007, 0, 0, 0.004, -0.011])
    size = PathShape(t, width)
    main = parts.tube('bubbles', 'hair', path, size, size, np.array([1.0, 0, 0]), 14)
    return [main, *(tie(path, u, size(u) + 0.003) for u in knots)]


def plait(path: np.ndarray) -> list[bpy.types.Object]:
    t = np.linspace(0, 1, len(path))
    # The strands gather under the helmet and open into the full plait just below its lip.
    scale = np.interp(t, [0, 0.044, 0.095, 0.12, 0.80, 0.87, 0.92, 1], [0.33, 0.43, 1.04, 1, 0.88, 0.64, 0.76, 0.13])
    tangent = np.gradient(path, axis=0)
    tangent /= np.linalg.norm(tangent, axis=1, keepdims=True)
    front = np.cross(tangent, [1.0, 0, 0])
    front /= np.linalg.norm(front, axis=1, keepdims=True)
    across = np.cross(front, tangent)
    width = PathShape(t, scale * 0.012)
    strands = []
    for k in range(3):
        phase = 2 * np.pi * (t * 3.35 + k / 3)
        # A figure-eight cross-section brings each strand over, then under its neighbour.
        offset = np.outer(np.sin(phase), [0.018]) * across + np.outer(np.sin(phase * 2), [0.009]) * front
        strands.append(parts.tube('plait', 'hair', path + offset * scale[:, None], width, width, front, 9))
    return [*strands, tie(path, 0.87, 0.021)]


def braids(bloom: bool) -> tuple[list[bpy.types.Object], Bones]:
    meshes, bones = [], {}
    for side, sign in (('L', 1), ('R', -1)):
        path = parts.spline(CONTROLS, 85) * [sign, 1, 1]
        names = [f'braid{side}{i}' for i in range(1, 8)]
        bones.update(chain_bones(names, 'head', path))
        locks = bubbles(path) if bloom else plait(path)
        rng = np.random.default_rng(11 if sign > 0 else 12)
        for i in range(5):
            drift = rng.normal(0, 0.006, 3)
            control = [path[-10], path[-5] + drift * 0.5, path[-1] + drift - [0, 0, rng.uniform(0.006, 0.032)]]
            locks.append(hair.lock(parts.spline(control, 9), 0.005, 0.003, np.array([1.0, 0.3, 0.0]), 0.75, 0.25, 6))
        for obj in locks:
            chain_weights(obj, path, names)
        meshes.extend(locks)
    return meshes, bones
