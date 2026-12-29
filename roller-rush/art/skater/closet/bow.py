import sys
from collections.abc import Callable
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import parts
from closet.bodice import solid


def loop_outline(share: np.ndarray) -> np.ndarray:
    """Half the width of the loop of a bow: pinched at the knot and round at its end."""
    return (0.20 + 0.80 * np.sin(np.pi / 2 * np.clip(share / 0.70, 0, 1))) * np.sqrt(1 - np.clip((share - 0.70) / 0.30, 0, 1) ** 2)


def ribbon_outline(share: np.ndarray) -> np.ndarray:
    """Half the width of the loop of a stiff ribbon: pinched at the knot, then wider and wider up to its straight end."""
    return (0.24 + 0.76 * share ** 0.75) * np.sqrt(1 - np.clip((share - 0.93) / 0.07, 0, 0.85) ** 2)


def leaf_outline(share: np.ndarray) -> np.ndarray:
    """Half the width of the end of a scarf: narrow at the knot, wide in the middle and pointed."""
    return np.sin(np.pi * (0.10 + 0.90 * share ** 0.8))


def puffed(name: str, coat: str, root: np.ndarray, along: np.ndarray, across: np.ndarray, length: float, half: float, thick: float,
           outline: Callable[[np.ndarray], np.ndarray], bend: float = 0.0) -> bpy.types.Object:
    """A closed, stuffed piece of cloth from `root` along `along`. A flat strip would be seen through from its back, where the game draws nothing."""
    along = along / np.linalg.norm(along)
    across = across - along * (across @ along)
    across /= np.linalg.norm(across)
    face = np.cross(along, across)
    share, wide = np.linspace(0, 1, 16), np.linspace(-1, 1, 9)
    size = outline(share)
    middle = root + np.outer(length * share, along) + np.outer(bend * share ** 2, face)
    sheets = [np.array([middle + np.outer(v * half * size, across) + np.outer(side * thick * size * np.sqrt(1 - v * v), face) for v in wide]) for side in (1.0, -1.0)]
    return solid(name, coat, *sheets)


def knot(coat: str, root: np.ndarray, face: np.ndarray, half: float, depth: float) -> bpy.types.Object:
    obj = tailor.aim(tailor.boss('bowKnot', half, half * 1.15, depth, 0.8, 24), root, face)
    parts.label(obj, coat)
    return obj
