"""Coiled Serpent: a gold snake lies twice around her hips and holds a front and a back panel of heavy satin, open at both sides."""
import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.medusa.cut import regalia
from outfits.shared.jewellery import bangles
from outfits.shared.suits import strap, top_edges
from outfits.shared.uniform import covered_briefs, skirt_cone

FRONT, BACK = -np.pi / 2, np.pi / 2
PANEL_HEM, PANEL_FLARE, PANEL_ROOM = 0.722, 0.27, 0.002
# Half the width of a panel in radians, by its length. Front and back nearly meet over the hips, and the slit opens below them.
WIDTHS = {FRONT: ((0, 0.10, 0.22, 0.34, 0.46, 0.60, 0.80, 1), np.radians((95, 92, 88, 81, 69, 58, 50, 46))),
          BACK: ((0, 0.10, 0.22, 0.34, 0.46, 0.60, 0.80, 1), np.radians((95, 93, 90, 86, 78, 69, 62, 58)))}
LINING = 0.0034
# The share of a panel that the snake's head holds down in front, so that the cloth does not fold up over it. Over her thighs it is free to
# lie on them right from the belt, like any skirt.
HELD = 0.44
# How far from its middle a panel takes part in the swing. The back one leaves the thighs alone and keeps its width in a split.
OWN = {FRONT: np.radians(50), BACK: np.radians(28)}

# The snake from its neck on, as angles around her and heights: once around low on her hips, once more above that, and down beside the left slit.
COILS = np.array([(-98, 0.976), (-118, 0.974), (-145, 0.972), (-180, 0.970), (-225, 0.971), (-270, 0.974), (-315, 0.976), (-350, 0.984), (-375, 1.000), (-400, 1.016),
                  (-450, 1.023), (-495, 1.021), (-540, 1.019), (-585, 1.021), (-630, 1.025), (-672, 1.022), (-698, 1.006), (-714, 0.978)])
TAIL = np.array([(-722, 0.944), (-726, 0.906), (-723, 0.868), (-715, 0.836)])
GIRTH, FLAT = 0.0222, 0.0160
HEAD, HEAD_TURN = 0.138, np.radians(-103)
# Half the height of the face on a knee pad.
FACE = 0.050


def scale_top() -> list[bpy.types.Object]:
    """Hammered-gold edges continue from the scales into crossed bands behind her shoulders."""
    top = tailor.fitted('top', 'suit', tailor.TORSO, [], 0.0036, opening=top_edges, frames=0)
    edges = [tailor.tape('edge', 'collar', loop, tailor.UP, 0.007, 0.0024, 96) for loop in tailor.loops(top)]
    tree = parts.surface_tree(bpy.data.objects['body'])
    straps = [strap(tree, [(0.067 * s, -0.126, 1.233), (0.078 * s, -0.090, 1.289), (0.079 * s, -0.010, 1.318),
                           (0.055 * s, 0.066, 1.297), (0, 0.086, 1.232), (-0.084 * s, 0.071, 1.125)], 0.0056)
              for s in (-1, 1)]
    return [top, *sewn_to(top, edges), *sewn_to(bpy.data.objects['body'], straps)]


def outward(turn: np.ndarray) -> np.ndarray:
    return np.stack([np.cos(turn), np.sin(turn), np.zeros_like(turn)], -1)


def on_cone(cone: tailor.Cone, turn: np.ndarray, down: np.ndarray) -> np.ndarray:
    """Points of a skirt for any angles and shares of its length, each of its own."""
    row, way = np.clip(down * (len(cone.z) - 1), 0, len(cone.z) - 1.001), turn / (2 * np.pi) * len(cone.ways) % len(cone.ways)
    r, w = row.astype(int), way.astype(int) % len(cone.ways)
    next_way, below, beside = (w + 1) % len(cone.ways), row - r, way % 1
    upper = cone.girth[r, w] * (1 - beside) + cone.girth[r, next_way] * beside
    lower = cone.girth[r + 1, w] * (1 - beside) + cone.girth[r + 1, next_way] * beside
    radius = upper + (lower - upper) * below
    return np.stack([tailor.SKIRT_AXIS[0] + radius * np.cos(turn), tailor.SKIRT_AXIS[1] + radius * np.sin(turn), cone.z[0] + (cone.z[-1] - cone.z[0]) * down], -1)


def hang(obj: bpy.types.Object, cone: tailor.Cone, turn: np.ndarray, down: np.ndarray) -> tailor.Bones:
    """Hangs cloth from the belt, and bends it in a curve where it leaves the snake's head instead of along a crease."""
    bones = tailor.swing(obj, cone, turn, down)
    names, table = [group.name for group in obj.vertex_groups], rig.weights(obj)
    held = rig.smoothstep(HELD, 0.0, down) * rig.smoothstep(np.radians(26), np.radians(6), np.abs(turn - FRONT))
    table *= 1 - held[:, None]
    hips = names.index('hips')
    table[:, hips] += held
    # The game lifts cloth off a raised thigh only where a chain holds it more than her hips do.
    chain = np.delete(table, hips, 1).max(1)
    loose = down > tailor.SKIRT_ROOT
    table[loose, hips] = np.minimum(table[loose, hips], 0.9 * chain[loose])
    rig.assign(obj, names, table)
    return bones


def own_chains(turn: np.ndarray, middle: float) -> np.ndarray:
    """Keeps a panel on the chains in its middle."""
    return middle + np.clip(turn - middle, -OWN[middle], OWN[middle])


def panel(cone: tailor.Cone, middle: float, lift: float) -> tuple[list[bpy.types.Object], tailor.Bones]:
    """Heavy satin with a lining, and a gold cord around the three open edges. `lift` lays one panel over the other where they meet."""
    across, share = np.linspace(-1, 1, 85), np.array([0, 0.05, 0.11, 0.18, 0.26, 0.35, 0.45, 0.55, 0.65, 0.75, 0.84, 0.92, 1.0])

    def place(u: np.ndarray, v: np.ndarray, inset: float) -> tuple[np.ndarray, np.ndarray]:
        half = np.interp(v, *WIDTHS[middle])
        turn = middle + u * half
        if middle == BACK:
            # Gathered under the snake, so the cloth hangs in uneven pipes: round where they stand out, narrow where they fall back.
            phase = 3 * np.pi * (u + 0.05 * np.sin(2.3 * np.pi * u + 0.6))
            fold = ((0.5 + 0.5 * np.cos(2 * phase)) ** 0.65 - 0.58) * 0.024 * (0.25 + 0.75 * rig.smoothstep(0.0, 0.55, v)) * (0.85 + 0.15 * np.cos(5 * u + 1))
        else:
            # Three soft folds fall from the snake's head, left of her middle, and open toward the hem.
            fold = 0.0
            for lean, strong in ((-0.62, 0.85), (-0.16, 1.0), (0.34, 0.9)):
                away = (u - (0.06 + (lean - 0.06) * v)) / (0.07 + 0.10 * v)
                fold = fold + strong * (np.exp(-away ** 2) - 0.45 * np.exp(-((np.abs(away) - 1.9) / 0.8) ** 2))
            fold = fold * 0.017 * rig.smoothstep(0.10, 0.50, v)
        # The corded edges hang straight.
        fold = fold * rig.smoothstep(1.0, 0.80, np.abs(u))
        return on_cone(cone, turn, v) + (lift + fold - inset)[..., None] * outward(turn), turn, fold

    sheets = []
    for name, coat, inset in (('satin', 'skirt', 0.0), ('satinLining', 'lining', LINING)):
        # Above the slits the cloth lies on her hips. A lining there would only push through it.
        u, v = np.meshgrid(across, share if not inset else share[share > 0.34])
        rows, turn, fold = place(u, v, np.full(u.shape, inset))
        sheet = parts.grid(name, coat, rows, flip=inset == 0)
        # The third number tells the painter how deep in a fold he is, 10 below zero to tell a panel from the waistband.
        corner = np.array([loop.vertex_index for loop in sheet.data.loops])
        sheet.data.attributes['coat'].data.foreach_set('vector', np.stack([u, v, fold * 50 - 10], -1).reshape(-1, 3)[corner].astype(np.float32).ravel())
        bones = hang(sheet, cone, own_chains(turn.ravel(), middle), v.ravel())
        sheets.append(sheet)
    side = np.linspace(0.03, 1, 26)
    edge = np.vstack([np.column_stack([np.full(26, -1.0), side]), np.column_stack([np.linspace(-1, 1, 104)[1:-1], np.ones(102)]), np.column_stack([np.full(26, 1.0), side[::-1]])])
    path, turn, _ = place(edge[:, 0], edge[:, 1], np.full(len(edge), LINING / 2))
    cord = parts.tube('satinCord', 'collar', path, 0.0036, 0.0036, outward(turn), 8)
    count = len(path)
    extra = len(cord.data.vertices) - 8 * count
    at, down = np.repeat(turn, 8), np.repeat(edge[:, 1], 8)
    hang(cord, cone, own_chains(np.append(at, [turn[0], turn[-1]][:extra]), middle), np.append(down, [down[0], down[-1]][:extra]))
    return [*sheets, cord], bones


def viper(length: float, name: str = 'viper') -> list[bpy.types.Object]:
    """A flat, wide snake head along +X that looks up at +Z, with heavy brows, a mouth line and two stones for eyes."""
    along = np.array([0, 0.10, 0.20, 0.30, 0.40, 0.50, 0.60, 0.70, 0.80, 0.89, 0.96, 1.0])
    wide = np.interp(along, [0, 0.12, 0.34, 0.52, 0.74, 0.90, 1.0], [0.165, 0.19, 0.320, 0.305, 0.215, 0.160, 0.06])
    high = np.interp(along, [0, 0.20, 0.45, 0.62, 0.80, 0.93, 1.0], [0.15, 0.17, 0.200, 0.185, 0.130, 0.095, 0.04])
    around = np.linspace(0, 2 * np.pi, 24, endpoint=False)
    c, s = np.cos(around), np.sin(around)
    rows = []
    for t, w, h in zip(along, wide, high):
        brow = 0.085 * np.exp(-((t - 0.48) / 0.13) ** 2) * np.exp(-((np.abs(np.abs(c) - 0.62)) / 0.20) ** 2) * (s > 0)
        ridge = 0.020 * np.exp(-((t - 0.25) / 0.22) ** 2) * np.exp(-(c / 0.22) ** 2) * (s > 0)
        lip = -0.030 * np.exp(-((s + 0.05) / 0.16) ** 2) * rig.smoothstep(0.30, 0.45, np.array(t))
        rows.append(np.stack([np.full(24, t), np.sign(c) * np.abs(c) ** 0.85 * (w + lip), np.sign(s) * np.abs(s) ** 0.9 * np.where(s > 0, h, 0.6 * h) + brow + ridge], 1) * length)
    head = parts.grid(name, 'brass', np.array(rows), wrap=True, close_ends=True)
    eyes = []
    for side in (-1, 1):
        normal = np.array([0.25, 0.72 * side, 0.65])
        eye = tailor.aim(tailor.boss(name + 'Eye', 0.080 * length, 0.056 * length, 0.055 * length, steps=16), np.array([0.60, 0.190 * side, 0.135]) * length, normal / np.linalg.norm(normal))
        parts.label(eye, 'mask')
        eyes.append(eye)
    return [head, *eyes]


def around_hip(pieces: list[bpy.types.Object], turn: float, radius: float, z: float, fall: float) -> list[bpy.types.Object]:
    """Bends a head that was made along +X around her hip, looking toward her left, and lets it sink by `fall` metres per metre."""
    for obj in pieces:
        x, y, up = rig.positions(obj.data).T
        angle = turn + x / (radius + 0.020)
        rig.place(obj.data, np.stack([tailor.SKIRT_AXIS[0] + (radius + up) * np.cos(angle), tailor.SKIRT_AXIS[1] + (radius + up) * np.sin(angle), z + y - fall * x], 1))
        parts.rigid(obj, 'hips')
    return pieces


def girth_around(cone: tailor.Cone, under: bpy.types.Object, turn: np.ndarray, z: np.ndarray) -> np.ndarray:
    """Metres from the axis of the skirt to what the snake lies on: the panels, and her waist above them."""
    source = np.vstack([rig.positions(obj.data) for obj in (bpy.data.objects['body'], under)])
    source = source[np.abs(source[:, 0]) < 0.2]
    out = np.empty(len(turn))
    for i, (way, height) in enumerate(zip(turn, z)):
        ring = source[np.abs(source[:, 2] - height) < 0.012][:, :2] - tailor.SKIRT_AXIS
        ways = np.linspace(-1.2, 1.2, 25)
        reach = (ring @ np.stack([np.cos(way + ways), np.sin(way + ways)])).max(0)
        # The game gives a skirt room around the waist and takes the snake along, so that coil starts closer.
        out[i] = (reach / np.cos(ways)).min() - 0.004 - 0.009 * rig.smoothstep(0.995, 1.012, np.array(height))
    cloth = on_cone(cone, turn, np.clip((cone.z[0] - z) / (cone.z[0] - cone.z[-1]), 0, 1))[:, :2] - tailor.SKIRT_AXIS
    return np.where(z < cone.z[0], np.maximum(out, np.linalg.norm(cloth, axis=1) - 0.006), out)


def serpent(cone: tailor.Cone, under: bpy.types.Object) -> list[bpy.types.Object]:
    """Solid gold: the coils sit on her hips without bending. Only the end of the tail swings, with the cloth that it lies on."""
    line = parts.spline(np.column_stack([np.radians(np.vstack([COILS, TAIL])[:, 0]), np.vstack([COILS, TAIL])[:, 1]]) * [0.14, 1], 210) / [0.14, 1]
    turn, z = line.T
    share = np.linspace(0, 1, len(line))
    size = np.interp(share, [0, 0.03, 0.10, 0.55, 0.80, 0.93, 1.0], [0.86, 0.84, 1.0, 1.0, 0.78, 0.55, 0.14])
    radius = girth_around(cone, under, turn, z)
    for _ in range(12):
        radius[1:-1] = np.maximum(radius[1:-1], radius[1:-1] * 0.5 + 0.25 * (radius[2:] + radius[:-2]))
    # The tail goes under the lower coil before it hangs down.
    path = np.column_stack([tailor.SKIRT_AXIS + (radius + FLAT * size)[:, None] * outward(turn)[:, :2], z])
    body = parts.tube('serpentCoil', 'clasp', path, lambda t: GIRTH * np.interp(t, share, size), lambda t: FLAT * np.interp(t, share, size), outward(turn), 12)
    co = rig.positions(body.data)
    index = np.append(np.repeat(np.arange(len(path)), 12), [0, len(path) - 1])[:len(co)]
    down = np.clip((cone.z[0] - z[index]) / (cone.z[0] - cone.z[-1]), 0, 1)
    hang(body, cone, turn[index], np.where(share[index] > 0.86, down, 0))
    hem = (radius[:12].mean() + 0.003, COILS[0, 1] + 0.004)
    return [body, *around_hip(viper(HEAD), HEAD_TURN, *hem, 0.10)]


def waistband(cone: tailor.Cone, under: bpy.types.Object) -> bpy.types.Object:
    """Satin behind the coils, so that no gap between them shows what is underneath. It ends behind the upper one, or her belly would
    come out over it when she bends."""
    turn, heights = np.linspace(0, 2 * np.pi, 72, endpoint=False), np.array([0.962, 0.985, 1.003, 1.014, 1.020, 1.018])
    rows = []
    for z, out in zip(heights, (0.008, 0.007, 0.009, 0.009, 0.006, 0.000)):
        radius = girth_around(cone, under, turn, np.full(len(turn), z)) + out
        rows.append(np.column_stack([tailor.SKIRT_AXIS + radius[:, None] * outward(turn)[:, :2], np.full(len(turn), z)]))
    return parts.rigid(parts.grid('satinWaist', 'skirt', np.array(rows), wrap=True), 'hips')


def face_height(u: np.ndarray, v: np.ndarray, rim: np.ndarray) -> np.ndarray:
    """A snake's face from the front with its mouth open: heavy brows, a blunt snout, and a hollow between the jaws. All in half heights of the face."""
    a = np.abs(u)
    dome = 0.46 * np.maximum(1 - rim ** 3, 0) ** 0.6
    snout = 0.34 * np.exp(-(u / 0.30) ** 2 - ((v - 0.04) / 0.26) ** 2)
    along = np.clip(((a - 0.10) * 0.68 + (v - 0.20) * 0.42) / (0.68 ** 2 + 0.42 ** 2), 0, 1)
    brow = 0.24 * np.exp(-(np.hypot(a - 0.10 - 0.68 * along, v - 0.20 - 0.42 * along) / 0.11) ** 2)
    mouth = rig.smoothstep(0.02, 0.12, np.minimum(0.44 - a + 0.25 * (v + 0.5), np.minimum(-0.24 - v, v + 0.80)))
    return (dome + snout + brow) * (1 - mouth) + 0.10 * mouth


def knee_face(cap: bpy.types.Object) -> list[bpy.types.Object]:
    """The face lies on the pad and follows its curve. Fangs and jaw stay inside its outline."""
    co = rig.positions(cap.data)
    middle = np.array([(co[:, 0].max() + co[:, 0].min()) / 2, -0.5, (co[:, 2].max() + co[:, 2].min()) / 2])
    tree = parts.surface_tree(cap)

    def on_pad(u: np.ndarray, v: np.ndarray, height: np.ndarray) -> np.ndarray:
        out = []
        for a, b, h in zip(u, v, height):
            start = middle + [a * FACE, 0, b * FACE]
            hit, normal, _, _ = tree.ray_cast(Vector(start), Vector((0, 1, 0)))
            ahead = np.array([0.35 * normal.x, -1, 0.35 * normal.z])
            out.append(np.array(hit) + ahead * (h * FACE))
        return np.array(out)

    line = parts.spline([(0, 0.84), (0.36, 0.97), (0.74, 0.86), (0.93, 0.50), (0.84, 0.08), (0.62, -0.34), (0.52, -0.68), (0.30, -0.93), (0, -1.0)], 21)
    line = np.vstack([line, line[-2:0:-1] * [-1, 1]])
    rings = np.array([1.0, 1.0, 0.96, 0.88, 0.78, 0.68, 0.58, 0.48, 0.38, 0.28, 0.18, 0.08])
    u, v = rings[:, None] * line[None, :, 0], rings[:, None] * (line[None, :, 1] + 0.02) - 0.02
    height = face_height(u, v, np.repeat(rings[:, None], len(line), 1)) + 0.05
    height[0] = -0.06
    face = parts.grid('kneeFace', 'brass', on_pad(u.ravel(), v.ravel(), height.ravel()).reshape(*u.shape, 3), wrap=True, close_ends=True)
    # Where the painter finds the mouth and the brows. The third number tells this face from other gold.
    spots = np.stack([u, v, np.full(u.shape, -1.0)], -1).reshape(-1, 3)
    spots = np.vstack([spots, [[0, 0, -1.0]] * (len(face.data.vertices) - len(spots))])
    corner = np.array([loop.vertex_index for loop in face.data.loops])
    face.data.attributes['coat'].data.foreach_set('vector', spots[corner].astype(np.float32).ravel())
    pieces = [face]
    for side in (-1, 1):
        fang = np.array([(0.25, -0.20, 0.46), (0.25, -0.32, 0.48), (0.235, -0.45, 0.44), (0.21, -0.60, 0.36)]) * [side, 1, 1]
        pieces.append(parts.tube('kneeFang', 'teeth', on_pad(*fang.T), lambda t: FACE * (0.078 * (1 - t) + 0.008), lambda t: FACE * (0.070 * (1 - t) + 0.008), np.array([0, -1.0, 0]), 8))
        where = on_pad(np.array([0.44 * side]), np.array([0.25]), np.array([0.42]))[0]
        eye = tailor.boss('kneeEye', FACE * 0.17, FACE * 0.105, FACE * 0.13, steps=14)
        x, y, z = rig.positions(eye.data).T
        rig.place(eye.data, np.stack([x, y + 0.45 * side * x, z], 1))
        normal = np.array([0.35 * side, -1.0, 0.05])
        # `aim` turns +Y of the stone down on a surface that faces the front.
        rig.place(eye.data, rig.positions(eye.data) * [1, -1, 1])
        eye.data.flip_normals()
        eye = tailor.aim(eye, where, normal / np.linalg.norm(normal))
        parts.label(eye, 'mask')
        pieces.append(eye)
    return sewn_to(cap, pieces, 0)


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    top = scale_top()
    briefs = covered_briefs('trousers')
    cone = skirt_cone(briefs[0], PANEL_HEM, PANEL_FLARE, PANEL_ROOM)
    behind, bones = panel(cone, BACK, 0.0)
    before, _ = panel(cone, FRONT, 0.0050)
    panels = [*behind, *before]
    pads = legwear(body, socks=False)
    return Clothes([*top, *briefs, *panels, *serpent(cone, briefs[0]), waistband(cone, briefs[0]), *regalia()],
                   [*bangles(), *handwear(guards=False), *pads, *knee_face(next(obj for obj in pads if obj.name == 'capL'))], bones, swinging=panels)
