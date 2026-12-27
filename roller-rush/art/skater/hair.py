"""Sculpted hair locks on three simulated chains, plus brows and lashes fitted to the face."""
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent))
import cloth_tools as cut
import parts
import rig

parts.COATS.extend(name for name in ('hair', 'scrunchie', 'brow', 'lash') if name not in parts.COATS)

ROOT = np.array([0, 0.088, 1.474])
# Rest curve of the ponytail. Each chain follows it with its own sideways offset.
SPINE = np.array([(0, 0.088, 1.474), (0, 0.128, 1.448), (0, 0.153, 1.392), (0, 0.160, 1.322), (0, 0.156, 1.250), (0, 0.150, 1.178), (0, 0.146, 1.106)])
CHAINS = {'M': 0.0, 'L': 0.036, 'R': -0.036}


def chain_points(name: str) -> np.ndarray:
    points = SPINE.copy()
    points[1:, 0] += CHAINS[name] * np.array([0.45, 0.85, 1.0, 1.0, 0.9, 0.75])
    points[1:, 1] -= abs(CHAINS[name]) * 0.22
    return points


def bones() -> dict[str, tuple[str, Vector, Vector]]:
    out = {'tail': ('head', Vector(SPINE[0]), Vector(SPINE[1]))}
    for name in CHAINS:
        points = chain_points(name)
        for i in range(1, len(points) - 1):
            parent = 'tail' if i == 1 else f'tail{name}{i - 1}'
            out[f'tail{name}{i}'] = (parent, Vector(points[i]), Vector(points[i + 1]))
    for side, sign in (('L', 1), ('R', -1)):
        top, middle, end = fringe_line(sign)
        out['lock' + side] = ('head', Vector(top), Vector(middle))
        out['lockTip' + side] = ('lock' + side, Vector(middle), Vector(end))
    return out


def fringe_line(sign: int) -> np.ndarray:
    return np.array([(sign * 0.088, -0.088, 1.532), (sign * 0.098, -0.092, 1.462), (sign * 0.088, -0.098, 1.385)])


def lock(path: np.ndarray, width: float, thick: float, face: np.ndarray, base: float = 0.5, peak: float = 0.35, steps: int = 10) -> bpy.types.Object:
    """One tapered clump. The cross-section is a rounded blade so it catches a highlight along its crest."""
    def profile(t: float) -> float:
        rise = base + (1 - base) * rig.smoothstep(0, peak, np.array(t))
        return float(rise * (1 - rig.smoothstep(peak, 1.02, np.array(t)) ** 1.5) + 0.012)
    return parts.tube('lock', 'hair', path, lambda t: width * profile(t), lambda t: thick * profile(t), face, steps, power=1.0)


def ponytail() -> list[bpy.types.Object]:
    rng = np.random.default_rng(4)
    out = []
    specs = []
    for ring, count, reach in ((0.2, 4, 0.94), (0.62, 8, 1.0), (1.0, 11, 0.97)):
        for i in range(count):
            specs.append((ring, 2 * np.pi * (i + 0.5 * (ring > 0.5)) / count + rng.normal(0, 0.12), reach * rng.uniform(0.82, 1.04)))
    for ring, angle, reach in specs:
        c, s = np.cos(angle), np.sin(angle)
        t = np.linspace(0, 1, 17)
        knots = np.linspace(0, 1, len(SPINE))
        centre = np.stack([np.interp(t * reach, knots, parts.spline(list(SPINE), len(SPINE))[:, a]) for a in range(3)], axis=1)
        tangent = np.gradient(centre, axis=0)
        tangent /= np.linalg.norm(tangent, axis=1, keepdims=True)
        up = np.cross(np.array([1.0, 0, 0]), tangent)
        swell = 0.35 + 0.65 * np.sin(np.pi * np.clip(t * 0.86 + 0.1, 0, 1)) ** 0.8
        wave = 0.0075 * np.sin(t * (9 + 2 * rng.random()) + rng.uniform(0, 6)) * t
        spread = ring * swell
        path = centre + np.outer(spread * c * 0.062 + wave, [1.0, 0, 0]) + up * (spread * s * 0.036 + 0.6 * wave)[:, None]
        # Tips flick outward so the silhouette stays feathered.
        path += np.outer(rig.smoothstep(0.72, 1, t) * ring * 0.022, [c, 0.35 * abs(s) + 0.12, 0.05])
        face = np.outer(np.ones(len(t)), [c, 0, 0]) * 0.8 + up * s
        out.append(lock(path, rng.uniform(0.021, 0.028), rng.uniform(0.010, 0.0135), face + 1e-3, 0.42, 0.34))
    return out


def scalp(body: bpy.types.Object) -> bpy.types.Object:
    """Close-cropped base under the helmet, tapering at the hairline."""
    cap = cut.cut_from_body('scalp', (44, rig.NECK), [(Vector((0, 0, 1.418)), Vector((0, 0, 1)))])
    co = rig.positions(cap.data)
    azimuth = np.arctan2(co[:, 0], -(co[:, 1] + 0.026))
    line = np.interp(np.abs(azimuth), [0, 0.5, 0.95, 1.25, 1.5, 1.9, 2.3, 3.2], [1.592, 1.588, 1.56, 1.498, 1.50, 1.476, 1.438, 1.43])
    doomed = np.nonzero(co[:, 2] < line - 0.006)[0]
    bpy.context.view_layer.objects.active = cap
    keep = np.ones(len(co), bool)
    keep[doomed] = False
    faces = [tuple(p.vertices) for p in cap.data.polygons if keep[list(p.vertices)].all()]
    used = np.unique(np.concatenate([np.array(f) for f in faces]))
    remap = -np.ones(len(co), int)
    remap[used] = np.arange(len(used))
    out = rig.object_from('scalp', co[used], [[remap[i] for i in f] for f in faces])
    bpy.data.objects.remove(cap)
    lift = 0.0015 + 0.0065 * rig.smoothstep(0.0, 0.03, co[used, 2] - line[used])
    parts.shell_mesh(out, lift)
    parts.label(out, 'hair')
    layer = out.data.uv_layers.new(name='UVMap')
    points = rig.positions(out.data)
    for loop in out.data.loops:
        p = points[loop.vertex_index]
        layer.data[loop.index].uv = (np.arctan2(p[0], -(p[1] + 0.026)) * 0.1, p[2])
    return out


def fringe(body: bpy.types.Object) -> list[bpy.types.Object]:
    """Swept bangs below the brim and a loose strand ahead of each ear."""
    skin = parts.surface_tree(body)
    out = []
    for x0, x1, drop, width in ((-0.012, 0.040, 0.046, 0.013), (0.010, 0.064, 0.052, 0.0135), (0.032, 0.083, 0.058, 0.0125), (-0.030, 0.012, 0.036, 0.0115),
                                (-0.040, -0.064, 0.044, 0.0125), (-0.058, -0.083, 0.054, 0.012)):
        path = []
        for t in np.linspace(0, 1, 11):
            x = x0 + (x1 - x0) * t ** 1.35
            z = 1.588 - drop * t
            y = -0.026 - np.sqrt(max(0.0, 1 - (x / 0.105) ** 2)) * 0.125
            path.append((x, y - 0.007 * np.sin(np.pi * t), z))
        path = parts.clear(np.array(path), skin, 0.005)
        out.append(lock(path, width, 0.0052, path - np.array([0, 0, 1.55]), 0.85, 0.2, 8))
    for sign in (1, -1):
        line = fringe_line(sign)
        for shift, width in ((0.0, 0.0105), (0.011, 0.0085)):
            path = parts.spline([line[0] + [0, shift, 0.018], line[0] + [sign * 0.006, shift, -0.02], line[1] + [sign * 0.004, shift, 0], line[2] + [0, shift * 0.4, 0.012 + shift]], 13)
            path = parts.clear(path, skin, 0.0045)
            strand = lock(path, width, 0.0048, np.array([sign, -0.35, 0]), 0.75, 0.3, 8)
            strand.name = 'sidelock' + ('L' if sign > 0 else 'R')
            out.append(strand)
    return out


def scrunchie() -> bpy.types.Object:
    centre = SPINE[0] * 0.55 + SPINE[1] * 0.45
    axis = (SPINE[1] - SPINE[0]) / np.linalg.norm(SPINE[1] - SPINE[0])
    side = np.array([1.0, 0, 0])
    up = np.cross(axis, side)
    rows = []
    for b in np.linspace(0, 2 * np.pi, 13):
        row = []
        for a in np.linspace(0, 2 * np.pi, 72, endpoint=False):
            ruffle = 1 + 0.2 * np.sin(a * 13) + 0.1 * np.sin(a * 21 + 1)
            r = 0.0275 + np.cos(b) * 0.0125 * ruffle
            row.append(centre + (side * np.cos(a) + up * np.sin(a)) * r + axis * (np.sin(b) * 0.014 * ruffle))
        rows.append(row)
    return parts.grid('scrunchie', 'scrunchie', np.array(rows), wrap=True)


def face_details(body: bpy.types.Object) -> list[bpy.types.Object]:
    out = []
    skin = parts.surface_tree(body)
    for side, sign in (('L', 1), ('R', -1)):
        eye = bpy.data.objects['eye' + side]
        ball = parts.surface_tree(eye)
        co = rig.positions(eye.data)
        centre = (co.max(0) + co.min(0)) / 2
        radius = np.ptp(co[:, 0]) / 2
        edge = []
        for u in np.linspace(-0.9, 0.95, 21):
            x = centre[0] + sign * u * radius * 0.86
            lid = None
            for z in np.arange(centre[2] - 0.004, centre[2] + 0.03, 0.0004):
                start = Vector((x, -0.3, z))
                a, b = skin.ray_cast(start, Vector((0, 1, 0)))[0], ball.ray_cast(start, Vector((0, 1, 0)))[0]
                if a is not None and (b is None or a.y < b.y):
                    lid = np.array(a)
                    break
            if lid is not None:
                edge.append(lid)
        edge = parts.spline(edge[::2], 19)
        t = np.linspace(0, 1, 19)
        length = 0.0022 + 0.0068 * t ** 1.6
        root = edge + [0, -0.0012, -0.0006]
        fan = np.stack([sign * (0.12 + 0.75 * t), -0.85 + 0.2 * t, 0.42 + 0.3 * t], axis=1)
        fan /= np.linalg.norm(fan, axis=1, keepdims=True)
        rows = [root + [0, 0, 0.0012], root + fan * (length * 0.45)[:, None], root + fan * length[:, None] + [0, 0, 1] * (0.0016 * t)[:, None],
                root + fan * (length * 0.42)[:, None] - [0, 0, 0.0011], root - [0, 0, 0.0008]]
        out.append(parts.grid('lash' + side, 'lash', np.array(rows), flip=sign < 0))

        path, facing = [], []
        for s in np.linspace(0, 1, 13):
            x = centre[0] + sign * (-0.026 + 0.058 * s)
            z = centre[2] + 0.0305 + 0.0085 * np.sin(np.pi * min(1, s * 0.92 + 0.04)) - 0.006 * s ** 2
            hit, normal = skin.ray_cast(Vector((x, -0.3, z)), Vector((0, 1, 0)))[:2]
            # The brow bone curves away under a flat ribbon, so lie along the skin and stand clear of it.
            path.append(np.array(hit + normal * 0.0015))
            facing.append(np.array(normal))
        out.append(parts.tube('brow' + side, 'brow', np.array(path), lambda s: 0.005 * (0.7 + 0.3 * min(1, s * 5)) * (1 - 0.82 * max(0, s - 0.35) / 0.65), lambda s: 0.0026 * (1 - 0.5 * s), np.array(facing), 8))
    return out
