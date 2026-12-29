from collections.abc import Callable

import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
from outfits.shared.bodice import solid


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


def bow_wing(name: str, base: np.ndarray, side: np.ndarray, up: np.ndarray, out: np.ndarray, width: float, height: float, thick: float) -> bpy.types.Object:
    """One padded satin wing of a bow, pinched at `base` and rounded toward its outer tip."""
    t = np.linspace(0, 1, 28)
    half = (height / 2) * np.sin(np.pi / 2 * t) ** 0.85
    along = t * width
    rows = []
    for scale, rise in ((1.0, -0.35), (1.0, 0.40), (0.86, 0.74), (0.5, 0.94), (0.06, 1.0)):
        top = np.stack([along, half], 1) * scale
        bottom = np.stack([along, -half], 1) * scale
        outline = np.concatenate([top, bottom[::-1]])
        rows.append(base + np.outer(outline[:, 0], side) + np.outer(outline[:, 1], up) + np.outer(np.full(len(outline), thick * rise), out))
    return parts.grid(name, 'collar', np.array(rows), wrap=True, close_ends=True)


def bow_loop(centre: np.ndarray, sign: float) -> bpy.types.Object:
    """A wide band that leaves the knot, turns at the side and comes back, pinched at the knot."""
    share = np.linspace(0, 1, 40)
    out = 0.150 * (1 - np.cos(2 * np.pi * share)) / 2
    path = np.stack([sign * out, 0.024 * np.sin(2 * np.pi * share), 0.018 * np.sin(np.pi * share) - 1.6 * out ** 2], 1) + centre
    half = 0.016 + 0.036 * np.sin(np.pi * share) ** 0.7
    rows = [path + np.stack([np.zeros(40), 0.003 * np.cos(v * 9 + share * 7), v * half], 1) for v in np.linspace(-1, 1, 9)]
    return parts.grid('bowLoop', 'lining', np.array(rows))


def back_bow(sash: bpy.types.Object) -> tuple[list[bpy.types.Object], dict[str, tuple[str, Vector, Vector]]]:
    """A large bow above the tail. Its two ends hang on chains of bones."""
    hit, *_ = parts.surface_tree(sash).ray_cast(Vector((0, 0.5, tailor.WAIST + 0.012)), Vector((0, -1, 0)))
    centre = np.array(hit) + [0, 0.014, 0]
    loops = [bow_loop(centre, sign) for sign in (1, -1)]
    turn = np.linspace(0, 2 * np.pi, 24, endpoint=False)
    knot = np.array([centre + [v * 0.019, 0, 0] + np.outer(np.cos(turn), [0, 0.021, 0]) + np.outer(np.sin(turn), [0, 0, 0.027]) for v in np.linspace(-1, 1, 5)])
    still = [*loops, parts.grid('bowKnot', 'lining', knot, wrap=True)]
    for obj in still:
        parts.rigid(obj, 'hips')
    ends, bones = [], {}
    links = 3
    for side, sign in (('L', 1), ('R', -1)):
        share = np.linspace(0, 1, 16)
        path = centre + np.stack([sign * (0.012 + 0.085 * share), 0.012 + 0.030 * share, -0.012 - 0.235 * share], 1)
        half = 0.013 + 0.021 * share
        # Cut like a swallow's tail.
        rows = [path + np.stack([v * half, np.full(16, 0.004 * np.cos(v * 3)), np.where(share > 0.95, 0.022 * (1 - abs(v)), 0)], 1) for v in np.linspace(-1, 1, 7)]
        end = parts.grid(f'bowEnd{side}', 'lining', np.array(rows))
        names = [f'ribbonHips_bow{side}_{i + 1}' for i in range(links)]
        nodes = [path[round(i / links * 15)] for i in range(links + 1)]
        for i, name in enumerate(names):
            bones[name] = ('hips' if i == 0 else names[i - 1], Vector(nodes[i]), Vector(nodes[i + 1]))
        along = np.tile(share, 7) * links - 0.5
        rig.assign(end, names, np.stack([np.clip(1 - np.abs(np.clip(along, 0, links - 1) - i), 0, 1) for i in range(links)], 1))
        ends.append(end)
    return [*still, *ends], bones
