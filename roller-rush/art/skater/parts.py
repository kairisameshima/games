"""Mesh builders for trims and gear.

Every part carries two corner layers: `UVMap` in metres, so texel density stays uniform after packing,
and `coat`, free coordinates that the paint stage uses to place stitching, ribs and stripes.
"""
import sys
from collections.abc import Callable
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).parent))
import rig

# Paint recipes. The number travels through the bakes so the painter knows what each texel is.
COATS = [
    'skin', 'jacket', 'rib', 'zip', 'denim', 'denim_trim', 'sock', 'neoprene', 'cap', 'strap', 'glove', 'plate',
    'shell', 'shell_trim', 'liner', 'buckle', 'leather', 'sole', 'heel', 'lace', 'metal', 'wheel', 'hub', 'rubber', 'tongue',
]


def face_outward(obj: bpy.types.Object) -> None:
    """Turns a closed part the right way out. The game skips back faces, and occlusion baked from inside is black."""
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    if all(edge.is_manifold for edge in bm.edges) and bm.calc_volume(signed=True) < 0:
        bmesh.ops.reverse_faces(bm, faces=bm.faces)
        bm.to_mesh(obj.data)
    bm.free()


def grid(name: str, coat: str, rows: np.ndarray, wrap: bool = False, flip: bool = False, close_ends: bool = False,
         uv_scale: float = 1.0) -> bpy.types.Object:
    """Quad patch from rows of points. `wrap` joins the last column to the first without sharing UVs."""
    rows = np.asarray(rows, dtype=float)
    height, width, _ = rows.shape
    span = width if wrap else width - 1
    loop = np.concatenate([rows, rows[:, :1]], axis=1) if wrap else rows
    u = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(loop, axis=1), axis=2).mean(0))])
    v = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(rows, axis=0), axis=2).mean(1))])
    bm = bmesh.new()
    verts = [[bm.verts.new(p) for p in row] for row in rows]
    uv, extra = bm.loops.layers.uv.new('UVMap'), bm.loops.layers.float_vector.new('coat')
    for i in range(height - 1):
        for j in range(span):
            k = (j + 1) % width
            corners = [(i, j, j), (i, k, j + 1), (i + 1, k, j + 1), (i + 1, j, j)]
            if flip:
                corners.reverse()
            quad = [verts[a][b] for a, b, _ in corners]
            if len(set(quad)) < 4:
                continue
            face = bm.faces.new(quad)
            for corner, (a, _, c) in zip(face.loops, corners):
                corner[uv].uv = (u[c] * uv_scale, v[a] * uv_scale)
                corner[extra] = (u[c], v[a], u[-1])
    if close_ends and wrap:
        for row, reverse in ((verts[0], not flip), (verts[-1], flip)):
            centre = sum((p.co for p in row), Vector()) / len(row)
            middle = bm.verts.new(centre)
            for j in range(width):
                tri = [row[j], row[(j + 1) % width], middle]
                if reverse:
                    tri.reverse()
                face = bm.faces.new(tri)
                axis = max(range(3), key=lambda a: np.ptp([p.co[a] for p in row]))
                other = max((a for a in range(3) if a != axis), key=lambda a: np.ptp([p.co[a] for p in row]))
                for corner in face.loops:
                    corner[uv].uv = ((corner.vert.co[axis] - centre[axis]) * uv_scale, (corner.vert.co[other] - centre[other]) * uv_scale)
                    corner[extra] = (corner.vert.co[axis] - centre[axis], corner.vert.co[other] - centre[other], -1)
    return finish(name, coat, bm)


def finish(name: str, coat: str, bm: bmesh.types.BMesh) -> bpy.types.Object:
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.shade_smooth()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    label(obj, coat)
    return obj


def label(obj: bpy.types.Object, coat: str) -> None:
    mesh = obj.data
    if 'part' in mesh.attributes:
        mesh.attributes.remove(mesh.attributes['part'])
    mesh.attributes.new('part', 'INT', 'FACE').data.foreach_set('value', np.full(len(mesh.polygons), COATS.index(coat), dtype=np.int32))
    if 'coat' not in mesh.attributes:
        mesh.attributes.new('coat', 'FLOAT_VECTOR', 'CORNER')


def border_loops(obj: bpy.types.Object) -> list[np.ndarray]:
    """Ordered open edges, one array of vertex indices per hole."""
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    remaining = {e for e in bm.edges if e.is_boundary}
    loops = []
    while remaining:
        edge = remaining.pop()
        start, current = edge.verts
        chain = [start.index, current.index]
        while current is not start:
            edge = next((e for e in current.link_edges if e in remaining), None)
            if edge is None:
                break
            remaining.discard(edge)
            current = edge.other_vert(current)
            chain.append(current.index)
        loops.append(np.array(chain[:-1]))
    bm.free()
    return loops


def resample(loop: np.ndarray, count: int, smooth: int = 2) -> np.ndarray:
    """Evenly spaced closed loop starting at its rearmost point, counterclockwise seen from its axis."""
    for _ in range(smooth):
        loop = loop * 0.5 + 0.25 * (np.roll(loop, 1, 0) + np.roll(loop, -1, 0))
    closed = np.vstack([loop, loop[:1]])
    length = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(closed, axis=0), axis=1))])
    t = np.linspace(0, length[-1], count, endpoint=False)
    out = np.stack([np.interp(t, length, closed[:, a]) for a in range(3)], axis=1)
    return np.roll(out, -int(out[:, 1].argmax()), axis=0)


def orient(loop: np.ndarray, axis: np.ndarray) -> np.ndarray:
    centre = loop.mean(0)
    turn = np.cross(loop - centre, np.roll(loop, -1, 0) - centre).sum(0) @ axis
    return loop if turn > 0 else loop[::-1]


def band(name: str, coat: str, loop: np.ndarray, axis: np.ndarray, profile: list[tuple[float, float]],
         shape: Callable[[np.ndarray, int], np.ndarray] | None = None) -> bpy.types.Object:
    """Sweeps (outward, along-axis) offsets around a closed loop. Offsets run from the first visible edge."""
    axis = np.asarray(axis, dtype=float) / np.linalg.norm(axis)
    loop = orient(loop, axis)
    centre = loop.mean(0)
    outward = loop - centre
    outward -= np.outer(outward @ axis, axis)
    tangent = np.roll(loop, -1, 0) - np.roll(loop, 1, 0)
    tangent /= np.linalg.norm(tangent, axis=1, keepdims=True)
    outward -= tangent * (outward * tangent).sum(1, keepdims=True)
    outward /= np.linalg.norm(outward, axis=1, keepdims=True)
    rows = []
    for i, (out, along) in enumerate(profile):
        row = loop + outward * out + axis * along
        rows.append(shape(row, i) if shape else row)
    rising = profile[-1][1] > profile[0][1] or (profile[len(profile) // 2][1] > profile[0][1])
    return grid(name, coat, np.array(rows), wrap=True, flip=not rising)


def surface_tree(*objects: bpy.types.Object) -> BVHTree:
    """One search tree over the rest-pose surfaces of several meshes."""
    vertices, faces = [], []
    for obj in objects:
        base = len(vertices)
        vertices += [v.co.copy() for v in obj.data.vertices]
        faces += [[base + i for i in p.vertices] for p in obj.data.polygons]
    return BVHTree.FromPolygons(vertices, faces)


def clear(points: np.ndarray, tree: BVHTree, gap: float, reach: float = 0.06) -> np.ndarray:
    """Moves points outside a surface by at least `gap`."""
    out = np.array(points, dtype=float).reshape(-1, 3)
    for i, p in enumerate(out):
        point, normal, _, _ = tree.find_nearest(Vector(p), reach)
        if point is None:
            continue
        depth = (Vector(p) - point).dot(normal)
        if depth < gap:
            out[i] = np.array(Vector(p) + normal * (gap - depth))
    return out.reshape(np.shape(points))


def shell_mesh(obj: bpy.types.Object, offset: np.ndarray | float) -> None:
    """Offsets an open patch along smoothed normals."""
    normal = np.empty(len(obj.data.vertices) * 3, dtype=np.float32)
    obj.data.vertices.foreach_get('normal', normal)
    co = rig.positions(obj.data) + normal.reshape(-1, 3) * np.broadcast_to(np.asarray(offset, dtype=float), (len(obj.data.vertices),))[:, None]
    rig.place(obj.data, co)


def join(name: str, objects: list[bpy.types.Object]) -> bpy.types.Object:
    bpy.ops.object.select_all(action='DESELECT')
    for obj in objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    if len(objects) > 1:
        bpy.ops.object.join()
    objects[0].name = objects[0].data.name = name
    return objects[0]


def rigid(obj: bpy.types.Object, bone: str) -> bpy.types.Object:
    obj.vertex_groups.clear()
    obj.vertex_groups.new(name=bone).add(range(len(obj.data.vertices)), 1, 'REPLACE')
    return obj


def mirrored(obj: bpy.types.Object, name: str) -> bpy.types.Object:
    """Copy reflected across the body's centre plane, with L and R groups swapped."""
    copy = bpy.data.objects.new(name, obj.data.copy())
    bpy.context.scene.collection.objects.link(copy)
    co = rig.positions(copy.data)
    co[:, 0] *= -1
    rig.place(copy.data, co)
    copy.data.flip_normals()
    for group in obj.vertex_groups:
        swapped = group.name[:-1] + {'L': 'R', 'R': 'L'}[group.name[-1]] if group.name[-1] in 'LR' else group.name
        copy.vertex_groups.new(name=swapped)
    return copy


def spline(points: list, count: int) -> np.ndarray:
    """Catmull-Rom through control points, evenly spaced by arc length."""
    p = np.asarray(points, dtype=float)
    p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]])
    dense = []
    for i in range(1, len(p) - 2):
        t = np.linspace(0, 1, 24, endpoint=False)[:, None]
        dense.append(0.5 * (2 * p[i] + (p[i + 1] - p[i - 1]) * t + (2 * p[i - 1] - 5 * p[i] + 4 * p[i + 1] - p[i + 2]) * t ** 2
                            + (3 * p[i] - p[i - 1] - 3 * p[i + 1] + p[i + 2]) * t ** 3))
    dense = np.vstack([*dense, p[-2][None]])
    length = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(dense, axis=0), axis=1))])
    t = np.linspace(0, length[-1], count)
    return np.stack([np.interp(t, length, dense[:, a]) for a in range(dense.shape[1])], axis=1)


def tube(name: str, coat: str, path: np.ndarray, width: Callable[[float], float] | float, thick: Callable[[float], float] | float,
         face: np.ndarray, steps: int = 10, caps: bool = True, power: float = 1.0) -> bpy.types.Object:
    """Sweeps a flattened ellipse along a path. `face` is the direction its thin side looks at."""
    path = np.asarray(path, dtype=float)
    tangent = np.gradient(path, axis=0)
    tangent /= np.linalg.norm(tangent, axis=1, keepdims=True)
    face = np.broadcast_to(np.asarray(face, dtype=float), path.shape)
    up = face - tangent * (face * tangent).sum(1, keepdims=True)
    up /= np.linalg.norm(up, axis=1, keepdims=True)
    side = np.cross(tangent, up)
    angles = np.linspace(0, 2 * np.pi, steps, endpoint=False)
    c, s = np.cos(angles), np.sin(angles)
    c, s = np.sign(c) * np.abs(c) ** power, np.sign(s) * np.abs(s) ** power
    rows = []
    for i, t in enumerate(np.linspace(0, 1, len(path))):
        w = width(t) if callable(width) else width
        h = thick(t) if callable(thick) else thick
        rows.append(path[i] + np.outer(c, side[i]) * w + np.outer(s, up[i]) * h)
    return grid(name, coat, np.array(rows), wrap=True, close_ends=caps)
