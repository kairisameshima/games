import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts

# Share of a ruffle below which it is bound in another colour.
BOUND = 0.86


def on_cone(cone: tailor.Cone, turn: np.ndarray, down: np.ndarray) -> np.ndarray:
    """Points of a skirt at the angles `turn`, for rows of shares of its length that may differ from angle to angle."""
    ring, heights = cone.at(turn), np.linspace(0, 1, len(cone.z))
    return np.stack([np.stack([np.interp(down[:, i], heights, ring[:, i, axis]) for axis in range(3)], 1) for i in range(len(turn))], 1)


def pieces_of(rows: np.ndarray, share: np.ndarray, flip: bool) -> list[bpy.types.Object]:
    """The cloth of a ruffle and the binding along its free edge."""
    cut = int(np.argmin(np.abs(share - BOUND)))
    return [parts.grid('ruffle', 'frill', rows[:cut + 1], wrap=True, flip=flip), parts.grid('binding', 'lining', rows[cut:], wrap=True, flip=flip)]


def tier(cone: tailor.Cone, length: np.ndarray, turn: np.ndarray, start: float, height: float, depth: float, waves: int, shift: float) -> list[bpy.types.Object]:
    """A ruffle all around a skirt. `length` is how far down the skirt reaches at every angle, and `start` and `height` are shares of that."""
    share = np.array([0.0, 0.12, 0.3, 0.5, 0.7, BOUND, 1.0])
    down = np.clip((start + height * share)[:, None] * length[None, :], 0, 1)
    rows = on_cone(cone, turn, down)
    wave = 0.55 + 0.45 * np.cos(waves * turn + shift) + 0.12 * np.sin(waves * 0.5 * turn)
    out = 0.003 + 0.010 * share[:, None] + depth * share[:, None] ** 0.8 * wave
    rows[..., :2] += out[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
    cloth = pieces_of(rows, share, True)
    for obj, part in zip(cloth, (down[:-1], down[-2:])):
        tailor.swing(obj, cone, np.tile(turn, len(part)), part.ravel())
    return cloth


def ruffle(ring: np.ndarray, fall: np.ndarray, length: float, depth: float, waves: int) -> list[bpy.types.Object]:
    """A ruffle that hangs from a closed ring of points toward `fall`."""
    fall = fall / np.linalg.norm(fall)
    ring = parts.orient(parts.resample(ring, waves * 7, 3), fall)
    out = ring - ring.mean(0)
    out -= np.outer(out @ fall, fall)
    out /= np.linalg.norm(out, axis=1, keepdims=True)
    share = np.array([0.0, 0.15, 0.4, 0.65, BOUND, 1.0])
    wave = 0.55 + 0.45 * np.cos(np.linspace(0, 2 * np.pi * waves, len(ring), endpoint=False))
    rows = [ring + out * (0.0035 + 0.006 * v + depth * v ** 0.8 * wave)[:, None] + fall * length * v for v in share]
    return pieces_of(np.array(rows), share, False)


def rose(root: np.ndarray, face: np.ndarray, size: float) -> bpy.types.Object:
    """An open rose of three rings of petals around a bud. `size` is its radius."""
    face = face / np.linalg.norm(face)
    side = np.cross(tailor.UP, face)
    side /= np.linalg.norm(side)
    up = np.cross(face, side)
    rise, across = np.linspace(0, 1, 7), np.linspace(-1, 1, 9)
    petals = []
    for ring, (count, foot, tip, tall) in enumerate(((3, 0.06, 0.20, 0.74), (4, 0.14, 0.50, 0.66), (5, 0.20, 0.80, 0.48), (6, 0.24, 1.0, 0.26))):
        for k in range(count):
            middle = 2 * np.pi * (k + 0.37 * ring) / count
            angle = middle + across * np.pi / count * 1.25
            # Every petal lies over one neighbour and under the other, and its rim curls outward.
            radius = size * (foot + (tip - foot) * rise[:, None] ** 1.5 + 0.030 * across[None, :] - 0.10 * rise[:, None] * across[None, :] ** 4)
            height = size * (tall * np.sin(rise[:, None] * np.pi * 0.62) - 0.10 * rise[:, None] ** 4)
            petals.append(parts.grid('petal', 'ribbon', root + (radius * np.cos(angle))[..., None] * side + (radius * np.sin(angle))[..., None] * up + height[..., None] * face))
    return parts.join('rose', petals)


def helmet_rose(degrees: float, share: float, size: float) -> bpy.types.Object:
    """A rose on the helmet, `share` of the way from its top to its rim."""
    root = gear.helmet_point(np.array(np.radians(degrees)), np.array(share), -0.001)
    return parts.rigid(rose(root, root - gear.HELMET, size), 'head')
