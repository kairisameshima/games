import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from designs import capsule, edge, flat, line, rim_line
from recipes import MakeUp, SkatePaint, fill_shell, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

JADE, JADE_DEEP, JADE_LIGHT = rgb(0x0B7A50), rgb(0x05382A), rgb(0x3FC890)
GOLD, GOLD_DEEP, GOLD_LIGHT = rgb(0xE2B23C), rgb(0x7E5312), rgb(0xFFE6A2)
INK, PEARL, RED, RED_DEEP = rgb(0x0C0C10), rgb(0xF6EFE0), rgb(0xD2262A), rgb(0x7A1218)
# The body axis that the dragon coils around.
AXIS_Y = -0.012
# Where along its coil the dragon begins, behind its head in front, and where the tail ends, in radians.
NECK, TAIL = 0.42, 3.55 * np.pi
HEAD, HEAD_SIZE = np.array([-0.004, 0.712]), 0.060
HEM = {True: 0.600, False: 0.520}


def centre_line(turn: np.ndarray) -> np.ndarray:
    """Height of the dragon's middle after it has gone around her by `turn`."""
    # It climbs most steeply where it crosses her front.
    return 0.748 + 0.0400 * turn - 0.032 * np.sin(1.5 * turn)


def coil(theta: np.ndarray, z: np.ndarray, radius: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """For each point: how far around the nearest coil is, and the signed distance to its middle."""
    turns, across = np.zeros(len(z)), np.full(len(z), 1.0)
    for lap in range(3):
        turn = theta + 2 * np.pi * lap
        slope = (centre_line(turn + 0.02) - centre_line(turn - 0.02)) / (0.04 * radius)
        away = np.where((turn > NECK) & (turn < TAIL), (z - centre_line(turn)) / np.sqrt(1 + slope ** 2), 1.0)
        nearer = np.abs(away) < np.abs(across)
        turns, across = np.where(nearer, turn, turns), np.where(nearer, away, across)
    return turns, across


def cloud(u: np.ndarray, v: np.ndarray, size: float) -> np.ndarray:
    """Metres inside a small cloud with a curl, about four times `size` wide."""
    puffs = [(-1.1, 0.0, 0.62), (-0.25, 0.42, 0.82), (0.75, 0.12, 0.66), (1.55, -0.12, 0.40)]
    body = np.max([r - np.hypot(u / size - x, (v / size - y) * 1.1) for x, y, r in puffs], axis=0)
    return np.minimum(body, v / size + 0.42) * size


def scales(along: np.ndarray, across: np.ndarray, length: float) -> np.ndarray:
    """0 in the middle of each fish scale and 1 on its rim."""
    row = np.floor(across / (length * 0.5))
    best = np.full(len(along), 9.0)
    for k in (row, row - 1):
        u = (along + (k % 2) * length / 2) % length - length / 2
        best = np.minimum(best, np.where(across - k * length * 0.5 >= 0, np.hypot(u, across - k * length * 0.5) / (length * 0.60), 9.0))
    return step(0.62, 0.95, np.minimum(best, 1.0))


Bar = tuple[tuple[float, float], tuple[float, float], float, float]


def bars(u: np.ndarray, v: np.ndarray, *lines: Bar) -> np.ndarray:
    """Metres inside any of some rounded strokes, each given by its two ends and their radii."""
    return np.max([capsule(u, v, np.array(a), np.array(b), r0, r1) for a, b, r0, r1 in lines], axis=0) * HEAD_SIZE


def head_fields(x: np.ndarray, z: np.ndarray) -> dict[str, np.ndarray]:
    """The parts of the dragon's head in metres inside. It looks to her right, with its horns toward her left."""
    u, v = (x - HEAD[0]) / HEAD_SIZE, (z - HEAD[1]) / HEAD_SIZE

    skull = (1 - np.hypot((u - 0.30) / 0.62, (v - 0.10) / 0.50)) * 0.5 * HEAD_SIZE
    return {
        'mane': bars(u, v, ((0.55, 0.30), (1.55, 0.55), 0.22, 0.02), ((0.60, 0.00), (1.70, 0.02), 0.24, 0.02), ((0.50, -0.25), (1.45, -0.52), 0.22, 0.02), ((0.20, -0.40), (0.95, -0.98), 0.20, 0.02),
                     ((-0.35, -0.55), (-0.30, -1.15), 0.12, 0.02), ((-0.10, -0.50), (0.12, -1.12), 0.12, 0.02)),
        'horn': bars(u, v, ((0.45, 0.45), (0.95, 0.95), 0.13, 0.09), ((0.95, 0.95), (1.05, 1.55), 0.09, 0.02), ((0.10, 0.50), (0.42, 1.05), 0.12, 0.08), ((0.42, 1.05), (0.42, 1.60), 0.08, 0.02)),
        'face': np.maximum(skull, bars(u, v, ((0.20, 0.10), (-0.95, -0.08), 0.34, 0.22), ((-0.98, 0.06), (-1.06, 0.06), 0.20, 0.17), ((0.15, -0.28), (-0.78, -0.55), 0.20, 0.10), ((0.05, 0.42), (-0.30, 0.38), 0.12, 0.06))),
        'mouth': bars(u, v, ((-0.18, -0.24), (-1.00, -0.36), 0.05, 0.075)),
        'teeth': bars(u, v, ((-0.92, -0.26), (-0.90, -0.44), 0.055, 0.01), ((-0.66, -0.24), (-0.64, -0.40), 0.05, 0.01), ((-0.42, -0.21), (-0.41, -0.35), 0.045, 0.01)),
        'whisker': bars(u, v, ((-1.05, 0.00), (-1.42, 0.30), 0.050, 0.042), ((-1.42, 0.30), (-1.36, 0.78), 0.042, 0.034), ((-1.36, 0.78), (-1.08, 0.98), 0.034, 0.012),
                        ((-1.00, -0.10), (-1.45, -0.30), 0.050, 0.042), ((-1.45, -0.30), (-1.52, -0.82), 0.042, 0.034), ((-1.52, -0.82), (-1.22, -1.05), 0.034, 0.012)),
        'eye': (0.135 - np.hypot((u + 0.06) * 0.8, v - 0.20)) * HEAD_SIZE,
        'pupil': (0.062 - np.hypot((u + 0.09) * 1.5, v - 0.19)) * HEAD_SIZE,
        'nostril': (0.050 - np.hypot(u + 1.02, v - 0.10)) * HEAD_SIZE,
    }


def paint_dress(wear: Atlas) -> None:
    """Emerald satin with quiet clouds, golden waves at the hems, and one dragon that goes around her twice."""
    at, p, _, _ = wear.select('coat')
    x, y, z = p.T
    theta, radius = np.arctan2(x, -(y - AXIS_Y)), np.clip(np.hypot(x, y - AXIS_Y), 0.085, 0.17)
    turn, across = coil(theta, z, radius)
    along = turn * 0.128
    share = np.clip((turn - NECK) / (TAIL - NECK), 0, 1)
    half = 0.0275 * (1 - share ** 2.2) + 0.001
    front = np.abs(theta) < np.pi / 2

    satin = fractal(p * [1, 1, 0.35], 46, 3)
    color = np.broadcast_to(JADE, p.shape) * (0.84 + 0.32 * satin)[:, None]
    drift = np.full(len(p), -1.0)
    for i in range(26):
        around, height = (i * 2.39996 + np.pi) % (2 * np.pi) - np.pi, 0.60 + (i * 0.6180 % 1) * 0.66
        _, near = coil(np.array([around]), np.array([height]), np.array([0.125]))
        if abs(near[0]) > 0.056:
            drift = np.maximum(drift, cloud(((theta - around + np.pi) % (2 * np.pi) - np.pi) * radius, z - height, 0.0085 + 0.003 * (i % 3)))
    color = blend(color, JADE_LIGHT, 0.34 * edge(drift))
    color = blend(color, GOLD, 0.65 * line(drift, 0.0006))

    # Waves in a band above the hem of each panel.
    rise = z - np.where(front, HEM[True], HEM[False])
    wave = scales(x + 0.5, rise, 0.026)
    band = edge(np.minimum(rise - 0.004, 0.036 - rise))
    color = blend(color, JADE_DEEP, band)
    waves = np.maximum(band * step(0.55, 0.9, wave), line(rise - 0.038, 0.0011))
    color = blend(color, GOLD, waves)

    spike = (along / 0.0165) % 1
    crest = np.where(across > 0, half + 0.0130 * (1 - share) ** 0.5 * (1 - spike) - across, -1.0)
    body = half - np.abs(across)
    shape = np.maximum(body, crest)
    belly = edge(-across - half * 0.30)
    rim = scales(along, across + 0.05, 0.0135) * (1 - belly)
    bar = step(0.22, 0.10, np.abs((along / 0.0085) % 1 - 0.5)) * belly
    gold = blend(np.broadcast_to(GOLD, p.shape) * (0.80 + 0.36 * step(-1.0, 1.0, across / half))[:, None], GOLD_LIGHT, 0.8 * belly)
    gold = blend(gold, GOLD_DEEP, np.maximum(0.80 * rim, 0.55 * bar))
    gold = blend(gold, RED, edge(crest) * edge(-body))
    outline = edge(shape + 0.0014)
    color = blend(color, GOLD_DEEP * 0.45, outline)
    color = blend(color, gold, edge(shape))
    metal, height = edge(body) * (1 - 0.5 * rim), 0.0009 * edge(shape) - 0.0004 * np.maximum(rim, bar) * edge(body)

    parts = head_fields(np.where(front, x, 9.0), z)
    light = np.zeros(len(p))
    outlined = np.max([parts[name] for name in ('mane', 'horn', 'face', 'whisker')], axis=0)
    color = blend(color, GOLD_DEEP * 0.45, edge(outlined + 0.0014))
    for name, tint in (('mane', RED), ('whisker', GOLD_LIGHT), ('horn', PEARL), ('face', GOLD), ('mouth', RED_DEEP), ('teeth', PEARL), ('eye', PEARL), ('pupil', INK), ('nostril', INK)):
        inside = edge(parts[name])
        color = blend(color, tint, inside)
        metal = metal * (1 - inside) + (0.9 if name in ('face', 'whisker') else 0.0) * inside
        if name in ('horn', 'face'):
            color = blend(color, GOLD_DEEP, 0.75 * line(parts[name], 0.0009))
    height += 0.0010 * edge(outlined)
    light += 0.9 * edge(parts['eye']) * (1 - edge(parts['pupil']))

    # The closing: a cord from the collar to the arm, with three knots.
    chest = (y < 0) & (z > 1.12)
    seam = np.interp(z, [1.150, 1.205, 1.250, 1.292], [-0.118, -0.088, -0.058, -0.030])
    cord = line(x - seam, 0.0016) * chest * edge(1.292 - z) * edge(z - 1.150)
    for level in (1.268, 1.228, 1.186):
        middle = np.interp(level, [1.150, 1.205, 1.250, 1.292], [-0.118, -0.088, -0.058, -0.030])
        cord = np.maximum(cord, np.maximum(edge(0.0050 - np.hypot(x - middle, z - level)), edge(np.minimum(0.0016 - np.abs(z - level), 0.017 - np.abs(x - middle)))) * chest)
    color = blend(color, GOLD, cord)
    metal, height = np.maximum(metal, 0.9 * cord), height + 0.0010 * cord
    metal = np.maximum(metal, 0.85 * waves)
    wear.fill(at, color, height, 0.40 - 0.10 * metal, metal, extra=0.35, light=light + 0.30 * edge(body) * (1 - rim))


def paint_trims(wear: Atlas, gear: Atlas) -> None:
    for name, tint, rough, metal in (('collar', GOLD, 0.28, 0.95), ('lining', RED_DEEP, 0.45, 0.0), ('trousers', INK, 0.30, 0.0)):
        at, p, _, _ = wear.select(name)
        wear.fill(at, flat(tint, p, 0.10, 90), 0.0002 * fractal(p, 180, 2), rough, metal)
    at, p, _, _ = wear.select('tights')
    seam = line(np.abs(p[:, 0]) - 0.074, 0.0011) * (p[:, 1] > 0.0)
    wear.fill(at, blend(flat(INK, p, 0.08, 80), GOLD, seam), 0.0004 * seam, 0.38, extra=0.4)
    at, p, _, _ = wear.select('ribbon')
    fold = fractal(p * [1, 1, 0.15], 380, 2)
    wear.fill(at, blend(np.broadcast_to(RED_DEEP, p.shape), RED, 0.35 + 0.65 * fold), 0.0004 * fold, 0.42, extra=0.5)
    at, p, _, _ = gear.select('clasp')
    pearl = np.hypot(p[:, 2] - p[:, 2].max(), 0) < 0.0145
    gear.fill(at, blend(flat(GOLD, p, 0.10, 160), PEARL, pearl), 0.0, 0.24, metal=np.where(pearl, 0.0, 1.0))


def paint_buns(gear: Atlas) -> None:
    """Jade under a golden net."""
    at, p, _, _ = gear.select('mask')
    middle = np.array([np.abs(p[:, 0]).mean(), p[:, 1].mean(), (p[:, 2].min() + p[:, 2].max()) / 2])
    q = (np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1) - middle) / 0.043
    around, rise = np.arctan2(q[:, 1], q[:, 0]) / np.pi * 6, np.arcsin(np.clip(q[:, 2] / 0.92, -1, 1)) / np.pi * 6
    net = step(0.10, 0.05, np.minimum(np.abs((around + rise) % 1 - 0.5), np.abs((around - rise) % 1 - 0.5)))
    gear.fill(at, blend(flat(JADE, p, 0.10, 60), GOLD, net), 0.0010 * net, 0.22, metal=net)


def paint_helmet(gear: Atlas) -> None:
    """Jade lacquer with a golden rim and clouds that drift around it."""
    _, p, _, _ = gear.select('shell')
    rim = p[:, 2] - rim_line(p)
    theta = np.arctan2(p[:, 0], -(p[:, 1] - 0.02))
    field = np.full(len(p), -1.0)
    for around, level, size in ((0.50, 0.056, 0.0170), (-0.78, 0.066, 0.0155), (2.55, 0.050, 0.0160), (-2.45, 0.060, 0.0170), (1.55, 0.046, 0.0140), (-1.65, 0.042, 0.0140)):
        field = np.maximum(field, cloud(((theta - around + np.pi) % (2 * np.pi) - np.pi) * 0.115, rim - level, size))
    color = blend(flat(JADE, p, 0.06), JADE_LIGHT, 0.75 * edge(field))
    gold = np.maximum.reduce([line(field, 0.0010), edge(0.011 - rim), line(rim - 0.0155, 0.0011)])
    fill_shell(gear, blend(color, GOLD, gold), 0.0003 * gold, 0.12, metal=0.95 * gold)
    paint_helmet_lining(gear, JADE_DEEP)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_dress(wear)
    paint_trims(wear, gear)
    paint_buns(gear)
    paint_helmet(gear)
    paint_scrunchie(wear, RED_DEEP, RED)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC0202A), lids=rgb(0x1F5A48), ink=INK, polish=rgb(0xC0202A)))
    paint_skate(gear, SkatePaint(leather=INK, crease=rgb(0x1A1A1E), counter=rgb(0x121214), stay=GOLD, thread=GOLD, badge=JADE, badge_rim=GOLD, scuff=rgb(0x1E1E22), tongue=INK, label=JADE,
                                 sole=rgb(0x0A0A0C), welt=GOLD, heel=INK, lace=GOLD, lace_shade=GOLD_DEEP, metal=rgb(0xD8C690), wheel=JADE, tread=JADE_DEEP, ring=GOLD, hub=PEARL,
                                 stopper=JADE_DEEP, gloss=0.22, shine=0.2))
