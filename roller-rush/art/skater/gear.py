"""Hard gear: vented skate helmet and a quad skate with real trucks, lacing and toe stop."""
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Euler, Matrix, Vector

sys.path.insert(0, str(Path(__file__).parent))
import parts
import rig

SOLE_DROP = 0.105
WHEEL_RADIUS = 0.031
TRUCKS = (-0.116, 0.028)
HELMET = np.array([0, -0.026, 1.538])
SHELL = np.array([0.121, 0.139, 0.128])


def rim_height(azimuth: np.ndarray) -> np.ndarray:
    """Lower edge of the helmet: above the brows, dipping over the ears, lowest at the nape."""
    front = np.cos(azimuth + np.pi / 2)
    side = np.abs(np.sin(azimuth + np.pi / 2))
    return 0.012 + 0.012 * front - 0.052 * side ** 2 - 0.036 * np.clip(-front, 0, 1) ** 1.5


def helmet_point(azimuth: np.ndarray, t: np.ndarray, inset: float = 0.0) -> np.ndarray:
    """t runs from the crown (0) to the rim (1)."""
    a, t = np.broadcast_arrays(np.asarray(azimuth, dtype=float), np.asarray(t, dtype=float))
    rim = rim_height(a)
    drop = np.where(rim < 0, 1 - rim / SHELL[2], np.sqrt(np.clip(1 - (rim / SHELL[2]) ** 2, 0, 1)))
    # Quarter ellipse over the crown, then near-vertical sides down to the rim.
    turn = np.pi / 2 * np.clip(t * 1.24, 0, 1)
    round_part = np.sin(turn) ** 0.94
    z = np.where(t * 1.24 < 1, np.cos(turn) * SHELL[2] * (1 - np.maximum(rim, 0) / SHELL[2]) + np.maximum(rim, 0), 0)
    low = np.clip((t * 1.24 - 1) / 0.24, 0, 1)
    z = np.where(t * 1.24 < 1, z, np.minimum(rim, 0) * low + np.maximum(rim, 0))
    tuck = 1 - 0.045 * low ** 2
    size = SHELL - inset
    x = np.cos(a) * size[0] * round_part * tuck
    y = np.sin(a) * size[1] * round_part * tuck
    back = 0.006 * np.clip(np.sin(a), 0, 1) * np.sin(np.pi * np.clip(t, 0, 1))
    return HELMET + np.stack([x, y + back, z * (1 - inset / SHELL[2])], axis=-1) + (drop * 0)[..., None]


def helmet() -> list[bpy.types.Object]:
    columns = np.linspace(0, 2 * np.pi, 72, endpoint=False) + np.pi / 2
    levels = np.linspace(0.02, 1, 34)
    outer = np.array([helmet_point(columns, t) for t in levels])
    lip = [helmet_point(columns, 1.0, 0.003) - [0, 0, 0.0035], helmet_point(columns, 1.0, 0.009) - [0, 0, 0.0045], helmet_point(columns, 1.0, 0.0145) - [0, 0, 0.002]]
    inner = np.array([helmet_point(columns, t, 0.017) for t in levels[::-1]])
    shell = parts.grid('shell', 'shell', np.concatenate([outer, np.array(lip), inner]), wrap=True, close_ends=True, flip=True)

    # Vents are cut through, so hair and liner show behind them.
    cutters = []
    slots = [(-90, 0.42, 0.017, 0.030, 0), (-52, 0.46, 0.0135, 0.029, 14), (-128, 0.46, 0.0135, 0.029, -14),
             (-8, 0.5, 0.0125, 0.027, 8), (188, 0.5, 0.0125, 0.027, -8), (38, 0.48, 0.0125, 0.03, -10), (142, 0.48, 0.0125, 0.03, 10),
             (90, 0.44, 0.015, 0.032, 0), (90, 0.76, 0.012, 0.024, 0), (58, 0.77, 0.0105, 0.022, 10), (122, 0.77, 0.0105, 0.022, -10)]
    for azimuth, t, wide, tall, skew in slots:
        a = np.radians(azimuth)
        point = helmet_point(a, t)
        ahead = helmet_point(a, t + 0.03) - helmet_point(a, t - 0.03)
        side = helmet_point(a + 0.05, t) - helmet_point(a - 0.05, t)
        ahead, side = ahead / np.linalg.norm(ahead), side / np.linalg.norm(side)
        out = np.cross(ahead, side)
        out *= np.sign(out @ (point - HELMET))
        turn = np.radians(skew)
        u, v = side * np.cos(turn) + ahead * np.sin(turn), ahead * np.cos(turn) - side * np.sin(turn)
        angles = np.linspace(0, 2 * np.pi, 20, endpoint=False)
        rows = []
        for depth, grow in ((-0.035, 0.86), (-0.004, 0.94), (0.002, 1.08), (0.03, 1.5)):
            # A stadium that opens outward leaves a chamfer at the shell surface.
            c, s = np.cos(angles), np.sin(angles)
            rows.append(point + out * depth + np.outer(np.sign(c) * np.abs(c) ** 0.8 * wide * grow, u) + np.outer(np.sign(s) * np.abs(s) ** 0.8 * tall * grow, v))
        cutters.append(parts.grid('cut', 'shell_trim', np.array(rows), wrap=True, close_ends=True))
    cutter = parts.join('cutter', cutters)
    cutter.data.update()
    bpy.context.view_layer.objects.active = cutter
    for obj in (shell, cutter):
        bpy.ops.object.select_all(action='DESELECT')
        obj.select_set(True)
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.mode_set(mode='EDIT')
        bpy.ops.mesh.select_all(action='SELECT')
        bpy.ops.mesh.remove_doubles(threshold=0.0002)
        bpy.ops.mesh.normals_make_consistent(inside=False)
        bpy.ops.object.mode_set(mode='OBJECT')
    modifier = shell.modifiers.new('vents', 'BOOLEAN')
    modifier.object, modifier.operation, modifier.solver = cutter, 'DIFFERENCE', 'EXACT'
    bpy.context.view_layer.objects.active = shell
    bpy.ops.object.modifier_apply(modifier='vents')
    bpy.data.objects.remove(cutter)
    out = [shell]

    ring = helmet_point(columns, 1.0, 0.003) - [0, 0, 0.0025]
    trim = parts.band('rimTrim', 'shell_trim', ring, np.array([0, 0, -1.0]), [(-0.012, -0.001), (-0.004, 0.0035), (0.002, 0.003), (0.0048, -0.0005), (0.0045, -0.006), (0.001, -0.0085)])
    out.append(trim)
    liner = np.array([helmet_point(columns, t, 0.019) for t in np.linspace(0.02, 0.98, 14)])
    out.append(parts.grid('liner', 'liner', liner, wrap=True, close_ends=True))

    # Webbing: a V from each side meeting below the ear, then under the chin.
    head = parts.surface_tree(bpy.data.objects['body'])
    chin = np.array([0, -0.098, 1.372])
    for sign in (1, -1):
        joint = np.array([sign * 0.084, -0.052, 1.432])
        for start in (np.radians(-90 + sign * 58), np.radians(-90 + sign * 104)):
            anchor = helmet_point(start, 0.97, 0.016)
            path = parts.clear(parts.spline([anchor, (anchor * 0.45 + joint * 0.55) + [sign * 0.004, 0, 0], joint], 9), head, 0.004)
            face = np.stack([np.full(9, sign * 1.0), np.full(9, -0.15), np.zeros(9)], axis=1)
            out.append(parts.tube('strap', 'strap', path, 0.0075, 0.0013, face, 8, power=0.5))
        jaw = parts.clear(parts.spline([joint, [sign * 0.066, -0.078, 1.392], [sign * 0.036, -0.094, 1.372], chin - [0, 0, 0.004]], 12), head, 0.004)
        face = jaw - np.array([0, -0.05, 1.45])
        out.append(parts.tube('chinStrap', 'strap', jaw, 0.0075, 0.0013, face, 8, power=0.5))
        out.append(parts.tube('strapClip', 'buckle', np.array([joint + [sign * 0.003, 0.004, 0.009], joint + [sign * 0.0035, 0, 0], joint + [sign * 0.002, -0.004, -0.009]]),
                              0.0105, 0.003, np.array([sign, -0.15, 0]), 12, power=0.5))
    for obj in out:
        parts.rigid(obj, 'head')
    return out


def revolve(name: str, coat: str, profile: list[tuple[float, float]], centre: tuple, axis: str, steps: int = 28, tilt: float = 0.0) -> bpy.types.Object:
    """Lathe around X or Z through `centre`; profile is (radius, along)."""
    a = np.linspace(0, 2 * np.pi, steps, endpoint=False)
    rows = []
    for r, h in profile:
        ring = np.stack([np.full(steps, h), r * np.cos(a), r * np.sin(a)], 1) if axis == 'X' else np.stack([r * np.cos(a), r * np.sin(a), np.full(steps, h)], 1)
        rows.append(ring)
    rows = np.array(rows)
    if tilt:
        turn = np.array(Euler((tilt, 0, 0)).to_matrix())
        rows = rows @ turn.T
    rising = profile[-1][1] > profile[0][1]
    return parts.grid(name, coat, rows + np.array(centre), wrap=True, close_ends=True, flip=not rising)


# Boot outline per level: height, toe reach, heel reach, half width at the ball and at the ankle.
BOOT = [
    (0.000, -0.171, 0.054, 0.0445, 0.0335), (0.004, -0.1765, 0.0575, 0.0475, 0.036), (0.012, -0.1785, 0.0595, 0.0488, 0.0372),
    (0.022, -0.1785, 0.0605, 0.0486, 0.0378), (0.032, -0.176, 0.0605, 0.0472, 0.0378), (0.041, -0.1705, 0.060, 0.0445, 0.0374),
    (0.049, -0.161, 0.059, 0.0408, 0.0368), (0.0555, -0.1475, 0.058, 0.0372, 0.0362), (0.0615, -0.132, 0.057, 0.0348, 0.0357),
    (0.069, -0.1165, 0.0545, 0.0332, 0.0338), (0.078, -0.1025, 0.0520, 0.0322, 0.0326), (0.089, -0.0890, 0.0490, 0.0316, 0.0318),
    (0.101, -0.0770, 0.0468, 0.0312, 0.0314), (0.114, -0.0680, 0.0460, 0.0313, 0.0315), (0.128, -0.0620, 0.0472, 0.0320, 0.0322),
    (0.143, -0.0588, 0.0500, 0.0332, 0.0335), (0.158, -0.0578, 0.0538, 0.0349, 0.0353), (0.173, -0.0580, 0.0575, 0.0368, 0.0373),
    (0.187, -0.0590, 0.0606, 0.0386, 0.0391), (0.198, -0.0602, 0.0624, 0.0398, 0.0403),
]


def rise(y: np.ndarray, z: float) -> np.ndarray:
    """The heel sits higher than the ball of the foot, fading out up the shaft."""
    return 0.02 * rig.smoothstep(-0.055, 0.02, y) * (1 - rig.smoothstep(0.03, 0.15, np.array(z)))


def outline(level: tuple, grow: float = 0.0, count: int = 44) -> np.ndarray:
    z, toe, heel, ball, ankle = level
    a = np.linspace(0, 2 * np.pi, count, endpoint=False)
    middle, half = (toe + heel) / 2, (heel - toe) / 2 + grow
    y = middle + half * np.sin(a)
    along = np.clip((heel - y) / (heel - toe), 0, 1)
    width = ankle + (ball - ankle) * rig.smoothstep(0.2, 0.68, along)
    waist = 1 - 0.13 * np.exp(-((along - 0.4) / 0.14) ** 2) * (np.cos(a) < 0) * (1 - rig.smoothstep(0.03, 0.1, np.array(z)))
    x = (width + grow) * waist * np.sign(np.cos(a)) * np.abs(np.cos(a)) ** 0.82
    x += 0.007 * rig.smoothstep(0.45, 1, along) * -1 * (1 - rig.smoothstep(0.05, 0.12, np.array(z)))
    return np.stack([x, y, z + rise(y, z)], axis=1)


def front_line(t: np.ndarray) -> np.ndarray:
    """Centre of the instep from the vamp (0) to the top of the boot (1)."""
    table = np.array([(toe, z) for z, toe, *_ in BOOT[8:]])
    s = np.linspace(0, 1, len(table))
    y, z = np.interp(t, s, table[:, 0]), np.interp(t, s, table[:, 1])
    return np.stack([np.zeros_like(y), y, z + rise(y, 0.09) * 0.4], axis=-1)


def boot() -> list[bpy.types.Object]:
    rows = [outline(level) for level in BOOT]
    top = rows[-1]
    # Scooped topline: higher at the shin and calf than at the sides.
    for i, row in enumerate(rows[-5:]):
        row[:, 2] += (i / 4) ** 1.5 * (0.012 * (row[:, 1] / 0.064) ** 2 - 0.004)
    middle = top.mean(0) * [1, 1, 0]
    for inset, lift in ((0.0006, 0.0035), (0.003, 0.0055), (0.0065, 0.0045), (0.0085, 0.0), (0.0095, -0.02)):
        inward = middle - top * [1, 1, 0]
        rows.append(top + inward / np.linalg.norm(inward, axis=1, keepdims=True) * inset + [0, 0, lift])
    out = [parts.grid('boot', 'leather', np.array(rows), wrap=True)]

    base = outline(BOOT[0], 0.0025)
    sole = [base * [0.9, 0.95, 1] + [0, 0, 0.003], base + [0, 0, 0.003], outline(BOOT[0], 0.0048) + [0, 0, 0.001], outline(BOOT[0], 0.0052) - [0, 0, 0.004],
            outline(BOOT[0], 0.0044) - [0, 0, 0.0085], base * [0.96, 0.98, 1] - [0, 0, 0.0098]]
    out.append(parts.grid('sole', 'sole', np.array(sole), wrap=True, close_ends=True, flip=True))

    a = np.linspace(0, 2 * np.pi, 32, endpoint=False)
    stack = []
    for z, half, depth, back in ((0.012, 0.0365, 0.034, 0.058), (0.002, 0.036, 0.0335, 0.0575), (-0.012, 0.035, 0.032, 0.0555), (-0.0265, 0.0345, 0.0315, 0.054)):
        c, s = np.cos(a), np.sin(a)
        y = back - depth + depth * np.where(s > 0, s, np.sign(s) * np.abs(s) ** 0.35 * 0.92)
        stack.append(np.stack([half * np.sign(c) * np.abs(c) ** np.where(s > 0, 0.9, 0.4), y, np.full(32, z)], axis=1))
    out.append(parts.grid('heel', 'heel', np.array(stack), wrap=True, close_ends=True, flip=True))
    return out


def lacing() -> list[bpy.types.Object]:
    out = []
    surface = parts.surface_tree(*[o for o in bpy.data.objects if o.name == 'boot'])

    def drape(x: float, t: float, lift: float) -> np.ndarray:
        """Point on the instep, `x` metres off centre."""
        c = front_line(np.array(t))
        around = c + np.array([0, 0.045, -0.012 + 0.012 * t])
        direction = Vector(np.array([x, c[1] - around[1], c[2] - around[2]]))
        hit, normal, _, _ = surface.find_nearest(Vector(c + np.array([x, 0.35 * abs(x), 0.0])))
        if normal.dot(direction) < 0:
            normal = -normal
        return np.array(hit + normal * lift)

    levels = np.linspace(0, 1.0, 22)
    tongue = [[drape(x, t, 0.002 + 0.0012 * np.cos(x * 90)) for x in np.linspace(-0.017, 0.017, 7)] for t in levels]
    last = np.array(tongue[-1])
    lean = np.array([0, -0.0035, 0.0085])
    tongue += [last + lean, last + lean * 2.1, last + lean * 3 + [0, 0.002, 0], last + lean * 3.1 + [0, 0.007, 0], last + lean * 1.6 + [0, 0.0095, 0]]
    out.append(parts.grid('tongue', 'tongue', np.array(tongue), flip=True))
    for sign in (1, -1):
        rows = []
        for t in np.linspace(0.0, 0.985, 20):
            open_by = 0.0072 + 0.0035 * t
            rows.append([drape(sign * (open_by + d), t, lift) for d, lift in ((-0.0008, 0.0008), (-0.0004, 0.0042), (0.004, 0.0046), (0.011, 0.0042), (0.0145, 0.0026), (0.0155, 0.0002))])
        out.append(parts.grid('facing', 'leather', np.array(rows), flip=sign > 0))
    holes = np.linspace(0.05, 0.94, 8)
    for i, t in enumerate(holes):
        spread = 0.0125 + 0.0035 * t
        for sign in (1, -1):
            p, q = drape(sign * spread, t, 0.0045), drape(sign * spread, t, 0.02)
            out.append(eyelet(p, q - p))
        rows = []
        for w in np.linspace(-1, 1, 9):
            rows.append(drape(w * spread, t + 0.012 * (1 - w * w), 0.0055 + 0.0035 * (1 - w * w)))
        out.append(parts.tube('lace', 'lace', np.array(rows), 0.0034, 0.0013, np.array([0, -0.75, 0.66]), 8))
        if i + 1 < len(holes):
            for sign in (1, -1):
                path = [drape(sign * spread * (1 - 2 * s), t + (holes[i + 1] - t) * s, 0.007 + 0.0045 * np.sin(np.pi * s) + (0.0016 if sign > 0 else 0)) for s in np.linspace(0, 1, 9)]
                out.append(parts.tube('lace', 'lace', np.array(path), 0.0034, 0.0013, np.array([0, -0.75, 0.66]), 8))
    knot = drape(0, 0.95, 0.011)
    out.append(parts.tube('lace', 'lace', knot + np.array([[-0.0055, 0, 0.001], [0, -0.0025, 0], [0.0055, 0, -0.001]]), lambda t: 0.0048, 0.0034, np.array([0, -1.0, 0.3]), 10))
    for sign in (1, -1):
        loop = knot + np.array([[0, -0.001, 0], [sign * 0.015, -0.009, 0.006], [sign * 0.031, -0.006, 0.0], [sign * 0.034, -0.003, -0.012], [sign * 0.02, -0.008, -0.011], [0, -0.003, -0.001]])
        out.append(parts.tube('lace', 'lace', parts.spline(list(loop), 18), 0.0034, 0.0012, np.array([0, -1.0, 0.2]), 8))
        tail = knot + np.array([[0, -0.003, -0.001], [sign * 0.008, -0.012, -0.012], [sign * 0.017, -0.014, -0.032], [sign * 0.021, -0.012, -0.05]])
        out.append(parts.tube('lace', 'lace', parts.spline(list(tail), 12), lambda t: 0.0034 - 0.0012 * (t > 0.93), 0.0012, np.array([0, -1.0, 0.1]), 8))
    return out


def eyelet(point: np.ndarray, out: np.ndarray) -> bpy.types.Object:
    turn = np.array(Vector((0, 0, 1)).rotation_difference(Vector(out)).to_matrix())
    ring = revolve('eyelet', 'metal', [(0.0036, -0.001), (0.0038, 0.0004), (0.003, 0.0011), (0.0018, 0.0008), (0.0014, -0.001)][::-1], (0, 0, 0), 'Z', 12)
    rig.place(ring.data, rig.positions(ring.data) @ turn.T + point)
    ring.data.flip_normals()
    return ring


def chassis() -> tuple[list[bpy.types.Object], dict[str, list[bpy.types.Object]]]:
    """Plate, trucks and toe stop, plus the wheels grouped by the axle they spin on."""
    out = []
    axle_z = WHEEL_RADIUS - SOLE_DROP
    rows = []
    for y, half, top, thick in ((-0.168, 0.012, -0.0105, 0.012), (-0.162, 0.019, -0.0105, 0.014), (-0.145, 0.0245, -0.0105, 0.0145), (-0.116, 0.026, -0.0105, 0.0155),
                                (-0.088, 0.022, -0.0112, 0.0125), (-0.062, 0.016, -0.0145, 0.0105), (-0.034, 0.0155, -0.0215, 0.0105), (-0.012, 0.02, -0.0262, 0.0125),
                                (0.028, 0.0255, -0.0265, 0.0155), (0.047, 0.024, -0.0265, 0.013), (0.054, 0.016, -0.0265, 0.011)):
        bottom = top - thick
        rows.append([(-half, y, top - 0.002), (-half + 0.003, y, top), (0, y, top), (half - 0.003, y, top), (half, y, top - 0.002), (half * 0.96, y, top - 0.006),
                     (half * 0.6, y, bottom + 0.002), (half * 0.42, y, bottom), (-half * 0.42, y, bottom), (-half * 0.6, y, bottom + 0.002), (-half * 0.96, y, top - 0.006)])
    out.append(parts.grid('plate', 'metal', np.array(rows), wrap=True, close_ends=True, flip=True))
    wheels = {}
    for y, lean, name in zip(TRUCKS, (1, -1), ('wheelF', 'wheelB')):
        mount = -0.026 if lean > 0 else -0.041
        # Kingpin stack: cup, two urethane cushions, hanger yoke.
        tilt = lean * 0.42
        for radius, low, high, coat in ((0.0132, -0.006, -0.001, 'metal'), (0.0118, -0.0135, -0.006, 'rubber'), (0.0135, -0.0165, -0.0135, 'metal'), (0.0105, -0.0235, -0.0165, 'rubber'), (0.0062, -0.029, -0.0235, 'metal')):
            out.append(revolve('cushion', coat, [(radius * 0.86, high), (radius, high - 0.0012), (radius, low + 0.0012), (radius * 0.86, low)], (0, y - lean * 0.008, mount), 'Z', 18, tilt))
        yoke = np.array([(-0.021, y, axle_z), (-0.013, y - lean * 0.002, axle_z + 0.006), (0, y - lean * 0.006, axle_z + 0.0125), (0.013, y - lean * 0.002, axle_z + 0.006), (0.021, y, axle_z)])
        out.append(parts.tube('hanger', 'metal', parts.spline(list(yoke), 13), lambda t: 0.0078 + 0.004 * np.sin(np.pi * t), lambda t: 0.0072 + 0.003 * np.sin(np.pi * t), np.array([0, 0, 1.0]), 12))
        pivot = np.array([(0, y - lean * 0.005, axle_z + 0.01), (0, y + lean * 0.013, axle_z + 0.018), (0, y + lean * 0.026, mount + 0.003)])
        out.append(parts.tube('pivot', 'metal', parts.spline(list(pivot), 8), lambda t: 0.0085 - 0.0035 * t, lambda t: 0.0085 - 0.0035 * t, np.array([1.0, 0, 0]), 10))
        out.append(revolve('axle', 'metal', [(0.0036, -0.061), (0.004, -0.06), (0.004, 0.06), (0.0036, 0.061)], (0, y, axle_z), 'X', 12))
        spinning = []
        for sign in (1, -1):
            x0, x1 = 0.0245, 0.0555
            r = WHEEL_RADIUS
            tread = [(0.0158, x0 + 0.004), (0.0225, x0 + 0.0008), (0.0272, x0), (r - 0.0009, x0 + 0.0034), (r, x0 + 0.007), (r, x1 - 0.008), (r - 0.0009, x1 - 0.0042), (0.0275, x1 - 0.0008), (0.0235, x1), (0.0202, x1 - 0.0012), (0.0188, x1 - 0.0058)]
            hub = [(0.0192, x1 - 0.0062), (0.0165, x1 - 0.0055), (0.0148, x1 - 0.0035), (0.0118, x1 - 0.0033), (0.0112, x1 - 0.0062), (0.0085, x1 - 0.0062), (0.0082, x1 - 0.002), (0.0062, x1 - 0.0012), (0.006, x1 + 0.0032), (0.0038, x1 + 0.0036)]
            for profile, coat in ((tread, 'wheel'), (hub, 'hub')):
                spinning.append(revolve(name, coat, [(q, x * sign) for q, x in profile], (0, y, axle_z), 'X', 32 if coat == 'wheel' else 20))
        wheels[name] = spinning
    stem = np.array([0, -0.166, -0.027])
    lean = np.array([0, -0.62, -0.78])
    out.append(parts.tube('stem', 'metal', np.array([stem - lean * 0.006, stem + lean * 0.01, stem + lean * 0.024]), 0.0062, 0.0062, np.array([1.0, 0, 0]), 14))
    tip = stem + lean * 0.024
    turn = np.array(Vector((0, 0, 1)).rotation_difference(Vector(lean)).to_matrix())
    stop = revolve('toeStop', 'rubber', [(0.012, 0), (0.0175, 0.0012), (0.0205, 0.005), (0.0212, 0.012), (0.0196, 0.0175), (0.0155, 0.0195)], (0, 0, 0), 'Z', 24)
    rig.place(stop.data, rig.positions(stop.data) @ turn.T + tip)
    out.append(stop)
    return out, wheels


def skate() -> list[bpy.types.Object]:
    """Left skate, posed on the left foot and bound to the foot and wheel bones."""
    bones = rig.joints()
    ankle, ball = np.array(bones['footL'][1]), np.array(bones['footL'][2])
    fixed = boot()
    fixed += lacing()
    frame, wheels = chassis()
    fixed += frame
    heading = np.arctan2(ball[0] - ankle[0], -(ball[1] - ankle[1]))
    pose = np.array(Matrix.Rotation(heading, 3, 'Z'))
    for obj in (*fixed, *(w for group in wheels.values() for w in group)):
        rig.place(obj.data, rig.positions(obj.data) @ pose.T + [ankle[0], ankle[1], 0])
    out = [parts.rigid(o, 'footL') for o in fixed]
    for name, group in wheels.items():
        out += [parts.rigid(o, name + 'L') for o in group]
    return out


def axles() -> dict[str, tuple[Vector, Vector]]:
    """Rest position and spin axis of each wheel bone on the left foot."""
    bones = rig.joints()
    ankle, ball = np.array(bones['footL'][1]), np.array(bones['footL'][2])
    heading = np.arctan2(ball[0] - ankle[0], -(ball[1] - ankle[1]))
    pose = np.array(Matrix.Rotation(heading, 3, 'Z'))
    out = {}
    for y, name in zip(TRUCKS, ('wheelF', 'wheelB')):
        centre = pose @ np.array([0, y, WHEEL_RADIUS - SOLE_DROP]) + [ankle[0], ankle[1], 0]
        out[name] = (Vector(centre), Vector(pose @ np.array([1.0, 0, 0])))
    return out
