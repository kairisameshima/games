import sys
from pathlib import Path

import numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.spatial import cKDTree

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import CREAM, EYE, GOLD, WHITE, Atlas, blend, fractal, rgb, step
from designs import Figure, capsule, creases, edge, flames, flat, line, rim_line
from recipes import SkatePaint, fill_shell, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

CRIMSON, DEEP_CRIMSON = rgb(0xC4142A), rgb(0x7E0C1C)
FLAME_DEEP, FLAME_TIP, FLAME_HEART = rgb(0x1746F0), rgb(0x35B6FF), rgb(0xC4F6FF)
FUR_MID, FUR_TIP = rgb(0x9AF0FF), rgb(0x2A5CFF)
INK = rgb(0x1A1410)
IVORY = blend(WHITE, CREAM, np.array([0.4]))[0]
# Lower edge of the skirt, from garments.py.
SKIRT_HEM = 0.728
# The inner edge of the collar on her left: how far it is from the middle at each height. It crosses over to the right hip.
COLLAR = PchipInterpolator([0.95, 1.05, 1.13, 1.205, 1.26, 1.33], [-0.092, -0.066, -0.034, 0.0, 0.033, 0.075])
COLLAR_WIDTH = 0.040
# Rest position of the hips bone, so that the spine of the tail can be rebuilt here too.
HIPS = np.array([0.0, 0.0, 0.9338])


def catmull_rom(points: np.ndarray, count: int) -> np.ndarray:
    """Matches `parts.spline`: evenly spaced by arc length along a Catmull-Rom curve."""
    p = np.vstack([2 * points[0] - points[1], points, 2 * points[-1] - points[-2]])
    dense = []
    for i in range(1, len(p) - 2):
        t = np.linspace(0, 1, 24, endpoint=False)[:, None]
        dense.append(0.5 * (2 * p[i] + (p[i + 1] - p[i - 1]) * t + (2 * p[i - 1] - 5 * p[i] + 4 * p[i + 1] - p[i + 2]) * t ** 2
                            + (3 * p[i] - p[i - 1] - 3 * p[i + 1] + p[i + 2]) * t ** 3))
    dense = np.vstack([*dense, p[-2][None]])
    length = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(dense, axis=0), axis=1))])
    t = np.linspace(0, length[-1], count)
    return np.stack([np.interp(t, length, dense[:, a]) for a in range(dense.shape[1])], axis=1)


def tail_spine() -> np.ndarray:
    base = HIPS + np.array([0.0, 0.05, 0.015])
    control = np.array([
        base,
        base + np.array([0.000, 0.078, 0.038]),
        base + np.array([0.012, 0.150, 0.068]),
        base + np.array([0.018, 0.200, 0.040]),
        base + np.array([0.013, 0.205, -0.035]),
        base + np.array([0.003, 0.168, -0.130]),
        base + np.array([-0.007, 0.112, -0.222]),
        base + np.array([-0.012, 0.068, -0.308]),
        base + np.array([-0.009, 0.040, -0.382]),
    ])
    return catmull_rom(control, 120)


def tail_fraction(p: np.ndarray) -> np.ndarray:
    """How far along the tail each point is, 0 at the root and 1 at the tip, by nearest point on its spine."""
    spine = tail_spine()
    _, index = cKDTree(spine).query(p, workers=-1)
    return index / (len(spine) - 1)


def burn(color: np.ndarray, field: np.ndarray) -> np.ndarray:
    """Three layers of fire: deep blue outside, then cyan, and ice at the heart."""
    color = blend(color, FLAME_DEEP, edge(field))
    color = blend(color, FLAME_TIP, edge(field - 0.0085))
    return blend(color, FLAME_HEART, edge(field - 0.0195))


def tomoe_field(x: np.ndarray, z: np.ndarray, size: float) -> np.ndarray:
    """A mitsudomoe crest: three comma shapes curling around a ring. Positive inside, in the units of `size`."""
    X, Z = x / size, z / size
    best = np.full(len(x), -1.0)
    for k in range(3):
        a = k * 2 * np.pi / 3
        ca, sa = np.cos(a), np.sin(a)
        u, v = X * ca - Z * sa, X * sa + Z * ca
        comma = capsule(u, v, np.array([0.04, 0.05]), np.array([0.60, 0.20]), 0.028, 0.26)
        best = np.maximum(best, comma)
    ring = 0.05 - np.abs(np.hypot(X, Z) - 0.92)
    return np.maximum(best, ring) * size


def paint_coat(wear: Atlas) -> None:
    """The top with its crossed collar, and the loose sleeves with fire at the wrists."""
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    x, y, z = p.T
    weave = np.sin(z * 2000) * np.sin((x + y) * 2000)
    color = flat(IVORY, p, 0.05) * (1 + 0.025 * weave)[:, None]
    height = creases(p, f, 0.0011) + 0.00005 * weave

    front = (y < -0.02) & ~f.sleeve
    inner = np.minimum(COLLAR(np.clip(z, 0.95, 1.33)), 0.050)
    collar = np.zeros(len(p))
    for across, seen in ((-x - inner, x < inner), (x - inner, front)):
        band = edge(COLLAR_WIDTH / 2 - np.abs(across - COLLAR_WIDTH / 2)) * front * seen
        color = blend(color, CRIMSON, band)
        color = blend(color, GOLD, band * np.maximum(line(across - 0.0035, 0.0012), line(across - COLLAR_WIDTH + 0.0035, 0.0012)))
        collar = np.maximum(collar, band)
    height += 0.0008 * collar

    back = (y > 0.0) & ~f.sleeve
    crest = np.where(back, tomoe_field(x, z - 1.170, 0.046), -1.0)
    color = blend(color, CRIMSON, edge(crest))

    cuff = f.arm[f.sleeve].max() - f.arm
    fire = np.where(f.sleeve, flames(f.seam / 0.042 * 0.095, cuff, 0.066, 0.135), -1.0)
    color = burn(color, fire)
    wear.fill(at, color, height, 0.68 - 0.1 * collar, extra=0.5, light=0.75 * edge(fire - 0.002))


def paint_lining(wear: Atlas) -> None:
    """Red satin: edges, bands and the bow."""
    at, p, _, _ = wear.select('lining')
    fold = fractal(p * [1, 1, 0.4], 60, 3)
    wear.fill(at, np.broadcast_to(CRIMSON, p.shape) * (0.82 + 0.34 * fold)[:, None], 0.0008 * fold, 0.36, extra=0.4)


def paint_skirt(wear: Atlas) -> None:
    at, p, _, _ = wear.select('skirt')
    rise = p[:, 2] - SKIRT_HEM
    around = np.arctan2(p[:, 0], p[:, 1] + 0.015) * 0.2
    color = flat(CRIMSON, p, 0.07, 40)
    color = blend(color, IVORY, edge(0.006 - np.abs(rise - 0.022)))
    color = blend(color, GOLD, edge(0.0016 - np.abs(rise - 0.036)))
    wear.fill(at, color, 0.0002 * np.sin(around * 3000), 0.62, extra=0.5)


def paint_sash(wear: Atlas) -> None:
    """Gold brocade with a lattice of diamonds, tied with a red cord."""
    at, p, _, c = wear.select('belt')
    u, v, _ = c.T
    middle = v - v.max() / 2
    lattice = np.minimum(np.abs(((u + middle) / 0.022) % 1 - 0.5), np.abs(((u - middle) / 0.022) % 1 - 0.5))
    thread = step(0.10, 0.04, lattice)
    cord = edge(0.0062 - np.abs(middle))
    border = edge(np.abs(middle) - v.max() / 2 + 0.007)
    color = blend(flat(rgb(0xD9A63C), p, 0.08, 80), rgb(0x8E5A16), 0.75 * thread)
    color = blend(color, CRIMSON, np.maximum(cord, border))
    twist = np.sin(u * 900 + middle * 700)
    color = blend(color, DEEP_CRIMSON, 0.5 * cord * (twist > 0.3))
    metal = 0.55 * (1 - np.maximum(cord, border))
    wear.fill(at, color, 0.0005 * (1 - thread) + 0.0022 * cord, 0.40, metal, extra=0.4)


def paint_stockings(wear: Atlas) -> None:
    at, p, _, _ = wear.select('tights')
    rib = np.abs(np.sin(np.arctan2(p[:, 1] + 0.02, np.abs(p[:, 0]) - 0.075) * 34))
    wear.fill(at, flat(WHITE, p, 0.04, 80) * (0.92 + 0.08 * rib)[:, None], 0.0002 * rib, 0.7, extra=0.6)


def stroke(q: np.ndarray, a: np.ndarray, b: np.ndarray, half: float) -> np.ndarray:
    """1 on a line from `a` to `b` that thins out toward `b`."""
    share = np.clip((q - a) @ (b - a) / ((b - a) @ (b - a)), 0, 1)
    return step(0.0004, -0.0004, np.linalg.norm(q - a - share[:, None] * (b - a), axis=1) - half * (1 - 0.85 * share))


def paint_face(wear: Atlas) -> None:
    """Red liner that sweeps up from the eyes, and whiskers on the cheeks."""
    at, p, _, _ = wear.select('skin')
    q = np.stack([np.abs(p[:, 0]), p[:, 2]], 1)
    front = (p[:, 1] < -0.055) & (p[:, 2] > 1.42)
    corner = np.array([EYE[0] + 0.019, EYE[2] - 0.001])
    marks = [(corner, corner + [0.019, 0.013], 0.0030), (np.array([0.050, 1.4600]), np.array([0.077, 1.4650]), 0.0020), (np.array([0.049, 1.4500]), np.array([0.075, 1.4495]), 0.0020)]
    red = np.max([stroke(q, *mark) for mark in marks], axis=0) * front
    wear.color[at] = blend(wear.color[at], CRIMSON, 0.92 * red)


def paint_cord_and_bell(gear: Atlas) -> None:
    at, p, _, c = gear.select('braid')
    twist = np.sin(c[:, 0] * 700 + c[:, 1] * 500) * 0.5 + 0.5
    gear.fill(at, blend(np.broadcast_to(DEEP_CRIMSON, p.shape), CRIMSON, twist), 0.0006 * twist, 0.55)
    at, p, _, _ = gear.select('clasp')
    slot = edge(0.0014 - np.abs(p[:, 2] - p[:, 2].mean() + 0.003)) * (p[:, 1] < p[:, 1].mean())
    gear.fill(at, blend(flat(GOLD, p, 0.08, 120), INK, slot), -0.0006 * slot, 0.22, metal=1 - slot)


def paint_mask(gear: Atlas) -> None:
    at, p, n, _ = gear.select('mask')
    ear = p[:, 2] > 1.645
    face_only = ~ear
    az0 = np.radians(50.0)
    ca, sa = np.cos(az0), np.sin(az0)
    tangent = -p[:, 0] * sa + (p[:, 1] + 0.026) * ca
    t_lo, t_hi = tangent[face_only].min(), tangent[face_only].max()
    z_lo, z_hi = p[face_only, 2].min(), p[face_only, 2].max()
    s = (tangent - (t_lo + t_hi) / 2) / ((t_hi - t_lo) / 2 + 1e-6)
    v = (p[:, 2] - z_lo) / (z_hi - z_lo + 1e-6)
    color = flat(WHITE, p, 0.04, 70)

    ear_side = np.where(p[:, 0] >= 0, 1.0, -1.0)
    inside = n[:, 0] * ear_side < -0.2
    ear_tint = np.broadcast_to(CRIMSON, p.shape) * (0.92 + 0.16 * fractal(p, 90, 2))[:, None]
    color = np.where((ear & inside)[:, None], ear_tint, color)

    angle = np.radians(24.0)
    ca2, sa2 = np.cos(angle), np.sin(angle)
    eye = np.zeros(len(p))
    for side in (1.0, -1.0):
        du, dv = (s - 0.40 * side) * side, v - 0.56
        along, across = du * ca2 - dv * sa2, du * sa2 + dv * ca2
        eye = np.maximum(eye, np.exp(-(along / 0.17) ** 2 - (across / 0.044) ** 2))
    cheek_marks = np.zeros(len(p))
    for side in (1.0, -1.0):
        cheek_marks = np.maximum(cheek_marks, np.exp(-((s - 0.62 * side) / 0.12) ** 2 - ((v - 0.30) / 0.11) ** 2))
    brow_marks = np.exp(-((v - 0.78) / 0.09) ** 2) * (1 - 0.3 * s ** 2) * step(0.60, 0.74, v)
    face = (~ear).astype(float)
    color = blend(color, CRIMSON, step(0.42, 0.52, cheek_marks) * face)
    color = blend(color, CRIMSON, step(0.50, 0.60, brow_marks) * face)
    color = blend(color, INK, step(0.45, 0.72, eye) * face)

    glow = step(0.45, 0.78, eye) * face
    gear.fill(at, color, 0.0010 * cheek_marks - 0.0016 * eye + 0.0008 * brow_marks, 0.20, light=glow)


def paint_fur(wear: Atlas) -> None:
    at, p, n, _ = wear.select('fur')
    along = tail_fraction(p)
    base = flat(CREAM, p, 0.08, 55) * (0.92 + 0.14 * fractal(p, 220, 3))[:, None]
    third = step(0.62, 0.78, along)
    deep = step(0.84, 0.97, along)
    color = blend(base, FUR_MID, third)
    color = blend(color, FUR_TIP, deep)
    shade = 0.55 + 0.45 * (0.5 + 0.5 * n[:, 1])
    color *= shade[:, None]
    wear.fill(at, color, 0.0004 * fractal(p, 300, 2), 0.5, light=0.9 * third)


def paint_helmet(gear: Atlas) -> None:
    """White lacquer with a red rim and a thin gold line above it."""
    _, p, _, _ = gear.select('shell')
    rim = p[:, 2] - rim_line(p)
    color = flat(IVORY, p, 0.03)
    color = blend(color, CRIMSON, edge(0.014 - rim))
    gold = edge(0.0014 - np.abs(rim - 0.019))
    color = blend(color, GOLD, gold)
    fill_shell(gear, color, 0.0003 * gold, 0.16, metal=gold)
    paint_helmet_lining(gear, CRIMSON)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_coat(wear)
    paint_lining(wear)
    paint_skirt(wear)
    paint_sash(wear)
    paint_stockings(wear)
    paint_scrunchie(wear, DEEP_CRIMSON, CRIMSON)
    paint_skin(wear)
    paint_face(wear)
    paint_fur(wear)
    paint_mask(gear)
    paint_cord_and_bell(gear)
    paint_helmet(gear)
    paint_skate(gear, SkatePaint(leather=IVORY, crease=rgb(0xD8C9A8), counter=IVORY * 0.95, stay=CRIMSON, thread=GOLD, badge=CRIMSON, badge_rim=GOLD,
                                 scuff=rgb(0xC7B89A), tongue=IVORY, label=CRIMSON, sole=rgb(0x3A2E28), welt=GOLD, heel=CRIMSON, lace=CRIMSON,
                                 lace_shade=DEEP_CRIMSON, metal=GOLD, ring=GOLD, hub=GOLD, stopper=CRIMSON, gloss=0.12))
