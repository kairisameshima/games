"""Tailoring for the outfits: fitted suits, flares, a cape, and the props that go with them."""
import sys
from collections.abc import Callable
from dataclasses import dataclass
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Vector
from mathutils.kdtree import KDTree

sys.path.insert(0, str(Path(__file__).parent))
import cloth
import cloth_tools as cut
import gear
import parts
import rig
import trims
from unwrap import unwrap

UP = np.array([0, 0, 1.0])
TORSO = (rig.CHEST, rig.BELLY, rig.SHOULDER)
ARMS = (rig.UPPER_ARM, rig.FOREARM)
LEGS = (rig.THIGH, rig.SHIN)
# Rings around the waist and the armholes sit at these heights and offsets.
WAIST, ARMHOLE = 1.004, 0.121
BOOT_TOP = 0.178
BRIEFS_TOP, BRIEFS_FRONT_HIP, BRIEFS_BACK_HIP = 0.992, 0.955, 0.97
# Across the leg opening and out from the fabric, in metres. The last row turns back under the edge.
BRIEF_BINDING = ((0, 0), (0.0015, 0.0007), (0.0035, 0.0007), (0.0045, 0), (0.0045, -0.002), (0.003, -0.009))

Reshape = Callable[[np.ndarray], np.ndarray]
# Name of a bone, then its parent, head and tail.
Bones = dict[str, tuple[str, Vector, Vector]]


def armhole(co: np.ndarray, at: float = ARMHOLE, shoulder: float = 0.0) -> np.ndarray:
    """Positive on the torso, negative on the arms. The cut leans inward as it rises, but leaves `shoulder` metres to each side of the neck."""
    return np.maximum(at - (co[:, 2] - 1.2) * 0.387, shoulder) - np.abs(co[:, 0])


def trim(obj: bpy.types.Object, field: Reshape) -> None:
    """Cuts a garment along the line where `field` crosses zero and keeps the positive side."""
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    value = dict(zip(bm.verts, field(rig.positions(obj.data)).tolist()))
    added = []
    for edge in [e for e in bm.edges if value[e.verts[0]] * value[e.verts[1]] < 0]:
        a, b = edge.verts
        _, vert = bmesh.utils.edge_split(edge, a, value[a] / (value[a] - value[b]))
        value[vert] = 0.0
        added.append(vert)
    bmesh.ops.connect_verts(bm, verts=added)
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if sum(value[v] for v in f.verts) < 0], context='FACES')
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    bm.to_mesh(obj.data)
    bm.free()


def sleeve_end(co: np.ndarray, share: float) -> np.ndarray:
    """Positive up to a share of the way down the forearm, negative toward the hand."""
    elbow, wrist = np.array(rig.joints()['foreL'][1]), np.array(rig.joints()['handL'][1])
    axis = (wrist - elbow) / np.linalg.norm(wrist - elbow)
    end = elbow + (wrist - elbow) * share
    # The legs lie beyond the same plane, so only the arms are measured.
    return np.where(np.abs(co[:, 0]) > 0.2, (end - np.stack([np.abs(co[:, 0]), co[:, 1], co[:, 2]], 1)) @ axis, 1.0)


def above(z: float) -> tuple[Vector, Vector]:
    return Vector((0, 0, z)), Vector((0, 0, 1))


def below(z: float) -> tuple[Vector, Vector]:
    return Vector((0, 0, z)), Vector((0, 0, -1))


CROTCH = 0.80


def bridge_hollows(obj: bpy.types.Object, ease: float, hips: float, legs: float) -> None:
    """Fabric spans the hollows of a body instead of following them inward. The three values are the room it has."""
    skin = rig.positions(bpy.data.objects['body'].data)
    co = rig.positions(obj.data)
    armpit = 1.13 + rig.SOLE_LIFT
    x, z = np.abs(co[:, 0]), co[:, 2]
    torso = armhole(co) > 0
    trunk = skin[(skin[:, 2] > 0.8) & (skin[:, 2] < 1.38) & (np.abs(skin[:, 0]) < np.where(skin[:, 2] < 1.0, 0.2, 0.135))]
    upper = rig.smoothstep(0.118, 0.07, x) * rig.smoothstep(armpit + 0.13, armpit + 0.05, z)
    # The centre seam curves under the body to the crotch, so it leaves the outline early.
    seam = rig.smoothstep(0.012, 0.085, x)
    seat = rig.smoothstep(CROTCH, CROTCH + 0.1, z) * (1 - seam) + seam
    grip = np.where(torso, np.where(z < armpit, np.where(z < 0.94, seat, 1), upper), 0) * (z > CROTCH + 0.012)
    if (grip > 0.01).any():
        cloth.hull_out(obj, grip, trunk, ease + (hips - ease) * rig.smoothstep(1.0, 0.9, z))
    limbs = skin[(np.abs(skin[:, 0]) < 0.2) & (skin[:, 2] < 0.95)]
    for sign in (1, -1):
        leg = (co[:, 0] * sign > 0) & (z <= CROTCH + 0.012)
        if leg.any():
            room = legs * (0.3 + 0.7 * rig.smoothstep(0.01, 0.09, x)) * rig.smoothstep(0.15, 0.3, z) + ease * rig.smoothstep(0.3, 0.15, z)
            cloth.hull_out(obj, leg.astype(float), limbs[limbs[:, 0] * sign > 0.004], room)


def _press(co: np.ndarray, edges: np.ndarray, degree: np.ndarray, pull: np.ndarray, rounds: int) -> np.ndarray:
    for _ in range(rounds):
        total = np.zeros_like(co)
        np.add.at(total, edges[:, 0], co[edges[:, 1]])
        np.add.at(total, edges[:, 1], co[edges[:, 0]])
        co = co + (total / degree[:, None] - co) * (0.6 * pull)[:, None]
    return co


def iron_seat(co: np.ndarray, edges: np.ndarray, degree: np.ndarray) -> np.ndarray:
    """The body mesh gathers to a point under the hips. Cloth does not."""
    pull = rig.smoothstep(0.062, 0.03, np.abs(co[:, 0])) * rig.smoothstep(0.765, 0.79, co[:, 2]) * rig.smoothstep(0.94, 0.88, co[:, 2])
    return _press(co, edges, degree, pull, 40)


def press_inseam(obj: bpy.types.Object, rounds: int) -> None:
    """Extra ease on loose legs can push the two inner panels through one another
    during simulation. Press just this fold after draping, keeping the cuffs fixed."""
    co = rig.positions(obj.data)
    edges, degree, border = cut.neighbours(obj.data)
    pull = rig.smoothstep(0.085, 0.020, np.abs(co[:, 0])) * rig.smoothstep(0.662, 0.761, co[:, 2]) * rig.smoothstep(0.920, 0.865, co[:, 2])
    pull[border] = 0
    rig.place(obj.data, _press(co, edges, degree, pull, rounds))


def mark_loose(obj: bpy.types.Object, amount: np.ndarray) -> None:
    """How freely each point moves in the wind, for the game."""
    obj.data.attributes.new('loose', 'FLOAT', 'POINT').data.foreach_set('value', amount.astype(np.float32))


def fitted(name: str, coat: str, regions: tuple[int, ...], planes: list[tuple[Vector, Vector]], ease: float, opening: Reshape | None = None,
           reshape: Reshape | None = None, hips: float = 0.011, legs: float = 0.010, hem: float = 0.0, slack: float = 0.03, bending: float = 5.0,
           frames: int = 30, evens: int = 5) -> bpy.types.Object:
    """A garment cut from the body surface, lifted off the skin, shaped, and settled with cloth simulation.

    Edges are pinned, except for those below `hem`, which hang. `evens` is how often the pull of the skin is evened out over the cloth.
    """
    obj = cut.cut_from_body(name, regions, planes)
    if opening:
        trim(obj, opening)
    # Weights come from the body while the cloth still lies on it. Flares would pick up the other leg.
    cloth.carry_weights(obj, evens)
    names, table = [g.name for g in obj.vertex_groups], rig.weights(obj)
    edges, degree, border = cut.neighbours(obj.data)
    rig.place(obj.data, cut.relax(rig.positions(obj.data), edges, degree, np.where(border, 0, 0.85), 8))
    cloth.push_out(obj, np.full(len(table), ease))
    if frames:
        bridge_hollows(obj, ease, hips, legs)
        edges, degree, border = cut.neighbours(obj.data)
        co = cut.relax(rig.positions(obj.data), edges, degree, np.where(border, 0.15, 0.8), 6)
        rig.place(obj.data, iron_seat(co, edges, degree))
        cloth.push_out(obj, np.full(len(table), ease))
    if reshape:
        before = rig.positions(obj.data)
        after = reshape(before)
        rig.place(obj.data, after)
        mark_loose(obj, np.clip(np.linalg.norm(after - before, axis=1) / 0.07, 0, 1))
    if frames:
        pinned = border & (rig.positions(obj.data)[:, 2] > hem)
        cloth.drape(obj, pinned.astype(float), slack, 0.0, bending, frames, stiffness=30)
    rig.assign(obj, names, table)
    unwrap(obj, {e.index for e in obj.data.edges if e.use_seam})
    cut.subdivide(obj, 1)
    parts.label(obj, coat)
    return obj


def bell_bottoms(co: np.ndarray) -> np.ndarray:
    """Flares from the knee. The hem rides over the instep and drops nearly to the wheels behind."""
    knee, ankle = np.array(rig.joints()['shinL'][1]), np.array(rig.joints()['footL'][1])
    out = co.copy()
    for sign in (1, -1):
        leg = (co[:, 0] * sign > 0) & (co[:, 2] < knee[2])
        x, y, z = co[leg].T
        t = np.clip((knee[2] - z) / (knee[2] - z.min()), 0, 1)
        centre = (knee[:2] + np.outer(t, ankle[:2] - knee[:2] + [0, 0.004])) * [sign, 1]
        offset = np.stack([x, y], 1) - centre
        radius = np.linalg.norm(offset, axis=1)
        way = offset / radius[:, None]
        outer, back = way[:, 0] * sign, way[:, 1]
        # Little room between the legs, or the two flares would cross.
        widen = t ** 1.45 * (0.064 + 0.024 * outer + 0.016 * back) + 0.005 * t * np.cos(np.arctan2(way[:, 1], outer) * 7 + 0.6)
        out[leg, :2] = centre + way * (radius + widen)[:, None]
        out[leg, 2] = z - t ** 1.3 * (z.min() - 0.032) + t ** 2 * 0.05 * rig.smoothstep(0.1, -0.9, back)
    return out


def bell_sleeves(co: np.ndarray) -> np.ndarray:
    """Sleeves that open toward the wrist."""
    elbow, wrist = np.array(rig.joints()['foreL'][1]), np.array(rig.joints()['handL'][1])
    axis = wrist - elbow
    out = co.copy()
    for sign in (1, -1):
        flip = np.array([sign, 1, 1])
        q = co * flip - elbow
        along = q @ axis / (axis @ axis)
        arm = (co[:, 0] * sign > 0.2) & (along > 0.2)
        t = rig.smoothstep(0.25, 1.0, along[arm]) ** 1.4
        middle = elbow + np.outer(along[arm], axis)
        offset = q[arm] + elbow - middle
        length = np.linalg.norm(offset, axis=1, keepdims=True)
        out[arm] = (middle + offset / length * (length + 0.052 * t[:, None])) * flip
    return out


def drape_over_boots(suit: bpy.types.Object, boots: list[bpy.types.Object], gap: float = 0.011) -> None:
    """Lifts the flares clear of the boots and lets their front follow the feet."""
    tree = parts.surface_tree(*boots)
    ankle, ball = np.array(rig.joints()['footL'][1]), np.array(rig.joints()['footL'][2])
    co = rig.positions(suit.data)
    pushed = np.zeros(len(co))
    for i in np.nonzero((co[:, 2] < 0.30) & (np.abs(co[:, 0]) < 0.25))[0]:
        flip = np.array([1.0 if co[i, 0] >= 0 else -1.0, 1, 1])
        p = co[i] * flip
        middle = np.array([ankle[0], ankle[1], p[2]])
        way = (p - middle) / np.linalg.norm(p - middle)
        hit = tree.ray_cast(Vector(middle + way * 0.3), Vector(-way), 0.3)[0]
        if hit is None:
            continue
        reach = np.linalg.norm(np.array(hit) - middle) + gap
        pushed[i] = max(0, reach - np.linalg.norm(p - middle))
        co[i] = (middle + way * max(reach, np.linalg.norm(p - middle))) * flip
    edges, degree, border = cut.neighbours(suit.data)
    near = (pushed > 0).astype(float)
    for _ in range(3):
        total = np.zeros(len(co))
        np.add.at(total, edges[:, 0], near[edges[:, 1]])
        np.add.at(total, edges[:, 1], near[edges[:, 0]])
        near = np.maximum(near, total / degree)
    rig.place(suit.data, cut.relax(co, edges, degree, near * np.where(border, 0.3, 0.8), 4))

    names, table = [g.name for g in suit.vertex_groups], rig.weights(suit)
    ahead = (ball - ankle)[:2] / np.linalg.norm((ball - ankle)[:2])
    for side, sign in (('L', 1), ('R', -1)):
        forward = (co[:, :2] * [sign, 1] - ankle[:2]) @ ahead
        share = 0.6 * rig.smoothstep(0.24, 0.10, co[:, 2]) * rig.smoothstep(-0.02, 0.07, forward) * (co[:, 0] * sign > 0) * (np.abs(co[:, 0]) < 0.25)
        table *= (1 - share)[:, None]
        table[:, names.index('foot' + side)] += share
    rig.assign(suit, names, table)


GUSSET_HEM = 0.831


def brief_edges(co: np.ndarray, gusseted: bool) -> np.ndarray:
    behind = rig.smoothstep(-0.02, 0.05, co[:, 1])
    # Both openings meet the gusset at one height rather than wrapping down the back of each leg.
    width = 0.020 if gusseted else 0.030 + 0.016 * behind
    low = GUSSET_HEM if gusseted else 0.824 - 0.018 * behind
    side = rig.smoothstep(width, 0.134, np.abs(co[:, 0]))
    side_hem = BRIEFS_FRONT_HIP + (BRIEFS_BACK_HIP - BRIEFS_FRONT_HIP) * behind
    return np.minimum(BRIEFS_TOP - co[:, 2], co[:, 2] - (low + (side_hem - low) * side))


def fit_brief_panel(panel: bpy.types.Object) -> None:
    # Keep the body's deform layer, including the weights interpolated when the cut split an edge.
    for group in bpy.data.objects['body'].vertex_groups:
        panel.vertex_groups.new(name=group.name)
    mesh = panel.data
    x, _, z = rig.positions(mesh).T
    x = np.abs(x)
    # The waistband fits under the skirt and the two inside edges share a narrow gap.
    ease = (0.004 + 0.004 * rig.smoothstep(BRIEFS_TOP, 0.94, z)) * (0.65 + 0.35 * rig.smoothstep(0.01, 0.036, x))
    cloth.push_out(panel, ease)
    bridge_hollows(panel, 0.004, 0.009, 0.006)

    # Span the folds between the thighs. Unconstrained averaging cuts through the curved front and back.
    edges, degree, border = cut.neighbours(mesh)
    span = rig.smoothstep(0.094, 0.042, x) * rig.smoothstep(0.95, 0.86, z)
    pull = np.where(border, 0, 0.6 * span)[:, None]
    surface, normal = rig.positions(mesh), cut.normals_of(mesh)
    co = surface.copy()
    for _ in range(40):
        total = np.zeros_like(co)
        np.add.at(total, edges[:, 0], co[edges[:, 1]])
        np.add.at(total, edges[:, 1], co[edges[:, 0]])
        co += pull * (total / degree[:, None] - co)
        distance = ((co - surface) * normal).sum(axis=1)
        co -= normal * np.minimum(distance, 0)[:, None]
    rig.place(mesh, co)
    cloth.push_out(panel, ease)


def _match_seam(mesh: bmesh.types.BMesh, row: list[bmesh.types.BMVert], count: int) -> None:
    # Each end intersects different body triangles. Split long spans rather than
    # introducing a fan of triangles where the insert takes the most tension.
    while len(row) < count:
        lengths = [(b.co - a.co).length for a, b in zip(row, row[1:])]
        index = int(np.argmax(lengths))
        a, b = row[index:index + 2]
        _, middle = bmesh.utils.edge_split(mesh.edges.get((a, b)), a, 0.5)
        row.insert(index + 1, middle)


def _cut_gusset(panel: bpy.types.Object, seam: float) -> None:
    panel['gusset'] = True
    mesh = bmesh.new()
    mesh.from_mesh(panel.data)
    bmesh.ops.bisect_plane(mesh, geom=[*mesh.verts, *mesh.edges, *mesh.faces], clear_inner=True,
                           plane_co=(0, 0, seam), plane_no=(0, 0, 1), dist=0.0001)
    ends = [v for v in mesh.verts if abs(v.co.z - seam) < 0.0001]
    bmesh.ops.remove_doubles(mesh, verts=ends, dist=0.005)
    front, back = (sorted((v for v in mesh.verts if abs(v.co.z - seam) < 0.0001 and v.co.y * sign > 0),
                          key=lambda v: v.co.x) for sign in (-1, 1))
    columns = max(len(front), len(back))
    for row in (front, back):
        _match_seam(mesh, row, columns)
        for a, b in zip(row, row[1:]):
            mesh.edges.get((a, b)).seam = True

    # A single strip spans the gap, with rows spaced along the elastic rather
    # than along either thigh. Each control point is half-width, depth, height.
    start = np.array([v.co[:] for v in front])
    end = np.array([v.co[:] for v in back])
    path = parts.spline([start[-1], (0.041, -0.099, 0.844), (0.023, -0.081, 0.833),
                         (0.016, -0.054, GUSSET_HEM), (0.015, -0.012, GUSSET_HEM),
                         (0.017, 0.020, GUSSET_HEM), (0.025, 0.044, 0.833),
                         (0.041, 0.064, 0.843), end[-1]], 17)
    across = np.linspace(-1, 1, columns)
    deform = mesh.verts.layers.deform.active
    hips, left, right = (panel.vertex_groups[name].index for name in ('hips', 'thighL', 'thighR'))
    rows = [front]
    for i, (width, depth, height) in enumerate(path[1:-1], 1):
        # Ease the irregular shell into evenly spaced columns over the first three rows.
        edge = start if i < len(path) // 2 else end
        blend = rig.smoothstep(3, 0, min(i, len(path) - 1 - i))
        x = width * across + blend * (edge[:, 0] - across * edge[-1, 0])
        y = depth + blend * (edge[:, 1] - edge[-1, 1])
        hip = 0.14 + 0.20 * blend * (1 - across**2)
        share = rig.smoothstep(-0.056, 0.056, x)
        # Follow the rounded seat in the middle without lifting the elastic into the thigh.
        rise = 0.003 * rig.smoothstep(0, 0.045, depth) * (1 - blend)
        row = []
        for u, v, level, hold, side in zip(x, y, height + rise * (1 - across**2), hip, share):
            vertex = mesh.verts.new((u, v, level))
            vertex[deform][hips] = hold
            vertex[deform][left] = (1 - hold) * side
            vertex[deform][right] = (1 - hold) * (1 - side)
            row.append(vertex)
        rows.append(row)
    rows.append(back)
    for previous, current in zip(rows, rows[1:]):
        for j in range(columns - 1):
            mesh.faces.new((previous[j], current[j], current[j + 1], previous[j + 1]))
    mesh.to_mesh(panel.data)
    mesh.free()


def briefs(coat: str, *, gusset: float | None = None) -> list[bpy.types.Object]:
    panel = cut.cut_from_body('briefs', (rig.BELLY, rig.THIGH), [])
    trim(panel, lambda co: brief_edges(co, gusset is not None))
    fit_brief_panel(panel)
    if gusset is not None:
        _cut_gusset(panel, gusset)
    unwrap(panel, {edge.index for edge in panel.data.edges if edge.use_seam})
    cut.subdivide(panel, 1)
    parts.label(panel, coat)

    co, normals = rig.positions(panel.data), cut.normals_of(panel.data)
    names, weights = [group.name for group in panel.vertex_groups], rig.weights(panel)
    openings = [loop for loop in parts.border_loops(panel) if abs(co[loop, 0].mean()) > 0.03]
    rim = KDTree(sum(map(len, openings)))
    for loop in openings:
        for index in loop:
            rim.insert(Vector(co[index]), int(index))
    rim.balance()
    inset = np.array([rim.find(Vector(point))[2] for point in co])

    # Linear hip/thigh blending collapses in a deep squat. Support the panel halfway around
    # the bend, but keep the binding on the leg and the waist under the skirt.
    x, y, z = co.T
    support = 0.8 * rig.smoothstep(0, 0.048, np.abs(x)) * rig.smoothstep(-0.09, 0.01, y)
    support *= rig.smoothstep(0.817, 0.934, z) * rig.smoothstep(1.01, 0.968, z) * rig.smoothstep(0, 0.045, inset)
    names.extend(('briefL', 'briefR'))
    weights = np.column_stack((weights * (1 - support[:, None]), support * (x > 0), support * (x < 0)))
    # Subdivision can restore tiny fifth influences. Apply the same export cutoff to both sides of the seam.
    rig.assign(panel, names, weights)
    hems = []
    for loop in openings:
        # The edge turns from almost horizontal to vertical. Roll in its local frame, not along world up.
        edge = co[loop]
        tangent = np.roll(edge, -1, 0) - np.roll(edge, 1, 0)
        across = np.cross(normals[loop], tangent)
        across /= np.linalg.norm(across, axis=1, keepdims=True)
        reverse = across[:, 2].mean() > 0
        if reverse:
            across *= -1
        rows = [edge + across * width + normals[loop] * height for width, height in BRIEF_BINDING]
        hem = parts.grid('briefsHem', coat, np.array(rows), wrap=True, flip=reverse)
        # The first row shares both position and deformation with the panel through every pose.
        rig.assign(hem, names, np.tile(weights[loop], (len(rows), 1)))
        hems.append(hem)
    return [panel, *hems]


def loops(obj: bpy.types.Object) -> list[np.ndarray]:
    co = rig.positions(obj.data)
    return [co[loop] for loop in parts.border_loops(obj)]


def neckline(obj: bpy.types.Object) -> np.ndarray:
    return max((p for p in loops(obj) if abs(p[:, 0].mean()) < 0.03), key=lambda p: p[:, 2].mean())


def tape(name: str, coat: str, loop: np.ndarray, axis: np.ndarray, width: float = 0.009, thick: float = 0.0032, count: int = 72) -> bpy.types.Object:
    """Binding folded over a raw edge."""
    half = width / 2
    return parts.band(name, coat, parts.resample(loop, count, 3), axis,
                      [(-0.0025, -half), (thick * 0.7, -half * 0.96), (thick, -half * 0.4), (thick, half * 0.4), (thick * 0.7, half * 0.96), (-0.0025, half)])


def torus(name: str, coat: str, centre: np.ndarray, axis: np.ndarray, major: float, minor: float, reach: float, columns: int = 48, rows: int = 18,
          ripple: Callable[[np.ndarray, float], np.ndarray] | None = None) -> bpy.types.Object:
    """Ring around `axis`. `reach` is its half length along the axis, and `ripple` adds to the radius."""
    side = np.cross(axis, UP)
    side /= np.linalg.norm(side)
    up = np.cross(side, axis)
    a = np.linspace(0, 2 * np.pi, columns, endpoint=False)
    out = []
    for b in np.linspace(0, 2 * np.pi, rows + 1):
        radius = major + minor * np.cos(b) + (ripple(a, b) if ripple else 0)
        out.append(centre + (np.outer(np.cos(a), side) + np.outer(np.sin(a), up)) * np.reshape(radius, (-1, 1)) + axis * reach * np.sin(b))
    obj = parts.grid(name, coat, np.array(out), wrap=True)
    weld(obj)
    return obj


def weld(obj: bpy.types.Object) -> None:
    """Joins the first and last row, so the part is closed and can be turned the right way out."""
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bm.to_mesh(obj.data)
    bm.free()


def aim(obj: bpy.types.Object, point: np.ndarray, normal: np.ndarray) -> bpy.types.Object:
    """Moves a part built around +Z onto a surface."""
    turn = np.array(Vector((0, 0, 1)).rotation_difference(Vector(normal)).to_matrix())
    rig.place(obj.data, rig.positions(obj.data) @ turn.T + point)
    return obj


def boss(name: str, half_width: float, half_height: float, depth: float, power: float = 1.0, steps: int = 40) -> bpy.types.Object:
    """Domed metal plate lying on z = 0. `power` below 1 squares its outline."""
    a = np.linspace(0, 2 * np.pi, steps, endpoint=False)
    c, s = np.cos(a), np.sin(a)
    c, s = np.sign(c) * np.abs(c) ** power, np.sign(s) * np.abs(s) ** power
    rows = [np.stack([c * half_width * size, s * half_height * size, np.full(steps, depth * rise)], 1)
            for size, rise in ((1.0, -0.4), (1.0, 0.45), (0.96, 0.75), (0.86, 0.86), (0.8, 0.78), (0.4, 0.95), (0.05, 1.0))]
    return parts.grid(name, 'clasp', np.array(rows), wrap=True, close_ends=True)


def spike(point: np.ndarray, normal: np.ndarray, radius: float, height: float) -> bpy.types.Object:
    a = np.linspace(0, 2 * np.pi, 10, endpoint=False)
    rows = [np.stack([np.cos(a) * radius * size, np.sin(a) * radius * size, np.full(10, height * rise)], 1)
            for size, rise in ((1.12, -0.12), (1.12, 0.06), (0.92, 0.1), (0.5, 0.55), (0.1, 1.0))]
    return aim(parts.grid('spike', 'stud', np.array(rows), wrap=True, close_ends=True), point, normal)


def wrap(name: str, coat: str, surface: bpy.types.Object, centre: np.ndarray, axis: np.ndarray, profile: list[tuple[float, float]], count: int, fallback: float,
         reach: float = 0.16) -> bpy.types.Object:
    """A strap that follows `surface` at every height. `parts.band` follows it at one height only, so bulges would swallow its edges."""
    tree = parts.surface_tree(surface)
    across = np.cross(axis, [0, 1.0, 0])
    across /= np.linalg.norm(across)
    rows = []
    for out, along in profile:
        middle = centre + axis * along
        ring = trims.around(tree, middle, across, np.cross(axis, across), count, fallback, reach)
        away = ring - middle
        rows.append(ring + away / np.linalg.norm(away, axis=1, keepdims=True) * out)
    return parts.grid(name, coat, np.array(rows), wrap=True)


def belt(surface: bpy.types.Object, width: float = 0.036, ease: float = 0.0) -> bpy.types.Object:
    half = width / 2
    profile = [(-0.003, -half), (0.0028, -half * 0.98), (0.0044, -half * 0.8), (0.0046, 0), (0.0044, half * 0.8), (0.0028, half * 0.98), (-0.003, half)]
    return wrap('belt', 'belt', surface, np.array([0, -0.03, WAIST]), UP, [(out + ease, along) for out, along in profile], 88, 0.12)


def gauntlet(sleeve: bpy.types.Object) -> bpy.types.Object:
    """Stiff cuff over the end of a sleeve, wider toward the elbow."""
    wrist, elbow = np.array(rig.joints()['handL'][1]), np.array(rig.joints()['foreL'][1])
    axis = (elbow - wrist) / np.linalg.norm(elbow - wrist)
    profile = [(0.0005, 0.005), (0.0045, 0.007), (0.0060, 0.018), (0.0085, 0.036), (0.0135, 0.056), (0.0160, 0.070), (0.0135, 0.071), (0.0080, 0.052), (0.0030, 0.03)]
    # Not as far as the trousers, which hang beside her wrists.
    return wrap('gauntletL', 'belt', sleeve, wrist, axis, profile, 40, 0.032, 0.075)


def under_flares(boots: list[bpy.types.Object], hem: float) -> list[bpy.types.Object]:
    """Makes room for wide trousers: takes off the laces and slims the shaft of the boots, which would poke through when the ankle bends."""
    ankle = np.array(rig.joints()['footL'][1])
    kept = []
    for obj in boots:
        name = obj.name.split('.')[0]
        if name in ('lace', 'eyelet'):
            bpy.data.objects.remove(obj)
            continue
        if name == 'tongue':
            trim(obj, lambda co: hem + 0.012 - co[:, 2])
        if name in ('boot', 'tongue', 'facing'):
            co = rig.positions(obj.data)
            slim = 1 - 0.24 * rig.smoothstep(hem - 0.012, hem + 0.025, co[:, 2])
            co[:, :2] = ankle[:2] + (co[:, :2] - ankle[:2]) * slim[:, None]
            rig.place(obj.data, co)
        kept.append(obj)
    return kept


def front_of(surface: bpy.types.Object, x: float, z: float) -> tuple[np.ndarray, np.ndarray]:
    hit, normal, _, _ = parts.surface_tree(surface).ray_cast(Vector((x, -0.5, z)), Vector((0, 1, 0)))
    return np.array(hit), np.array(normal)


def lapel(suit: bpy.types.Object) -> bpy.types.Object:
    """Left half of a wide collar with a long point, folded over at the neckline and lying on the chest."""
    neck = parts.resample(neckline(suit), 240, 2)
    middle = np.array([0, neck[:, 1].mean()])
    side = neck[neck[:, 0] > -0.0005]
    side = side[np.argsort(np.arctan2(side[:, 0], middle[1] - side[:, 1]))]
    edge = parts.spline(list(side[::5]) + [side[-1]], 40)
    u = np.linspace(0, 1, 40)
    # Outer edge of the collar seen from above and in front: down along the opening, out to the point, then back around the shoulder.
    nape = edge[-1]
    outer = parts.spline([edge[0] + [0.012, 0, -0.030], (0.046, edge[0][1], 1.176), (0.083, edge[0][1], 1.150), (0.101, edge[0][1], 1.196), (0.122, -0.03, 1.262), (0.112, 0.045, 1.275), nape + [0.05, 0.02, -0.062], nape + [0, 0.02, -0.066]], 40)
    tree = parts.surface_tree(suit)
    rows = [edge - [0, 0, 0.004], edge + [0, 0, 0.006]]
    for v in np.linspace(0.08, 1, 10):
        row = edge + (outer - edge) * v
        for i, p in enumerate(row):
            hit, normal, _, _ = tree.find_nearest(Vector(p))
            row[i] = np.array(hit + normal * (0.0085 - 0.004 * v))
        rows.append(row)
    rows.append(rows[-1] - (rows[-1] - rows[-2]) * 0.06 - [0, 0, 0.0025])
    return parts.grid('lapelL', 'collar', np.array(rows), flip=True)


CAPE_HEM = 0.69
CAPE_CHAINS = {'M': 0.0, 'L': 0.72, 'R': -0.72}
CAPE_LINKS = 5


def cape(suit: bpy.types.Object) -> tuple[bpy.types.Object, dict[str, tuple[str, Vector, Vector]]]:
    """A lined cape hanging from the shoulders, with three chains of bones for the game to swing."""
    columns, rows = 25, 21
    across, down = np.linspace(-1, 1, columns), np.linspace(0, 1, rows)
    tree = parts.surface_tree(suit, bpy.data.objects['body'])
    points = np.empty((rows, columns, 3))
    for i, v in enumerate(down):
        x = across * (0.118 + 0.112 * v ** 0.8)
        top = 1.342 - 0.034 * np.abs(across) ** 1.8
        z = top + (CAPE_HEM - top) * v
        hits = [tree.ray_cast(Vector((a, 0.5, b)), Vector((0, -1, 0)))[0] for a, b in zip(x, z)]
        found = np.array([h.y if h else np.nan for h in hits])
        known = ~np.isnan(found)
        y = np.interp(x, x[known], found[known]) + 0.010 + 0.03 * v
        points[i] = np.stack([x, y + 0.016 * v * np.cos(across * np.pi * 4.5), z], 1)
        if i:
            points[i, :, 1] = np.maximum(points[i, :, 1], points[i - 1, :, 1] - 0.002)
    obj = parts.grid('cape', 'cape', points)
    cloth.drape(obj, np.repeat(down < 0.02, columns).astype(float), 0.0, 0.0, 1.6, 45, stiffness=26)
    hung = rig.positions(obj.data).reshape(rows, columns, 3)

    bones, names = {}, []
    for name, u in CAPE_CHAINS.items():
        column = int(round((u + 1) / 2 * (columns - 1)))
        nodes = [hung[int(round(v * (rows - 1))), column] for v in np.linspace(0, 1, CAPE_LINKS + 1)]
        for i in range(CAPE_LINKS):
            bone = f'cape{name}{i + 1}'
            bones[bone] = ('chest' if i == 0 else f'cape{name}{i}', Vector(nodes[i]), Vector(nodes[i + 1]))
            names.append(bone)
    grid_u, grid_v = np.tile(across, rows), np.repeat(down, columns)
    share = np.exp(-((grid_u[:, None] - np.array(list(CAPE_CHAINS.values()))) / 0.42) ** 2)
    share /= share.sum(1, keepdims=True)
    along = grid_v * CAPE_LINKS - 0.5
    table = np.zeros((len(grid_u), len(names) + 1))
    for c in range(len(CAPE_CHAINS)):
        for i in range(CAPE_LINKS):
            table[:, c * CAPE_LINKS + i] = share[:, c] * np.clip(1 - np.abs(np.clip(along, 0, CAPE_LINKS - 1) - i), 0, 1)
    # The top edge is sewn to the shoulders.
    sewn = rig.smoothstep(0.14, 0.0, grid_v)
    table *= (1 - sewn)[:, None]
    table[:, -1] = sewn
    rig.assign(obj, [*names, 'chest'], table)
    mark_loose(obj, 1.5 * rig.smoothstep(0.0, 0.9, grid_v))
    cut.subdivide(obj, 1)
    parts.label(obj, 'cape')

    lining = bpy.data.objects.new('lining', obj.data.copy())
    bpy.context.scene.collection.objects.link(lining)
    for group in obj.vertex_groups:
        lining.vertex_groups.new(name=group.name)
    parts.shell_mesh(lining, -0.004)
    lining.data.flip_normals()
    # A negative width tells the painter which side it is on.
    coat = lining.data.attributes['coat'].data
    values = np.empty(len(coat) * 3, dtype=np.float32)
    coat.foreach_get('vector', values)
    values[2::3] *= -1
    coat.foreach_set('vector', values)
    return parts.join('cape', [obj, lining]), bones


def arm_floats() -> list[bpy.types.Object]:
    """Two inflated chambers around the left upper arm, and the valve."""
    bones = rig.joints()
    a, b = np.array(bones['armL'][1]), np.array(bones['armTwistL'][2])
    axis = (b - a) / np.linalg.norm(b - a)

    def pinched(angle: np.ndarray, around: float) -> np.ndarray:
        # Vinyl puckers where the two sheets are welded, on the inside and the outside of the ring.
        weld_line = np.exp(-(np.sin(around) / 0.3) ** 2)
        return -0.0016 * weld_line * (0.5 + 0.5 * np.cos(angle * 23 + 2 * np.sin(angle * 3)))

    out = [torus('float', 'float', a + (b - a) * t, axis, major, 0.026, 0.0325, 92, 22, pinched) for t, major in ((0.33, 0.0665), (0.7, 0.0635))]
    outward = np.cross(axis, np.array([0, 1.0, 0]))
    outward *= np.sign(outward[0])
    root = a + (b - a) * 0.33 + outward * 0.089
    out.append(aim(gear.revolve('valve', 'hub', [(0.0085, -0.004), (0.0085, 0.001), (0.0055, 0.0018), (0.005, 0.010), (0.0062, 0.0105), (0.0062, 0.0135), (0.004, 0.0142)], (0, 0, 0), 'Z', 18), root, outward))
    return out


def blob(name: str, coat: str, lumps: list[tuple[tuple[float, float, float], tuple[float, float, float]]], voxel: float, rounds: int, kind: float) -> bpy.types.Object:
    """Ellipsoids melted into one smooth body. `kind` tells the painter which piece it is."""
    pieces = []
    for centre, size in lumps:
        bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=20)
        piece = bpy.context.object
        rig.place(piece.data, rig.positions(piece.data) * size + centre)
        pieces.append(piece)
    obj = parts.join(name, pieces)
    remesh = obj.modifiers.new('melt', 'REMESH')
    remesh.mode, remesh.voxel_size = 'VOXEL', voxel
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier='melt')
    edges, degree, _ = cut.neighbours(obj.data)
    rig.place(obj.data, cut.relax(rig.positions(obj.data), edges, degree, np.full(len(obj.data.vertices), 0.95), rounds))
    obj.data.shade_smooth()
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=0.02)
    bpy.ops.object.mode_set(mode='OBJECT')
    parts.label(obj, coat)
    obj.data.attributes['coat'].data.foreach_set('vector', np.tile([kind, 0, 0], len(obj.data.loops)).astype(np.float32))
    return obj


def duck() -> list[bpy.types.Object]:
    """Rubber duck riding on top of the helmet, looking ahead."""
    body = blob('duck', 'duck', [
        ((0, 0.008, 0.034), (0.046, 0.062, 0.036)), ((0, 0.056, 0.052), (0.022, 0.024, 0.018)), ((0, 0.072, 0.066), (0.012, 0.015, 0.012)),
        ((0, -0.030, 0.062), (0.029, 0.030, 0.026)), ((0, -0.034, 0.092), (0.036, 0.036, 0.035)),
        ((0.042, 0.014, 0.040), (0.011, 0.034, 0.019)), ((-0.042, 0.014, 0.040), (0.011, 0.034, 0.019)),
        ((0.043, 0.040, 0.047), (0.007, 0.014, 0.010)), ((-0.043, 0.040, 0.047), (0.007, 0.014, 0.010)),
    ], 0.0032, 7, 0)
    beak = blob('beak', 'duck', [((0, -0.072, 0.089), (0.019, 0.017, 0.0075)), ((0, -0.069, 0.081), (0.0145, 0.014, 0.005))], 0.0018, 2, 1)
    eyes = [blob('duckEye', 'duck', [((x, -0.0615, 0.101), (0.0072, 0.0052, 0.0085))], 0.0014, 1, 2) for x in (0.0165, -0.0165)]
    crown = gear.helmet_point(np.array(np.pi / 2), np.array(0.0))
    for obj in (body, beak, *eyes):
        rig.place(obj.data, rig.positions(obj.data) * 1.3 + crown + [0, -0.008, -0.012])
    return [body, beak, *eyes]


def crest() -> list[bpy.types.Object]:
    """A mohawk: tufts of bristles, three abreast, on a strip along the middle of the helmet."""
    front = [gear.helmet_point(np.array(-np.pi / 2), np.array(t)) for t in np.linspace(0.62, 0.05, 14)]
    back = [gear.helmet_point(np.array(np.pi / 2), np.array(t)) for t in np.linspace(0.05, 0.9, 18)]
    path = parts.spline([*front, *back], 80)
    ahead = np.gradient(path, axis=0)
    ahead /= np.linalg.norm(ahead, axis=1, keepdims=True)
    out_of = np.cross(ahead, np.array([1.0, 0, 0]))
    out_of *= np.sign(out_of[40, 2])
    across = np.array([1.0, 0, 0])
    out = [parts.tube('strip', 'crest', path + out_of * 0.001, 0.0195, 0.005, out_of, 14, power=0.6)]
    rng = np.random.default_rng(8)
    a = np.linspace(0, 2 * np.pi, 8, endpoint=False)
    for i, s in enumerate(np.linspace(0.03, 0.975, 21)):
        for row in (-1, 0, 1):
            k = int(np.clip(round((s + rng.uniform(-0.012, 0.012)) * 79), 0, 79))
            p, n, t = path[k] + across * row * 0.0095, out_of[k], ahead[k]
            height = (0.066 + 0.034 * np.sin(np.pi * (0.12 + 0.78 * s))) * rng.uniform(0.86, 1.08) * (1 if row == 0 else 0.9)
            lean = across * (row * 0.24 + rng.uniform(-0.07, 0.07)) + t * rng.uniform(-0.1, 0.22)
            rows = []
            for v in np.linspace(0, 1, 7):
                width = 0.0098 * (1 - v ** 1.7) ** 0.75 + 0.0007
                middle = p + (n + lean * (0.55 + 0.45 * v)) * (0.001 + height * v)
                rows.append(middle + np.outer(np.cos(a), t) * width + np.outer(np.sin(a), across) * width * 0.8)
            out.append(parts.grid('tuft', 'crest', np.array(rows), wrap=True, close_ends=True))
    return out


def headset() -> tuple[list[bpy.types.Object], list[bpy.types.Object]]:
    """Ear cups over the sides of the helmet and the band between them. Returns the band, then the left cup."""
    centre = np.array([0.100, -0.016, 1.514])
    cup = gear.revolve('cup', 'headset', [(0.034, 0.0), (0.045, 0.004), (0.0485, 0.012), (0.0485, 0.026), (0.0455, 0.033), (0.040, 0.0365), (0.036, 0.0365), (0.0345, 0.0345),
                                          (0.0285, 0.0345), (0.0265, 0.0375), (0.012, 0.0395), (0.002, 0.040)], tuple(centre), 'X', 48)
    side = [gear.helmet_point(np.array(0.0), np.array(t), -0.005) for t in np.linspace(0.8, 0.0, 14)]
    path = parts.spline([np.array(p) for p in side] + [np.array(p) * [-1, 1, 1] for p in side[-2::-1]], 60)
    face = path - gear.HELMET
    return [parts.tube('band', 'headset', path, 0.0135, 0.0036, face, 14, power=0.6)], [cup]


def peak() -> bpy.types.Object:
    """Snap-on visor above the forehead."""
    turn = np.linspace(-1, 1, 31)
    azimuth = np.radians(-90 + turn * 66)
    base = gear.helmet_point(azimuth, np.full(31, 0.86), -0.0025)
    reach = 0.064 * np.cos(turn * np.pi / 2 * 0.94) ** 0.62
    rows = [base + np.outer(reach * v, [0, -1.0, 0.05]) + np.outer(np.full(31, 0.006 * np.sin(np.pi * v * 0.9)), UP) for v in np.linspace(0, 1, 7)]
    under = [row - [0, 0, 0.0034] for row in rows[::-1]]
    rows.append(rows[-1] + np.outer(np.ones(31), [0, -0.0016, -0.0017]))
    return parts.grid('peak', 'peak', np.array(rows + under))


# The top edge is hidden behind the belt.
SKIRT_TOP, SKIRT_HEM = 0.990, 0.728
# Around her, from her left to her back. One chain each lies right in front of and behind every thigh.
SKIRT_CHAINS = np.radians([0, 30, 62, 90, 118, 150, 180, 210, 242, 270, 298, 330])
SKIRT_LINKS = 4
SKIRT_AXIS = np.array([0.0, -0.015])
# Metres it widens per metre it falls.
SKIRT_FLARE = 0.42
# Her hips swell when a thigh moves. The skirt gets this much room for them right below the belt, on top of how it lies when she stands.
SKIRT_HIP_ROOM = 0.013
# The chains start below the hips. Above that the skirt sits still.
SKIRT_ROOT = 0.045
PLEATS = 26
# One knife pleat from fold to fold: share of its width, and how far it stands out. The last points lie underneath the fold.
PLEAT = np.array([(0, 0), (0.2, 0.24), (0.42, 0.54), (0.64, 0.84), (0.735, 0.985), (0.75, 0.95), (0.70, 0.36), (0.86, 0.12)])


@dataclass(frozen=True)
class Cone:
    """The shape of cloth that hangs around both legs. `girth` holds the distance from the axis for every height and every one of `ways`."""
    z: np.ndarray
    ways: np.ndarray
    girth: np.ndarray

    def at(self, turns: np.ndarray) -> np.ndarray:
        """A row of points for every height. `turns` are the angles around her, the same for all heights or a row for each."""
        turns = np.broadcast_to(turns, (len(self.z), np.shape(turns)[-1]))
        radius = np.array([np.interp(turn, self.ways, row, period=2 * np.pi) for turn, row in zip(turns, self.girth)])
        return np.stack([SKIRT_AXIS[0] + radius * np.cos(turns), SKIRT_AXIS[1] + radius * np.sin(turns), np.repeat(self.z[:, None], turns.shape[1], 1)], 2)


def cone_around(under: list[bpy.types.Object], hem: float, flare: float) -> Cone:
    """Hangs from the first of `under`: the convex outline of the body and of what she wears at every height, widening on the way down."""
    down = np.linspace(0, 1, 11)
    z = SKIRT_TOP + (hem - SKIRT_TOP) * down
    source = np.vstack([rig.positions(obj.data) for obj in (bpy.data.objects['body'], *under)])
    source = source[np.abs(source[:, 0]) < 0.2]
    ways = np.linspace(0, 2 * np.pi, 90, endpoint=False)
    reach = np.array([((source[np.abs(source[:, 2] - height) < 0.012][:, :2] - SKIRT_AXIS) @ np.stack([np.cos(ways), np.sin(ways)])).max(0) for height in z])
    apart = np.cos(ways[:, None] - ways[None, :])
    girth = np.where(apart > 0.05, reach[:, None, :] / np.maximum(apart, 0.05), np.inf).min(2) + (0.004 + 0.008 * down)[:, None]
    waist = trims.around(parts.surface_tree(under[0]), np.array([*SKIRT_AXIS, z[0]]), np.array([1.0, 0, 0]), np.array([0, 1.0, 0]), len(ways), 0.12)
    girth[0] = np.linalg.norm(waist[:, :2] - SKIRT_AXIS, axis=1) + 0.001
    for row in range(1, len(z)):
        girth[row] = np.maximum(girth[row], girth[row - 1] + flare * (z[row - 1] - z[row]))
    return Cone(z, ways, girth)


def swing(obj: bpy.types.Object, cone: Cone, turn: np.ndarray, down: np.ndarray) -> dict[str, tuple[str, Vector, Vector]]:
    """Hangs cloth on chains of bones all around her, for the game to swing. `turn` and `down` tell the angle and the share of the length for every point."""
    count = len(SKIRT_CHAINS)
    levels = np.linspace(SKIRT_ROOT, 1, SKIRT_LINKS + 1)
    ring = cone.at(SKIRT_CHAINS)
    heights = np.linspace(0, 1, len(cone.z))
    nodes = np.array([[[np.interp(v, heights, ring[:, c, a]) for a in range(3)] for v in levels] for c in range(count)])
    bones, names = {}, []
    for c in range(count):
        for i in range(SKIRT_LINKS):
            name = f'skirt{c + 1}_{i + 1}'
            bones[name] = ('hips' if i == 0 else f'skirt{c + 1}_{i}', Vector(nodes[c, i]), Vector(nodes[c, i + 1]))
            names.append(name)
    between = np.interp(turn % (2 * np.pi), [*SKIRT_CHAINS, 2 * np.pi], np.arange(count + 1))
    # Hands over from one chain to the next on a curve, or the hem would have a corner at every chain. `strands.ts` uses the same curve.
    between = np.floor(between) + rig.smoothstep(0.0, 1.0, between % 1)
    along = (down - SKIRT_ROOT) / (1 - SKIRT_ROOT) * SKIRT_LINKS - 0.5
    table = np.zeros((len(turn), len(names) + 1))
    for c in range(count):
        apart = np.abs((between - c + count / 2) % count - count / 2)
        for i in range(SKIRT_LINKS):
            table[:, c * SKIRT_LINKS + i] = np.clip(1 - apart, 0, 1) * np.clip(1 - np.abs(np.clip(along, 0, SKIRT_LINKS - 1) - i), 0, 1)
    sewn = rig.smoothstep(SKIRT_ROOT + 0.06, SKIRT_ROOT - 0.02, down)
    table *= (1 - sewn)[:, None]
    table[:, -1] = sewn
    rig.assign(obj, [*names, 'hips'], table)
    mark_loose(obj, 0.5 * rig.smoothstep(SKIRT_ROOT, 1.0, down))
    return bones


def skirt(under: bpy.types.Object, *, hem: float = SKIRT_HEM, flare: float = SKIRT_FLARE) -> tuple[bpy.types.Object, Bones]:
    """A pleated skirt, with chains of bones all around it."""
    turn = 2 * np.pi * (np.arange(PLEATS)[:, None] + PLEAT[None, :, 0]).ravel() / PLEATS
    fold = np.tile(PLEAT[:, 1], PLEATS)
    close = cone_around([under], hem, flare)
    down = np.linspace(0, 1, len(close.z))
    cone = Cone(close.z, close.ways, close.girth + SKIRT_HIP_ROOM * rig.smoothstep(0.0, 0.1, down)[:, None])
    rows = cone.at(turn)
    depth = 0.0022 + 0.0138 * down
    rows[..., :2] += (depth[:, None] * (fold[None, :] - 0.4))[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
    obj = parts.grid('skirt', 'skirt', rows, wrap=True)
    return obj, swing(obj, cone, np.tile(turn, len(down)), np.repeat(down, len(turn)))


def short_sleeves(co: np.ndarray, share: float = 0.56) -> np.ndarray:
    """Positive down to a share of the upper arm, negative beyond."""
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    axis = (elbow - shoulder) / np.linalg.norm(elbow - shoulder)
    end = shoulder + (elbow - shoulder) * share
    return np.where(armhole(co) < 0, (end - np.stack([np.abs(co[:, 0]), co[:, 1], co[:, 2]], 1)) @ axis, 1.0)


def arm_axis(loop: np.ndarray) -> np.ndarray:
    """Down the upper arm that a ring of points goes around."""
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    return (elbow - shoulder) / np.linalg.norm(elbow - shoulder) * [np.sign(loop[:, 0].mean()), 1, 1]


def wide_sleeves(co: np.ndarray) -> np.ndarray:
    """Short sleeves that stand away from the arm toward their hem."""
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    axis = (elbow - shoulder) / np.linalg.norm(elbow - shoulder)
    out = co.copy()
    for sign in (1, -1):
        flip = np.array([sign, 1, 1])
        q = co * flip
        arm = (armhole(co) < 0) & (co[:, 0] * sign > 0)
        along = (q[arm] - shoulder) @ axis
        middle = shoulder + np.outer(along, axis)
        out[arm] = (middle + (q[arm] - middle) * (1 + 0.30 * rig.smoothstep(0.0, 0.10, along))[:, None]) * flip
    return out


def choker() -> list[bpy.types.Object]:
    """A band around the neck with a heart hanging from it."""
    skin = parts.surface_tree(bpy.data.objects['body'])
    low, high = (np.array(rig.joints()['neck'][i]) for i in (1, 2))
    axis = (high - low) / np.linalg.norm(high - low)
    ring = trims.around(skin, low * 0.62 + high * 0.38, np.array([1.0, 0, 0]), np.cross(axis, [1.0, 0, 0]), 72, 0.05)
    band = parts.band('choker', 'belt', ring, axis, [(-0.001, -0.0075), (0.0018, -0.0072), (0.0026, -0.004), (0.0026, 0.004), (0.0018, 0.0072), (-0.001, 0.0075)])
    front = ring[ring[:, 1].argmin()]
    return [band, aim(heart('pendant', 0.0115, 0.0045), front + [0, -0.0035, -0.0135], np.array([0, -1.0, 0.12]))]


def heart_outline(size: float, count: int) -> np.ndarray:
    a = np.linspace(0, 2 * np.pi, count, endpoint=False)
    x = 16 * np.sin(a) ** 3
    y = 13 * np.cos(a) - 5 * np.cos(2 * a) - 2 * np.cos(3 * a) - np.cos(4 * a)
    return np.stack([x, y + 2.5], 1) / 17 * size


def heart(name: str, size: float, depth: float) -> bpy.types.Object:
    """Domed metal heart lying on z = 0 with its point toward -y."""
    edge = heart_outline(size, 48)
    rows = [np.column_stack([edge * scale, np.full(len(edge), depth * rise)]) for scale, rise in ((1.0, -0.5), (1.04, 0.0), (0.96, 0.45), (0.8, 0.75), (0.45, 0.96), (0.05, 1.0))]
    return parts.grid(name, 'clasp', np.array(rows), wrap=True, close_ends=True)


def hip_chain(belt_loop: bpy.types.Object, over: bpy.types.Object) -> bpy.types.Object:
    """Two loops of chain from the front of the belt to the back, over her left hip."""
    waist, cloth_tree = parts.surface_tree(belt_loop), parts.surface_tree(over)
    links = []
    for start, end, drop in ((-62, 48, 0.062), (-48, 62, 0.098)):
        path = []
        for t in np.linspace(0, 1, 60):
            angle = np.radians(start + (end - start) * t)
            way = Vector((np.cos(angle), np.sin(angle), 0))
            height = WAIST - 0.012 - drop * (1 - (2 * t - 1) ** 2)
            hit = max((h for h in (tree.ray_cast(Vector((0, -0.018, height)) + way * 0.5, -way)[0] for tree in (waist, cloth_tree)) if h is not None), key=lambda h: (h - Vector((0, -0.018, height))).length)
            path.append(np.array(hit) + np.array(way) * 0.0045)
        length = np.linalg.norm(np.diff(path, axis=0), axis=1).sum()
        path = parts.spline(path[::4], int(length / 0.0088) + 1)
        ahead = np.gradient(path, axis=0)
        ahead /= np.linalg.norm(ahead, axis=1, keepdims=True)
        for i, (point, along) in enumerate(zip(path, ahead)):
            out_of = point * [1, 1, 0] - [0, -0.018, 0]
            out_of /= np.linalg.norm(out_of)
            # Links lie flat and stand on edge in turns.
            links.append(chain_link(point, along, out_of if i % 2 else np.cross(along, out_of)))
    return parts.join('hipChain', links)


def chain_link(centre: np.ndarray, along: np.ndarray, normal: np.ndarray, length: float = 0.0066, width: float = 0.0042, wire: float = 0.0013) -> bpy.types.Object:
    """Oval ring. `normal` points out of its plane."""
    side = np.cross(normal, along)
    side /= np.linalg.norm(side)
    a = np.linspace(0, 2 * np.pi, 12, endpoint=False)
    rows = []
    for b in np.linspace(0, 2 * np.pi, 6):
        middle = np.outer(np.cos(a) * length, along) + np.outer(np.sin(a) * width, side)
        out_of = middle / np.linalg.norm(middle, axis=1, keepdims=True)
        rows.append(centre + middle + out_of * wire * np.cos(b) + normal * wire * np.sin(b))
    obj = parts.grid('link', 'chain', np.array(rows), wrap=True)
    weld(obj)
    return obj


def nose_ring() -> bpy.types.Object:
    """Small hoop through her left nostril."""
    outward = np.array([0.55, -0.835, 0.0])
    ring = chain_link(np.array([0.0172, -0.1310, 1.4608]), UP, np.cross(outward, UP), 0.0044, 0.0044, 0.0008)
    ring.name = 'noseRing'
    return ring


def cat_ear() -> bpy.types.Object:
    """Left ear for the band of the headset: a leaf with a hollow front."""
    root = gear.helmet_point(np.array(0.0), np.array(0.37))
    axis = np.array([0.42, 0.0, 0.91])
    across = np.array([axis[2], 0, -axis[0]])
    a = np.linspace(0, 2 * np.pi, 40, endpoint=False)
    rows = []
    for v in np.linspace(-0.24, 1, 16):
        taper = np.clip(1 - max(v, 0) ** 1.35, 0, 1)
        half, thick = 0.0035 + 0.0355 * taper ** 0.9, 0.0034 + 0.0180 * taper ** 0.8
        depth = np.sin(a) * thick
        # The front is pressed in, which leaves a rim around the inner ear.
        hollow = np.clip(1 - (np.cos(a) / 0.8) ** 4, 0, 1) * (np.sin(a) < 0)
        depth = depth + hollow * thick * (1.35 if v > 0.02 else 0)
        rows.append(root + axis * 0.074 * v + np.outer(np.cos(a) * half, across) + np.outer(depth, [0, 1.0, 0]) + np.array([0, -0.004 * v, 0]))
    return parts.grid('ear', 'headset', np.array(rows), wrap=True, close_ends=True)


def microphone() -> list[bpy.types.Object]:
    """Boom from the left cup of the headset to the corner of her mouth."""
    path = parts.spline([(0.128, -0.030, 1.492), (0.126, -0.062, 1.462), (0.108, -0.104, 1.442), (0.078, -0.134, 1.437)], 20)
    boom = parts.tube('boom', 'headset', path, 0.0028, 0.0028, np.array([1.0, 0, 0.1]), 10)
    a, b = np.linspace(0, 2 * np.pi, 20, endpoint=False), np.linspace(-1, 1, 11)
    ball = path[-1] + [-0.006, -0.003, 0]
    rows = [ball + np.stack([np.cos(a) * np.sqrt(max(1 - h * h, 1e-4)) * 0.0085, np.sin(a) * np.sqrt(max(1 - h * h, 1e-4)) * 0.0085, np.full(20, h * 0.0085)], 1) for h in b]
    return [boom, parts.grid('foam', 'headset', np.array(rows), wrap=True, close_ends=True)]
