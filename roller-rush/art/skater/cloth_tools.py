"""Shared garment operations: copying body faces, trimming, smoothing and measuring cloth."""
import sys
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent))


def cut_from_body(name: str, regions: tuple[int, ...], planes: list[tuple[Vector, Vector]]) -> bpy.types.Object:
    """Copies body faces and trims them. Each plane keeps the side its normal points to."""
    source = bpy.data.objects['body']
    bm = bmesh.new()
    bm.from_mesh(source.data)
    layer = bm.faces.layers.int['region']
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if f[layer] not in regions], context='FACES')
    for point, normal in planes:
        geometry = [*bm.verts, *bm.edges, *bm.faces]
        bmesh.ops.bisect_plane(bm, geom=geometry, plane_co=point, plane_no=normal, clear_inner=True, dist=1e-4)
    # Trimming can strand slivers of a limb. Keep the largest shell.
    shells, seen = [], set()
    for vert in bm.verts:
        if vert in seen:
            continue
        stack, shell = [vert], []
        seen.add(vert)
        while stack:
            v = stack.pop()
            shell.append(v)
            for e in v.link_edges:
                other = e.other_vert(v)
                if other not in seen:
                    seen.add(other)
                    stack.append(other)
        shells.append(shell)
    largest = max(shells, key=len)
    bmesh.ops.delete(bm, geom=[v for shell in shells if shell is not largest for v in shell], context='VERTS')
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for attribute in [a.name for a in mesh.attributes if a.name.startswith('.sculpt') or a.name in ('region', 'crease_edge')]:
        mesh.attributes.remove(mesh.attributes[attribute])
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    mesh.shade_smooth()
    return obj


def neighbours(mesh: bpy.types.Mesh) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    edges = np.empty(len(mesh.edges) * 2, dtype=np.int64)
    mesh.edges.foreach_get('vertices', edges)
    edges = edges.reshape(-1, 2)
    degree = np.bincount(edges.ravel(), minlength=len(mesh.vertices)).astype(float)
    uses = np.zeros(len(mesh.edges), dtype=int)
    for polygon in mesh.polygons:
        for key in polygon.loop_indices:
            uses[mesh.loops[key].edge_index] += 1
    border = np.zeros(len(mesh.vertices), dtype=bool)
    border[edges[uses == 1].ravel()] = True
    return edges, degree, border


def relax(co: np.ndarray, edges: np.ndarray, degree: np.ndarray, amount: np.ndarray, rounds: int) -> np.ndarray:
    """Taubin smoothing: removes anatomy without shrinking the garment."""
    for i in range(rounds * 2):
        total = np.zeros_like(co)
        np.add.at(total, edges[:, 0], co[edges[:, 1]])
        np.add.at(total, edges[:, 1], co[edges[:, 0]])
        step = 0.55 if i % 2 == 0 else -0.57
        co = co + (total / degree[:, None] - co) * (step * amount)[:, None]
    return co


def normals_of(mesh: bpy.types.Mesh) -> np.ndarray:
    out = np.empty(len(mesh.vertices) * 3, dtype=np.float32)
    mesh.vertices.foreach_get('normal', out)
    return out.reshape(-1, 3).astype(float)


def subdivide(obj: bpy.types.Object, levels: int) -> None:
    modifier = obj.modifiers.new('subdivide', 'SUBSURF')
    modifier.levels = modifier.render_levels = levels
    modifier.boundary_smooth = 'PRESERVE_CORNERS'
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=modifier.name)


def trim_finger(obj: bpy.types.Object, point: Vector, normal: Vector, radius: float) -> bpy.types.Object:
    """Removes whatever lies beyond a plane, but only near `point`, so other fingers stay whole."""
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    normal = normal.normalized()
    axis = [f for f in bm.faces if all((v.co - point - normal * (v.co - point).dot(normal)).length < radius for v in f.verts)
            and any((v.co - point).dot(normal) < 0.004 for v in f.verts)]
    geometry = list(dict.fromkeys([*axis, *(e for f in axis for e in f.edges), *(v for f in axis for v in f.verts)]))
    bmesh.ops.bisect_plane(bm, geom=geometry, plane_co=point, plane_no=normal, clear_inner=True, dist=1e-5)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    bm.to_mesh(obj.data)
    bm.free()
    return obj


def keep_side(obj: bpy.types.Object, sign: int) -> None:
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.x * sign < 0], context='VERTS')
    bm.to_mesh(obj.data)
    bm.free()
