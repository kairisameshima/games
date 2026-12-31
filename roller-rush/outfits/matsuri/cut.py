import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import gear
import parts
import rig
import trims
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.uniform import remove_skin_under_shorts
from sew import blend, borrow_weights, settle_waist

Bones = dict[str, tuple[str, Vector, Vector]]

# The coat is made of two pieces that meet behind the rope. The lower one hangs from chains of bones.
HEM = 0.735
FLARE = 0.34
# Half of the opening in front: metres above the rope, and radians below it, where it widens toward the hem.
GAP = 0.036
NECK_GAP = 0.062
TAIL_GAP = (0.29, 0.46)
FRONT = 1.5 * np.pi
# Width of the band along the opening.
LAPEL = 0.056
ROPE_Z = 0.986
ROPE_RADIUS = 0.0155


def opening(co: np.ndarray) -> np.ndarray:
    """Open in front from the neck down, wider toward the neck, with sleeves that end above the elbow."""
    half = GAP + (NECK_GAP - GAP) * rig.smoothstep(1.10, 1.26, co[:, 2])
    return np.minimum(np.where(co[:, 1] < -0.03, np.abs(co[:, 0]) - half, 1.0), tailor.short_sleeves(co, 0.86))


def boxy_sleeves(co: np.ndarray) -> np.ndarray:
    """Wide straight sleeves whose lower side hangs away from the arm."""
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    axis = (elbow - shoulder) / np.linalg.norm(elbow - shoulder)
    out = co.copy()
    for sign in (1, -1):
        flip = np.array([sign, 1, 1])
        q = co * flip
        arm = (tailor.armhole(co) < 0) & (co[:, 0] * sign > 0)
        along = (q[arm] - shoulder) @ axis
        middle = shoulder + np.outer(along, axis)
        away = q[arm] - middle
        wide = rig.smoothstep(-0.01, 0.13, along)[:, None]
        below = np.clip(-away[:, 2:3] / 0.05, 0, 1)
        out[arm] = (middle + away * (1 + 0.42 * wide) + np.array([0, 0, -0.030]) * wide * below) * flip
    return out


def upper_coat() -> bpy.types.Object:
    coat = tailor.fitted('happi', 'coat', (*tailor.TORSO, rig.UPPER_ARM), [tailor.above(0.982)], 0.0105, opening=opening, reshape=boxy_sleeves,
                         hips=0.016, slack=0.05, bending=6.0, frames=22)
    settle_waist(coat)
    return coat


def tails(under: list[bpy.types.Object]) -> tuple[list[bpy.types.Object], tailor.Cone, Bones, np.ndarray]:
    """The coat below the rope with its lining, and the two front edges as points from the rope to the hem."""
    cone = tailor.cone_around(under, HEM, FLARE)
    down = np.linspace(0, 1, len(cone.z))
    gap = TAIL_GAP[0] + (TAIL_GAP[1] - TAIL_GAP[0]) * down
    share = np.linspace(0, 1, 97)
    turn = FRONT + gap[:, None] + (2 * np.pi - 2 * gap[:, None]) * share[None, :]
    rows = cone.at(turn)
    away = np.stack([np.cos(turn), np.sin(turn)], 2)
    # Soft folds, deeper toward the hem, and none along the front edges.
    folds = (0.6 * np.sin(turn * 9 + 0.6) + 0.4 * np.sin(turn * 14 + 2.0)) * 0.0075 * down[:, None] ** 1.3 * rig.smoothstep(0.0, 0.08, np.minimum(share, 1 - share))[None, :]
    rows[..., :2] += folds[..., None] * away
    outside = parts.grid('happiTails', 'coat', rows, flip=True)
    inner = rows.copy()
    inner[..., :2] -= 0.0022 * away
    lining = parts.grid('happiLining', 'lining', inner)
    spread = np.repeat(down, len(share))
    bones = tailor.swing(outside, cone, turn.ravel(), spread)
    tailor.swing(lining, cone, turn.ravel(), spread)
    return [outside, lining], cone, bones, rows[:, [0, -1]]


def front_edge(coat: bpy.types.Object) -> np.ndarray:
    """The open edge of the upper coat, from the rope on her left up around the neck and down to the rope on her right."""
    loop = max((p for p in tailor.loops(coat) if abs(p[:, 0].mean()) < 0.05), key=len)
    hem = loop[:, 2] < 0.988
    start = int(np.nonzero(hem & ~np.roll(hem, -1))[0][0]) + 1
    loop = np.roll(loop, -start, axis=0)[:int((~hem).sum())]
    return loop if loop[0, 0] > 0 else loop[::-1]


def even(points: np.ndarray, count: int, rounds: int) -> np.ndarray:
    """The same path with evenly spaced points, smoothed, its ends untouched."""
    for _ in range(2):
        length = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(points, axis=0), axis=1))])
        points = np.stack([np.interp(np.linspace(0, length[-1], count), length, points[:, a]) for a in range(3)], 1)
        for _ in range(rounds):
            points[1:-1] = points[1:-1] * 0.5 + 0.25 * (points[:-2] + points[2:])
    return points


def lapel(coat: bpy.types.Object, tail: bpy.types.Object, edges: np.ndarray) -> bpy.types.Object:
    """One stiff band along both front edges and around the neck."""
    path = even(np.vstack([edges[:0:-1, 0], front_edge(coat), edges[1:, 1]]), 150, 6)
    tree = parts.surface_tree(coat, tail)
    normal = np.array([tree.find_nearest(Vector(p))[1] for p in path])
    for _ in range(8):
        normal[1:-1] = normal[1:-1] * 0.5 + 0.25 * (normal[:-2] + normal[2:])
    normal /= np.linalg.norm(normal, axis=1, keepdims=True)
    tangent = np.gradient(path, axis=0)
    tangent /= np.linalg.norm(tangent, axis=1, keepdims=True)
    across = np.cross(normal, tangent)
    across *= np.sign((across[:, 0] * np.sign(path[:, 0]))[path[:, 2] < 1.1].sum())
    rows = []
    for out, lift in ((-0.004, -0.004), (-0.006, 0.003), (-0.004, 0.0062), (LAPEL * 0.3, 0.0066), (LAPEL * 0.65, 0.0066), (LAPEL - 0.003, 0.0062), (LAPEL, 0.0032), (LAPEL - 0.002, -0.003)):
        points = path + across * out
        if out > 0:
            on = [tree.find_nearest(Vector(p)) for p in points]
            points = np.array([hit for hit, *_ in on])
            lean = np.array([n for _, n, *_ in on])
        else:
            lean = normal
        rows.append(points + lean * lift)
    rows = np.array(rows)
    for _ in range(3):
        rows[:, 1:-1] = rows[:, 1:-1] * 0.5 + 0.25 * (rows[:, :-2] + rows[:, 2:])
    facing = np.cross(rows[4, 1:] - rows[4, :-1], rows[5, :-1] - rows[4, :-1])
    return parts.grid('lapel', 'collar', rows, flip=bool((facing * normal[:-1]).sum() < 0))


def rope(name: str, path: np.ndarray, out: np.ndarray, radius: float, strands: int, closed: bool) -> bpy.types.Object:
    """Two twisted strands. `out` tells for every point which way is up, `strands` how many turns can be seen along the whole length."""
    tangent = np.roll(path, -1, 0) - np.roll(path, 1, 0) if closed else np.gradient(path, axis=0)
    tangent /= np.linalg.norm(tangent, axis=1, keepdims=True)
    up = out - tangent * (out * tangent).sum(1, keepdims=True)
    up /= np.linalg.norm(up, axis=1, keepdims=True)
    side = np.cross(tangent, up)
    along = np.arange(len(path)) / (len(path) if closed else len(path) - 1)
    rows = []
    for around in np.linspace(0, 2 * np.pi, 13):
        size = radius * (0.76 + 0.24 * np.abs(np.cos(around + np.pi * strands * along)))
        rows.append(path + (up * np.cos(around) + side * np.sin(around)) * size[:, None])
    obj = parts.grid(name, 'rope', np.array(rows), wrap=closed)
    # The painter needs the same shares and the same twist as above, to give each strand its colour.
    layer = obj.data.attributes['coat'].data
    place = np.empty(len(layer) * 3, dtype=np.float32)
    layer.foreach_get('vector', place)
    place = place.reshape(-1, 3) / [place[2], place[1::3].max(), 1]
    place[:, 2] = strands
    layer.foreach_set('vector', place.astype(np.float32).ravel())
    return obj


def knot(name: str, point: np.ndarray, normal: np.ndarray, radius: float) -> list[bpy.types.Object]:
    """A loop and a turn around it."""
    normal = normal / np.linalg.norm(normal)
    side = np.cross(tailor.UP, normal)
    side /= np.linalg.norm(side)
    up = np.cross(normal, side)
    turn = np.linspace(0, 2 * np.pi, 40, endpoint=False)
    away = np.outer(np.cos(turn), side) * 1.25 + np.outer(np.sin(turn), up)
    ring = rope(f'{name}Loop', point + normal * radius * 1.2 + away * radius * 1.7, away, radius * 0.92, 6, True)
    slant = up + side * 0.5
    bar = np.linspace(-1.9, 1.9, 14)[:, None] * radius * slant + point + normal * (radius * (2.5 - 0.55 * np.linspace(-1.9, 1.9, 14) ** 2 / 3.6))[:, None]
    return [ring, rope(f'{name}Turn', bar, np.broadcast_to(normal, bar.shape), radius * 0.92, 4, False)]


def rope_end(name: str, base: str, root: np.ndarray, way: np.ndarray, out: np.ndarray, length: float, radius: float, links: int) -> tuple[bpy.types.Object, Bones]:
    """An end that hangs from a knot on a chain of bones of its own, frayed at the tip."""
    way = way / np.linalg.norm(way)
    share = np.linspace(0, 1, 26)
    path = root + np.outer(share * length, way) + np.outer(np.sin(share * np.pi) * 0.004, out)
    end = rope(f'rope{name}', path, np.broadcast_to(out, path.shape), radius, max(2, round(length / 0.026)), False)
    co = rig.positions(end.data)
    along = np.clip((co - root) @ way / length, 0, 1)
    # Bound just above the tip, open below.
    axis = root + np.outer(along * length, way)
    rig.place(end.data, axis + (co - axis) * (1 - 0.45 * np.exp(-((along - 0.80) / 0.035) ** 2) + 0.55 * rig.smoothstep(0.84, 1.0, along))[:, None])
    bones: Bones = {}
    names = []
    for i in range(links):
        bone = f'ribbon{base}_{name}_{i + 1}'
        bones[bone] = (base.lower() if i == 0 else f'ribbon{base}_{name}_{i}', Vector(root + way * length * (i / links)), Vector(root + way * length * ((i + 1) / links)))
        names.append(bone)
    rig.assign(end, names, np.stack([np.clip(1 - np.abs(np.clip(along * links, 0.5, links - 0.5) - (i + 0.5)), 0, 1) for i in range(links)], 1))
    return end, bones


def waist_rope(coat: bpy.types.Object) -> tuple[list[bpy.types.Object], Bones]:
    middle = np.array([0, -0.02, ROPE_Z])
    ring = trims.around(parts.surface_tree(coat), middle, np.array([1.0, 0, 0]), np.array([0, 1.0, 0]), 176, 0.15)
    away = ring - middle
    away /= np.linalg.norm(away, axis=1, keepdims=True)
    band = rope('waistRope', ring + away * ROPE_RADIUS * 0.72, away, ROPE_RADIUS, 24, True)
    front = int(np.argmin(np.abs(ring[:, 0] - 0.062) + 10 * (ring[:, 1] > 0)))
    point, normal = ring[front] + away[front] * ROPE_RADIUS, away[front]
    pieces, bones = [band, *knot('waist', point, normal, 0.0115)], {}
    sewn_to(coat, pieces, 2)
    for piece in pieces:
        settle_waist(piece)
    side = np.cross(tailor.UP, normal)
    for i, (lean, length) in enumerate(((0.16, 0.150), (-0.20, 0.125))):
        end, chain = rope_end(f'waist{i}', 'Hips', point + normal * 0.012 + side * lean * 0.06, np.array([0, 0, -1.0]) + normal * 0.16 + side * lean, normal, length, 0.0092, 3)
        pieces.append(end)
        bones.update(chain)
    return pieces, bones


def headband() -> tuple[list[bpy.types.Object], Bones]:
    """The same rope around the helmet, knotted over her left temple."""
    ways = np.linspace(-np.pi, np.pi, 168, endpoint=False)
    path = np.array([gear.helmet_point(np.array(a), np.array(0.79), 0.0) for a in ways])
    away = path - gear.HELMET
    away[:, 2] = 0
    away /= np.linalg.norm(away, axis=1, keepdims=True)
    band = rope('headband', path + away * 0.0055, away, 0.0088, 30, True)
    left = int(np.argmin(np.abs(path[:, 0] - 0.085) + 10 * (path[:, 1] > gear.HELMET[1])))
    point, normal = path[left] + away[left] * 0.012, away[left]
    pieces, bones = [band, *knot('head', point, normal, 0.0078)], {}
    for piece in pieces:
        parts.rigid(piece, 'head')
    side = np.cross(tailor.UP, normal)
    for i, (lean, length) in enumerate(((0.75, 0.066), (-0.35, 0.058))):
        end, chain = rope_end(f'head{i}', 'Head', point + normal * 0.008, np.array([0, 0, -0.75 + 0.5 * i]) + normal * 0.35 + side * lean, normal, length, 0.0066, 2)
        pieces.append(end)
        bones.update(chain)
    return pieces, bones


def paper_fan(coat: bpy.types.Object) -> list[bpy.types.Object]:
    """A round fan whose handle is stuck behind the rope, on the right of her back."""
    hit, *_ = parts.surface_tree(coat).ray_cast(Vector((-0.072, 0.5, 1.03)), Vector((0, -1, 0)))
    foot = np.array(hit) + [0, 0.006, -0.055]
    up = np.array([-0.34, 0.20, 1.0])
    up /= np.linalg.norm(up)
    face = np.array([-0.12, 1.0, 0]) - up * (np.array([-0.12, 1.0, 0]) @ up)
    face /= np.linalg.norm(face)
    sides = [tailor.aim(tailor.boss(name, 0.082, 0.078, 0.0030, power=1.0, steps=56), foot + up * 0.165, way) for name, way in (('fanDisc', face), ('fanBack', -face))]
    for obj in sides:
        parts.label(obj, 'fan')
    handle = parts.tube('fanHandle', 'buckle', foot + np.outer(np.linspace(0, 0.175, 8), up), 0.0062, 0.0036, face, 10)
    return [parts.rigid(obj, 'spine') for obj in (*sides, handle)]


def wristband() -> bpy.types.Object:
    bones = rig.joints()
    wrist, knuckle = np.array(bones['handL'][1]), np.array(bones['handL'][2])
    axis = trims.unit(knuckle - wrist)
    palm = trims.unit(np.cross(axis, np.array([0, 1.0, 0])))
    ring = trims.around(parts.surface_tree(bpy.data.objects['body']), wrist - axis * 0.012, trims.unit(np.cross(palm, axis)), palm, 40, 0.03)
    band = parts.band('wristbandL', 'strap', ring, axis, [(-0.0012, -0.024), (0.0036, -0.023), (0.0050, -0.014), (0.0053, 0.0), (0.0050, 0.014), (0.0036, 0.023), (-0.0012, 0.024)])
    blend(band, {'foreTwistL': 0.65, 'handL': 0.35})
    return band


def neckline(co: np.ndarray) -> np.ndarray:
    """A round neck, deeper in front."""
    ahead = rig.smoothstep(0.02, -0.04, co[:, 1])
    return np.minimum(np.maximum(1.236 - 0.030 * ahead - co[:, 2], np.abs(co[:, 0]) - 0.060), tailor.armhole(co, 0.114, 0.092))


def build() -> Clothes:
    without_jacket_and_shorts()
    coat = upper_coat()
    top = tailor.fitted('innerTop', 'suit', tailor.TORSO, [tailor.above(0.965)], 0.0036, opening=neckline, frames=0)
    waist, cuff = 0.992, 0.615
    shorts = tailor.fitted('workShorts', 'trousers', (rig.BELLY, rig.THIGH), [tailor.below(waist), tailor.above(cuff)], 0.007, hips=0.012, legs=0.015, slack=0.012, bending=8.0, frames=10)
    hems = [tailor.tape('shortsHem', 'trousers', loop, tailor.UP, 0.016) for loop in tailor.loops(shorts) if loop[:, 2].mean() < 0.7]
    hanging, _, bones, edges = tails([coat, shorts])
    band = lapel(coat, hanging[0], edges)
    borrow_weights(band, [coat, hanging[0]], 2)
    ropes, rope_bones = waist_rope(coat)
    head, head_bones = headband()
    clothes = Clothes([coat, *hanging, band, top, shorts, *sewn_to(shorts, hems), *ropes, *head, *paper_fan(coat)], [wristband()], {**bones, **rope_bones, **head_bones},
                      swinging=[coat, *hanging, band], sealed=(rig.BELLY,))
    remove_skin_under_shorts(waist, cuff)
    return clothes
