import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import HELMET, WHITE, Atlas, bell, blend, fractal, rgb, star, step
from designs import Figure, creases, edge, flat, line
from recipes import SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin, paint_straps

SCARLET = rgb(0xB31C28)
DEEP_SCARLET = rgb(0x7E0F18)
BRASS = rgb(0xD9A53A)
BRIGHT_BRASS = rgb(0xF2CE7C)
GOLD_LINING = rgb(0xE2B23A)
CREAM = rgb(0xF6EEDD)
TAIL_HEM = 0.542
HAT_HEIGHT = 0.150
# As in parade_cut.py.
BELT_SHOULDER, BELT_HIP = np.array([0.092, 1.285]), np.array([-0.100, 1.000])
BELT_CROSSING = 1.149


def rim_height(azimuth):
    """Matches gear.rim_height, duplicated so this plain-Python file needs no bpy."""
    front = np.cos(azimuth + np.pi / 2)
    side = np.abs(np.sin(azimuth + np.pi / 2))
    return 0.012 + 0.012 * front - 0.052 * side ** 2 - 0.036 * np.clip(-front, 0, 1) ** 1.5


_RIM_SAMPLES = np.linspace(0, 2 * np.pi, 96, endpoint=False)
_RIM_SMOOTH = np.convolve(np.tile(rim_height(_RIM_SAMPLES), 3), np.ones(11) / 11, mode='same')[96:192]


def rim_base(azimuth):
    return np.interp(np.asarray(azimuth) % (2 * np.pi), _RIM_SAMPLES, _RIM_SMOOTH, period=2 * np.pi)


def belt_field(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    """Metres from the middle line of the belt that runs from her left shoulder to her right hip."""
    way = (BELT_HIP - BELT_SHOULDER) / np.linalg.norm(BELT_HIP - BELT_SHOULDER)
    return np.abs((x - BELT_SHOULDER[0]) * way[1] - (z - BELT_SHOULDER[1]) * way[0])


def paint_belts(color: np.ndarray, x: np.ndarray, z: np.ndarray, where: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """White leather with a gold line along both edges and a shadow beside it. The second belt lies over the first."""
    height = np.zeros(len(x))
    for side in (1, -1):
        d = belt_field(side * x, z)
        on = edge(0.0215 - d) * where
        color = blend(color, DEEP_SCARLET, 0.6 * step(0.0275, 0.0215, d) * (1 - on) * where)
        color = blend(color, WHITE, on)
        color = blend(color, BRASS, line(d - 0.0175, 0.0014) * on)
        height = np.maximum(height * (1 - 0.4 * on), 0.0014 * step(0.0220, 0.0195, d) * where)
    return color, height


def paint_coat(wear: Atlas) -> None:
    at, p, n, c = wear.select('coat')
    x, y, z = p.T
    f = Figure(p, n)
    color = flat(SCARLET, p, 0.05, 55)
    height = creases(p, f, 0.0012)

    back = ~f.sleeve & (n[:, 1] > 0.05)
    curve = 0.030 + 0.024 * np.sin(np.clip((z - 0.994) / 0.30, 0, 1) * np.pi * 0.55)
    seam = line(f.ax - curve, 0.0026) * back * (z > 1.0) * (z < 1.30)
    color = blend(color, BRASS, seam)
    height += 0.0010 * seam

    # The two tails share this coat: their own corner data (unused by the fitted bodice) marks the panel edges.
    on_tail = c[:, 2] > 0.001
    color, thickness = paint_belts(color, x, z, ~f.sleeve & ~on_tail)
    height += thickness
    # A star on a round plate where the belts cross on her back.
    disc, badge = np.hypot(x, z - BELT_CROSSING), star(x, z - BELT_CROSSING, 0.050)
    plate = edge(0.046 - disc) * back
    color = blend(color, BRASS, plate)
    color = blend(color, DEEP_SCARLET, edge(0.040 - disc) * back)
    color = blend(color, BRIGHT_BRASS, edge(badge) * edge(0.046 - disc) * back)
    height += 0.0010 * plate

    edge_dist = np.minimum(c[:, 0], c[:, 2] - c[:, 0])
    piping = line(edge_dist, 0.0028) * on_tail
    hem_tail = line(TAIL_HEM - z, 0.0032) * on_tail
    trim = np.maximum(piping, hem_tail)
    color = blend(color, BRASS, trim)
    height += 0.0012 * trim - 0.0008 * bell(edge_dist, 0.0016) * on_tail

    # A gold band 1.5 cm up from the coat's own lower edge, all the way round.
    coat_hem = 0.998
    hem_band = line(z - (coat_hem + 0.0075), 0.0075) * ~on_tail
    color = blend(color, BRASS, hem_band)
    height += 0.0010 * hem_band

    white = color.min(1) > 0.5
    wear.fill(at, color, height, np.where(white, 0.34, 0.80), extra=np.where(white, 0.2, 0.6))


def paint_lining(wear: Atlas) -> None:
    at, p, _, _ = wear.select('lining')
    color = flat(GOLD_LINING, p, 0.05, 40)
    fold = fractal(p, 24, 3, 9)
    wear.fill(at, color, 0.0006 * (fold - 0.5), 0.24 + 0.1 * fold, extra=0.5)


def paint_collar(wear: Atlas) -> None:
    at, p, _, c = wear.select('collar')
    u, v, _ = c.T
    top = v.max() if len(v) else 1.0
    trim = line(top - v, 0.0062)
    color = blend(flat(WHITE, p, 0.02, 40), BRASS, trim)
    wear.fill(at, color, 0.0003 * np.sin(u * 900) + 0.0009 * trim, 0.30, extra=0.3)


def paint_belt(wear: Atlas) -> None:
    """White leather, 4.5 cm wide, with a thin gold line down each edge. Shared by the cross belts and the gauntlet cuffs."""
    at, p, _, c = wear.select('belt')
    _, v, total = c.T
    edge_dist = np.minimum(v, total - v)
    trim = line(edge_dist, 0.0018)
    color = blend(flat(WHITE, p, 0.03, 50), BRASS, trim)
    wear.fill(at, color, 0.0004 * np.sin(c[:, 0] * 500) + 0.0010 * trim, 0.24, extra=0.2)


def paint_trousers(wear: Atlas) -> None:
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    color = flat(WHITE, p, 0.035, 45)
    height = creases(p, f, 0.0008)
    stripe = np.abs(f.outseam)
    gold_band = line(stripe - 0.0075, 0.0068) * f.leg
    piping = (line(stripe - 0.0075, 0.0105) - gold_band) * f.leg
    color = blend(color, SCARLET, piping)
    color = blend(color, BRASS, gold_band)
    height += 0.0009 * gold_band + 0.0005 * piping
    wear.fill(at, color, height, 0.46, extra=0.42)


def paint_brass(gear: Atlas) -> None:
    """Buttons, chain, the belt plate's star and the plume's cup."""
    at, p, _, _ = gear.select('brass')
    x, y, z = p.T
    color = flat(BRASS, p, 0.12, 180)
    # The round plate on the breastbone carries a star.
    on_plate = (np.abs(x) < 0.04) & (y < -0.02) & (z > 1.12) & (z < 1.19)
    badge = star(x, z - 1.150, 0.024)
    color = blend(color, BRIGHT_BRASS, edge(badge) * on_plate)
    gear.fill(at, color, 0.0001 * fractal(p, 300, 2) + 0.0008 * edge(badge) * on_plate, 0.22 + 0.1 * fractal(p, 180, 2), 1.0)


def paint_epaulette(gear: Atlas) -> None:
    at, p, _, c = gear.select('epaulette')
    board = np.abs(c[:, 2]) > 0.5e-3
    rows = np.abs(np.sin(c[:, 0] * 3 + c[:, 1] * 600))
    color = np.where(board[:, None], flat(BRASS, p, 0.08, 140), blend(flat(rgb(0xC8992E), p, 0.08, 60), BRIGHT_BRASS, 0.55 * rows))
    rough = np.where(board, 0.2, 0.34 - 0.08 * rows)
    gear.fill(at, color, np.where(board, 0.0002 * fractal(p, 220, 2), 0.0005 * rows), rough, 1.0)


def paint_plume(gear: Atlas) -> None:
    """Red feathers with a white foot, like a shaving brush."""
    at, p, _, c = gear.select('plume')
    on_shaft = c[:, 2] > 0
    t = np.clip(c[:, 1] / np.where(on_shaft, c[:, 2], 1.0), 0, 1)
    fiber = np.abs(np.sin(c[:, 0] * 2200))
    foot = edge(0.22 - t, 0.06) * on_shaft
    color = blend(flat(SCARLET, p, 0.05, 50), WHITE, foot)
    color *= (0.88 + 0.16 * fiber)[:, None]
    gear.fill(at, color, 0.0005 * fiber - 0.0003 * bell(t - 0.5, 0.5), 0.70 + 0.1 * fiber, extra=0.32)


def paint_shako(gear: Atlas) -> None:
    """White shell with a scarlet band, a gold rim band and a star badge up front."""
    _, p, n, _ = gear.select('shell')
    x, y, z = p.T
    azimuth = np.arctan2(y - HELMET[1], x - HELMET[0])
    base = HELMET[2] + rim_base(azimuth) + 0.007
    t = np.clip((z - base) / HAT_HEIGHT, 0, 1)
    rim_gold = line(t - 0.07, 0.05)
    scarlet_band = line(t - 0.38, 0.11)
    color = blend(flat(WHITE, p, 0.03, 40), SCARLET, scarlet_band)
    front = np.where(y < HELMET[1] - 0.02, 1.0, 0.0)
    badge = star(np.where(front > 0, x, 9), (t - 0.62) * HAT_HEIGHT, 0.028)
    color = blend(color, BRASS, np.maximum(rim_gold, edge(badge) * front))
    color = blend(color, BRIGHT_BRASS, edge(badge - 0.004) * front)
    gold = np.maximum(rim_gold, edge(badge) * front)
    fill_shell(gear, color, 0.0008 * rim_gold + 0.0006 * edge(badge - 0.004) * front, 0.16 + 0.10 * gold, metal=gold)
    paint_helmet_lining(gear, rgb(0x241C24))


def paint_visor(gear: Atlas) -> None:
    at, p, _, _ = gear.select('mask')
    color = flat(rgb(0x120F16), p, 0.04, 80)
    gear.fill(at, color, 0.0001 * fractal(p, 200, 2), 0.05)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_coat(wear)
    paint_lining(wear)
    paint_collar(wear)
    paint_belt(wear)
    paint_trousers(wear)
    paint_brass(gear)
    paint_epaulette(gear)
    paint_plume(gear)
    paint_shako(gear)
    paint_visor(gear)
    paint_straps(wear, rgb(0x241C24), BRASS)
    paint_gloves(wear, WHITE, rgb(0xE6C89A))
    paint_scrunchie(wear, BRASS, BRIGHT_BRASS)
    paint_skin(wear)
    paint_skate(gear, SkatePaint(leather=WHITE, crease=rgb(0xD8CDB8), counter=CREAM, stay=SCARLET, thread=BRASS, badge=BRASS, badge_rim=SCARLET, scuff=rgb(0xB9AE9C),
                                 tongue=CREAM, label=SCARLET, sole=rgb(0x2A2026), welt=CREAM, heel=rgb(0x2A2026), lace=SCARLET, lace_shade=DEEP_SCARLET,
                                 metal=rgb(0xE3C684), wheel=BRASS, tread=rgb(0x8A5A22), ring=CREAM, hub=CREAM, stopper=SCARLET, gloss=0.08))
