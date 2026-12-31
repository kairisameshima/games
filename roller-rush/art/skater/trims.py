"""Soft goods and strapped-on protection: ribbing, zip, pockets, socks, gloves, knee pads, wrist guards."""
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).parent))
import cloth_tools as cut
import parts
import rig

LIFT = rig.SOLE_LIFT
UP = np.array([0, 0, 1.0])


def unit(v: np.ndarray) -> np.ndarray:
    return v / np.linalg.norm(v)


def around(tree: BVHTree, centre: np.ndarray, x: np.ndarray, y: np.ndarray, count: int, fallback: float, reach: float = 0.16) -> np.ndarray:
    """Ring of points where rays leaving `centre` meet the surface. Beyond `reach` there may be other limbs."""
    ring = []
    for a in np.linspace(0, 2 * np.pi, count, endpoint=False):
        direction = Vector(x * np.cos(a) + y * np.sin(a))
        hit = tree.ray_cast(Vector(centre), direction, reach)[0]
        ring.append(np.array(hit) if hit else centre + np.array(direction) * fallback)
    ring = np.array(ring)
    for _ in range(3):
        ring = ring * 0.5 + 0.25 * (np.roll(ring, 1, 0) + np.roll(ring, -1, 0))
    return ring


def loops_by_height(obj: bpy.types.Object) -> list[np.ndarray]:
    co = rig.positions(obj.data)
    return sorted((co[loop] for loop in parts.border_loops(obj)), key=lambda p: p[:, 2].mean())


# Outward and upward steps from the edge of the neckline, over the top and a little way down inside.
COLLAR = [(-0.003, -0.008), (0.005, -0.001), (0.008, 0.008), (0.008, 0.02), (0.0065, 0.033), (0.003, 0.041), (-0.001, 0.0425), (-0.004, 0.038), (-0.005, 0.025)]


def stand_collar(neck: np.ndarray, coat: str, profile: list[tuple[float, float]]) -> bpy.types.Object:
    """Collar that leans in toward the neck and dips at the front."""
    bones = rig.joints()
    throat = np.array(bones['neck'][1]) * 0.35 + np.array(bones['neck'][2]) * 0.65
    skin = parts.surface_tree(bpy.data.objects['body'])

    def lean(row: np.ndarray, i: int) -> np.ndarray:
        t = [0, 0.05, 0.25, 0.5, 0.75, 0.95, 1.0, 0.93, 0.7][i]
        front = rig.smoothstep(0.0, -0.07, row[:, 1])
        centre = np.array([throat[0], throat[1] - 0.004])
        flat = row.copy()
        flat[:, :2] = centre + (row[:, :2] - centre) * (1 - 0.2 * t)
        flat[:, 2] = row[:, 2] - 0.013 * front * t
        return parts.clear(flat, skin, 0.006)

    return parts.band('collar', coat, parts.resample(neck, 72, 6), UP, profile, lean)


def jacket_trims(jacket: bpy.types.Object, shorts: bpy.types.Object) -> list[bpy.types.Object]:
    bones = rig.joints()
    body = bpy.data.objects['body']
    loops = loops_by_height(jacket)
    cuffs = [p for p in loops if abs(p[:, 0].mean()) > 0.2]
    hem = min((p for p in loops if abs(p[:, 0].mean()) < 0.05), key=lambda p: p[:, 2].mean())
    neck = max((p for p in loops if abs(p[:, 0].mean()) < 0.05), key=lambda p: p[:, 2].mean())
    out = []

    inner = parts.surface_tree(shorts, body)
    out.append(parts.band('hem', 'rib', parts.resample(hem, 88, 5), -UP,
                          [(-0.004, -0.014), (0.003, -0.004), (0.008, 0.004), (0.0105, 0.016), (0.011, 0.03), (0.0095, 0.043), (0.005, 0.051), (-0.001, 0.052), (-0.004, 0.044)],
                          lambda row, i: parts.clear(row, inner, 0.0045 if i < 6 else 0.002)))

    out.append(stand_collar(neck, 'rib', COLLAR))

    skin = parts.surface_tree(body)
    for loop in cuffs:
        side = 'L' if loop[:, 0].mean() > 0 else 'R'
        axis = unit(np.array(bones['foreTwist' + side][2]) - np.array(bones['foreTwist' + side][1]))
        out.append(parts.band('cuff' + side, 'rib', parts.resample(loop, 44, 5), axis,
                              [(-0.003, -0.012), (0.002, -0.003), (0.0055, 0.004), (0.0065, 0.014), (0.006, 0.026), (0.0045, 0.036), (0.001, 0.0405), (-0.003, 0.036)],
                              lambda row, i: parts.clear(row, skin, 0.003)))

    surface = parts.surface_tree(jacket)
    top, bottom = neck[:, 2].min() - 0.002, hem[:, 2].mean() + 0.004
    heights = np.linspace(top, bottom, 44)
    across = np.array([-0.0135, -0.0128, -0.0065, 0, 0.0065, 0.0128, 0.0135])
    depth = np.empty((len(heights), len(across)))
    for i, z in enumerate(heights):
        for j, x in enumerate(across):
            hit = surface.ray_cast(Vector((x, -0.4, z)), Vector((0, 1, 0)))[0]
            depth[i, j] = hit.y if hit else np.nan
        depth[i] = np.where(np.isnan(depth[i]), depth[i - 1] if i else -0.12, depth[i])
    # The placket is stiffer than the shell, so it rides over the folds.
    ride = np.minimum.reduce([np.roll(depth, k, 0) for k in (-1, 0, 1)])
    ride[[0, -1]] = depth[[0, -1]]
    for _ in range(4):
        ride[1:-1] = ride[1:-1] * 0.5 + 0.25 * (ride[2:] + ride[:-2])
        ride[:, 1:-1] = ride[:, 1:-1] * 0.5 + 0.25 * (ride[:, 2:] + ride[:, :-2])
    ride = np.minimum(ride, depth) - np.array([-0.003, 0.0022, 0.0036, 0.0042, 0.0036, 0.0022, -0.003])
    spine = ride[:, 3]
    rows = np.stack(np.broadcast_arrays(across[None, :], ride, heights[:, None]), axis=-1)
    out.append(parts.grid('zip', 'zip', rows))
    tab = parts.tube('zipPull', 'metal', np.array([(0, spine[2] - 0.0065, top - 0.012), (0, spine[3] - 0.012, top - 0.026), (0.001, spine[4] - 0.012, top - 0.046)]),
                     lambda t: 0.0032 + 0.001 * t, 0.0013, np.array([0, -1.0, 0]), 8)
    out.append(tab)
    return out


def shorts_trims(shorts: bpy.types.Object) -> list[bpy.types.Object]:
    out = []
    openings = [p for p in loops_by_height(shorts) if p[:, 2].mean() < 0.8]
    for loop in openings:
        side = 'L' if loop[:, 0].mean() > 0 else 'R'
        out.append(parts.band('roll' + side, 'denim_trim', parts.resample(loop, 64, 3), UP,
                              [(-0.003, 0.004), (0.001, -0.0035), (0.005, -0.004), (0.0075, 0.0), (0.0078, 0.012), (0.0068, 0.024), (0.0045, 0.0275), (0.0012, 0.026)]))
    surface = parts.surface_tree(shorts)
    for sign in (1, -1):
        rows = []
        for v in np.linspace(0, 1, 13):
            row = []
            for u in np.linspace(-1, 1, 13):
                # Five-sided jeans pocket: straight mouth, pointed base.
                half = 0.052 - 0.007 * v
                z = 0.965 - 0.002 * u * sign - v * (0.098 + 0.014 * (1 - abs(u)))
                x = sign * 0.068 + u * half + 0.006 * sign * (1 - v)
                hit, normal, _, _ = surface.ray_cast(Vector((x, 0.4, z)), Vector((0, -1, 0)))
                edge = min(1 - abs(u), v if v > 0.5 else 1, 1 - v)
                lift = 0.0006 + 0.0036 * min(1, edge * 7)
                row.append(np.array(hit + normal * lift) if hit else np.array((x, 0.1, z)))
            rows.append(row)
        out.append(parts.grid('pocket' + ('L' if sign > 0 else 'R'), 'denim_trim', np.array(rows)))
    return out


def legwear(under: bpy.types.Object) -> list[bpy.types.Object]:
    """Tube sock and knee pad for the left leg, over the skin or over a suit."""
    # Outward rays hit the body first, even when the kit goes on top of trousers.
    body = bpy.data.objects['body']
    skin = parts.surface_tree(body)
    knee, ankle = np.array(rig.joints()['shinL'][1]), np.array(rig.joints()['footL'][1])
    hip = np.array(rig.joints()['thighL'][1])
    x, y = np.array([1.0, 0, 0]), np.array([0, 1.0, 0])

    def centre(z: float) -> np.ndarray:
        if z < knee[2]:
            t = (z - ankle[2]) / (knee[2] - ankle[2])
            return ankle + (knee - ankle) * t + np.array([0, 0.012 * np.sin(np.pi * np.clip(t, 0, 1)), 0])
        return knee + (hip - knee) * (z - knee[2]) / (hip[2] - knee[2])

    top = 0.432
    rows = []
    for z in np.linspace(0.176, top, 38):
        ring = around(skin, centre(z), x, y, 36, 0.05)
        middle = ring.mean(0)
        angle = np.linspace(0, 2 * np.pi, 36, endpoint=False)
        slouch = rig.smoothstep(0.29, 0.24, z) * rig.smoothstep(0.205, 0.225, z) * 0.0036 * (np.sin(z * 330 + 1.4 * np.sin(angle)) + 0.6 * np.sin(z * 190 - 2 * np.cos(angle * 2)))
        lift = 0.0042 + slouch + 0.0016 * rig.smoothstep(top - 0.03, top - 0.026, np.array(z))
        rows.append(ring + (ring - middle) / np.linalg.norm(ring - middle, axis=1, keepdims=True) * np.reshape(lift, (-1, 1)))
    last = rows[-1]
    rows += [last + (last.mean(0) - last) * 0.03 + UP * 0.002, last + (last.mean(0) - last) * 0.12 - UP * 0.002]
    out = [parts.grid('sockL', 'sock', np.array(rows), wrap=True)]

    rows = []
    heights = np.linspace(knee[2] - 0.094, knee[2] + 0.092, 22)
    # Short hems leave the knees bare. A long suit or stocking defines the outer surface instead.
    knee_surface = parts.surface_tree(under) if under != body and under.bound_box[0][2] < heights[0] else skin
    for i, z in enumerate(heights):
        ring = around(knee_surface, centre(z), x, y, 40, 0.055)
        middle = ring.mean(0)
        t = i / (len(heights) - 1)
        lift = 0.0065 + 0.003 * np.sin(np.pi * t) + 0.0022 * (np.exp(-((t - 0.04) / 0.035) ** 2) + np.exp(-((t - 0.96) / 0.035) ** 2))
        rows.append(ring + (ring - middle) / np.linalg.norm(ring - middle, axis=1, keepdims=True) * lift)
    rows.insert(0, rows[0] + (rows[0].mean(0) - rows[0]) * 0.13)
    rows.append(rows[-1] + (rows[-1].mean(0) - rows[-1]) * 0.13)
    sleeve = parts.grid('kneeL', 'neoprene', np.array(rows), wrap=True)
    out.append(sleeve)

    pad = parts.surface_tree(sleeve)
    outer, inner = [], []
    for v in np.linspace(-1, 1, 23):
        z = knee[2] + 0.004 + 0.072 * v
        c = centre(z)
        row, under = [], []
        for u in np.linspace(-1, 1, 25):
            # Squircle outline: columns bunch at the rim so the lip stays round.
            reach = (1 - abs(v) ** 3.2) ** (1 / 3.2) if abs(v) < 1 else 0
            a = -np.pi / 2 + u * max(reach, 0.05) * 1.02
            direction = np.array([np.cos(a), np.sin(a), 0])
            hit = pad.ray_cast(Vector(c), Vector(direction), 0.2)[0]
            radius = np.linalg.norm(np.array(hit) - c) if hit else 0.065
            r = min(1, (abs(u * reach) ** 3.2 + abs(v) ** 3.2) ** (1 / 3.2))
            dome = 0.0035 + 0.019 * (1 - r ** 3.4) ** 0.62
            ridge = 0.0024 * (rig.smoothstep(0.62, 0.7, np.array(r)) * rig.smoothstep(0.92, 0.84, np.array(r)))
            groove = -0.0026 * np.exp(-((abs(u) - 0.36) / 0.045) ** 2) * (r < 0.6)
            row.append(c + direction * (radius + dome + ridge + groove))
            under.append(c + direction * (radius - 0.001))
        outer.append(row)
        inner.append(under)
    cap = np.array(outer)
    skirt = np.array(inner)
    rows = np.concatenate([skirt[:1], cap, skirt[-1:]])
    rows = np.concatenate([np.concatenate([skirt[:1, :1], skirt[:, :1], skirt[-1:, :1]]), rows, np.concatenate([skirt[:1, -1:], skirt[:, -1:], skirt[-1:, -1:]])], axis=1)
    out.append(parts.grid('capL', 'cap', rows))
    for offset in (-0.056, 0.058):
        z = knee[2] + offset
        ring = around(pad, centre(z), x, y, 48, 0.065)
        out.append(parts.band('kneeStrapL', 'strap', ring, UP,
                              [(-0.002, -0.0125), (0.0026, -0.0118), (0.0034, -0.006), (0.0034, 0.006), (0.0026, 0.0118), (-0.002, 0.0125)]))
        a = -0.25
        c = centre(z)
        direction = np.array([np.cos(a), np.sin(a), 0])
        r = np.linalg.norm(np.array(pad.ray_cast(Vector(c), Vector(direction), 0.2)[0]) - c) + 0.0065
        arc = np.array([c + np.array([np.cos(b), np.sin(b), 0]) * r for b in np.linspace(a - 0.24, a + 0.24, 6)])
        out.append(parts.tube('kneeBuckleL', 'buckle', arc, 0.0095, 0.0022, np.array([p - c for p in arc]), 12, power=0.55))
    return out


def handwear(body: bpy.types.Object) -> list[bpy.types.Object]:
    """Fingerless glove and wrist guard for the left hand."""
    bones = rig.joints()
    wrist, knuckle = np.array(bones['handL'][1]), np.array(bones['handL'][2])
    planes = [(Vector(wrist + (wrist - knuckle) * 0.12), Vector(knuckle - wrist))]
    # Stop the fingers of the glove at their first joint.
    glove = cut.cut_from_body('gloveL', (rig.FOREARM, 273, 359, 285, 277, 278, 280, 281), planes)
    co = rig.positions(glove.data)
    for name in ('index', 'middle', 'ring', 'pinky', 'thumb'):
        head, tail = np.array(bones[name + 'L'][1]), np.array(bones[name + 'L'][2])
        glove = cut.trim_finger(glove, Vector(head + (tail - head) * 0.72), Vector(head - tail), 0.02)
    cut.keep_side(glove, 1)
    parts.shell_mesh(glove, 0.0028)
    parts.label(glove, 'glove')
    out = [glove]

    surface = parts.surface_tree(glove, body)
    axis = unit(knuckle - wrist)
    palm = unit(np.cross(axis, np.array([0, 1.0, 0])))
    across = unit(np.cross(palm, axis))
    ring = around(surface, wrist + axis * 0.004, across, palm, 40, 0.03)
    out.append(parts.band('wristL', 'strap', ring, axis,
                          [(-0.002, -0.021), (0.0045, -0.02), (0.0062, -0.013), (0.0065, 0.0), (0.0062, 0.013), (0.0045, 0.02), (-0.002, 0.021)]))
    for facing, reach in ((palm, 0.052), (-palm, 0.045)):
        rows = []
        for t in np.linspace(-0.032, reach, 12):
            row = []
            for u in np.linspace(-1, 1, 9):
                base = wrist + axis * t + across * u * (0.0165 - 0.003 * (t / reach) ** 2)
                hit = surface.ray_cast(Vector(base + facing * 0.09), Vector(-facing), 0.12)[0]
                height = (np.array(hit) - base) @ facing if hit else 0.02
                edge = min(1 - abs(u), (t + 0.032) / 0.08, (reach - t) / 0.08)
                row.append(base + facing * (max(height, 0.016) + 0.0015 + 0.0055 * min(1, edge * 5) ** 0.5))
            rows.append(row)
        out.append(parts.grid('splintL', 'plate', np.array(rows), flip=facing is not palm))
    return out
