"""Stage 2: jacket and shorts cut from the body surface, then draped with cloth simulation."""
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).parent))
import rig
from cloth_tools import cut_from_body, neighbours, relax, subdivide

LIFT = rig.SOLE_LIFT
HEM = 1.005
CUFF_AT = 0.9
WAIST = 1.022
SHORTS_HEM = 0.672


def push_out(obj: bpy.types.Object, clearance: np.ndarray) -> None:
    """Moves vertices so that none is closer to the skin than its own clearance."""
    graph = bpy.context.evaluated_depsgraph_get()
    tree = BVHTree.FromObject(bpy.data.objects['body'], graph)
    co = rig.positions(obj.data)
    for i, p in enumerate(co):
        point, normal, _, _ = tree.find_nearest(Vector(p))
        gap = (Vector(p) - point).dot(normal)
        if gap < clearance[i]:
            co[i] = np.array(Vector(p) + normal * (clearance[i] - gap))
    rig.place(obj.data, co)


def hull_out(obj: bpy.types.Object, grip: np.ndarray, source: np.ndarray, ease: np.ndarray, hang: float | None = None) -> None:
    """Pushes vertices outside the convex outline of `source` at their own height, by `grip` 0..1.

    Fabric spans hollows such as the small of the back. Offsetting along skin normals would sink into them.
    With `hang`, each height is also at least as wide as the one above it, less that inward slope.
    """
    grip = np.asarray(grip, dtype=float)
    mask = grip > 0.01
    co = rig.positions(obj.data)
    angles = np.linspace(-np.pi, np.pi, 73)
    rays = np.stack([np.cos(angles), np.sin(angles)])
    levels = np.arange(co[mask, 2].min() - 0.01, co[mask, 2].max() + 0.02, 0.01)
    support, middles = [], []
    for level in levels:
        ring = source[np.abs(source[:, 2] - level) < 0.012][:, :2]
        middle = (ring.max(0) + ring.min(0)) / 2
        # Support function of the convex hull, turned back into a radius per direction.
        reach = ((ring - middle) @ rays).max(0)
        gaps = np.cos(angles[:, None] - angles[None, :])
        radius = np.where(gaps > 0.05, reach[None, :] / np.maximum(gaps, 0.05), np.inf).min(1)
        support.append(radius)
        middles.append(middle)
    support, middles = np.array(support), np.array(middles)
    if hang is not None:
        for row in range(len(levels) - 2, -1, -1):
            shift = (middles[row + 1] - middles[row]) @ rays
            support[row] = np.maximum(support[row], support[row + 1] + shift - hang * 0.01)
    kernel = np.array([1, 2, 3, 2, 1]) / 9
    padded = np.pad(support, ((2, 2), (0, 0)), mode='edge')
    support = sum(k * padded[i:len(support) + i] for i, k in enumerate(kernel))
    for i in np.nonzero(mask)[0]:
        row = np.clip((co[i, 2] - levels[0]) / 0.01, 0, len(levels) - 1.001)
        low, t = int(row), row - int(row)
        middle = middles[low] * (1 - t) + middles[low + 1] * t
        offset = co[i, :2] - middle
        angle = np.arctan2(offset[1], offset[0])
        radius = np.interp(angle, angles, support[low] * (1 - t) + support[low + 1] * t) + ease[i]
        length = np.linalg.norm(offset)
        if length < radius:
            co[i, :2] = middle + offset / length * (length + (radius - length) * grip[i])
    rig.place(obj.data, co)


def drape(obj: bpy.types.Object, pins: np.ndarray, grow: float, pressure: float, bending: float, frames: int,
          stiffness: float = 22) -> None:
    group = obj.vertex_groups.new(name='pin')
    for i in np.nonzero(pins > 0.01)[0]:
        group.add([int(i)], float(pins[i]), 'REPLACE')
    cloth = obj.modifiers.new('cloth', 'CLOTH')
    settings = cloth.settings
    settings.quality = 10
    settings.mass = 0.18
    settings.tension_stiffness = settings.compression_stiffness = stiffness
    settings.shear_stiffness = 9
    settings.bending_stiffness = bending
    settings.tension_damping = settings.compression_damping = 8
    settings.shear_damping = 8
    settings.air_damping = 2.5
    settings.vertex_group_mass = 'pin'
    settings.pin_stiffness = 1
    settings.shrink_min = -grow
    settings.use_pressure = pressure > 0
    settings.uniform_pressure_force = pressure
    cloth.collision_settings.collision_quality = 4
    cloth.collision_settings.distance_min = 0.004
    cloth.collision_settings.use_self_collision = True
    cloth.collision_settings.self_distance_min = 0.0035
    cloth.point_cache.frame_start, cloth.point_cache.frame_end = 1, frames
    scene = bpy.context.scene
    for frame in range(1, frames + 1):
        scene.frame_set(frame)
    evaluated = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    settled = rig.positions(evaluated.data)
    obj.modifiers.remove(cloth)
    obj.vertex_groups.clear()
    scene.frame_set(1)
    rig.place(obj.data, settled)


def jacket() -> bpy.types.Object:
    bones = rig.joints()
    planes = [(Vector((0, 0, HEM)), Vector((0, 0, 1)))]
    for side in 'LR':
        elbow, wrist = bones['fore' + side][1], bones['foreTwist' + side][2]
        planes.append((elbow.lerp(wrist, CUFF_AT), (elbow - wrist).normalized()))
    obj = cut_from_body('jacket', (rig.CHEST, rig.BELLY, rig.SHOULDER, rig.UPPER_ARM, rig.FOREARM), planes)
    # Taken while the cloth still lies on the skin. Once the jacket hangs loose, its sides are closer to the arms than to her ribs,
    # and the painter and the seams could not tell sleeve from side either.
    obj.data.attributes.new('lying', 'FLOAT_VECTOR', 'POINT').data.foreach_set('vector', rig.positions(obj.data).astype(np.float32).ravel())
    carry_weights(obj, 5)
    names, table = [g.name for g in obj.vertex_groups], rig.weights(obj)
    obj.vertex_groups.clear()
    edges, degree, border = neighbours(obj.data)
    co = rig.positions(obj.data)
    x, z = np.abs(co[:, 0]), co[:, 2]
    along = np.zeros(len(co))
    for side in 'LR':
        shoulder, wrist = np.array(bones['arm' + side][1]), np.array(bones['foreTwist' + side][2])
        axis = wrist - shoulder
        t = (co - shoulder) @ axis / (axis @ axis)
        own = (co[:, 0] > 0) == (side == 'L')
        along = np.where(own & (x > 0.125), np.clip(t, 0, 1), along)
    torso = along < 0.02
    co = relax(co, edges, degree, np.where(border, 0, np.where(torso, 1, 0.8)), 26)
    rig.place(obj.data, co)
    hem = rig.smoothstep(HEM, HEM + 0.07, z)
    collar = rig.smoothstep(1.21 + LIFT, 1.28 + LIFT, z)
    ease = np.where(torso, 0.012 + 0.018 * hem - 0.012 * collar, 0.014 + 0.024 * np.sin(np.pi * np.clip(along, 0, 0.96)) ** 0.7)
    ease = np.where(along > 0.78, ease * (1 - 0.7 * rig.smoothstep(0.78, 0.93, along)), ease)
    push_out(obj, ease)
    skin = rig.positions(bpy.data.objects['body'].data)
    trunk = skin[(np.abs(skin[:, 0]) < 0.135) & (skin[:, 2] > 0.9) & (skin[:, 2] < 1.38)]
    armpit = 1.13 + LIFT
    # The blouse is fullest just above the waistband, where the extra length folds over.
    behind = rig.smoothstep(-0.09, 0.03, co[:, 1])
    fullness = 0.008 + (0.016 + 0.02 * behind) * hem * rig.smoothstep(armpit + 0.05, HEM + 0.08, z)
    upper = rig.smoothstep(0.118, 0.07, np.abs(co[:, 0])) * rig.smoothstep(armpit + 0.13, armpit + 0.05, z)
    hull_out(obj, np.where(torso, np.where(z < armpit, 1, upper), 0), trunk, fullness, hang=0.12)
    drape(obj, np.where(border, 1.0, 0.0), 0.06, 0.9, 2.2, 44)
    rig.assign(obj, names, table)
    subdivide(obj, 1)
    return obj


def shorts() -> bpy.types.Object:
    planes = [(Vector((0, 0, WAIST)), Vector((0, 0, -1))), (Vector((0, 0, SHORTS_HEM)), Vector((0, 0, 1)))]
    obj = cut_from_body('shorts', (rig.BELLY, rig.THIGH, rig.CHEST), planes)
    edges, degree, border = neighbours(obj.data)
    co = rig.positions(obj.data)
    z = co[:, 2]
    co = relax(co, edges, degree, np.where(border, 0, 0.9), 14)
    rig.place(obj.data, co)
    skin = rig.positions(bpy.data.objects['body'].data)
    skin = skin[(np.abs(skin[:, 0]) < 0.2) & (skin[:, 2] < 1.1)]
    crotch = 0.8
    seat = z > crotch + 0.012
    # The centre seam curves under the body to the crotch, so it leaves the hull early.
    seam = rig.smoothstep(0.012, 0.085, np.abs(co[:, 0]))
    grip = np.where(seat, rig.smoothstep(crotch, crotch + 0.1, z) * (1 - seam) + seam, 0)
    hull_out(obj, grip, skin, 0.006 + 0.012 * rig.smoothstep(1.0, 0.9, z))
    flare = 0.008 + 0.03 * rig.smoothstep(crotch, SHORTS_HEM, z)
    for sign in (1, -1):
        leg = (co[:, 0] * sign > 0) & ~seat
        inner = rig.smoothstep(0.01, 0.09, np.abs(co[:, 0]))
        hull_out(obj, leg, skin[skin[:, 0] * sign > 0.004], flare * (0.25 + 0.75 * inner))
    co = relax(rig.positions(obj.data), edges, degree, np.where(border, 0.15, 0.8), 7)
    rig.place(obj.data, co)
    push_out(obj, np.full(len(co), 0.006))
    drape(obj, np.where(z > WAIST - 0.004, 1.0, 0.0), 0.0, 0.0, 9.0, 30, stiffness=45)
    subdivide(obj, 1)
    return obj


def carry_weights(obj: bpy.types.Object, rounds: int) -> None:
    """Copies skin weights from the nearest point on the body and diffuses them across the cloth."""
    body = bpy.data.objects['body']
    names = [g.name for g in body.vertex_groups]
    table = rig.weights(body)
    mesh = body.data
    tree = BVHTree.FromObject(body, bpy.context.evaluated_depsgraph_get())
    co = rig.positions(obj.data)
    source = rig.positions(mesh)
    out = np.zeros((len(co), len(names)))
    for i, p in enumerate(co):
        point, _, face, _ = tree.find_nearest(Vector(p))
        corners = list(mesh.polygons[face].vertices)
        near = 1 / (np.linalg.norm(source[corners] - np.array(point), axis=1) + 1e-5)
        out[i] = near @ table[corners] / near.sum()
    edges, degree, _ = neighbours(obj.data)
    for _ in range(rounds):
        total = np.zeros_like(out)
        np.add.at(total, edges[:, 0], out[edges[:, 1]])
        np.add.at(total, edges[:, 1], out[edges[:, 0]])
        out = out * 0.4 + 0.6 * total / degree[:, None]
    rig.assign(obj, names, out)


def main() -> None:
    rig.load('body')
    body = bpy.data.objects['body']
    armature = bpy.data.objects['rig']
    armature.data.pose_position = 'REST'
    collision = body.modifiers.new('collision', 'COLLISION')
    body.collision.thickness_outer = 0.003
    body.collision.cloth_friction = 12
    garments = [jacket(), shorts()]
    body.modifiers.remove(collision)
    carry_weights(garments[1], 8)
    for obj in garments:
        obj.parent = armature
        obj.modifiers.new('rig', 'ARMATURE').object = armature
        co = rig.positions(obj.data)
        print('S', obj.name, len(co), 'verts', co.min(0).round(3), co.max(0).round(3))
    armature.data.pose_position = 'POSE'
    rig.save('cloth')


if __name__ == '__main__':
    main()
