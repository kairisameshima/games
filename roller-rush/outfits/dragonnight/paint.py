import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import edge, flat, line, rim_line
from outfits.dragon.paint import head_fields
from recipes import MakeUp, SkatePaint, fill_shell, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

BLACK, BLACK_LIGHT = rgb(0x0D0F0E), rgb(0x1B211F)
JADE, JADE_DEEP, JADE_LIGHT = rgb(0x1E9468), rgb(0x0B4530), rgb(0x5FE0AE)
GOLD, GOLD_DEEP, GOLD_LIGHT = rgb(0xD9A83C), rgb(0x7A5316), rgb(0xFFE6A0)
INK, PEARL, RED = rgb(0x0A0A0C), rgb(0xEDE6D4), rgb(0xB3122A)
# The body axis that the dragon coils around.
AXIS_Y = -0.012
# Where along its coil the dragon begins, behind its head in front, and where the tail ends, in radians.
NECK, TAIL = 0.46, 3.30 * np.pi
# From cut.py: `True` is the (shorter) front panel, `False` the (longer) back panel.
HEM = {True: 0.660, False: 0.600}


def centre_line(turn: np.ndarray) -> np.ndarray:
    """Height of the dragon's middle after it has gone around her by `turn`."""
    return 0.791 + 0.036 * turn - 0.030 * np.sin(1.45 * turn)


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


def scales(along: np.ndarray, across: np.ndarray, length: float) -> np.ndarray:
    """0 in the middle of each fish scale and 1 on its rim: the ornate embroidered scale texture."""
    row = np.floor(across / (length * 0.5))
    best = np.full(len(along), 9.0)
    for k in (row, row - 1):
        u = (along + (k % 2) * length / 2) % length - length / 2
        best = np.minimum(best, np.where(across - k * length * 0.5 >= 0, np.hypot(u, across - k * length * 0.5) / (length * 0.58), 9.0))
    return step(0.60, 0.94, np.minimum(best, 1.0))


def paint_dress(wear: Atlas) -> None:
    """Almost-black satin with ornate gold-scaled waves at the hems and one jade-and-gold dragon coiling twice."""
    at, p, _, _ = wear.select('coat')
    x, y, z = p.T
    theta, radius = np.arctan2(x, -(y - AXIS_Y)), np.clip(np.hypot(x, y - AXIS_Y), 0.080, 0.165)
    turn, across = coil(theta, z, radius)
    along = turn * 0.122
    share = np.clip((turn - NECK) / (TAIL - NECK), 0, 1)
    half = 0.0245 * (1 - share ** 2.2) + 0.0009
    front = np.abs(theta) < np.pi / 2

    silk = fractal(p * [1, 1, 0.35], 46, 3)
    shade = step(0.97, 1.29, z) + 0.7 * step(0.98, 0.66, z)
    color = blend(BLACK_LIGHT, JADE_DEEP, 0.48 + 0.52 * shade)
    color = blend(color, JADE, 0.23 * scales(theta * 0.125, z, 0.018) * shade) * (0.86 + 0.26 * silk)[:, None]

    rise = z - np.where(front, HEM[True], HEM[False])
    wave = scales(x + 0.5, rise, 0.023)
    band = edge(np.minimum(rise - 0.004, 0.032 - rise))
    color = blend(color, JADE_DEEP, band)
    color = blend(color, GOLD, band * step(0.55, 0.9, wave))

    spike = (along / 0.0150) % 1
    crest = np.where(across > 0, half + 0.0120 * (1 - share) ** 0.5 * (1 - spike) - across, -1.0)
    body = half - np.abs(across)
    shape = np.maximum(body, crest)
    belly = edge(-across - half * 0.30)
    rim = scales(along, across + 0.05, 0.0125) * (1 - belly)
    gold = blend(np.broadcast_to(GOLD, p.shape) * (0.82 + 0.32 * step(-1.0, 1.0, across / half))[:, None], GOLD_LIGHT, 0.8 * belly)
    gold = blend(gold, GOLD_DEEP, 0.75 * rim)
    gold = blend(gold, JADE, edge(crest) * edge(-body))
    color = blend(color, GOLD_DEEP * 0.4, edge(shape + 0.0013))
    color = blend(color, gold, edge(shape))
    metal, height = edge(body) * (1 - 0.5 * rim), 0.0009 * edge(shape) - 0.0004 * rim * edge(body)

    head = head_fields(np.where(front, x, 9.0), z - 0.054)
    outlined = np.max([head[name] for name in ('mane', 'horn', 'face')], axis=0)
    color = blend(color, GOLD_DEEP * 0.4, edge(outlined + 0.0013))
    for name, tint in (('mane', JADE_LIGHT), ('horn', PEARL), ('face', GOLD), ('mouth', RED), ('teeth', PEARL),
                       ('whisker', GOLD_LIGHT), ('eye', PEARL), ('pupil', INK), ('nostril', INK)):
        inside = edge(head[name])
        color = blend(color, tint, inside)
        metal = metal * (1 - inside) + (0.85 if name == 'face' else 0.0) * inside
    height += 0.0009 * edge(outlined)
    light = 0.85 * edge(head['eye']) * (1 - edge(head['pupil']))
    metal = np.maximum(metal, 0.85 * band * wave)
    wear.fill(at, color, height, 0.34 - 0.08 * metal, metal, extra=0.35, light=light)


def paint_trims(wear: Atlas, gear: Atlas) -> None:
    for name, tint, rough, metal in (('collar', GOLD, 0.26, 0.95), ('lining', RED, 0.42, 0.0), ('trousers', INK, 0.30, 0.0)):
        at, p, _, _ = wear.select(name)
        wear.fill(at, flat(tint, p, 0.10, 90), 0.0002 * fractal(p, 180, 2), rough, metal)
    at, p, _, _ = wear.select('tights')
    seam = line(np.abs(p[:, 0]) - 0.074, 0.0011) * (p[:, 1] > 0.0)
    wear.fill(at, blend(flat(INK, p, 0.08, 80), GOLD, seam), 0.0004 * seam, 0.36, extra=0.4)
    at, p, _, _ = wear.select('ribbon')
    fold = fractal(p * [1, 1, 0.15], 380, 2)
    wear.fill(at, blend(np.broadcast_to(JADE_DEEP, p.shape), JADE, 0.35 + 0.65 * fold), 0.0004 * fold, 0.40, extra=0.5)
    at, p, _, _ = gear.select('clasp')
    pearl = p[:, 2] > 1.37
    gear.fill(at, blend(flat(GOLD, p, 0.10, 160), PEARL, pearl), 0.0, 0.22, metal=np.where(pearl, 0.0, 1.0))


def paint_strap(wear: Atlas) -> None:
    """The helmet's chin webbing, in the same black lacquer leather as the boots."""
    at, p, _, _ = wear.select('strap')
    wear.fill(at, flat(BLACK, p, 0.06, 70), 0.0002 * fractal(p, 220, 2), 0.5, extra=0.4)


def paint_buns(gear: Atlas) -> None:
    """Black under a golden net."""
    at, p, _, _ = gear.select('mask')
    middle = np.array([np.abs(p[:, 0]).mean(), p[:, 1].mean(), (p[:, 2].min() + p[:, 2].max()) / 2])
    q = (np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1) - middle) / 0.038
    around, rise = np.arctan2(q[:, 1], q[:, 0]) / np.pi * 6, np.arcsin(np.clip(q[:, 2] / 0.92, -1, 1)) / np.pi * 6
    net = step(0.10, 0.05, np.minimum(np.abs((around + rise) % 1 - 0.5), np.abs((around - rise) % 1 - 0.5)))
    gear.fill(at, blend(flat(BLACK, p, 0.10, 60), GOLD, net), 0.0010 * net, 0.20, metal=net)


def paint_helmet(gear: Atlas) -> None:
    """Black lacquer with a jade rim and a thin gold line."""
    _, p, _, _ = gear.select('shell')
    rim = p[:, 2] - rim_line(p)
    color = flat(BLACK, p, 0.05)
    color = blend(color, JADE_LIGHT, 0.4 * edge(0.010 - rim))
    gold = edge(0.0014 - np.abs(rim - 0.017))
    color = blend(color, GOLD, gold)
    fill_shell(gear, color, 0.0003 * gold, 0.14, metal=0.9 * gold)
    paint_helmet_lining(gear, JADE_DEEP)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_dress(wear)
    paint_trims(wear, gear)
    paint_strap(wear)
    paint_buns(gear)
    paint_helmet(gear)
    paint_scrunchie(wear, JADE_DEEP, JADE)
    paint_skin(wear, look=MakeUp(lips=RED, lids=rgb(0x123024), ink=INK, polish=RED))
    paint_skate(gear, SkatePaint(leather=BLACK, crease=rgb(0x1E2422), counter=rgb(0x121414), stay=GOLD, thread=GOLD, badge=JADE, badge_rim=GOLD,
                                 scuff=rgb(0x1A1E1C), tongue=BLACK, label=JADE, sole=rgb(0x08090A), welt=GOLD, heel=BLACK, lace=GOLD,
                                 lace_shade=GOLD_DEEP, metal=rgb(0xC9D1C6), wheel=JADE_DEEP, tread=rgb(0x081410), ring=GOLD, hub=PEARL,
                                 stopper=JADE_DEEP, gloss=0.24, shine=0.20))
