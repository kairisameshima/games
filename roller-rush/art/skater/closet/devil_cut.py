import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
from closet import devil_wing
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import join_thighs

STOCKING_TOP = 0.668
# Share of the upper arm above the long gloves.
GLOVE_TOP = 0.38
TAIL_LINKS = 6
WING_LINKS = 3
# How far the ends of a wing sink into the suit.
WING_DEPTH = 0.010

Bones = dict[str, tuple[str, Vector, Vector]]


def sweetheart(co: np.ndarray) -> np.ndarray:
    """Positive below the upper edge: a heart line well above the bust, and straight across the back."""
    x, y, z = co.T
    front = rig.smoothstep(0.03, -0.04, y)
    lobe = np.exp(-((np.abs(x) - 0.062) / 0.036) ** 2)
    return 1.214 + front * 0.030 * lobe - z


def leg_line(co: np.ndarray) -> np.ndarray:
    """Positive above the hem of a swimsuit: higher at the side, and full cover behind."""
    side, behind = rig.smoothstep(0.018, 0.125, np.abs(co[:, 0])), rig.smoothstep(-0.02, 0.05, co[:, 1])
    # Her crotch is at 0.846 m. The front has to end below it, or no fabric joins the front to the back.
    low = 0.836 - 0.038 * behind
    return co[:, 2] - (low + (0.918 - low) * side)


def bodysuit() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    suit = tailor.fitted('bodysuit', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER, rig.THIGH), [], 0.0052, opening=lambda co: np.minimum(sweetheart(co), leg_line(co)), frames=0)
    edges = []
    for loop in tailor.loops(suit):
        middle = loop.mean(0)
        neck = middle[2] > 1.05
        # Between the legs the two trims run side by side, with no room for wide ones.
        edges.append(tailor.tape('edge', 'collar', loop, np.array([0, -0.2, 0.98]) if neck else tailor.UP, 0.010 if neck else 0.006, 0.0034, 96))
    return suit, edges


def buckle(belt: bpy.types.Object) -> bpy.types.Object:
    """A silver heart with two small horns."""
    horns = [parts.tube('point', 'clasp', parts.spline([(sign * 0.009, 0.013, 0.003), (sign * 0.015, 0.021, 0.004), (sign * 0.013, 0.031, 0.004)], 10), lambda t: 0.0042 * (1 - t) + 0.0006, 0.0032,
                        np.array([0, 0, 1.0]), 8) for sign in (1.0, -1.0)]
    return tailor.aim(parts.join('buckle', [tailor.heart('heart', 0.021, 0.008), *horns]), *tailor.front_of(belt, 0.0, tailor.WAIST))


def long_gloves() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    sleeves = tailor.fitted('gloves', 'tights', tailor.ARMS, [], 0.0024, opening=lambda co: np.minimum(tailor.sleeve_end(co, 0.99), -tailor.short_sleeves(co, GLOVE_TOP)), frames=0)
    bands = [tailor.tape('gloveBand', 'collar', loop, tailor.arm_axis(loop), 0.012, 0.0030) for loop in tailor.loops(sleeves)]
    return sleeves, bands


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


def tail() -> tuple[bpy.types.Object, Bones]:
    """A whip that leaves the small of her back in a wide S and ends in a spade."""
    root = np.array(rig.joints()['hips'][1]) + [0, 0.098, 0.012]
    path = parts.spline([root - [0, 0.03, 0], root + [0.010, 0.075, -0.030], root + [0.050, 0.150, -0.130], root + [0.020, 0.160, -0.270], root + [-0.050, 0.110, -0.370], root + [-0.040, 0.120, -0.470]], 64)
    along = np.linspace(0, 1, 64)
    spade = np.clip((along - 0.88) / 0.12, 0, 1)
    leaf = 0.034 * np.where(spade > 0, np.sin(np.pi * np.clip(spade * 0.86 + 0.14, 0, 1)) ** 0.8, 0) * (spade > 0)
    wide = PathShape(along, 0.0125 * (1 - along) + 0.0060 + leaf)
    flat = PathShape(along, 0.0125 * (1 - along) + 0.0060 - 0.0015 * (spade > 0))
    whip = parts.tube('whip', 'whip', path, wide, flat, np.array([0.0, 1.0, 0.15]), 14)
    names = [f'tailHips_whip_{i + 1}' for i in range(TAIL_LINKS)]
    chain_weights(whip, path, names)
    return whip, chain_bones(names, 'hips', path)


def wing(suit: bpy.types.Object) -> tuple[list[bpy.types.Object], Bones]:
    """The left wing of a bat, at the small of her back: an arm with a claw, four fingers, and skin between them that is cut out in arcs."""
    root_x, root_z = devil_wing.ROOT
    hit, normal, _, _ = parts.surface_tree(suit).ray_cast(Vector((root_x, 0.5, root_z)), Vector((0, -1, 0)))
    back = hit.y - WING_DEPTH
    rows, per_panel = 16, 11
    lines = [*devil_wing.FINGERS, devil_wing.ARM]
    along = np.linspace(0, 1, devil_wing.SAMPLES)
    columns = []
    for i, (first, second) in enumerate(zip(lines[:-1], lines[1:])):
        for share in np.linspace(0, 1, per_panel)[(1 if i else 0):]:
            # Deepest halfway between two fingers.
            end = 1 - 0.24 * np.sin(np.pi * share) ** 0.8
            t = np.linspace(0.015, end, rows)
            flat = np.stack([np.interp(t, along, first[:, axis]) * (1 - share) + np.interp(t, along, second[:, axis]) * share for axis in range(2)], 1)
            # The skin is slack between the fingers.
            columns.append(devil_wing.spread(flat, back) + np.outer(0.016 * np.sin(np.pi * share) * np.sin(np.pi * t), [0, 1.0, 0]))
    skin = parts.grid('wingL', 'cape', np.array(columns).transpose(1, 0, 2))
    names = [f'flapHips_wingL_{i + 1}' for i in range(WING_LINKS)]
    middle = devil_wing.spread(devil_wing.along([(0.0, 0.0), (0.130, 0.110), (0.300, 0.130), (0.480, 0.110)], 24), back)
    chain_weights(skin, middle, names)
    face = np.array([0, 1.0, 0])
    bones = [parts.tube('wingArm', 'whip', devil_wing.spread(devil_wing.along([(-0.010, -0.006), devil_wing.ELBOW, devil_wing.WRIST], 14), back), lambda t: 0.0135 - 0.0055 * t, lambda t: 0.0135 - 0.0055 * t, face, 10),
             parts.tube('claw', 'whip', devil_wing.spread(devil_wing.bowed(devil_wing.WRIST, devil_wing.CLAW, (-0.016, 0.0))[::3], back), lambda t: 0.0085 * (1 - t) + 0.0006, lambda t: 0.0085 * (1 - t) + 0.0006, face, 8)]
    bones += [parts.tube('wingFinger', 'whip', devil_wing.spread(finger, back), lambda t: 0.0068 * (1 - t) + 0.0012, lambda t: 0.0068 * (1 - t) + 0.0012, face, 8) for finger in devil_wing.FINGERS]
    for bone in bones:
        chain_weights(bone, middle, names)
    socket = tailor.aim(tailor.boss('wingSocket', 0.024, 0.032, 0.013), np.array(hit) - np.array(normal) * 0.002, np.array(normal))
    parts.label(socket, 'whip')
    sewn_to(suit, [socket], 0)
    return [skin, *bones, socket], chain_bones(names, 'hips', middle)


def horn() -> bpy.types.Object:
    """The left horn: out of the helmet, outward, and up to a point."""
    root = gear.helmet_point(np.array(np.radians(-28)), np.array(0.44), 0.006)
    out = (root - gear.HELMET) / np.linalg.norm(root - gear.HELMET)
    up = np.array([0, 0, 1.0])
    path = parts.spline([root - out * 0.006, root + out * 0.026 + up * 0.008, root + out * 0.050 + up * 0.036, root + out * 0.054 + up * 0.072, root + out * 0.040 + up * 0.104], 28)
    share = np.linspace(0, 1, 28)
    thick = PathShape(share, 0.0195 * (1 - share) ** 0.75 + 0.0012 + 0.0007 * np.cos(share * 46) * (1 - share))
    return parts.rigid(parts.tube('horn', 'horn', path, thick, thick, np.array([0, -1.0, 0.3]), 16), 'head')


def mirrored_wing(pieces: list[bpy.types.Object], bones: Bones) -> tuple[list[bpy.types.Object], Bones]:
    """The right wing has bones of its own, which the usual mirroring does not make."""
    flip = Vector((-1, 1, 1))
    twins = []
    for obj in pieces:
        twin = parts.mirrored(obj, obj.name.replace('wingL', 'wingR') if 'wingL' in obj.name else obj.name + 'R')
        rig.assign(twin, [g.name.replace('wingL', 'wingR') for g in obj.vertex_groups], rig.weights(obj))
        twins.append(twin)
    return twins, {name.replace('wingL', 'wingR'): (parent.replace('wingL', 'wingR'), head * flip, end * flip) for name, (parent, head, end) in bones.items()}


def build() -> Clothes:
    without_jacket_and_shorts()
    join_thighs(bpy.data.objects['body'])
    suit, edges = bodysuit()
    belt = tailor.belt(suit, width=0.042, ease=0.0008)
    sewn_to(suit, [belt, *edges], 3)
    heart = buckle(belt)
    sewn_to(belt, [heart], 0)
    stockings = tailor.fitted('stockings', 'tights', tailor.LEGS, [tailor.below(STOCKING_TOP), tailor.above(tailor.BOOT_TOP - 0.045)], 0.0022, frames=0)
    cuffs = sewn_to(stockings, [tailor.tape('stockingBand', 'collar', loop, tailor.UP, 0.020, 0.0030) for loop in tailor.loops(stockings) if loop[:, 2].mean() > 0.5])
    gloves, bands = long_gloves()
    sewn_to(gloves, bands)
    whip, tail_bones = tail()
    left_wing, left_bones = wing(suit)
    right_wing, right_bones = mirrored_wing(left_wing, left_bones)
    return Clothes([suit, *edges, belt, heart, *(parts.rigid(obj, 'neck') for obj in tailor.choker()), whip, *left_wing, *right_wing],
                   [stockings, *cuffs, gloves, *bands, *handwear(guards=False), horn()], {**tail_bones, **left_bones, **right_bones},
                   swinging=[whip, *left_wing, *right_wing])
