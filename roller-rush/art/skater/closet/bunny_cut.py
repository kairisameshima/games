import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import outfits
import parts
import rig
import trims
from outfits import Clothes
from sew import blend, borrow_weights, stiffen

Bones = dict[str, tuple[str, Vector, Vector]]


def stamp_id(obj: bpy.types.Object, value: float) -> bpy.types.Object:
    """Overwrites the `coat` corner attribute with (0, 0, value): several unrelated parts share the 'collar'
    bucket, so the painter tells them apart by this id rather than by guessing from position."""
    n = len(obj.data.loops)
    data = np.zeros((n, 3), dtype=np.float32)
    data[:, 2] = value
    obj.data.attributes['coat'].data.foreach_set('vector', data.ravel())
    return obj


# --- The bodysuit: a strapless corset top blending into a high-cut leotard bottom. ---
DIP_Z, PEAK_Z = 1.205, 1.235
APEX_X = 0.071
FRONT_BAND_Z = 1.205
BACK_Z = 1.205
# Her crotch is at 0.846 m. Fabric much below that covers the inner thighs and turns the suit into shorts.
GUSSET_FRONT_Z, GUSSET_BACK_Z = 0.836, 0.815
HIP_Z = 0.972
GUSSET_X, HIP_X = 0.018, 0.130
ARMHOLE_X = 0.126
PIPING_WIDTH = 0.006

# --- The back lacing: eyelets and a gold cord from between the shoulder blades to the small of the back. ---
LACE_TOP_Z, LACE_BOTTOM_Z = 1.15, 0.97
LACE_LEVELS = 10
LACE_HALF_W = 0.0145
LACE_RADIUS = 0.0026
BOW_Z = LACE_BOTTOM_Z - 0.018

# --- The puff tail, just below the lacing. ---
PUFF_Z = 0.915
PUFF_RADIUS = 0.07

# --- Garter and fanned cards, on the right thigh. ---
GARTER_Z = 0.66
GARTER_WIDTH = 0.040
GARTER_EDGE = 0.005
CARD_W, CARD_H, CARD_THICK = 0.050, 0.075, 0.0010
# How deep the cards stick behind the band.
CARD_TUCK = 0.012

# --- Cuffs at both wrists. ---
CUFF_HEIGHT = 0.055

# --- Rabbit ears on the helmet. ---
EAR_HEIGHT, EAR_WIDTH, EAR_THICK = 0.260, 0.075, 0.017
EAR_TILT = np.radians(12)
EAR_FOLD_AT = 0.60
EAR_FOLD_ANGLE = np.radians(120)


def sweetheart(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    """Top edge of the bodice: a sweetheart dip and two cups in front, a high, almost flat line at the back."""
    ax = np.abs(x)
    dip = rig.smoothstep(APEX_X * 1.35, 0.0, ax)
    bump = rig.smoothstep(0.0, APEX_X, ax) * rig.smoothstep(APEX_X * 2, APEX_X, ax)
    front = FRONT_BAND_Z + (DIP_Z - FRONT_BAND_Z) * dip + (PEAK_Z - FRONT_BAND_Z) * bump
    back = BACK_Z - 0.012 * rig.smoothstep(0.0, APEX_X * 1.6, ax)
    toward_back = rig.smoothstep(-0.015, 0.05, y)
    return front * (1 - toward_back) + back * toward_back


def leg_line(x: np.ndarray, y: np.ndarray, hip: float = HIP_Z) -> np.ndarray:
    """Hem of the leg opening: a steep line from the gusset up to `hip` at her side, and a full seat behind."""
    outward = np.clip((np.abs(x) - GUSSET_X) / (HIP_X - GUSSET_X), 0, 1)
    front = GUSSET_FRONT_Z + (hip - GUSSET_FRONT_Z) * np.sin(outward * np.pi / 2)
    back = GUSSET_BACK_Z + (hip - GUSSET_BACK_Z) * rig.smoothstep(0.0, 1.0, outward)
    toward_back = rig.smoothstep(-0.03, 0.03, y)
    return front * (1 - toward_back) + back * toward_back


def opening(co: np.ndarray) -> np.ndarray:
    x, y, z = co[:, 0], co[:, 1], co[:, 2]
    top = sweetheart(x, y) - z
    bottom = z - leg_line(x, y)
    return np.minimum(np.minimum(top, bottom), tailor.armhole(co, ARMHOLE_X, 0.0))


def bodysuit() -> bpy.types.Object:
    return tailor.fitted('leotard', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER, rig.THIGH), [], 0.0048, opening=opening,
                         hips=0.009, legs=0.010, slack=0.010, bending=9.0, frames=14)


def suit_piping(suit: bpy.types.Object) -> list[bpy.types.Object]:
    out = []
    for loop in tailor.loops(suit):
        name = 'topPiping' if loop[:, 2].mean() > 1.0 else 'legPiping'
        out.append(stamp_id(tailor.tape(name, 'collar', loop, tailor.UP, PIPING_WIDTH), 10.0))
    return out


# --- Collar and bow tie. ---

def dress_collar() -> bpy.types.Object:
    bones = rig.joints()
    low, high = np.array(bones['neck'][1]), np.array(bones['neck'][2])
    skin = parts.surface_tree(bpy.data.objects['body'])
    axis = (high - low) / np.linalg.norm(high - low)
    ring = trims.around(skin, low * 0.90 + high * 0.10, np.array([1.0, 0, 0]), np.cross(axis, [1.0, 0, 0]), 72, 0.05)
    collar = trims.stand_collar(ring, 'collar', [(a * 1.05, b * 1.05) for a, b in trims.COLLAR])
    parts.rigid(collar, 'neck')
    return stamp_id(collar, 11.0)


def oriented(obj: bpy.types.Object, axis: np.ndarray, point: np.ndarray) -> bpy.types.Object:
    """Turns a part built pointing down +X onto `axis`, then moves it to `point`."""
    turn = np.array(Vector((1.0, 0, 0)).rotation_difference(Vector(axis)).to_matrix())
    rig.place(obj.data, rig.positions(obj.data) @ turn.T + point)
    return obj


def bow_wing(name: str, base: np.ndarray, side: np.ndarray, up: np.ndarray, out: np.ndarray, width: float, height: float, thick: float) -> bpy.types.Object:
    """One padded satin wing of a bow, pinched at `base` and rounded toward its outer tip."""
    t = np.linspace(0, 1, 28)
    half = (height / 2) * np.sin(np.pi / 2 * t) ** 0.85
    along = t * width
    rows = []
    for scale, rise in ((1.0, -0.35), (1.0, 0.40), (0.86, 0.74), (0.5, 0.94), (0.06, 1.0)):
        top = np.stack([along, half], 1) * scale
        bottom = np.stack([along, -half], 1) * scale
        outline = np.concatenate([top, bottom[::-1]])
        rows.append(base + np.outer(outline[:, 0], side) + np.outer(outline[:, 1], up) + np.outer(np.full(len(outline), thick * rise), out))
    return parts.grid(name, 'collar', np.array(rows), wrap=True, close_ends=True)


def bow_knot(name: str, centre: np.ndarray, axis: np.ndarray, radius: float, half_len: float) -> bpy.types.Object:
    profile = [(0.0, -half_len), (radius * 0.85, -half_len * 0.5), (radius, 0.0), (radius * 0.85, half_len * 0.5), (0.0, half_len)]
    return oriented(gear.revolve(name, 'collar', profile, (0, 0, 0), 'X', 16), axis, centre)


def bow_tie() -> bpy.types.Object:
    body = bpy.data.objects['body']
    hit, normal, _, _ = parts.surface_tree(body).ray_cast(Vector((0, -0.5, 1.355)), Vector((0, 1, 0)))
    centre, out = np.array(hit), np.array(normal)
    side = np.array([1.0, 0, 0])
    up = np.cross(out, side)
    up /= np.linalg.norm(up)
    wings = [stamp_id(bow_wing(f'bowtieWing{tag}', centre + out * 0.009, side * sign, up, out, 0.052, 0.030, 0.009), 12.0) for tag, sign in (('L', 1), ('R', -1))]
    knot = stamp_id(bow_knot('bowtieKnot', centre + out * 0.016, side, 0.0105, 0.012), 18.0)
    tie = parts.join('bowtie', [*wings, knot])
    blend(tie, {'neck': 0.5, 'chest': 0.5})
    return tie


# --- Back lacing. ---

def back_point(tree, x: float, z: float) -> tuple[np.ndarray, np.ndarray]:
    hit, normal, _, _ = tree.ray_cast(Vector((x, 0.5, z)), Vector((0, -1, 0)))
    return np.array(hit), np.array(normal)


def corset_lacing(suit: bpy.types.Object) -> tuple[list[bpy.types.Object], list[bpy.types.Object], Bones]:
    """The zigzag cord and its eyelets (rigid, sewn to the suit), and the bow's two swinging tails."""
    tree = parts.surface_tree(suit)
    levels = np.linspace(LACE_TOP_Z, LACE_BOTTOM_Z, LACE_LEVELS)
    points, normals = [], []
    for i, z in enumerate(levels):
        x = LACE_HALF_W if i % 2 == 0 else -LACE_HALF_W
        point, normal = back_point(tree, x, float(z))
        points.append(point + normal * LACE_RADIUS)
        normals.append(normal)
    points = np.array(points)
    dense = []
    for a, b in zip(points[:-1], points[1:]):
        for t in np.linspace(0, 1, 6, endpoint=False):
            dense.append(a + (b - a) * t)
    dense.append(points[-1])
    cord = parts.tube('corsetLace', 'collar', np.array(dense), LACE_RADIUS, LACE_RADIUS, np.array([0.0, 1.0, 0.0]), 8)
    eyelets = [gear.eyelet(p, n) for p, n in zip(points, normals)]

    knot_centre, knot_normal = back_point(tree, 0.0, BOW_Z)
    side = np.array([1.0, 0, 0])
    wings = [bow_wing(f'laceWing{tag}', knot_centre + knot_normal * LACE_RADIUS, side * sign, np.cross(knot_normal, side), knot_normal, 0.034, 0.020, 0.006)
             for tag, sign in (('L', 1), ('R', -1))]
    knot = bow_knot('laceKnot', knot_centre + knot_normal * 0.006, side, 0.0075, 0.009)
    for piece in (cord, *wings, knot):
        stamp_id(piece, 13.0)
    rigid_pieces = [cord, *eyelets, *wings, knot]

    bones: Bones = {}
    tails = []
    for tag, sign, length in (('lcL', 1, 0.14), ('lcR', -1, 0.17)):
        root = knot_centre + knot_normal * 0.004
        way = np.array([sign * 0.30, 0.78, -0.55])
        way /= np.linalg.norm(way)
        share = np.linspace(0, 1, 18)
        path = root + np.outer(share * length, way) + np.outer(np.sin(share * np.pi) * 0.006, side * sign)
        tail = parts.tube(f'laceTail{tag[-1]}', 'collar', path, lambda t: LACE_RADIUS * 1.3 * (1 - 0.3 * t), LACE_RADIUS, knot_normal, 8)
        links = 2
        names = [f'ribbonHips_{tag}_{i + 1}' for i in range(links)]
        nodes = [root + way * length * v for v in np.linspace(0, 1, links + 1)]
        for i in range(links):
            bones[names[i]] = ('hips' if i == 0 else names[i - 1], Vector(nodes[i]), Vector(nodes[i + 1]))
        co = rig.positions(tail.data)
        along = np.clip((co - root) @ way / length, 0, 1)
        table = np.stack([np.clip(1 - np.abs(np.clip(along * links, 0.5, links - 0.5) - (i + 0.5)), 0, 1) for i in range(links)], 1)
        rig.assign(tail, names, table)
        tails.append(stamp_id(tail, 14.0))
    return rigid_pieces, tails, bones


# --- Puff tail. ---

def tail_puff() -> tuple[list[bpy.types.Object], Bones]:
    tree = parts.surface_tree(bpy.data.objects['body'])
    hit, normal, _, _ = tree.ray_cast(Vector((0, 0.5, PUFF_Z)), Vector((0, -1, 0)))
    root, out = np.array(hit), np.array(normal)
    side = np.array([1.0, 0, 0])
    up = np.cross(out, side)
    rng = np.random.default_rng(77)
    locks = []
    count = 22
    for i in range(count):
        a = 2 * np.pi * i / count + rng.uniform(-0.2, 0.2)
        cone = rng.uniform(0.20, 0.72)
        direction = out * np.sqrt(max(1 - cone ** 2, 0.0)) + (side * np.cos(a) + up * np.sin(a)) * cone
        direction /= np.linalg.norm(direction)
        length = PUFF_RADIUS * rng.uniform(0.74, 1.0)
        path = np.stack([root, root + direction * length * 0.55, root + direction * length])
        width = length * 0.46
        lock = parts.tube(f'puff{i}', 'collar', path, lambda t, w=width: w * (1 - 0.55 * t), lambda t, w=width: w * 0.86 * (1 - 0.55 * t), up, 10)
        locks.append(stamp_id(lock, 15.0))
    centreline = np.array([root, root + out * PUFF_RADIUS * 0.5, root + out * PUFF_RADIUS])
    knots = np.linspace(0, 1, len(centreline))
    links = 2
    names = [f'tailHips_puff_{i + 1}' for i in range(links)]
    bones: Bones = {names[i]: ('hips' if i == 0 else names[i - 1], Vector(centreline[i]), Vector(centreline[i + 1])) for i in range(links)}
    for lock in locks:
        co = rig.positions(lock.data)
        nearest = np.linalg.norm(co[:, None, :] - centreline[None, :, :], axis=2).argmin(1)
        along = knots[nearest]
        table = np.stack([np.clip(1 - np.abs(np.clip(along * links, 0.5, links - 0.5) - (i + 0.5)), 0, 1) for i in range(links)], 1)
        rig.assign(lock, names, table)
    return locks, bones


# --- Garter and fanned cards. ---

def card_outline(w: float, h: float, radius: float, n: int = 6) -> np.ndarray:
    corners = [(w / 2 - radius, radius), (w / 2 - radius, h - radius), (-w / 2 + radius, h - radius), (-w / 2 + radius, radius)]
    spans = [(-90, 0), (0, 90), (90, 180), (180, 270)]
    out = []
    for (cx, cy), (a0, a1) in zip(corners, spans):
        for a in np.linspace(a0, a1, n, endpoint=False):
            rad = np.radians(a)
            out.append((cx + radius * np.cos(rad), cy + radius * np.sin(rad)))
    return np.array(out)


def tag_local(obj: bpy.types.Object, base: np.ndarray, side: np.ndarray, up: np.ndarray, tag: float, scale_side: float, scale_up: float) -> None:
    """Overwrites the `coat` corner attribute with local (u, v, tag) so the painter knows which card it is."""
    co = rig.positions(obj.data)
    u = (co - base) @ side / scale_side
    v = (co - base) @ up / scale_up
    values = np.stack([u, v, np.full(len(co), tag)], 1).astype(np.float32)
    per_loop = values[[loop.vertex_index for loop in obj.data.loops]]
    obj.data.attributes['coat'].data.foreach_set('vector', per_loop.ravel())


def playing_card(name: str, base: np.ndarray, side: np.ndarray, up: np.ndarray, out: np.ndarray, fan_deg: float, tag: float) -> bpy.types.Object:
    angle = np.radians(fan_deg)
    rs = side * np.cos(angle) + up * np.sin(angle)
    ru = -side * np.sin(angle) + up * np.cos(angle)
    outline = card_outline(CARD_W, CARD_H, 0.004)
    rows = [base + np.outer(outline[:, 0], rs) + np.outer(outline[:, 1], ru) + out * rise for rise in (-CARD_THICK / 2, CARD_THICK / 2)]
    obj = parts.grid(name, 'collar', np.array(rows), wrap=True, close_ends=True)
    tag_local(obj, base, rs, ru, tag, CARD_W / 2, CARD_H)
    return obj


def surface_at(tree: BVHTree, centre: np.ndarray, way: np.ndarray, z: float) -> np.ndarray:
    """The skin of the thigh at a height, looking from its middle in the direction `way`."""
    hit = tree.ray_cast(Vector((*centre[:2], z)) + Vector(way) * 0.2, -Vector(way))[0]
    return np.array(hit)


def garter_and_cards() -> list[bpy.types.Object]:
    body = bpy.data.objects['body']
    tree = parts.surface_tree(body)
    centre = np.array([-0.078, -0.012, GARTER_Z])
    ring = trims.around(tree, centre, np.array([1.0, 0, 0]), np.array([0, 1.0, 0]), 64, 0.07)
    half = GARTER_WIDTH / 2
    garter = parts.band('garter', 'belt', ring, tailor.UP,
                        [(-0.0022, -half), (0.0040, -half + GARTER_EDGE * 0.2), (0.0054, -half + GARTER_EDGE),
                         (0.0054, half - GARTER_EDGE), (0.0040, half - GARTER_EDGE * 0.2), (-0.0022, half)])
    borrow_weights(garter, [body])

    # The cards are tucked in behind the band and lean with the thigh, which widens on the way up.
    way = np.array([-1.0, -1.0, 0.0]) / np.sqrt(2)
    foot = GARTER_Z + half - CARD_TUCK
    low, high = surface_at(tree, centre, way, foot), surface_at(tree, centre, way, foot + CARD_H)
    up = (high - low) / np.linalg.norm(high - low)
    side = np.cross(tailor.UP, way)
    out = np.cross(side, up)
    proud = max((np.array(hit[0]) - low) @ out for u in np.linspace(-0.5, 0.5, 7) for v in np.linspace(0, 1, 9)
                if (hit := tree.ray_cast(Vector(low + side * u * CARD_W + up * v * CARD_H + out * 0.05), Vector(-out)))[0])
    cards = [playing_card(f'card{i}', low + out * (proud + CARD_THICK * (1.2 + 1.4 * i)), side, up, out, fan, float(i)) for i, fan in enumerate((-9.0, 0.0, 9.0))]
    for card in cards:
        borrow_weights(card, [body])
        stiffen(card)
    return [garter, *cards]


# --- Cuffs with heart and spade links. ---

def spade(name: str, size: float, depth: float) -> bpy.types.Object:
    """Domed metal spade, lying on z = 0: the heart outline upside down."""
    edge = tailor.heart_outline(size, 48) * np.array([1.0, -1.0])
    rows = [np.column_stack([edge * scale, np.full(len(edge), depth * rise)]) for scale, rise in ((1.0, -0.5), (1.04, 0.0), (0.96, 0.45), (0.8, 0.75), (0.45, 0.96), (0.05, 1.0))]
    return parts.grid(name, 'clasp', np.array(rows), wrap=True, close_ends=True)


def wrist_cuffs() -> list[bpy.types.Object]:
    body = bpy.data.objects['body']
    skin = parts.surface_tree(body)
    out = []
    for side_name, link in (('L', 'heart'), ('R', 'spade')):
        bones = rig.joints()
        wrist, knuckle = np.array(bones['hand' + side_name][1]), np.array(bones['hand' + side_name][2])
        axis = (knuckle - wrist) / np.linalg.norm(knuckle - wrist)
        palm = np.cross(axis, np.array([0, 1.0, 0]))
        palm /= np.linalg.norm(palm)
        across = np.cross(palm, axis)
        ring = trims.around(skin, wrist - axis * 0.006, across, palm, 48, 0.03)
        half = CUFF_HEIGHT / 2
        cuff = parts.band('cuff' + side_name, 'collar', ring, axis,
                          [(-0.002, -half), (0.0015, -half + 0.003), (0.0018, 0.0), (0.0015, half - 0.003), (-0.002, half)])
        blend(cuff, {'foreTwist' + side_name: 0.3, 'hand' + side_name: 0.7})
        out.append(stamp_id(cuff, 16.0))
        centre, normal = ring.mean(0) + palm * 0.006, palm
        ornament = tailor.aim(tailor.heart('link' + side_name, 0.009, 0.0032), centre, normal) if link == 'heart' \
            else tailor.aim(spade('link' + side_name, 0.009, 0.0032), centre, normal)
        blend(ornament, {'hand' + side_name: 1.0})
        out.append(ornament)
    return out


# --- Rabbit ears on the helmet. ---

def ear_centerline(fold: bool) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Direction travelled at every step up the ear's own axis, and the hinge it folds around."""
    base_dir = np.array([np.sin(EAR_TILT), 0.0, np.cos(EAR_TILT)])
    hinge = np.array([np.cos(EAR_TILT), 0.0, -np.sin(EAR_TILT)])
    forward = np.cross(hinge, base_dir)
    steps = 40
    v = np.linspace(0, 1, steps)
    if fold:
        share = rig.smoothstep(EAR_FOLD_AT - 0.05, EAR_FOLD_AT + 0.05, v)
        bent = base_dir * np.cos(EAR_FOLD_ANGLE) + forward * np.sin(EAR_FOLD_ANGLE)
        dirs = base_dir[None, :] * (1 - share)[:, None] + bent[None, :] * share[:, None]
        dirs /= np.linalg.norm(dirs, axis=1, keepdims=True)
    else:
        dirs = np.tile(base_dir, (steps, 1))
    return dirs, hinge, v


def rabbit_ear(name: str, root: np.ndarray, sign: float, fold: bool) -> tuple[bpy.types.Object, np.ndarray]:
    dirs, hinge, v = ear_centerline(fold)
    hinge = hinge * sign
    step_len = EAR_HEIGHT / (len(v) - 1)
    offsets = np.concatenate([[np.zeros(3)], np.cumsum(dirs[:-1] * step_len, axis=0)])
    centreline = root + offsets * np.array([sign, 1.0, 1.0])
    width = (EAR_WIDTH / 2) * (0.82 + 0.18 * rig.smoothstep(0.0, 0.06, v)) * (1 - rig.smoothstep(0.80, 1.0, v))
    thick = (EAR_THICK / 2) * (0.85 + 0.15 * rig.smoothstep(0.0, 0.08, v)) * (1 - rig.smoothstep(0.80, 1.0, v))
    out_dirs = np.cross(np.tile(hinge, (len(centreline), 1)), dirs * np.array([sign, 1.0, 1.0]))
    out_dirs = sign * out_dirs / np.linalg.norm(out_dirs, axis=1, keepdims=True)
    a = np.linspace(0, 2 * np.pi, 24, endpoint=False)
    rows = [centreline[i] + np.outer(np.cos(a) * width[i], hinge) + np.outer(np.sin(a) * thick[i], out_dirs[i]) for i in range(len(centreline))]
    obj = parts.grid(name, 'collar', np.array(rows), wrap=True, close_ends=True)

    # The painter needs to tell the pink inner face from the black outer one: how far each point sits
    # toward `out_dirs` from the centreline at its own height, since that direction bends through the fold.
    co = rig.positions(obj.data)
    nearest = np.linalg.norm(co[:, None, :] - centreline[None, :, :], axis=2).argmin(1)
    face = np.einsum('ij,ij->i', co - centreline[nearest], out_dirs[nearest])
    values = np.stack([face, np.zeros(len(co)), np.full(len(co), 17.0)], 1).astype(np.float32)
    per_loop = values[[loop.vertex_index for loop in obj.data.loops]]
    obj.data.attributes['coat'].data.foreach_set('vector', per_loop.ravel())
    return obj, centreline


def build_ears() -> tuple[list[bpy.types.Object], Bones]:
    root_left = gear.helmet_point(np.array(0.0), np.array(0.20)) + np.array([0, 0, -0.01])
    root_right = gear.helmet_point(np.array(np.pi), np.array(0.20)) + np.array([0, 0, -0.01])
    earL, lineL = rabbit_ear('earL', root_left, 1.0, False)
    earR, lineR = rabbit_ear('earR', root_right, -1.0, True)
    bones: Bones = {}
    links = 4
    for obj, line, tag in ((earL, lineL, 'earL'), (earR, lineR, 'earR')):
        knots = np.linspace(0, 1, len(line))
        names = [f'tailHead_{tag}_{i + 1}' for i in range(links)]
        nodes = [np.array([np.interp(t, knots, line[:, a]) for a in range(3)]) for t in np.linspace(0, 1, links + 1)]
        for i in range(links):
            bones[names[i]] = ('head' if i == 0 else names[i - 1], Vector(nodes[i]), Vector(nodes[i + 1]))
        co = rig.positions(obj.data)
        nearest = np.linalg.norm(co[:, None, :] - line[None, :, :], axis=2).argmin(1)
        along = knots[nearest]
        table = np.stack([np.clip(1 - np.abs(np.clip(along * links, 0.5, links - 0.5) - (i + 0.5)), 0, 1) for i in range(links)], 1)
        rig.assign(obj, names, table)
    return [earL, earR], bones


def build() -> Clothes:
    outfits.without_jacket_and_shorts()
    suit = bodysuit()
    piping = suit_piping(suit)
    collar = dress_collar()
    tie = bow_tie()
    lace_rigid, lace_tails, lace_bones = corset_lacing(suit)
    puff_pieces, puff_bones = tail_puff()
    garter_pieces = garter_and_cards()
    cuffs = wrist_cuffs()
    ear_pieces, ear_bones = build_ears()
    bones = {**lace_bones, **puff_bones, **ear_bones}
    whole = [suit, *outfits.sewn_to(suit, piping, 2), collar, tie, *outfits.sewn_to(suit, lace_rigid, 2), *lace_tails,
             *puff_pieces, *garter_pieces, *cuffs, *ear_pieces]
    return Clothes(whole, [], bones)
