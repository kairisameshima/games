"""Shapes shared by Love Potion and its After Dark pair: the heart flask, its bubbles, and the small
floating ones that keep her company above the helmet."""
import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import sewn_to

FLASK_SIZE, FLASK_DEPTH = 0.034, 0.011
BUBBLE_SIZES = (0.0125, 0.0092, 0.0066)


def heart_flask(point: np.ndarray, out: np.ndarray, size: float = FLASK_SIZE, depth: float = FLASK_DEPTH) -> list[bpy.types.Object]:
    """A heart-shaped glass flask of potion with a short gold neck and cap, hanging at `point`."""
    out = out / np.linalg.norm(out)
    body = tailor.aim(tailor.heart('flaskBody', size, depth), point, out)
    parts.label(body, 'porthole')
    r = size * 0.16
    profile = [(0.0, 0.0), (r * 0.7, 0.0), (r * 0.8, r * 0.5), (r * 0.8, r * 1.6), (r * 1.05, r * 1.9), (r * 1.05, r * 2.6), (0.0, r * 2.6)]
    neck = gear.revolve('flaskNeck', 'brass', profile, point + tailor.UP * size * 0.66, 'Z', 14)
    return [body, neck]


def bubble_charms(root: np.ndarray, out: np.ndarray, side: np.ndarray, sizes: tuple[float, ...] = BUBBLE_SIZES) -> list[bpy.types.Object]:
    """A graduated row of clear glass bubbles hanging and drifting out from `root`."""
    out, side = out / np.linalg.norm(out), side / np.linalg.norm(side)
    pieces = []
    for i, size in enumerate(sizes):
        centre = root + out * (0.0035 + 0.0020 * i) + side * (0.015 * i) - rig.smoothstep(0, 2, np.array(i)) * np.array([0, 0, 0.013 * i])
        pieces.append(tailor.blob(f'bubble{i}', 'float', [(tuple(centre), (size, size, size))], size * 0.34, 2, 0))
    return pieces


def charm_set(surface: bpy.types.Object) -> list[bpy.types.Object]:
    """The flask on her right hip and three bubbles on her left, hanging below the belt or chain at `surface`."""
    point, out = tailor.front_of(surface, -0.090, tailor.WAIST)
    flask = heart_flask(point + out * 0.028 - tailor.UP * 0.030, out)
    point2, out2 = tailor.front_of(surface, 0.085, tailor.WAIST)
    bubbles = bubble_charms(point2 + out2 * 0.020, out2, np.cross(tailor.UP, out2))
    return sewn_to(surface, [*flask, *bubbles], 0)


def helmet_charm() -> list[bpy.types.Object]:
    """A small flask clipped to the front of the helmet, with three bubbles drifting above it."""
    root = gear.helmet_point(np.array(-np.pi / 2), np.array(0.14), -0.012)
    out = root - gear.HELMET
    out = out / np.linalg.norm(out)
    ornament = heart_flask(root + out * 0.004, out, size=0.0135, depth=0.0052)
    floaters = []
    for i, (dx, dz, size) in enumerate(((0.028, 0.030, 0.0078), (0.050, 0.012, 0.0058), (0.012, 0.052, 0.0048))):
        centre = gear.HELMET + np.array([dx, -0.095 - 0.010 * i, 0.075 + dz])
        floaters.append(tailor.blob(f'helmetBubble{i}', 'float', [(tuple(centre), (size, size, size))], size * 0.3, 2, 0))
    return [parts.rigid(obj, 'head') for obj in (*ornament, *floaters)]
