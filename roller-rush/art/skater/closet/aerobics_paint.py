import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import HELMET, Atlas, blend, fractal, rgb, step
from closet.uniform_paint import plain
from designs import Figure, creases, edge, flat, line, rim_line
from recipes import MakeUp, SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

PINK, DEEP_PINK = rgb(0xFF2F8E), rgb(0xB8125E)
AQUA, DEEP_AQUA = rgb(0x18BFCB), rgb(0x0C7F92)
LEMON, DEEP_LEMON = rgb(0xFFE13C), rgb(0xD9A81E)
VIOLET, WHITE, SILVER = rgb(0x6B35E0), rgb(0xFBF9F6), rgb(0xD8DAE0)
# Diagonal slashes across the leotard: middle and half width in metres along the slant, and colour.
SLASHES = ((0.030, 0.026, AQUA), (0.074, 0.012, LEMON), (0.102, 0.009, VIOLET))
SLANT = np.radians(38)
# Her tights end under the belt.
TIGHTS_TOP = 1.010
# Rows and columns of the confetti on the helmet.
CONFETTI = (4, 11)


def paint_leotard(wear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    # Mirrored behind, so that every slash meets its other half at her side.
    across = (f.z - 1.085) * np.cos(SLANT) + f.x * np.sin(SLANT)
    color = flat(PINK, p, 0.03, 60)
    for middle, half, tint in SLASHES:
        color = blend(color, tint, edge(half - np.abs(across - middle)))
    wear.fill(at, blend(color, WHITE, line(across - SLASHES[0][0] + SLASHES[0][1] + 0.004, 0.0024)), creases(p, f, 0.0005), 0.24, extra=0.65)


def paint_warmers(wear: Atlas) -> None:
    """Ribbed knit: warmers with two stripes near the knee, and a lemon band on each wrist."""
    at, p, n, _ = wear.select('lining')
    f = Figure(p, n)
    ribs = 0.5 + 0.5 * np.cos(f.turn * 44)
    knit = fractal(p, 420, 2)
    stripe = edge(0.008 - np.abs(p[:, 2] - 0.386)) + edge(0.005 - np.abs(p[:, 2] - 0.364))
    warmer = blend(blend(flat(PINK, p, 0.05, 70), DEEP_PINK, 0.18 * (1 - ribs)), WHITE, stripe)
    color = np.where(f.sleeve[:, None], flat(LEMON, p, 0.05, 70), warmer)
    wear.fill(at, np.clip(color * (1.04 + 0.14 * knit)[:, None], 0, 1), 0.0011 * ribs + 0.0005 * knit, 0.92, extra=1.0)


def paint_tights(wear: Atlas) -> None:
    """Opaque and glossy, drawn on her skin, so that nothing can come through them."""
    at, p, n, _ = wear.select('skin')
    f = Figure(p, n)
    leg = edge(TIGHTS_TOP - f.z) * ~f.sleeve
    # Glossy cloth over a round leg shows a narrow bright streak down the front and a softer one behind, and deepens toward the sides.
    sheen = 0.55 * np.exp(-((f.turn + np.pi / 2 - 0.35) / 0.30) ** 2) + 0.38 * np.exp(-((f.turn - np.pi / 2 + 0.35) / 0.34) ** 2)
    sheen = (sheen + 0.10) * step(0.94, 0.84, f.z)
    wear.color[at] = blend(wear.color[at], blend(flat(AQUA, p, 0.03, 50), WHITE, sheen), leg)
    wear.rough[at] += (0.22 - wear.rough[at]) * leg
    wear.height[at] *= 1 - leg


def paint_helmet(gear: Atlas) -> None:
    """White with confetti: bars, rings and zigzags at odd angles."""
    _, p, _, _ = gear.select('shell')
    q = p - HELMET
    rows, columns = CONFETTI
    high = (np.arcsin(np.clip(q[:, 2] / np.linalg.norm(q, axis=1), -1, 1)) / (np.pi / 2)) * rows
    row = np.floor(high)
    around = (np.arctan2(q[:, 0], -q[:, 1]) / (2 * np.pi) + 0.5 + 0.03 * row) * columns
    column = np.floor(around)
    odds = np.random.default_rng(8).random((4, rows * 4, columns + 1))
    pick = odds[:, (row.astype(int) + rows) % (rows * 4), column.astype(int) % columns]
    reach = np.linalg.norm(q[:, :2], axis=1)
    u, v = (around - column - 0.5) * 2 * np.pi * reach / columns, (high - row - 0.5) * 0.14 * (np.pi / 2) / rows
    lean = pick[0] * np.pi
    s, t = u * np.cos(lean) + v * np.sin(lean), v * np.cos(lean) - u * np.sin(lean)
    zigzag = np.abs(np.abs(((s / 0.016) % 1) - 0.5) * 0.016 - 0.0040 - t)
    marks = (np.minimum(0.0170 - np.abs(s), 0.0048 - np.abs(t)), 0.0034 - np.abs(np.hypot(s, t) - 0.0100), np.minimum(0.0038 - zigzag, 0.0200 - np.abs(s)))
    mark = np.select([pick[1] < 0.34, pick[1] < 0.62], marks[:2], marks[2])
    tint = np.array([PINK, AQUA, LEMON, VIOLET])[(pick[2] * 4).astype(int)]
    color = blend(flat(WHITE, p, 0.03), tint, edge(mark) * (row < rows - 1))
    fill_shell(gear, blend(color, PINK, edge(0.011 - (p[:, 2] - rim_line(p)))), 0.0, 0.14)
    paint_helmet_lining(gear, VIOLET)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_leotard(wear)
    paint_warmers(wear)
    plain(wear, 'collar', WHITE, 0.50)
    at, p, _, _ = wear.select('belt')
    wear.fill(at, flat(WHITE, p, 0.05, 90), 0.0005 * np.sin(p[:, 2] * 1800), 0.55, extra=0.4)
    at, p, _, _ = wear.select('towel')
    loops = fractal(p, 500, 2)
    band = p[:, 2] - p[:, 2].mean()
    color = blend(np.broadcast_to(LEMON, p.shape), PINK, edge(0.0065 - np.abs(band)))
    wear.fill(at, color * (0.84 + 0.22 * loops)[:, None], 0.0012 * loops, 0.95, extra=1.0)
    plain(gear, 'clasp', SILVER, 0.16, metal=0.9, extra=0.0)
    paint_helmet(gear)
    paint_gloves(wear, WHITE, PINK)
    paint_scrunchie(wear, LEMON, PINK)
    paint_skin(wear, look=MakeUp(lips=rgb(0xE83A7A), lids=AQUA, ink=rgb(0x1E1A2A), polish=PINK))
    paint_tights(wear)
    paint_skate(gear, SkatePaint(leather=WHITE, crease=rgb(0xD8D2D6), counter=PINK, stay=VIOLET, thread=AQUA, badge=LEMON, badge_rim=PINK, scuff=rgb(0xC8C2C8), tongue=PINK, label=LEMON,
                                 sole=VIOLET, welt=AQUA, heel=DEEP_AQUA, lace=LEMON, lace_shade=DEEP_LEMON, wheel=PINK, tread=DEEP_PINK, ring=WHITE, hub=LEMON, stopper=AQUA))
