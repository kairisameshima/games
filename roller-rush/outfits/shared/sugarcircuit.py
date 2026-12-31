"""Shared gear for Sugar Circuit and its After Dark pair: heart goggles, candy twintails and a puffed heart."""
import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import gear
import hair
import parts
import rig
from outfits.shared.bodice import helmet_band
from outfits.shared.headwear import helmet_normal

Bones = dict[str, tuple[str, Vector, Vector]]

# Heart lenses sit just above brow level, pushed up on the front of the helmet like cute ski goggles.
GOGGLE_AZIMUTH, GOGGLE_SHARE = 22.0, 0.58
GOGGLE_SIZE, GOGGLE_DEPTH = 0.036, 0.009
STRAP_SHARE = 0.605

# Where the gathered twintail root sits: high on the crown-side, just above the ear.
TWIN_AZIMUTH, TWIN_SHARE = 18.0, 0.53
TWIN_LENGTH, TWIN_LINKS = 0.343, 3


def _heart_lens(name: str) -> bpy.types.Object:
    edge = tailor.heart_outline(GOGGLE_SIZE, 40)
    rows = [np.column_stack([edge * scale, np.full(len(edge), GOGGLE_DEPTH * rise)])
            for scale, rise in ((1.0, -0.5), (1.02, 0.0), (0.92, 0.55), (0.5, 0.90), (0.05, 1.0))]
    return parts.grid(name, 'lens', np.array(rows), wrap=True, close_ends=True)


def _heart_frame(name: str) -> bpy.types.Object:
    edge = tailor.heart_outline(GOGGLE_SIZE * 1.06, 48)
    loop = np.column_stack([edge, np.zeros(len(edge))])
    loop = np.vstack([loop, loop[:1]])
    return parts.tube(name, 'bell', loop, 0.0019, 0.0016, np.array([0, 0, 1.0]), 8)


def heart_goggles() -> list[bpy.types.Object]:
    """Two heart-shaped lenses in a thin frame, pushed up on the front of her helmet by an elastic strap."""
    az = np.radians(-90 + GOGGLE_AZIMUTH)
    point = gear.helmet_point(np.array(az), np.array(GOGGLE_SHARE), -0.012)
    normal = helmet_normal(np.array(az), np.array(GOGGLE_SHARE))
    lens = tailor.aim(_heart_lens('heartLensL'), point, normal)
    frame = tailor.aim(_heart_frame('heartFrameL'), point, normal)
    lens_r, frame_r = parts.mirrored(lens, 'heartLensR'), parts.mirrored(frame, 'heartFrameR')
    bridge_point = gear.helmet_point(np.array(np.radians(-90)), np.array(GOGGLE_SHARE + 0.012), -0.015)
    bridge_normal = helmet_normal(np.array(np.radians(-90)), np.array(GOGGLE_SHARE + 0.012))
    bridge = tailor.aim(tailor.boss('heartBridge', 0.0160, 0.0058, 0.0040, 0.6, 16), bridge_point, bridge_normal)
    parts.label(bridge, 'bell')
    strap = helmet_band(STRAP_SHARE, 0.014, 'bell')
    return [parts.rigid(obj, 'head') for obj in (lens, lens_r, frame, frame_r, bridge, strap)]


def heart_applique(size: float = 0.044, depth: float = 0.013) -> bpy.types.Object:
    """A small puffed candy heart, bigger and softer than the choker pendant, for a chest or back focal point."""
    # Both patches sit on the back: aiming +Z onto +Y points their local +Y down.
    edge = -tailor.heart_outline(size, 48)
    rows = [np.column_stack([edge * scale, np.full(len(edge), depth * rise)])
            for scale, rise in ((1.0, -0.42), (1.03, 0.0), (0.94, 0.5), (0.72, 0.80), (0.35, 0.95), (0.05, 1.0))]
    obj = parts.grid('heartPatch', 'lining', np.array(rows), wrap=True, close_ends=True)
    return obj


def _curl_path(root: np.ndarray, down: np.ndarray, out: np.ndarray, side: np.ndarray, radius0: float, radius1: float, phase: float) -> np.ndarray:
    """A loose drill-curl spiralling three turns as it falls, widest near the root."""
    t = np.linspace(0, 1, 44)
    fall = TWIN_LENGTH * (t + 0.05 * np.sin(np.pi * t))
    radius = radius0 + (radius1 - radius0) * rig.smoothstep(0.18, 0.96, t)
    radius *= 0.24 + 0.76 * rig.smoothstep(0.0, 0.18, t)
    angle = phase + 2.4 * 2 * np.pi * t
    spiral = np.outer(radius * np.cos(angle), out) + np.outer(radius * np.sin(angle), side)
    sway = np.outer(0.040 * np.sin(np.pi * 0.6 * t), out)
    return root + np.outer(fall, down) + spiral + sway


def twintail(sign: float) -> tuple[list[bpy.types.Object], Bones]:
    """One gathered, curling twintail: a scrunchie at the root and three spiralling locks on their own bone chain."""
    side_id = 'L' if sign > 0 else 'R'
    az = np.radians(TWIN_AZIMUTH) if sign > 0 else np.pi - np.radians(TWIN_AZIMUTH)
    root = gear.helmet_point(np.array(az), np.array(TWIN_SHARE), -0.004)
    down = np.array([0.0, 0.08, -1.0])
    down /= np.linalg.norm(down)
    out = (root - gear.HELMET) * np.array([1.0, 1.0, 0.0])
    out /= np.linalg.norm(out)
    side = np.cross(down, out) * sign
    side /= np.linalg.norm(side)
    scrunchie = gear.revolve(f'twinScrunchie{side_id}', 'scrunchie', [(0.0, -0.006), (0.021, -0.003), (0.024, 0.008), (0.021, 0.019), (0.0, 0.022)], tuple(root + down * 0.010), 'Z', 22)
    # The elastic needs a painted UV island. The locks use the game's two-colour hair shader.
    locks = [hair.lock(_curl_path(root, down, out, side, r0, r1, ph), wid, thk, out, steps=12)
             for r0, r1, ph, wid, thk in ((0.024, 0.010, 0.0, 0.022, 0.016), (0.023, 0.012, 2.2, 0.020, 0.015),
                                          (0.024, 0.012, 4.3, 0.019, 0.014), (0.006, 0.003, 1.0, 0.021, 0.012))]
    bundle = parts.join(f'twintail{side_id}', locks)
    names = [f'bunchHead_curls{side_id}_{i + 1}' for i in range(TWIN_LINKS)]
    co = rig.positions(bundle.data)
    along = np.clip((co - root) @ down * (TWIN_LINKS / TWIN_LENGTH) - 0.5, 0, TWIN_LINKS - 1)
    rig.assign(bundle, names, np.maximum(0, 1 - np.abs(along[:, None] - np.arange(TWIN_LINKS))))
    nodes = [Vector(root + down * TWIN_LENGTH * i / TWIN_LINKS) for i in range(TWIN_LINKS + 1)]
    bones = {name: ('head' if i == 0 else names[i - 1], nodes[i], nodes[i + 1]) for i, name in enumerate(names)}
    return [bundle, parts.rigid(scrunchie, 'head')], bones


def twintails() -> tuple[list[bpy.types.Object], Bones]:
    left, left_bones = twintail(1.0)
    right, right_bones = twintail(-1.0)
    return [*left, *right], {**left_bones, **right_bones}
