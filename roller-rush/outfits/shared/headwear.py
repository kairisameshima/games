import bpy
import numpy as np

import garments as tailor
import gear
import parts
from outfits.shared.chains import PathShape


def perched_shades(upsweep: float = 0.067) -> list[bpy.types.Object]:
    """Winged lenses, bridge and hinges following the actual dome, not a flat frame."""
    out = []
    u = np.sin(np.linspace(-1.53, 1.53, 35))
    height = (1 - u**2) ** 0.48
    tilt = 0.616 - upsweep * u
    for sign in (-1, 1):
        az = -np.pi / 2 + sign * (0.475 + 0.408 * u)
        rows = np.array([gear.helmet_point(az, tilt + 0.152 * v * height, -0.010) for v in np.linspace(-1, 1, 13)])
        out.append(parts.grid('sunLens', 'lens', rows, flip=sign < 0))
        rim = np.vstack([rows[0], rows[-1, ::-1], rows[0, :1]])
        out.append(parts.tube('rim', 'bell', rim, 0.0024, 0.0022, rim - gear.HELMET, 8))
        turn = np.linspace(0, 1, 30)
        path = gear.helmet_point(-np.pi / 2 + sign * (0.883 + 0.95 * turn), tilt[-1] * (1 - turn) + 0.85 * turn, -0.007)
        out.append(parts.tube('temple', 'bell', path, 0.0027, 0.0021, path - gear.HELMET, 8))
        normal = path[0] - gear.HELMET
        pin = tailor.aim(tailor.boss('hinge', 0.004, 0.005, 0.004, steps=14), path[0], normal / np.linalg.norm(normal))
        parts.label(pin, 'stud')
        out.append(pin)
    across = np.linspace(-1, 1, 11)
    bridge = gear.helmet_point(-np.pi / 2 + 0.078 * across, tilt[0] - 0.046 * (1 - across**2), -0.010)
    out.append(parts.tube('bridge', 'bell', bridge, 0.0024, 0.0021, bridge - gear.HELMET, 8))
    return [parts.rigid(obj, 'head') for obj in out]


def visor() -> bpy.types.Object:
    """One dark lens across the front of the helmet, pushed up from her eyes."""
    across, down = np.linspace(-1.15, 1.15, 41), np.linspace(0, 1, 9)
    rows = []
    for v in down:
        shape = np.sqrt(np.clip(1 - (across / 1.2) ** 4, 0, 1))
        t = 0.76 + (v - 0.5) * 0.24 * shape
        bulge = 0.004 + 0.010 * np.sin(np.pi * np.clip(v, 0.02, 0.98)) ** 0.5 * shape
        rows.append([gear.helmet_point(np.array(-np.pi / 2 + a), np.array(height), -float(b)) for a, height, b in zip(across, t, bulge)])
    lens = parts.grid('visor', 'mask', np.array(rows))
    return parts.rigid(lens, 'head')


def forehead_gem() -> list[bpy.types.Object]:
    point = gear.helmet_point(np.array(-np.pi / 2), np.array(0.84), -0.001)
    out = np.array([0, -0.96, 0.28])
    setting = tailor.aim(tailor.boss('gemSetting', 0.016, 0.023, 0.005), point, out)
    gem = tailor.aim(tailor.boss('gem', 0.0105, 0.0165, 0.011), point, out)
    parts.label(gem, 'mask')
    return [parts.rigid(obj, 'head') for obj in (setting, gem)]


# Where the vent cutouts of the shared cycling helmet sit, so brass plates can close them from outside.
VENT_SLOTS = [(-90, 0.42, 0.017, 0.030, 0), (-52, 0.46, 0.0135, 0.029, 14), (-128, 0.46, 0.0135, 0.029, -14),
              (-8, 0.5, 0.0125, 0.027, 8), (188, 0.5, 0.0125, 0.027, -8), (38, 0.48, 0.0125, 0.03, -10), (142, 0.48, 0.0125, 0.03, 10),
              (90, 0.44, 0.015, 0.032, 0), (90, 0.76, 0.012, 0.024, 0), (58, 0.77, 0.0105, 0.022, 10), (122, 0.77, 0.0105, 0.022, -10)]


def vent_plug(azimuth: float, t: float, wide: float, tall: float, skew: float) -> bpy.types.Object:
    """A brass plug filling one vent from outside, flush with the shell and shaped to its own curvature."""
    a = np.radians(azimuth)
    point = gear.helmet_point(a, np.array(t))
    ahead = gear.helmet_point(a, np.array(t + 0.03)) - gear.helmet_point(a, np.array(t - 0.03))
    side = gear.helmet_point(a + 0.05, np.array(t)) - gear.helmet_point(a - 0.05, np.array(t))
    ahead, side = ahead / np.linalg.norm(ahead), side / np.linalg.norm(side)
    out = np.cross(ahead, side)
    out *= np.sign(out @ (point - gear.HELMET))
    turn = np.radians(skew)
    u, v = side * np.cos(turn) + ahead * np.sin(turn), ahead * np.cos(turn) - side * np.sin(turn)
    angles = np.linspace(0, 2 * np.pi, 6, endpoint=False)
    c, s = np.cos(angles), np.sin(angles)
    c, s = np.sign(c) * np.abs(c) ** 0.8, np.sign(s) * np.abs(s) ** 0.8
    rows = [point + out * depth + np.outer(c * wide * grow, u) + np.outer(s * tall * grow, v)
            for depth, grow in ((-0.006, 0.92), (0.0, 1.05), (0.0013, 0.5), (0.0010, 0.0))]
    plug = parts.grid('ventPlug', 'brass', np.array(rows), wrap=True, close_ends=True)
    parts.face_outward(plug)
    return plug


def vent_covers() -> list[bpy.types.Object]:
    """Flush brass plugs filling every vent of the shared cycling helmet from outside, level with the shell."""
    return [vent_plug(*slot) for slot in VENT_SLOTS]


# Where the cap sits on the helmet, from the crown (0) to the rim (1).
FOLDED_CAP_FOOT = 0.40


def folded_cap() -> bpy.types.Object:
    """A small folded cap on top of the helmet, tall in front and low behind."""
    way = np.linspace(0, 2 * np.pi, 72, endpoint=False)
    foot = gear.helmet_point(way, np.full(len(way), FOLDED_CAP_FOOT))
    middle = foot.mean(0)
    outward = (foot - middle) * [1, 1, 0]
    outward /= np.linalg.norm(outward, axis=1, keepdims=True)
    height = 0.030 + 0.034 * np.clip(-np.sin(way), 0, 1) ** 1.5
    rows = [foot + outward * 0.010 * v + np.outer(height * v - 0.004, [0, 0, 1.0]) for v in np.linspace(0, 1, 7)]
    brim = rows[-1]
    # Folded over at the top edge, with the crown a little lower inside.
    rows += [brim - outward * 0.004 + [0, 0, 0.0015], brim - outward * 0.008 - [0, 0, 0.006]]
    crown = middle + [0, 0, 0.034]
    rows += [rows[-1] + (crown - rows[-1]) * v for v in (0.35, 0.7, 0.97)]
    return parts.rigid(parts.grid('cap', 'frill', np.array(rows), wrap=True, close_ends=True), 'head')


# From the crown of the helmet (0) to its rim (1).
WHITE_HAT_FOOT = 0.46


def white_hat() -> bpy.types.Object:
    """The round white cap of a navy rating: a soft crown inside an upright, stitched rim."""
    way = np.linspace(0, 2 * np.pi, 72, endpoint=False)
    foot = gear.helmet_point(way, np.full(len(way), WHITE_HAT_FOOT))
    middle = foot.mean(0)
    outward = (foot - middle) * [1, 1, 0]
    outward /= np.linalg.norm(outward, axis=1, keepdims=True)
    rows = [foot + outward * 0.012 * v + np.outer(np.full(72, 0.046 * v - 0.004), tailor.UP) for v in np.linspace(0, 1, 7)]
    brim = rows[-1]
    rows += [brim - outward * 0.005 + [0, 0, 0.002], brim - outward * 0.010 - [0, 0, 0.004], brim - outward * 0.014 - [0, 0, 0.020]]
    rows += [middle + (rows[-1] - middle) * [s, s, 0] + [0, 0, 0.034 + z] for s, z in ((0.92, 0.012), (0.70, 0.022), (0.36, 0.027), (0.04, 0.028))]
    # Worn a little on one side.
    tilt = np.radians(9)
    turn = np.array([[np.cos(tilt), 0, np.sin(tilt)], [0, 1, 0], [-np.sin(tilt), 0, np.cos(tilt)]])
    return parts.rigid(parts.grid('whiteHat', 'frill', (np.array(rows) - middle) @ turn.T + middle, wrap=True, close_ends=True), 'head')


def helmet_horn() -> bpy.types.Object:
    """The left horn: out of the helmet, outward, and up to a point."""
    root = gear.helmet_point(np.array(np.radians(-28)), np.array(0.44), 0.006)
    out = (root - gear.HELMET) / np.linalg.norm(root - gear.HELMET)
    up = np.array([0, 0, 1.0])
    path = parts.spline([root - out * 0.006, root + out * 0.026 + up * 0.008, root + out * 0.050 + up * 0.036, root + out * 0.054 + up * 0.072, root + out * 0.040 + up * 0.104], 28)
    share = np.linspace(0, 1, 28)
    thick = PathShape(share, 0.0195 * (1 - share) ** 0.75 + 0.0012 + 0.0007 * np.cos(share * 46) * (1 - share))
    return parts.rigid(parts.tube('horn', 'horn', path, thick, thick, np.array([0, -1.0, 0.3]), 16), 'head')


FLOWER = -38.0


def wide_brim() -> bpy.types.Object:
    """A wide brim in one closed ring that waves a little, bent up in front so that her eyes stay free."""
    turn = np.linspace(0, 2 * np.pi, 96, endpoint=False)
    front = np.clip(-np.sin(turn), 0, 1)
    foot = np.array([gear.helmet_point(np.array(a), np.array(0.90), -0.002) for a in turn])
    out = np.stack([np.cos(turn), np.sin(turn), np.zeros(len(turn))], 1)
    wide = 0.078 - 0.020 * front
    lift = 0.034 * front ** 1.5 - 0.012 + 0.0075 * np.sin(turn * 5 + 0.6)
    profile = [(0.0, 0.0030), (0.30, 0.0032), (0.62, 0.0028), (0.92, 0.0024), (1.0, 0.0), (0.92, -0.0024), (0.62, -0.0028), (0.30, -0.0030), (0.0, -0.0030)]
    rows = [foot + out * (wide * share)[:, None] + np.outer(lift * share ** 1.6 + thick, tailor.UP) for share, thick in profile]
    return parts.rigid(parts.grid('brim', 'peak', np.array(rows), wrap=True), 'head')


def hibiscus() -> list[bpy.types.Object]:
    """A big flower on the hat above her left eye: five ruffled petals and a long stamen."""
    root = gear.helmet_point(np.array(np.radians(FLOWER)), np.array(0.80), -0.007)
    face = (root - gear.HELMET) * [1, 1, 0.55]
    face /= np.linalg.norm(face)
    side = np.cross(tailor.UP, face)
    side /= np.linalg.norm(side)
    up = np.cross(face, side)
    pieces = []
    reach, across = np.linspace(0, 1, 9), np.linspace(-1, 1, 11)
    for k in range(5):
        angle = np.radians(90 + 72 * k)
        way, wide = np.cos(angle) * side + np.sin(angle) * up, -np.sin(angle) * side + np.cos(angle) * up
        half = 0.0265 * np.sin(np.pi * (0.06 + 0.80 * reach)) ** 0.75
        # Petals overlap like a fan, each with one edge above and one below its neighbours.
        petal = [root + np.outer(np.full(11, 0.004 + 0.041 * r - 0.004 * (r > 0.95)) - 0.0035 * across ** 2 * r, way) + np.outer(across * h, wide)
                 + np.outer(0.0045 * across + 0.012 * r * (1 - 0.55 * r) + 0.0030 * np.sin(across * 9 + k) * r ** 2, face) for r, h in zip(reach, half)]
        pieces.append(parts.grid('petal', 'ribbon', np.array(petal)))
    stem = parts.spline([root, root + face * 0.018 + up * 0.004, root + face * 0.036 + up * 0.013], 10)
    pieces.append(parts.tube('stamen', 'frill', stem, lambda t: 0.0017 + 0.0016 * t, lambda t: 0.0017 + 0.0016 * t, side, 8))
    return [parts.rigid(obj, 'head') for obj in pieces]


def helmet_sweatband() -> bpy.types.Object:
    """A towelling band around the helmet."""
    turn = np.linspace(0, 2 * np.pi, 80, endpoint=False)
    rows = [np.array([gear.helmet_point(np.array(a), np.array(t), inset) for a in turn]) for t, inset in ((0.80, 0.003), (0.79, -0.0050), (0.72, -0.0068), (0.64, -0.0050), (0.63, 0.003))]
    return parts.rigid(parts.grid('sweatband', 'towel', np.array(rows), wrap=True), 'head')


def helmet_normal(az: np.ndarray, t: np.ndarray, h: float = 0.01) -> np.ndarray:
    ahead = gear.helmet_point(az, np.clip(t + h, 0, 1.2)) - gear.helmet_point(az, np.clip(t - h, 0, 1.2))
    side = gear.helmet_point(az + h, t) - gear.helmet_point(az - h, t)
    n = np.cross(side, ahead)
    n = n / np.linalg.norm(n, axis=-1, keepdims=True)
    out = gear.helmet_point(az, t) - gear.HELMET
    n = n * np.sign(np.sum(n * out, axis=-1, keepdims=True))
    return n
