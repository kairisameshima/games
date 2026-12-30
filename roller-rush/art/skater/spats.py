"""Shared underlayers. Build once after the common body with `sh art/skater/build.sh spats`."""
import os
import sys
from pathlib import Path

import bmesh
import bpy
import numpy as np

sys.dont_write_bytecode = True
sys.path[:0] = [str(Path(__file__).parent), str(Path(__file__).parent.parent.parent)]
import export
import cloth
import kit
import rig
import sew
from cloth_tools import neighbours, normals_of
from garments import WAIST
from outfits.shared.uniform import shorts_panel

HEM = 0.750


def cut_distance(co: np.ndarray) -> np.ndarray:
    """Positive on the fabric. Join the front wedge and narrow back to one continuous waistband."""
    x, depth, height = co.T
    front = rig.smoothstep(0.040, -0.055, depth)
    band = 0.970 - 0.021 * rig.smoothstep(-0.030, -0.110, depth)
    rise = np.clip((height - 0.838) / (band - 0.838), 0, 1)
    back = 0.010 + 0.013 * rig.smoothstep(0.080, 0.026, depth) + 0.032 * rise ** 5
    width = back + front * (0.026 + 0.077 * rise ** 1.5 - back)
    panel = np.minimum((width - np.abs(x)) / (1 + 0.45 * front), height - 0.831 - 0.30 * np.abs(x))
    return np.maximum(panel, height - band)


def support_insert(body: bpy.types.Object, co: np.ndarray) -> None:
    """Keep the original leg and waist weights at the overlap. In between, carry
    the fabric through a half turn instead of collapsing a near-180° blend."""
    x, _, z = co.T
    leg = rig.smoothstep(1.045, 0.765, z)
    bend = 1.7 * leg * (1 - leg)
    left = rig.smoothstep(-0.110, 0.110, x)
    hips = 1 - leg - 0.5 * bend
    thigh = leg - 0.5 * bend
    # Skinning has four slots. Trade equal hip and thigh weights for the
    # half-angle joints, so the fifth weight never flips sides at the centre.
    pair = np.minimum(0.5 * hips, np.minimum(left, 1 - left) * thigh)

    # Do not redistribute the original twist weights at either overlap.
    share = rig.smoothstep(0.796, 0.826, z) * rig.smoothstep(1.012, 0.963, z)
    names = [g.name for g in body.vertex_groups]
    table = rig.weights(body) * (1 - share[:, None])
    table[:, names.index('hips')] += share * (hips - 2 * pair)
    table[:, names.index('thighL')] += share * (left * thigh - pair)
    table[:, names.index('thighR')] += share * ((1 - left) * thigh - pair)
    table = np.column_stack((table, share * (left * bend + 2 * pair), share * ((1 - left) * bend + 2 * pair)))
    rig.assign(body, names + ['briefL', 'briefR'], table)


def fitted_insert(body: bpy.types.Object) -> bpy.types.Object:
    """Continuous skin beneath the briefs, also used for the inlaid V-Cut.
    Both sides of the inlay share vertices even when the thighs turn opposite ways."""
    sew.join_thighs(body)
    co = rig.positions(body.data)
    sew._support_pelvis(body, np.zeros(len(body.data.polygons), dtype=bool), co)
    rig.place(body.data, co)
    export.support_hip_bend(body, True)
    export._refine_proximal_thigh_fold(body)
    mesh = bmesh.new()
    mesh.from_mesh(body.data)
    bmesh.ops.delete(mesh, geom=[v for v in mesh.verts if abs(v.co.x) > 0.19 or not 0.715 < v.co.z < 1.060], context='VERTS')
    for z, direction in ((0.742, 1), (1.016, -1)):
        bmesh.ops.bisect_plane(mesh, geom=[*mesh.verts, *mesh.edges, *mesh.faces], plane_co=(0, 0, z), plane_no=(0, 0, direction), clear_inner=True)
    bmesh.ops.bisect_plane(mesh, geom=[*mesh.verts, *mesh.edges, *mesh.faces], plane_co=(0, 0, 0.758), plane_no=(0, 0, 1))
    # Resolve the narrow return and the raised binding before the phone reduction.
    mesh.verts.index_update()
    distance = cut_distance(np.array([v.co for v in mesh.verts]))
    edges = [e for e in mesh.edges if any(abs(distance[v.index]) < 0.016 for v in e.verts)]
    bmesh.ops.subdivide_edges(mesh, edges=edges, cuts=1, use_grid_fill=True)
    bmesh.ops.dissolve_degenerate(mesh, edges=list(mesh.edges), dist=0.00015)
    bmesh.ops.triangulate(mesh, faces=list(mesh.faces))
    mesh.normal_update()
    mesh.to_mesh(body.data)
    mesh.free()
    body.data.update()
    # Fair the tightly gathered arch before lifting the binding. Offsetting
    # the original sharp crease directly turns adjacent triangles inside out.
    co = rig.positions(body.data)
    edges, degree, border = neighbours(body.data)
    x, _, z = co.T
    arch = rig.smoothstep(0.09, 0.028, np.abs(x)) * rig.smoothstep(0.946, 0.872, z) * rig.smoothstep(0.782, 0.821, z)
    pull = np.where(border, 0, 0.19 + 0.36 * arch)
    for _ in range(7):
        total = np.zeros_like(co)
        np.add.at(total, edges[:, 0], co[edges[:, 1]])
        np.add.at(total, edges[:, 1], co[edges[:, 0]])
        co += (total / degree[:, None] - co) * pull[:, None]
    rig.place(body.data, co)
    support_insert(body, co)
    d = cut_distance(co)
    # The leg laps inside the intact thigh, then runs outside it before the
    # hidden triangles end. The other end turns in under the outfit's belt.
    lap = -0.004 + 0.007 * rig.smoothstep(0.743, 0.757, z)
    lap *= rig.smoothstep(0.824, 0.789, z)
    # Inside the leg the phone mesh spans the curve with a longer chord.
    inner = rig.smoothstep(0.110, 0.056, np.abs(x))
    lap += 0.0052 * inner * rig.smoothstep(0.750, 0.765, z) * rig.smoothstep(0.817, 0.788, z)
    lap -= 0.011 * rig.smoothstep(0.960, 0.995, z)
    normal = normals_of(body.data)
    rig.place(body.data, co + lap[:, None] * normal)
    # Shade the overlaps as the original skin. Only V-Cut lifts the binding.
    body.data.normals_split_custom_set_from_vertices(normal.tolist())
    body.name = 'inset'
    for layer in list(body.data.uv_layers):
        body.data.uv_layers.remove(layer)
    # Keep one signed distance. Deriving the lift after phone simplification
    # keeps the ridge on the cut instead of interpolating it across the skin.
    layer = body.data.uv_layers.new()
    for loop in body.data.loops:
        layer.data[loop.index].uv = (float(d[loop.vertex_index]), 0)
    body.data.materials.clear()
    body.data.materials.append(kit.material('skin'))
    return body


def main() -> None:
    # Work from the uncut body. Never apply the shorts' skin edits to an outfit.
    cache = Path(os.environ.get('SPATS_COMMON_CACHE', rig.WORK / 'common'))
    bpy.ops.wm.open_mainfile(filepath=str(cache / 'body.blend'))
    body, armature = bpy.data.objects['body'], bpy.data.objects['rig']
    armature.data.pose_position = 'REST'
    body.modifiers.clear()
    collision = body.modifiers.new('collision', 'COLLISION')
    body.collision.thickness_outer = 0.003
    body.collision.cloth_friction = 12
    # Tuck the top edge under the centre of the belt, even in a full split.
    panel = shorts_panel('spats', WAIST, HEM)
    body.modifiers.remove(collision)
    # Keep the uncut surface for the fitted insert.
    original = body.data
    body.data = original.copy()
    # The exported thigh has more volume than the mesh the pattern was cut on.
    # Recheck clearance after both surfaces have their final shape.
    export.support_hip_bend(body, True)
    export._refine_proximal_thigh_fold(body)
    export.support_hip_bend(panel, True)
    cloth.push_out(panel, np.full(len(panel.data.vertices), 0.0045))
    # The trim follows rest coordinates, so there are no atlas seams to preserve.
    for layer in list(panel.data.uv_layers):
        panel.data.uv_layers.remove(layer)
    panel.data.materials.clear()
    panel.data.materials.append(kit.material('cloth'))
    body.data = original
    bpy.context.view_layer.objects.active = armature
    bpy.ops.object.mode_set(mode='EDIT')
    for side in 'LR':
        rig.add_brief_bone(armature, side)
    bpy.ops.object.mode_set(mode='OBJECT')
    insert = fitted_insert(body)
    for piece in (panel, insert):
        piece.parent = armature
        piece.modifiers.new('rig', 'ARMATURE').object = armature
    export.pack_skinned(armature, [panel, insert], kit.ASSETS / 'spats.glb')


main()
