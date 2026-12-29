import bpy
import numpy as np
from mathutils import Vector

import rig

Bones = dict[str, tuple[str, Vector, Vector]]


def chain_weights(obj: bpy.types.Object, path: np.ndarray, names: list[str]) -> None:
    """Hangs every point on the bones beside the nearest place along `path`."""
    nearest = np.linalg.norm(rig.positions(obj.data)[:, None] - path[None], axis=2).argmin(1)
    at = np.clip(nearest / (len(path) - 1) * len(names) - 0.5, 0, len(names) - 1)
    rig.assign(obj, names, np.stack([np.clip(1 - np.abs(at - i), 0, 1) for i in range(len(names))], 1))


def chain_bones(names: list[str], parent: str, path: np.ndarray) -> Bones:
    nodes = [Vector(path[round(i / len(names) * (len(path) - 1))]) for i in range(len(names) + 1)]
    return {name: (parent if i == 0 else names[i - 1], nodes[i], nodes[i + 1]) for i, name in enumerate(names)}


class PathShape:
    """A width along a path, given at evenly spaced points."""

    def __init__(self, along: np.ndarray, width: np.ndarray) -> None:
        self.along, self.width = along, width

    def __call__(self, t: float) -> float:
        return float(np.interp(t, self.along, self.width))
