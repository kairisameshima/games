import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import gear
import parts
import rig
import trims
from dressing import sewn_to
from sew import borrow_weights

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


def arm_ruffle(share: float, length: float, depth: float) -> list[bpy.types.Object]:
    """Around the left upper arm, `share` of the way down."""
    body = bpy.data.objects['body']
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    axis = (elbow - shoulder) / np.linalg.norm(elbow - shoulder)
    side = np.array([0, 1.0, 0])
    ring = trims.around(parts.surface_tree(body), shoulder + (elbow - shoulder) * share, side, np.cross(axis, side), 60, 0.040, 0.075)
    return sewn_to(body, [tailor.tape('armBand', 'collar', ring, axis, 0.010, 0.0034), *ruffle(ring, axis, length, depth, 13)], 1)


def shoulder_ruffle(*worn: bpy.types.Object) -> bpy.types.Object:
    """The left strap of the apron: a gathered strip from the waistband over the shoulder and down the back, lying on what she wears there, or on her body."""
    tree = parts.surface_tree(*worn)
    guide = parts.spline([(0.050, -0.16, 1.030), (0.060, -0.17, 1.120), (0.076, -0.13, 1.215), (0.086, -0.05, 1.300), (0.088, 0.01, 1.320), (0.080, 0.08, 1.270), (0.062, 0.12, 1.150), (0.046, 0.12, 1.030)], 84)
    seam, out = [], []
    for point in guide:
        hit, normal, _, _ = tree.find_nearest(Vector(point))
        seam.append(np.array(hit))
        out.append(np.array(normal))
    seam, out = np.array(seam), np.array(out)
    for _ in range(4):
        seam[1:-1] = seam[1:-1] * 0.5 + 0.25 * (seam[2:] + seam[:-2])
        out[1:-1] = out[1:-1] * 0.5 + 0.25 * (out[2:] + out[:-2])
    out /= np.linalg.norm(out, axis=1, keepdims=True)
    ahead = np.gradient(seam, axis=0)
    ahead /= np.linalg.norm(ahead, axis=1, keepdims=True)
    side = np.cross(ahead, out)
    side *= np.sign(side[:, :1])
    share = np.linspace(0, 1, len(seam))
    width = 0.006 + 0.032 * np.sin(np.pi * share) ** 0.8
    rows = []
    for v in np.linspace(-0.25, 1, 9):
        open_edge = max(v, 0.0)
        row = seam + side * (width * v)[:, None] + out * (0.0035 + open_edge * (0.007 + 0.005 * np.cos(share * 118)))[:, None]
        rows.append(parts.clear(row, tree, 0.003))
    strip = parts.grid('shoulderRuffle', 'frill', np.array(rows), flip=True)
    borrow_weights(strip, list(worn), 2)
    return strip
