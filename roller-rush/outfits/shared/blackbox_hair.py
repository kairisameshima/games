import bpy
import numpy as np

import hair
import parts
import rig

# The skull without her ears, as an ellipsoid.
CENTRE = np.array([0.0, -0.026, 1.535])
SKULL = np.array([0.089, 0.108, 0.109])
TIPS = 1.400
# Ears are wider than the skull, and cloth around her head passes over them.
EAR = 0.089
# Degrees from the front at which the hair beside her face begins.
SIDE_HAIR = 43


def over_head(turn: float, lean: np.ndarray, room: np.ndarray) -> np.ndarray:
    """Points `room` metres above the skull. `turn` goes around her from the front, and `lean` from the crown to the side, both in radians."""
    size = SKULL + np.asarray(room)[:, None]
    way = np.stack([np.sin(lean) * np.sin(turn), -np.sin(lean) * np.cos(turn), np.cos(lean)], 1)
    return CENTRE + size * way


def fall(turn: float, room: float, tip: float, curl: float, count: int = 15) -> np.ndarray:
    """A strand from the crown over the side of the head, and then straight down to the height `tip`, where it turns in."""
    lean = np.linspace(np.radians(4), np.radians(88), 11)
    above = over_head(turn, lean, 0.010 + (room - 0.010) * np.sin(lean) ** 1.4)
    last = above[-1]
    side = (last - CENTRE) * [1, 1, 0]
    down = np.linspace(0, 1, 9)[1:]
    below = last + np.outer(0.075 * np.sin(np.pi * np.clip(down * 1.05, 0, 1)) - curl * down ** 2.4, side)
    below[:, 2] = last[2] + (tip - last[2]) * down
    return parts.spline([*above, *below], count)


def blade(path: np.ndarray, turn: float, width: float, thick: float, base: float = 0.60, peak: float = 0.80) -> bpy.types.Object:
    out = path - CENTRE
    out[:, 2] = np.clip(out[:, 2], 0, None)
    out += 1e-3 * np.array([np.sin(turn), -np.cos(turn), 0])
    return hair.lock(path, width, thick, out, base, peak, 6)


def swing_front(lock: bpy.types.Object, side: str) -> bpy.types.Object:
    """The strands in front of her ears hang on the two loose locks that every haircut has."""
    z = rig.positions(lock.data)[:, 2]
    low, high = rig.smoothstep(1.500, 1.455, z), rig.smoothstep(1.455, 1.405, z)
    rig.assign(lock, ['head', 'lock' + side, 'lockTip' + side], np.stack([1 - low, low * (1 - high), low * high], 1))
    return lock


def under_layer() -> bpy.types.Object:
    """A closed layer below the strands, so that nothing shows between them."""
    turns = np.linspace(np.radians(44), np.radians(316), 64)
    rows = np.array([fall(turn, 0.0075, TIPS + 0.012, 0.20, 20) for turn in turns])
    return parts.rigid(parts.grid('underLayer', 'hair', rows.swapaxes(0, 1)), 'head')


def haircut() -> list[bpy.types.Object]:
    """A chin-length bob with its bangs swept to one side."""
    rng = np.random.default_rng(7)
    out = [under_layer()]
    for count, room, shift in ((29, 0.0115, 0.0), (30, 0.0155, 0.5)):
        for i in range(count):
            turn = np.radians(39 + 282 * (i + shift) / (count - 0.5))
            front = min(turn, 2 * np.pi - turn)
            tip = TIPS + rng.uniform(-0.006, 0.007) + 0.006 * rig.smoothstep(2.2, 3.1, np.array(front))
            path = fall(turn, room + rng.uniform(-0.0015, 0.0015), float(tip), rng.uniform(0.20, 0.30))
            lock = blade(path, turn, rng.uniform(0.0160, 0.0195), rng.uniform(0.0050, 0.0064))
            out.append(swing_front(lock, 'L' if turn < np.pi else 'R') if front < np.radians(68) else parts.rigid(lock, 'head'))
    return [*out, *bangs(rng)]


def bangs(rng: np.random.Generator) -> list[bpy.types.Object]:
    """They part above her left eye and sweep to her right, over the upper edge of the blindfold."""
    out = []
    # The angle where a strand leaves the crown, the one where it ends, how far down it reaches, and its width.
    strands = ((-38, -54, 1.462, 0.0150), (-26, -46, 1.478, 0.0150), (-14, -35, 1.508, 0.0165), (-4, -24, 1.524, 0.0160), (6, -14, 1.531, 0.0150),
               (13, -5, 1.537, 0.0135), (20, 17, 1.540, 0.0125), (26, 27, 1.526, 0.0145), (33, 37, 1.500, 0.0155), (39, 53, 1.464, 0.0150))
    for root, tip, low, width in strands:
        share = np.linspace(0, 1, 12)
        last = np.arccos(np.clip((low - CENTRE[2]) / (SKULL[2] + 0.018), -1, 1))
        lean = np.radians(6) + (last - np.radians(6)) * share
        room = 0.010 + 0.0060 * np.sin(np.pi * np.clip(share * 0.9, 0, 1)) + 0.004 * share + rng.uniform(-0.001, 0.001)
        if abs(tip) > SIDE_HAIR:
            # The outermost strands run in under the hair beside them, where a blunt end on top would show as a step.
            room -= 0.009 * rig.smoothstep(0.60, 0.95, share)
        turns = np.radians(root + (tip - root) * share ** 1.9)
        path = np.array([over_head(turn, np.array([a]), np.array([r]))[0] for turn, a, r in zip(turns, lean, room)])
        out.append(parts.rigid(blade(path, float(turns[-1]), width, 0.0056, 0.80, 0.66), 'head'))
    return out


def headband() -> bpy.types.Object:
    """A thin satin band over the crown, from behind one ear to the other."""
    lean = np.linspace(-np.radians(104), np.radians(104), 49)
    # Both ends disappear into the hair.
    size = SKULL[[0, 2]] + (0.0190 - 0.016 * rig.smoothstep(np.radians(74), np.radians(100), np.abs(lean)))[:, None]
    path = np.stack([np.sin(lean) * size[:, 0], -0.030 + 0.016 * np.sin(lean) ** 2, CENTRE[2] + np.cos(lean) * size[:, 1]], 1)
    return parts.rigid(parts.tube('headband', 'ribbon', path, 0.0078, 0.0026, path - CENTRE, 10, power=0.7), 'head')


def blindfold() -> bpy.types.Object:
    """Cloth across her eyes, tied a little aslant. It spans the hollows beside her nose and disappears under her hair."""
    skin = rig.positions(bpy.data.objects['body'].data)
    skin = skin[np.abs(skin[:, 0]) < EAR]
    turn = np.linspace(0, 2 * np.pi, 88, endpoint=False)
    rays = np.stack([np.sin(turn), -np.cos(turn)])
    x = np.sin(turn) * 0.09
    front = np.clip(np.cos(turn), 0, 1)
    top = 1.524 + 0.024 * front ** 0.5
    foot = 1.500 - 0.027 * front ** 0.5 + 0.011 * np.exp(-(x / 0.020) ** 2) * (np.cos(turn) > 0)
    rows = []
    for share, lift in ((0.0, 0.0035), (0.02, 0.0062), (0.2, 0.0068), (0.4, 0.0070), (0.6, 0.0070), (0.8, 0.0068), (0.98, 0.0062), (1.0, 0.0035)):
        level = foot + (top - foot) * share + 0.055 * x
        points = []
        for i, z in enumerate(level):
            ring = skin[np.abs(skin[:, 2] - z) < 0.007][:, :2] - CENTRE[:2]
            reach = (ring @ rays).max(0)
            apart = np.cos(turn - turn[i])
            radius = np.where(apart > 0.05, reach / np.maximum(apart, 0.05), np.inf).min() + lift + 0.0009 * np.sin(z * 560 + 2.5 * np.sin(turn[i] * 2))
            points.append([*(CENTRE[:2] + rays[:, i] * radius), z])
        rows.append(points)
    return parts.rigid(parts.grid('blindfold', 'ribbon', np.array(rows), wrap=True, flip=True), 'head')
