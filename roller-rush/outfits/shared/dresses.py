import bpy
import numpy as np

import garments as tailor
import parts
import rig

BUTTONED_SHARE = 0.44
BUTTON_HEIGHTS = (1.165, 1.120, 1.075)


def v_neck(co: np.ndarray) -> np.ndarray:
    """Short sleeves, and a V in front."""
    neck = np.where(co[:, 1] < -0.03, np.abs(co[:, 0]) - np.minimum(0.72 * (co[:, 2] - 1.192), 0.056), 1.0)
    return np.minimum(neck, tailor.short_sleeves(co, BUTTONED_SHARE))


def buttoned_dress() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('dressTop', 'coat', (*tailor.TORSO, rig.UPPER_ARM), [tailor.above(0.962)], 0.0060, opening=v_neck, reshape=tailor.wide_sleeves,
                        hips=0.011, slack=0.004, bending=11.0, frames=18)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        if middle[2] < 1.05:
            continue
        sleeve = abs(middle[0]) > 0.1
        edges.append(tailor.tape('sleeveBand' if sleeve else 'neckEdge', 'collar', loop, tailor.arm_axis(loop) if sleeve else np.array([0, -0.35, 0.94]), 0.014))
    return top, edges


PUFFED_SHARE = 0.50
# How far the apron reaches to each side of the middle, in radians, and down the skirt as a share of its length.
APRON_HALF, APRON_LENGTH = np.radians(52), 0.76
# The outer share of the apron that is gathered into a ruffle.
RUFFLE = 0.16


def square_neck(co: np.ndarray) -> np.ndarray:
    """Short sleeves and a square neckline that leaves the shoulders covered."""
    ax = np.abs(co[:, 0])
    front = np.where(co[:, 1] < -0.02, np.maximum(1.210 + 0.9 * np.clip(ax - 0.058, 0, 1) - co[:, 2], ax - 0.074), 1.0)
    return np.minimum(front, tailor.short_sleeves(co, PUFFED_SHARE))


def puffed_sleeves(co: np.ndarray) -> np.ndarray:
    """Sleeves that swell below the shoulder and are gathered again at the hem."""
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    length = np.linalg.norm(elbow - shoulder)
    axis = (elbow - shoulder) / length
    out = co.copy()
    for sign in (1, -1):
        flip = np.array([sign, 1, 1])
        arm = (tailor.armhole(co) < 0) & (co[:, 0] * sign > 0)
        q = co[arm] * flip
        along = (q - shoulder) @ axis
        swell = np.sin(np.pi * np.clip(along / (length * PUFFED_SHARE), 0, 1)) ** 0.7
        middle = shoulder + np.outer(along, axis)
        out[arm] = (middle + (q - middle) * (1 + 0.42 * swell)[:, None]) * flip
    return out


def puffed_dress() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('dressTop', 'coat', (*tailor.TORSO, rig.UPPER_ARM), [tailor.above(0.962)], 0.0062, opening=square_neck, reshape=puffed_sleeves,
                        hips=0.012, slack=0.006, bending=10.0, frames=18)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        if middle[2] < 1.05:
            continue
        sleeve = abs(middle[0]) > 0.1
        edges.append(tailor.tape('sleeveBand' if sleeve else 'neckEdge', 'collar', loop, tailor.arm_axis(loop) if sleeve else np.array([0, -0.35, 0.94]), 0.018 if sleeve else 0.010))
    return top, edges


def apron(cone: tailor.Cone) -> bpy.types.Object:
    """A panel with rounded corners and a ruffle, just outside of the pleats. It hangs on the bones of the skirt."""
    across, down = np.linspace(-1, 1, 65), np.linspace(0, 1, 22)
    turn = -np.pi / 2 + across * APRON_HALF
    ring = cone.at(turn)
    heights = np.linspace(0, 1, len(cone.z))
    rows, shares = [], []
    for v in down:
        share = v * APRON_LENGTH * (1 - 0.20 * np.abs(across) ** 4)
        row = np.stack([[np.interp(share[i], heights, ring[:, i, axis]) for axis in range(3)] for i in range(len(across))])
        rim = np.maximum(np.abs(across), v)
        gather = rig.smoothstep(1 - RUFFLE, 1.0, rim) * rig.smoothstep(0.05, 0.25, np.full(len(across), v))
        # The pleats stand out further toward the hem, and the apron has to clear their folds.
        lift = 0.0035 + 0.0080 * rig.smoothstep(0.0, 0.05, share) + 0.0080 * share + gather * (0.004 + 0.0045 * np.cos(across * 74))
        row[:, :2] += np.stack([np.cos(turn), np.sin(turn)], 1) * lift[:, None]
        rows.append(row)
        shares.append(share)
    obj = parts.grid('apron', 'frill', np.array(rows), flip=True)
    tailor.swing(obj, cone, np.tile(turn, len(down)), np.concatenate(shares))
    return obj
