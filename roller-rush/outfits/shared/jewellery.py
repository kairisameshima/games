import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
import trims
from dressing import discard
from sew import blend, borrow_weights, settle_waist


def star_charm(size: float, depth: float) -> bpy.types.Object:
    """A five-pointed star lying on z = 0, with one point toward +y."""
    turn = np.linspace(0, 2 * np.pi, 10, endpoint=False)
    reach = np.where(np.arange(10) % 2 == 0, size, size * 0.48)
    outline = np.stack([np.sin(turn) * reach, np.cos(turn) * reach], 1)
    dense = np.concatenate([outline + (np.roll(outline, -1, 0) - outline) * v for v in (0.0, 0.25, 0.5, 0.75)], 1).reshape(-1, 2)
    rows = [np.column_stack([dense * scale, np.full(len(dense), depth * rise)]) for scale, rise in ((0.4, -0.9), (1.0, -0.35), (1.0, 0.35), (0.4, 0.9))]
    return parts.grid('star', 'clasp', np.array(rows), wrap=True, close_ends=True)


def neckerchief() -> list[bpy.types.Object]:
    band, pendant = tailor.choker()
    knot_at = rig.positions(pendant.data).mean(0)
    bpy.data.objects.remove(pendant)
    parts.label(band, 'ribbon')
    knot = tailor.torus('scarfKnot', 'ribbon', knot_at + [0, -0.004, 0.006], np.array([1.0, 0, 0]), 0.0070, 0.0070, 0.008, 18, 10)
    ends = []
    for sign in (1.0, -1.0):
        share = np.linspace(0, 1, 10)
        path = knot_at + np.stack([sign * (0.004 + 0.026 * share), -0.006 - 0.006 * share, 0.004 - 0.046 * share], 1)
        half = 0.004 + 0.011 * np.sin(np.pi * (0.10 + 0.70 * share))
        ends.append(parts.grid('scarfEnd', 'ribbon', np.array([path + np.outer(u * half, [0.86, 0, 0.5 * sign]) for u in np.linspace(-1, 1, 5)])))
    return [parts.rigid(obj, 'neck') for obj in (band, knot, *ends)]


def waist_chain() -> bpy.types.Object:
    body = bpy.data.objects['body']
    middle = np.array([0, -0.02, 0.992])
    ring = trims.around(parts.surface_tree(body), middle, np.array([1.0, 0, 0]), np.array([0, 1.0, 0]), 76, 0.14)
    out = (ring - middle) * [1, 1, 0]
    out /= np.linalg.norm(out, axis=1, keepdims=True)
    along = np.roll(ring, -1, 0) - np.roll(ring, 1, 0)
    along /= np.linalg.norm(along, axis=1, keepdims=True)
    links = [tailor.chain_link(point + away * 0.0016, way, away if i % 2 else np.cross(way, away), 0.0050, 0.0031, 0.0009) for i, (point, away, way) in enumerate(zip(ring, out, along))]
    chain = parts.join('waistChain', links)
    borrow_weights(chain, [body], 2)
    settle_waist(chain)
    return chain


def bangles() -> list[bpy.types.Object]:
    bones = rig.joints()
    wrist, elbow = np.array(bones['handL'][1]), np.array(bones['foreL'][1])
    axis = (elbow - wrist) / np.linalg.norm(elbow - wrist)
    out = []
    for i in range(3):
        side = np.array([0, 1.0, 0])
        ring = trims.around(parts.surface_tree(bpy.data.objects['body']), wrist + axis * (0.010 + 0.010 * i), side, np.cross(axis, side), 40, 0.030)
        band = parts.band('bangle', 'clasp', ring, axis, [(-0.0006, -0.0032), (0.0024, -0.0028), (0.0034, 0.0), (0.0024, 0.0028), (-0.0006, 0.0032)])
        blend(band, {'foreTwistL': 0.7, 'handL': 0.3})
        out.append(band)
    return out


def bell_charm(centre: np.ndarray, size: float) -> bpy.types.Object:
    """A small round bell, `size` metres across."""
    profile = [(0.0, 0.0), (0.24, 0.05), (0.43, 0.25), (0.50, 0.50), (0.43, 0.75), (0.24, 0.95), (0.0, 1.0)]
    return gear.revolve('bell', 'clasp', [(r * size, h * size) for r, h in profile], tuple(centre), 'Z', 20)


def collar_with_bell() -> list[bpy.types.Object]:
    band, pendant = tailor.choker()
    hang = rig.positions(pendant.data).mean(0)
    discard([pendant])
    parts.label(band, 'lining')
    return [parts.rigid(obj, 'neck') for obj in (band, bell_charm(hang + [0, -0.006, -0.012], 0.021))]
