"""Skin weights for whatever is sewn or strapped to the skater, and removal of the skin underneath."""
import sys
from collections.abc import Callable
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Vector
from mathutils.kdtree import KDTree

sys.path.insert(0, str(Path(__file__).parent))
import cloth_tools as cut
import hair
import parts
import rig

# How far skin has to reach under an edge. Loose cloth swings open, and tight cloth slides when a limb moves.
MARGIN_TIGHT, MARGIN_LOOSE = 0.036, 0.055
TIGHT = 0.012
# How far that skin shrinks away from the cloth above it, so that it stays below when she bends.
TUCK = 0.009


def borrow_weights(obj: bpy.types.Object, sources: list[bpy.types.Object], rounds: int = 0) -> None:
    """Skins a part like the nearest points of what it is sewn to."""
    points, tables = [], []
    # Bones of the body, and those that a garment brings along.
    names = list(dict.fromkeys(g.name for owner in (bpy.data.objects['body'], *sources) for g in owner.vertex_groups))
    for source in sources:
        local = [g.name for g in source.vertex_groups]
        table = rig.weights(source)
        full = np.zeros((len(table), len(names)))
        for j, name in enumerate(local):
            full[:, names.index(name)] = table[:, j]
        points.append(rig.positions(source.data))
        tables.append(full)
    points, table = np.vstack(points), np.vstack(tables)
    tree = KDTree(len(points))
    for i, p in enumerate(points):
        tree.insert(Vector(p), i)
    tree.balance()
    out = np.zeros((len(obj.data.vertices), len(names)))
    for i, v in enumerate(obj.data.vertices):
        for _, j, distance in tree.find_n(v.co, 4):
            out[i] += table[j] / (distance + 1e-4)
    if rounds:
        edges, degree, _ = cut.neighbours(obj.data)
        for _ in range(rounds):
            total = np.zeros_like(out)
            np.add.at(total, edges[:, 0], out[edges[:, 1]])
            np.add.at(total, edges[:, 1], out[edges[:, 0]])
            out = out * 0.4 + 0.6 * total / np.maximum(degree, 1)[:, None]
    rig.assign(obj, names, out)


def settle_waist(obj: bpy.types.Object) -> None:
    """The ribbed hem grips the hips, so bending forward must not lift it off the shorts."""
    names = [g.name for g in obj.vertex_groups]
    if 'hips' not in names:
        obj.vertex_groups.new(name='hips')
        names.append('hips')
    table, co = rig.weights(obj), rig.positions(obj.data)
    # At rest the elbows hang beside the hem, and the hips must not hold a sleeve.
    arms = table[:, [i for i, name in enumerate(names) if name[:-1] in ('arm', 'armTwist', 'fore', 'foreTwist', 'hand')]].sum(1)
    grip = rig.smoothstep(1.1, 0.985, co[:, 2]) * (np.abs(co[:, 0]) < 0.19) * (1 - arms)
    table *= (1 - grip)[:, None]
    table[:, names.index('hips')] += grip
    rig.assign(obj, names, table)


def hold_waist(top: float) -> None:
    """Skin at the waist of low shorts follows the thighs, and would pull the waistband down behind whenever she bends. There it follows the hips alone,
    and so does everything that is cut from it or lies on it afterwards."""
    body = bpy.data.objects['body']
    names, table, co = [g.name for g in body.vertex_groups], rig.weights(body), rig.positions(body.data)
    z = co[:, 2]
    # Fades out into the seat below, and upward into the waist like `settle_waist`.
    grip = np.minimum(rig.smoothstep(top - 0.090, top - 0.034, z), rig.smoothstep(1.1, 0.985, z)) * (np.abs(co[:, 0]) < 0.19)
    table *= (1 - grip)[:, None]
    table[:, names.index('hips')] += grip
    rig.assign(body, names, table)


def split_skin(height: float) -> None:
    """Divides the faces of the hips and the waist along a level line, so that skin can end exactly there."""
    body = bpy.data.objects['body']
    shape = bmesh.new()
    shape.from_mesh(body.data)
    faces = [face for face in shape.faces if abs(face.calc_center_median().x) < 0.2]
    geometry = [*dict.fromkeys(vert for face in faces for vert in face.verts), *dict.fromkeys(edge for face in faces for edge in face.edges), *faces]
    bmesh.ops.bisect_plane(shape, geom=geometry, plane_co=(0, 0, height), plane_no=(0, 0, 1), dist=1e-5)
    shape.to_mesh(body.data)
    shape.free()


def remove_skin(hidden: Callable[[np.ndarray], np.ndarray]) -> None:
    """Takes away the skin of the hips where `hidden` is positive. Between the legs the usual search for covered skin finds the other thigh,
    and leaves skin that shows through. Call it once the clothes are cut."""
    body = bpy.data.objects['body']
    shape = bmesh.new()
    shape.from_mesh(body.data)
    centres = np.array([face.calc_center_median() for face in shape.faces])
    doomed = (hidden(centres) > 0) & (np.abs(centres[:, 0]) < 0.2)
    bmesh.ops.delete(shape, geom=[face for face, gone in zip(shape.faces, doomed) if gone], context='FACES')
    shape.to_mesh(body.data)
    shape.free()


def join_thighs(body: bpy.types.Object) -> None:
    """Between the legs, skin follows only its own thigh. Under a tight suit that opens a crease whenever they part, so both sides share the pull there."""
    names, table, co = [g.name for g in body.vertex_groups], rig.weights(body), rig.positions(body.data)
    share = 0.5 * rig.smoothstep(0.050, 0.008, np.abs(co[:, 0])) * rig.smoothstep(0.79, 0.83, co[:, 2]) * rig.smoothstep(0.96, 0.90, co[:, 2])
    for left in [name for name in names if name.startswith('thigh') and name.endswith('L')]:
        i, j = names.index(left), names.index(left[:-1] + 'R')
        moved = (table[:, j] - table[:, i]) * share
        table[:, i] += moved
        table[:, j] -= moved
    rig.assign(body, names, table)


def follow(cloth: bpy.types.Object, hard: bpy.types.Object, shares: np.ndarray) -> None:
    """Moves cloth with something hard that lies on it, by a share for every point. Otherwise one would come through the other."""
    own_names, own = [g.name for g in cloth.vertex_groups], rig.weights(cloth)
    borrow_weights(cloth, [hard])
    names, table = [g.name for g in cloth.vertex_groups], rig.weights(cloth) * shares[:, None]
    for name, column in zip(own_names, own.T):
        if name not in names:
            names.append(name)
            table = np.column_stack([table, np.zeros(len(table))])
        table[:, names.index(name)] += column * (1 - shares)
    rig.assign(cloth, names, table)


def stiffen(obj: bpy.types.Object) -> None:
    """Something hard on soft cloth: all of it moves as the cloth under it does on average."""
    table = rig.weights(obj)
    rig.assign(obj, [g.name for g in obj.vertex_groups], np.tile(table.mean(0), (len(table), 1)))


def blend(obj: bpy.types.Object, shares: dict[str, float]) -> None:
    obj.vertex_groups.clear()
    for name, share in shares.items():
        obj.vertex_groups.new(name=name).add(range(len(obj.data.vertices)), share, 'REPLACE')


def hang_hair(locks: list[bpy.types.Object]) -> None:
    """Weights ponytail vertices along and across the three chains."""
    spine = parts.spline(list(hair.SPINE), 60)
    knots = np.linspace(0, len(hair.SPINE) - 1, 60)
    names = ['tail'] + [f'tail{c}{i}' for c in hair.CHAINS for i in range(1, len(hair.SPINE) - 1)]
    for obj in locks:
        co = rig.positions(obj.data)
        nearest = np.linalg.norm((co[:, None, 1:] - spine[None, :, 1:]), axis=2).argmin(1)
        along = knots[nearest]
        table = np.zeros((len(co), len(names)))
        offsets = np.array(list(hair.CHAINS.values()))
        share = np.exp(-((co[:, 0:1] - offsets[None, :]) / 0.024) ** 2) + 1e-6
        share /= share.sum(1, keepdims=True)
        links = len(hair.SPINE) - 2
        for i in range(links + 1):
            # Overlapping tents give each vertex the two links around it.
            weight = np.clip(1 - np.abs(np.clip(along - 0.5, 0, links) - i), 0, 1)
            if i == 0:
                table[:, 0] += weight
                continue
            for c, chain in enumerate(hair.CHAINS):
                table[:, names.index(f'tail{chain}{i}')] += weight * share[:, c]
        rig.assign(obj, names, table)


def _support_pelvis(body: bpy.types.Object, doomed: np.ndarray, co: np.ndarray) -> None:
    # Preserve the original connected surface all the way from abdomen to seat.
    rest = rig.positions(body.data)
    x, y, z = rest.T
    rear = rig.smoothstep(-0.030, 0.018, y)
    width = 0.024 + 0.058 * rig.smoothstep(0.837, 0.948, z) + 0.014 * rear
    center = rig.smoothstep(width, 0.006, np.abs(x))
    center *= rig.smoothstep(0.830, 0.847, z) * rig.smoothstep(0.980, 0.920, z)
    for i in np.flatnonzero(doomed):
        if any(center[j] for j in body.data.polygons[i].vertices):
            doomed[i] = False

    # Roll the recessed centerline down and back into the seat. Keep height
    # monotone up the back so adjacent rings never fold over one another.
    front = rig.smoothstep(-0.012, -0.059, y)
    rest[:, 1] -= 0.023 * front * rig.smoothstep(0.922, 0.854, z)
    # Keep the sides of the arch clear of the leg openings.
    rear *= rig.smoothstep(0.038, 0.006, np.abs(x))
    rest[:, 1] += 0.007 * rear * rig.smoothstep(0.920, 0.880, z)
    seat = np.interp(z, [0.830, 0.846, 0.858, 0.870, 0.887, 0.913, 0.947],
                        [0.830, 0.836, 0.839, 0.845, 0.859, 0.895, 0.947])
    arch = 0.007 * rig.smoothstep(0.880, 0.848, z) * rig.smoothstep(0.025, -0.015, y)
    rest[:, 2] += rear * (seat - z) - (1 - rear) * arch
    co += center[:, None] * (rest - co)


def hide_skin(body: bpy.types.Object, covers: list[bpy.types.Object], sealed: tuple[int, ...]) -> None:
    """Deletes skin that clothing always covers, so it cannot poke through or cost fill rate. `sealed` are regions that are known to be hidden."""
    region = np.empty(len(body.data.polygons), dtype=np.int32)
    body.data.attributes['region'].data.foreach_get('value', region)
    tree = parts.surface_tree(*covers)
    faces = body.data.polygons
    gap = np.full(len(faces), np.inf)
    for i, face in enumerate(faces):
        if region[i] in rig.HEAD or region[i] == rig.NECK:
            continue
        hit, normal, _, distance = tree.ray_cast(face.center + face.normal * 0.0003, face.normal, 0.07)
        # Clothing on another limb faces the skin. Clothing that covers it faces away.
        if hit is not None and normal.dot(face.normal) > 0:
            gap[i] = distance
            continue
        # In hollows such as the armpits the ray can hit another limb first, but the cloth is still the nearest thing above the skin.
        hit, normal, _, distance = tree.find_nearest(face.center, 0.04)
        if hit is not None and distance > 0 and normal.dot(face.normal) > 0 and (hit - face.center).normalized().dot(face.normal) > 0.6:
            gap[i] = distance
    covered = np.isfinite(gap)
    # Toes are wider than the last of the boot, and nobody will ever see them.
    gone = np.isin(region, (*rig.FEET, rig.ANKLE, *sealed))
    covered |= gone
    visible = KDTree(int((~covered).sum()))
    for i in np.nonzero(~covered)[0]:
        visible.insert(faces[i].center, int(i))
    visible.balance()
    doomed = np.zeros(len(faces), dtype=bool)
    for i in np.nonzero(covered)[0]:
        doomed[i] = gone[i] or visible.find(faces[i].center)[2] > (MARGIN_TIGHT if gap[i] < TIGHT else MARGIN_LOOSE)
    exposed = np.zeros(len(body.data.vertices), dtype=bool)
    for i in np.nonzero(~covered)[0]:
        exposed[list(faces[i].vertices)] = True
    co = rig.positions(body.data)
    for i in np.nonzero(~exposed)[0]:
        vert = body.data.vertices[i]
        co[i] -= np.array(vert.normal) * TUCK * rig.smoothstep(0.004, 0.030, np.array(visible.find(vert.co)[2]))
    if any(obj.get('gusset') for obj in covers):
        _support_pelvis(body, doomed, co)
    rig.place(body.data, co)
    bpy.context.view_layer.objects.active = body
    body.data.polygons.foreach_set('select', doomed)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_mode(type='FACE')
    bpy.ops.object.mode_set(mode='OBJECT')
    body.data.polygons.foreach_set('select', doomed)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.delete(type='FACE')
    bpy.ops.object.mode_set(mode='OBJECT')
