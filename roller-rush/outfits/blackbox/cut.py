import bmesh
import bpy
import numpy as np
from mathutils import Vector

import cloth_tools as cut
import garments as tailor
import gear
import parts
import rig
import trims
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared import blackbox_pattern as pattern
from outfits.shared.blackbox_hair import blindfold, haircut, headband
from outfits.shared.bow import knot, puffed
from outfits.shared.uniform import covered_briefs, skirt_cone
from outfits.shared.velvet import drape, transparent
from sew import blend, borrow_weights, settle_waist

HAND = (272, 273, 274, 275, 276, 277, 278, 279, 280, 281, 282, 283, 284, 285, 286, 359)
SHOULDER = np.array([0.12, 0.012, 1.2768])
ELBOW, WRIST = pattern.ELBOW, pattern.WRIST
UPPER, LOWER = ELBOW - SHOULDER, WRIST - ELBOW
FRONT = np.array([0.0, -1.0, 0.0])
KNEE_Z = 0.545
LACE_TOP = 1.326
COLLAR_TOP = 1.390
# The chains of the skirt on both sides of the slit, by their place in `SKIRT_CHAINS`.
BEHIND_SLIT, BEFORE_SLIT = 7, 8
# Points around each ring of a sleeve.
RING = 76


def openings(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    return np.where(y < -0.02, -pattern.front_opening(x, z), -pattern.back_opening(x, z))


def refine(obj: bpy.types.Object, field: tailor.Reshape, reach: float) -> None:
    """Divides the cloth along a line, or a cut there would only be as smooth as the mesh is fine."""
    shape = bmesh.new()
    shape.from_mesh(obj.data)
    near = np.abs(field(rig.positions(obj.data))) < reach
    edges = [edge for edge in shape.edges if near[edge.verts[0].index] and near[edge.verts[1].index]]
    bmesh.ops.subdivide_edges(shape, edges=edges, cuts=1, use_grid_fill=True)
    bmesh.ops.triangulate(shape, faces=[face for face in shape.faces if len(face.verts) > 4])
    shape.to_mesh(obj.data)
    shape.free()


def smooth_bust(co: np.ndarray) -> np.ndarray:
    """Cloth spans the hollow between her breasts."""
    x, y, z = co.T
    out = co.copy()
    out[:, 1] -= 0.005 * rig.smoothstep(0.045, 0.0, np.abs(x)) * rig.smoothstep(-0.05, -0.09, y) * np.exp(-((z - 1.195) / 0.045) ** 2)
    return out


def gathered(name: str, start: np.ndarray, end: np.ndarray, full: float, peak: float, lift: float, pleats: int, under: np.ndarray) -> bpy.types.Object:
    """A puff between two rings of points. It is widest at the share `peak` of its length, and `lift` raises it above her shoulder.
    Rows of `under` come before the first ring, out of sight."""
    share = np.array([0, 0.012, 0.03, 0.06, 0.10, 0.15, 0.21, 0.28, 0.36, 0.44, 0.52, 0.60, 0.68, 0.76, 0.83, 0.89, 0.935, 0.97, 0.99, 1.0])
    turn = np.linspace(0, 2 * np.pi, len(start), endpoint=False)
    rows = []
    for t in share:
        ring = start + (end - start) * t
        away = ring - ring.mean(0)
        away /= np.linalg.norm(away, axis=1, keepdims=True)
        swell = np.sin(np.pi * t ** (np.log(0.5) / np.log(peak))) ** 0.46
        # Her ribs leave little room on the inside.
        room = full * (1 - 0.66 * np.clip(-away[:, 0], 0, 1))
        pleat = (0.0072 * np.exp(-t / 0.20) + 0.0062 * np.exp(-(1 - t) / 0.17)) * np.cos(pleats * turn + 0.7 * np.sin(3 * turn)) * rig.smoothstep(0.0, 0.05, min(t, 1 - t))
        row = ring + away * (room * swell + pleat + 0.0045 * np.cos(5 * turn + 1) * swell)[:, None]
        # The head of the sleeve stands up before it falls over, and the full cloth sags over the band below.
        row[:, 2] += lift * np.clip(away[:, 2] + 0.25, 0, 1) * np.sin(np.pi * min(1.0, t / 0.62)) ** 0.7 * (t < 0.62)
        row[:, 2] -= 0.020 * swell * rig.smoothstep(0.45, 0.92, t)
        rows.append(row)
    return parts.grid(name, 'suit', np.array([*under, *rows]), wrap=True, flip=True)


def sleeves(top: bpy.types.Object) -> list[bpy.types.Object]:
    """The left sleeve: a large puff that stands up at her shoulder, a band above the elbow, a smaller puff, and a band at the cuff."""
    # Weights come from the arm alone. The inside of a wide sleeve is closer to her ribs than to her arm.
    guide = tailor.fitted('sleeveGuide', 'suit', (rig.SHOULDER, rig.UPPER_ARM, rig.FOREARM), [], 0.0050, frames=0)
    if rig.positions(guide.data)[:, 0].mean() < 0:
        raise ValueError('The guide of the left sleeve is on the right')
    down, out = UPPER / np.linalg.norm(UPPER), LOWER / np.linalg.norm(LOWER)
    hole = max(tailor.loops(top), key=lambda loop: loop[:, 0].mean())
    tree = parts.surface_tree(guide)

    def ring(at: np.ndarray, axis: np.ndarray) -> np.ndarray:
        side = np.cross(axis, [0, 1.0, 0])
        side /= np.linalg.norm(side)
        return parts.orient(parts.resample(trims.around(tree, at, side, np.cross(axis, side), 64, 0.036, 0.075), RING, 1), axis)

    shoulder = parts.orient(parts.resample(hole, RING, 2), down)
    # A tuck below the edge of the bodice keeps the armhole closed when she reaches up.
    middle = shoulder.mean(0)
    tuck = np.array([middle + (shoulder - middle) * size + [-far, 0, 0.35 * far] for size, far in ((0.86, 0.016), (0.93, 0.005))])
    above, below, wrist = ring(SHOULDER + 0.80 * UPPER, down), ring(SHOULDER + 0.90 * UPPER, down), ring(ELBOW + LOWER * pattern.PUFF_END, out)
    pieces = [gathered('upperPuff', shoulder, above, 0.052, 0.50, 0.030, 17, tuck), gathered('lowerPuff', below, wrist, 0.033, 0.52, 0.0, 14, np.empty((0, RING, 3))),
              tailor.tape('elbowGather', 'frill', (above + below) / 2, down, 0.024, 0.0042), tailor.tape('cuffGather', 'frill', wrist, out, 0.016, 0.0048)]
    sewn_to(guide, pieces, 3)
    bpy.data.objects.remove(guide)
    return pieces


def bodice() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('bodice', 'suit', (*tailor.TORSO, rig.UPPER_ARM), [], 0.0052, reshape=smooth_bust, frames=0,
                        opening=lambda co: np.minimum(co[:, 2] - 0.968, tailor.armhole(co, 0.124, 0.092)))
    settle_waist(top)
    collar = high_collar(tailor.neckline(top))
    refine(top, lambda co: np.where(np.abs(co[:, 0]) < 0.11, openings(co), 1.0), 0.016)
    tailor.trim(top, openings)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        if abs(middle[0]) < 0.05 and 1.10 < middle[2] < 1.30:
            edges.append(tailor.tape('openingEdge', 'collar', loop, np.array([0, np.sign(middle[1]), 0.0]), 0.0034, 0.0024, 110))
    return top, [*sewn_to(top, edges), *sewn_to(bpy.data.objects['body'], [collar])]


def high_collar(neck: np.ndarray) -> bpy.types.Object:
    """Stands straight up around her neck, a little lower under her chin."""
    skin = parts.surface_tree(bpy.data.objects['body'])
    ring = parts.orient(parts.resample(neck, 72, 6), tailor.UP)
    throat = np.array([0.0, -0.012])
    top = COLLAR_TOP - 0.016 * rig.smoothstep(0.0, -0.045, ring[:, 1])
    rows = []
    for share, out in ((-0.22, 0.0068), (0.0, 0.0088), (0.12, 0.0088), (0.3, 0.0076), (0.5, 0.0066), (0.72, 0.0064), (0.93, 0.0066), (1.0, 0.0050), (1.0, 0.0022), (0.85, 0.0016)):
        up = np.clip(share, 0, 1)
        row = ring.copy()
        row[:, 2] += (top - ring[:, 2]) * share
        row[:, :2] = throat + (ring[:, :2] - throat) * (1 - 0.46 * up ** 0.55)
        rows.append(parts.clear(row, skin, out))
    smooth = np.array(rows)
    for _ in range(4):
        smooth = smooth * 0.5 + 0.25 * (np.roll(smooth, 1, 1) + np.roll(smooth, -1, 1))
    return parts.grid('collar', 'collar', smooth, wrap=True)


def lace_panel(name: str, half: float, way: float, edge: tailor.Reshape, cords: tailor.Reshape) -> bpy.types.Object:
    """A fine sheet on her skin. Its points say where the cords are, and between them the game shows what is behind."""
    tree = parts.surface_tree(bpy.data.objects['body'])
    u, v = np.meshgrid(np.linspace(-half, half, 85), np.linspace(0, 1, 56))
    z = edge(u) + v * (LACE_TOP - edge(u))
    depth = np.array([[tree.ray_cast(Vector((a, 0.5 * way, b)), Vector((0, -way, 0)))[0].y for a, b in zip(*row)] for row in zip(u, z)])
    # Lace spans the hollow between her breasts and along her spine.
    for _ in range(8):
        depth[:, 1:-1] = way * np.maximum(way * depth[:, 1:-1], way * (depth[:, 2:] + depth[:, :-2]) / 2)
    panel = parts.grid(name, 'cape', np.stack([u, depth + way * 0.0030, z], 2), flip=way > 0)
    sheer = np.clip(0.5 - cords(u.ravel(), z.ravel()) * 180, 0, 1)
    transparent(panel).data.attributes['sheer'].data.foreach_set('value', sheer.astype(np.float32))
    borrow_weights(panel, [bpy.data.objects['body']])
    return panel


def lace() -> list[bpy.types.Object]:
    return [lace_panel('laceFront', 0.096, -1.0, pattern.front_edge, pattern.front_lace),
            lace_panel('laceBack', 0.084, 1.0, pattern.back_edge, pattern.back_lace)]


def waistband(top: bpy.types.Object) -> list[bpy.types.Object]:
    body = bpy.data.objects['body']
    half = (pattern.WAIST_HIGH - pattern.WAIST_LOW) / 2
    # It stands off at its foot, where the waist of what she wears below lies inside it.
    levels = np.linspace(-half, half, 12)
    profile = [(0.0010, -half), *((0.0052, along) for along in levels), (0.0010, half)]
    band = tailor.wrap('waistband', 'belt', body, np.array([0, -0.035, (pattern.WAIST_HIGH + pattern.WAIST_LOW) / 2]), tailor.UP,
                       [(out + 0.0045 + 0.0062 * rig.smoothstep(0.030 - half, 0.004 - half, np.array(along)), along) for out, along in profile], 110, 0.10)
    sewn_to(top, [band], 3)
    settle_waist(band)
    tree = parts.surface_tree(band)
    cords = []
    for z in pattern.CROSSINGS:
        for sign in (1, -1):
            path = []
            for share in np.linspace(-1, 1, 9):
                x = pattern.LACING_X + 0.013 * share
                hit, normal, _, _ = tree.ray_cast(Vector((x, -0.5, z + sign * 0.0052 * share)), Vector((0, 1, 0)))
                path.append(np.array(hit + normal * (0.0022 + 0.0018 * (sign > 0) * (1 - share ** 2))))
            cords.append(parts.tube('cord', 'rope', np.array(path), 0.0021, 0.0015, FRONT, 6))
        for side in (-1, 1):
            hit, normal, _, _ = tree.ray_cast(Vector((pattern.LACING_X + side * 0.0145, -0.5, z)), Vector((0, 1, 0)))
            ring = tailor.aim(tailor.boss('eyelet', 0.0034, 0.0034, 0.0020, steps=12), np.array(hit), np.array(normal))
            parts.label(ring, 'stud')
            cords.append(ring)
    return [band, *sewn_to(band, cords, 0)]


def skirt(band: bpy.types.Object) -> tuple[bpy.types.Object, tailor.Bones]:
    """One sheet of cloth all around her, open from the hem to just below the waistband. Each side of the slit hangs on its own chain."""
    cone = skirt_cone(band, pattern.SKIRT_HEM, 0.40, 0.007)
    down = np.append([0.0, 0.022], np.append(np.linspace(0.05, 0.9, 18), [0.95, 1.0]))
    share = np.linspace(0, 1, 181)
    open_by = np.clip((down - pattern.SLIT_START) / (1 - pattern.SLIT_START), 0, 1)
    behind, before = (pattern.SLIT_TOP + (edge - pattern.SLIT_TOP) * open_by for edge in pattern.SLIT_HEM)
    turn = before[:, None] + (behind + 2 * np.pi - before)[:, None] * share
    ring = np.array([cone.at(row)[0] * [1, 1, 0] for row in turn]) * 0
    heights = np.linspace(0, 1, len(cone.z))
    for i, (row, depth) in enumerate(zip(turn, down)):
        whole = cone.at(row)
        ring[i] = np.stack([[np.interp(depth, heights, whole[:, j, axis]) for axis in range(3)] for j in range(len(row))])
    # Soft folds that leave both edges of the slit flat.
    flat = rig.smoothstep(0.0, 0.10, np.minimum(share, 1 - share))
    fold = (0.0190 * np.cos(2 * np.pi * 10 * share) + 0.0060 * np.cos(2 * np.pi * 17 * share + 1)) * flat
    # Gathered cloth rounds out over the hips before it falls.
    bell = 0.003 * np.sin(np.pi * down ** 0.8)
    # The upper edge tucks in below the waistband, or she could be seen through the gap from above.
    bell -= 0.013 * rig.smoothstep(0.055, 0.015, down)
    ring[..., :2] += (bell[:, None] + down[:, None] * fold)[..., None] * np.stack([np.cos(turn), np.sin(turn)], 2)
    cloth = parts.grid('skirt', 'skirt', ring, flip=True)
    depth = np.repeat(down, len(share))
    bones = tailor.swing(cloth, cone, turn.ravel(), depth)
    separate_slit(cloth, cone, turn.ravel(), depth, np.tile(share, len(down)))
    return cloth, bones


def separate_slit(cloth: bpy.types.Object, cone: tailor.Cone, turn: np.ndarray, down: np.ndarray, share: np.ndarray) -> None:
    """Between the two chains at the slit the cloth does not hand over from one to the other, or its edges would move as one."""
    chains = tailor.SKIRT_CHAINS
    at = turn % (2 * np.pi)
    gap = (at > chains[BEHIND_SLIT]) & (at < chains[BEFORE_SLIT])
    held = np.where(gap, np.where(share < 0.5, chains[BEFORE_SLIT], chains[BEHIND_SLIT]), turn)
    tailor.swing(cloth, cone, held, down)


def ribbon_bow(band: bpy.types.Object, cloth: bpy.types.Object) -> list[bpy.types.Object]:
    """A satin bow at the lower edge of the waistband, over the head of the slit. Its ends lie on the skirt and swing with it."""
    hit, normal, _, _ = parts.surface_tree(band).ray_cast(Vector((pattern.LACING_X, -0.5, pattern.WAIST_LOW + 0.020)), Vector((0, 1, 0)))
    face = np.array(normal) * [1, 1, 0.3]
    face /= np.linalg.norm(face)
    across = np.cross(tailor.UP, face)
    across /= np.linalg.norm(across)
    up = np.cross(face, across)
    root = np.array(hit) + face * 0.021
    loops = [knot('ribbon', root + face * 0.005, face, 0.0125, 0.0095), parts.tube('bowStem', 'ribbon', np.array([np.array(hit) - face * 0.002, root, root + face * 0.006]), 0.0095, 0.0085, up, 8)]
    for sign, fall in ((1, 0.10), (-1, 0.16)):
        loops.append(puffed('bowLoop', 'ribbon', root, sign * across - fall * up, up, 0.088, 0.031, 0.0130, bow_loop, 0.012))
    sewn_to(band, loops, 0)
    tree = parts.surface_tree(cloth)
    tails = []
    for way, length in ((0.52, 0.150), (-0.34, 0.118)):
        along = way * across - up
        along /= np.linalg.norm(along)
        path = []
        for share in np.linspace(0, 1, 15):
            point = root + along * length * share
            hit = tree.ray_cast(Vector(point + face * 0.1), Vector(-face))[0]
            path.append(point if hit is None or share == 0 else np.array(hit) + face * (0.0075 + 0.003 * np.sin(6 * share)))
        tail = parts.tube('bowTail', 'ribbon', parts.spline(path, 17), lambda share: 0.0085 + 0.0130 * share, 0.0021, face, 12, power=0.45)
        borrow_weights(tail, [cloth, band], 1)
        tails.append(tail)
    return [*loops, *tails]


def bow_loop(share: np.ndarray) -> np.ndarray:
    return (0.26 + 0.74 * np.sin(np.pi / 2 * np.clip(share / 0.72, 0, 1))) * np.sqrt(1 - np.clip((share - 0.78) / 0.22, 0, 0.97) ** 2)


def feather(root: np.ndarray, way: np.ndarray, out: np.ndarray, length: float, half: float, bend: float) -> bpy.types.Object:
    """A narrow feather that ends in a point and curls outward."""
    along, across = np.linspace(0, 1, 9), np.linspace(-1, 1, 5)
    side = np.cross(way, out)
    side /= np.linalg.norm(side)
    path = root + np.outer(along * length, way) + np.outer(along ** 2 * bend * length, out)
    wide = half * (0.35 + 0.65 * np.sin(np.pi * np.clip(along / 0.72, 0, 1))) * (1 - along ** 3.2) + 0.0003
    return parts.grid('feather', 'fur', np.array([path + np.outer(u * wide, side) - np.outer(0.30 * abs(u) * wide, out) for u in across]))


def feather_cuff() -> bpy.types.Object:
    """Three rows of feathers that fall from the end of the lower puff over the gauntlet."""
    body = bpy.data.objects['body']
    tree = parts.surface_tree(body)
    axis = LOWER / np.linalg.norm(LOWER)
    across = np.cross(axis, [0, 1.0, 0])
    across /= np.linalg.norm(across)
    rng = np.random.default_rng(21)
    pieces = []
    for share, count, length, half, splay, lift in ((0.540, 18, 0.070, 0.0090, 0.36, 0.0045), (0.515, 18, 0.062, 0.0094, 0.68, 0.0085), (0.495, 16, 0.048, 0.0086, 1.02, 0.0125)):
        ring = trims.around(tree, ELBOW + LOWER * share, across, np.cross(axis, across), count, 0.032, 0.07)
        middle = ring.mean(0)
        for point in ring:
            out = point - middle
            out /= np.linalg.norm(out)
            lean = splay + rng.uniform(-0.13, 0.13)
            skew = np.cross(axis, out) * rng.uniform(-0.22, 0.22)
            way = axis * np.cos(lean) + out * np.sin(lean) + skew
            way /= np.linalg.norm(way)
            pieces.append(feather(point + out * lift, way, np.cross(np.cross(way, out), way), length * rng.uniform(0.82, 1.16), half * rng.uniform(0.85, 1.1), rng.uniform(0.02, 0.20)))
    cuff = parts.join('featherCuff', pieces)
    return sewn_to(body, [cuff], 0)[0]


def gloves() -> list[bpy.types.Object]:
    body = bpy.data.objects['body']
    gauntlet = tailor.fitted('gauntlet', 'lining', (rig.FOREARM,), [], 0.0024, opening=lambda co: np.minimum(tailor.sleeve_end(co, 0.97), -tailor.sleeve_end(co, 0.42)), frames=0)
    glove = cut.cut_from_body('glove', (rig.FOREARM, *HAND), [(Vector(ELBOW + LOWER * 0.70), Vector(LOWER))])
    parts.shell_mesh(glove, 0.0036)
    refine(glove, pattern_edge, 0.016)
    tailor.trim(glove, pattern_edge)
    parts.label(glove, 'glove')
    borrow_weights(glove, [body], 1)
    return [gauntlet, glove]


def pattern_edge(co: np.ndarray) -> np.ndarray:
    return pattern.glove_opening(co)


def leg_middle(z: float) -> np.ndarray:
    """The middle of her left leg at that height."""
    thigh, knee, ankle = (np.array(rig.joints()[name][1]) for name in ('thighTwistL', 'shinL', 'footL'))
    low, high = (ankle, knee) if z < knee[2] else (knee, thigh)
    return low + (high - low) * (z - low[2]) / (high[2] - low[2])


def tall_leather() -> bpy.types.Object:
    """Thigh-high leather from inside the laced boot to above her knee, in folds at the ankle and below the knee."""
    body = bpy.data.objects['body']
    tree = parts.surface_tree(body)
    turn = np.linspace(0, 2 * np.pi, 48, endpoint=False)
    rows = []
    for z in np.linspace(0.150, pattern.LEATHER_TOP, 84):
        ring = trims.around(tree, leg_middle(z), np.array([1.0, 0, 0]), np.array([0, 1.0, 0]), len(turn), 0.05, 0.11)
        away = ring - ring.mean(0)
        away /= np.linalg.norm(away, axis=1, keepdims=True)
        ease = 0.0026 + 0.0030 * rig.smoothstep(0.196, 0.230, np.array(z))
        rows.append(ring + away * (ease + pattern.leather_folds(np.full(len(turn), z), turn))[:, None])
    leather = parts.grid('tallLeather', 'sheath', np.array(rows), wrap=True)
    borrow_weights(leather, [body], 3)
    return leather


def slim_skates() -> list[bpy.types.Object]:
    """The skates of the game with a narrower shaft. The boot keeps its foot, and the ankle stays as wide as her leg needs."""
    ankle = np.array(rig.joints()['footL'][1])
    boots = gear.skate()
    for obj in boots:
        if obj.name.split('.')[0] not in ('boot', 'tongue', 'facing', 'lace', 'eyelet'):
            continue
        co = rig.positions(obj.data)
        share = rig.smoothstep(0.070, 0.145, co[:, 2])
        co[:, 0] = ankle[0] + (co[:, 0] - ankle[0]) * (1 - 0.10 * share)
        co[:, 1] = ankle[1] + (co[:, 1] - ankle[1]) * (1 - 0.20 * share)
        rig.place(obj.data, co)
    return boots


def tall_boots() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """Sheer stockings with a solid band, and the tall leather with its knee pads."""
    body = bpy.data.objects['body']
    stocking = tailor.fitted('stocking', 'tights', (rig.THIGH,), [tailor.below(pattern.STOCKING_TOP), tailor.above(0.565)], 0.0020, frames=0)
    top = max(tailor.loops(stocking), key=lambda loop: loop[:, 2].mean())
    band = tailor.tape('stockingBand', 'sock', top - tailor.UP * 0.010, tailor.UP, 0.024, 0.0026)
    leather = tall_leather()
    rim = max(tailor.loops(leather), key=lambda loop: loop[:, 2].mean())
    edge = tailor.tape('leatherEdge', 'hose', rim, tailor.UP, 0.010, 0.0034, 64)
    return leather, [stocking, *sewn_to(body, [band]), leather, *sewn_to(leather, [edge]), *knee_pad(leather)]


def knee_pad(leather: bpy.types.Object) -> list[bpy.types.Object]:
    """A slim stuffed pad of leather on the kneecap, held by one strap that is buckled behind."""
    tree = parts.surface_tree(leather)
    rows = []
    for v in np.linspace(-1, 1, 21):
        z = KNEE_Z + 0.056 * v
        # Straight along the strap, and round at its foot.
        power = 3.8 if v > 0 else 2.3
        centre, reach = leg_middle(z), (1 - min(abs(v), 0.999) ** power) ** (1 / power)
        row = []
        for u in np.linspace(-1, 1, 25):
            angle = -np.pi / 2 + u * max(reach, 0.10) * (1.06 + 0.06 * v)
            way = np.array([np.cos(angle), np.sin(angle), 0])
            hit = tree.ray_cast(Vector(centre), Vector(way), 0.2)[0]
            rim = min(1.0, (abs(u * reach) ** power + abs(v) ** power) ** (1 / power))
            seam = 0.0026 * np.exp(-((rim - 0.84) / 0.035) ** 2)
            row.append(np.array(hit) + way * (0.0135 * (1 - rim ** 5) ** 0.5 - seam - 0.0006))
        rows.append(row)
    pad = parts.grid('kneePad', 'cap', np.array(rows))
    z = KNEE_Z + 0.036
    strap = tailor.wrap('kneeStrap', 'hose', leather, leg_middle(z), tailor.UP, [(-0.001, -0.0105), (0.0030, -0.0098), (0.0036, 0.0), (0.0030, 0.0098), (-0.001, 0.0105)], 56, 0.065, 0.11)
    angle = np.radians(72)
    way = np.array([np.cos(angle), np.sin(angle), 0.0])
    hit = np.array(parts.surface_tree(strap).ray_cast(Vector(leg_middle(z)), Vector(way), 0.2)[0])
    side = np.cross(tailor.UP, way)
    frame = [(u * 0.0135, v * 0.0135) for u, v in ((-1, -1), (0, -1), (1, -1), (1, 0), (1, 1), (0, 1), (-1, 1), (-1, 0), (-1, -1))]
    path = np.array([hit + way * 0.0030 + side * u + tailor.UP * v for u, v in frame])
    buckle = parts.tube('kneeBuckle', 'mask', path, 0.0019, 0.0016, way, 6)
    pin = parts.tube('bucklePin', 'mask', np.array([hit + way * 0.0034 + side * u for u in (-0.013, 0.0, 0.013)]), 0.0013, 0.0011, way, 6)
    for obj in (pad, strap, buckle, pin):
        blend(obj, {'thighTwistL': 0.55, 'shinL': 0.45})
    return [pad, strap, buckle, pin]


def build() -> Clothes:
    """Black Box: a puff-sleeved dress with a laced waist and one slit, worn with a bob and a blindfold and without a helmet."""
    without_jacket_and_shorts()
    top, details = bodice()
    sheets = lace()
    band, *lacing = waistband(top)
    cloth, bones = skirt(band)
    bow = ribbon_bow(band, cloth)
    _, legs = tall_boots()
    arms = sleeves(top)
    return Clothes([top, *details, *sheets, band, *lacing, cloth, *bow, *covered_briefs('trousers'), blindfold(), headband()],
                   [*arms, *gloves(), feather_cuff(), *legs], bones, boots=slim_skates(), swinging=[cloth, *sheets, *bow], sealed=(*HAND, rig.UPPER_ARM), braids=haircut(), helmet=False)
