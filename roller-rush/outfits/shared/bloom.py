"""Shared geometry for Bass Bloom and Bass Bloom After Dark: the macrame bell sleeves, the
six-petal daisy charms, their dangling chain, and the After Dark thigh strap."""
import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
import trims
from dressing import sewn_to
from outfits.shared.frills import on_cone, tier
from outfits.shared.uniform import skirt_cone

# Kandi bracelets sit 0-45 mm up from the wrist. The cuff ends above that with a clear margin.
SLEEVE_CUFF_GAP = 0.052


def mesh_shrug() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """Cross two sets of cords between fitted cuffs. The holes are open even in silhouette."""
    body = bpy.data.objects['body']
    tree, joints = parts.surface_tree(body), rig.joints()
    shoulder, elbow, wrist = (np.array(joints[name][1]) for name in ('armL', 'foreL', 'handL'))
    end = wrist + SLEEVE_CUFF_GAP * trims.unit(elbow - wrist)
    spine = parts.spline([shoulder + 0.12 * (elbow - shoulder), elbow, end], 25)
    rings, axes = [], []
    for t, centre, tangent in zip(np.linspace(0, 1, len(spine)), spine, np.gradient(spine, axis=0)):
        axis = trims.unit(tangent)
        across = trims.unit(np.cross(axis, [0, 1, 0]))
        ring = trims.around(tree, centre, across, np.cross(axis, across), 48, 0.047, 0.085)
        away = ring - centre
        # Flare from the elbow, with a little extra drop on the underside.
        ease = 0.006 + 0.014 * np.sin(t * np.pi) + 0.028 * rig.smoothstep(0.56, 1.0, t)
        rings.append(ring + away / np.linalg.norm(away, axis=1, keepdims=True) * ease)
        axes.append(axis)
    rings = np.array(rings)
    row = np.arange(len(spine))
    cords = []
    for direction in (1, -1):
        for start in range(0, 48, 4):
            path = rings[row, (start + direction * 2 * row) % 48]
            cords.append(parts.tube('thread', 'tights', path, 0.0022, 0.0019, path - spine, 5, caps=False))
    sleeves = parts.join('netSleeve', cords)
    cuffs = [tailor.tape('cuff', 'coat', rings[i], axes[i], 0.014, 0.0035) for i in (0, -1)]
    sewn_to(body, [sleeves, *cuffs], 2)
    return sleeves, cuffs


def ruffled_skirt(night: bool) -> tuple[list[bpy.types.Object], tailor.Bones]:
    """Both tiers and their binding share the motion of the same hem, including the diagonal wrap."""
    cone = skirt_cone(bpy.data.objects['body'], 0.719 if night else 0.738, 0.40, 0.006)
    turn = np.linspace(0, 2 * np.pi, 160, endpoint=False)
    # Lift the wrap toward the right hip, leaving the garter visible.
    length = 0.813 + 0.187 * np.cos(turn - 0.24) if night else np.ones_like(turn)
    down = np.linspace(0, 0.92, 13)[:, None] * length
    base = parts.grid('wrap', 'skirt', on_cone(cone, turn, down), wrap=True, flip=True)
    bones = tailor.swing(base, cone, np.tile(turn, len(down)), down.ravel())
    cloth = [base, *tier(cone, length, turn, 0.57, 0.43, 0.033, 16, 0)]
    if not night:
        cloth.extend(tier(cone, length, turn, 0.23, 0.46, 0.043, 14, 0.4))
    return cloth, bones


def back_of(surface: bpy.types.Object, x: float, z: float) -> tuple[np.ndarray, np.ndarray]:
    """Mirror of `tailor.front_of`: the point and outward normal on the back of `surface`."""
    hit, normal, _, _ = parts.surface_tree(surface).ray_cast(Vector((x, 0.5, z)), Vector((0, -1.0, 0)))
    return np.array(hit), np.array(normal)


def daisy(name: str, size: float, depth: float, petals: int = 6) -> bpy.types.Object:
    """A flat, lobed flower lying on z = 0, its petals toward +Z. `ribbon` coat; its corner `u` runs
    evenly round the `petals` lobes, so a painter can tell them apart with no regard to where it ends up."""
    steps = petals * 16
    a = np.linspace(0, 2 * np.pi, steps, endpoint=False)
    lobe = (0.5 + 0.5 * np.cos(petals * a)) ** 0.42
    reach = size * (0.24 + 0.76 * lobe)
    c, s = np.cos(a), np.sin(a)
    rows = [np.stack([c * reach * scale, s * reach * scale, np.full(steps, depth * rise)], 1)
            for scale, rise in ((1.0, -0.5), (1.0, 0.0), (0.92, 0.55), (0.55, 0.9), (0.05, 1.0))]
    obj = parts.grid(name, 'ribbon', np.array(rows), wrap=True, close_ends=True)
    # Store the sector on the corners before the pin is rotated onto its garment.
    data = np.zeros((len(obj.data.loops), 3), dtype=np.float32)
    indices = np.empty(len(data), dtype=np.int32)
    obj.data.loops.foreach_get('vertex_index', indices)
    data[:, 0] = ((indices % steps + 8) // 16) % 2
    obj.data.attributes['coat'].data.foreach_set('vector', data.ravel())
    return obj


def flower(name: str, size: float = 0.0190, button: float = 0.0062, petals: int = 6) -> list[bpy.types.Object]:
    """A daisy with a small domed stud at its centre, both flat on z = 0 and ready for `tailor.aim`."""
    depth = size * 0.14
    bud = tailor.boss(f'{name}Bud', button, button, button * 0.62, steps=22)
    rig.place(bud.data, rig.positions(bud.data) + [0, 0, depth + 0.0012])
    return [daisy(name, size, depth, petals), bud]


def dangle(start: np.ndarray, end: np.ndarray, out: np.ndarray) -> bpy.types.Object:
    """Linked from the belt to the pin, clear of the flare of the skirt."""
    along = trims.unit(end - start)
    side = trims.unit(np.cross(out, along))
    count = round(np.linalg.norm(end - start) / 0.011)
    links = [tailor.chain_link(point, along, side if i % 2 else np.cross(along, side), 0.0075, 0.004, 0.0013)
             for i, point in enumerate(np.linspace(start, end, count + 1))]
    return parts.join('drop', links)


def thigh_strap() -> list[bpy.types.Object]:
    """Two bands on the right thigh, pinned by a daisy where the skirt sweeps up."""
    body = bpy.data.objects['body']
    bands = [tailor.wrap('thighStrap', 'belt', body, np.array([-0.079, -0.018, z]), tailor.UP,
                         [(-0.0006, -0.007), (0.003, -0.006), (0.0038, 0), (0.003, 0.006), (-0.0006, 0.007)],
                         56, 0.082, 0.13) for z in (0.694, 0.726)]
    anchor, out = tailor.front_of(body, -0.113, 0.71)
    pin = [tailor.aim(obj, anchor + out * 0.006, out) for obj in flower('thighFlower', 0.026, 0.0078)]
    return sewn_to(body, [*bands, *pin], 2)
