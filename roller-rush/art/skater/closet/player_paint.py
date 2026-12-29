import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, creases, edge, flat, heart, hoops, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

BLACK, COAL, WHITE, SHADE = rgb(0x18161C), rgb(0x322E3A), rgb(0xF6F2F4), rgb(0xCFC6D0)
HOT, HOT_DEEP, PLUSH, SILVER = rgb(0xFF2E4E), rgb(0x9A1230), rgb(0xFFFAF8), rgb(0xD8DBE4)
SQUARE = 0.0265
# The middle of the plush face.
FACE = 1.098


def paint(wear: Atlas, gear: Atlas) -> None:
    # A black pinafore with a bib and two straps, over a striped jersey.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    down = np.where(f.sleeve, hoops(p), 1.34 - f.z)
    jersey = blend(flat(WHITE, p, 0.03, 60), HOT, edge(np.abs((down % 0.036) - 0.018) - 0.009))
    bib = np.minimum(np.where(f.front, 1.226, 1.190) - f.z, 0.080 + 0.22 * np.clip(1.226 - f.z, 0, 1) - f.ax)
    strap = 0.0125 - np.abs(f.ax - 0.058 - 0.10 * np.clip(f.z - 1.22, 0, 1))
    inside = np.where(f.sleeve, -1.0, np.maximum(bib, strap))
    dress = blend(flat(BLACK, p, 0.08, 60), WHITE, line(inside - 0.0045, 0.0006))
    mark = np.where(f.front & ~f.sleeve, heart(f.x / 0.026, (f.z - 1.150) / 0.026) * 0.026, -1)
    # The heart is broken.
    crack = line(f.x - 0.0045 * (np.abs(((f.z - 1.150) / 0.013) % 2 - 1) * 2 - 1), 0.0014)
    dress = blend(dress, HOT, edge(mark) * (1 - crack))
    cloth = edge(inside)
    wear.fill(at, blend(jersey, dress, cloth), creases(p, f, 0.0009) + 0.0012 * cloth, 0.76 - 0.16 * cloth, extra=0.7, light=0.25 * edge(mark) * (1 - crack))
    at, p, _, c = wear.select('skirt')
    u, v, total = c.T
    rise = v.max() - v
    board = (np.floor(u / total * 2 * np.round(total / SQUARE / 2)) + np.floor(rise / SQUARE)) % 2
    color = np.where(board[:, None] > 0.5, flat(BLACK, p, 0.06, 60), flat(WHITE, p, 0.03, 60))
    hem = edge(0.0085 - rise)
    wear.fill(at, blend(color, HOT, hem), 0.0005 * hem, 0.72, extra=0.7, light=0.35 * hem)
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    wear.fill(at, blend(flat(WHITE, p, 0.03, 60), BLACK, edge(np.abs((f.z % 0.048) - 0.024) - 0.012)), 0.0, 0.80, extra=0.7)
    plain(wear, 'collar', HOT, 0.60)
    plain(wear, 'belt', BLACK, 0.34)
    plain(wear, 'trousers', BLACK, 0.55)
    plain(wear, 'strap', BLACK, 0.80)
    at, p, _, _ = gear.select('clasp')
    gear.fill(at, flat(HOT, p, 0.05), 0.0, 0.12)
    plain(gear, 'chain', SILVER, 0.18, 1.0)
    at, p, n, c = gear.select('duck')
    kind = np.round(c[:, 0])
    pile = fractal(p, 380, 2)
    ax, z = np.abs(p[:, 0]), p[:, 2] - FACE
    color = blend(flat(PLUSH, p, 0.03), HOT, np.where(kind == 3, 0.80 * step(0.55, 0.85, -n[:, 1]), 0.45 * step(0.017, 0.009, np.hypot(ax - 0.058, z + 0.034)) * (n[:, 1] > 0)))
    color = color * (0.90 + 0.14 * pile)[:, None]
    color = np.where((kind == 1)[:, None], BLACK, np.where((kind == 2)[:, None], HOT, color))
    gear.fill(at, color, 0.0006 * pile * ((kind == 0) | (kind == 3)), np.where((kind == 0) | (kind == 3), 0.95, 0.10))
    # Black cups with a glowing ring.
    at, p, _, _ = gear.select('headset')
    cup = (np.abs(p[:, 0]) > 0.128) & (p[:, 1] > -0.07)
    ring = line(np.where(cup, np.hypot(p[:, 1] + 0.016, p[:, 2] - 1.514), 1) - 0.0315, 0.0034, 0.0008)
    gear.fill(at, blend(flat(BLACK, p, 0.06), HOT, ring), 0.0, 0.26, light=ring)
    plain_helmet(gear, BLACK, HOT, COAL)
    paint_gloves(wear, BLACK, COAL)
    paint_scrunchie(wear, HOT_DEEP, HOT)
    paint_skin(wear, look=MakeUp(lips=rgb(0xA8203C), lids=rgb(0x8A3448), ink=rgb(0x140F14), polish=BLACK))
    paint_skate(gear, SkatePaint(leather=BLACK, crease=COAL, counter=WHITE, stay=HOT, thread=WHITE, badge=HOT, badge_rim=WHITE, scuff=COAL, tongue=WHITE, label=HOT, sole=WHITE,
                                 welt=HOT, heel=BLACK, lace=WHITE, lace_shade=SHADE, metal=SILVER, wheel=HOT, tread=HOT_DEEP, ring=WHITE, hub=WHITE, stopper=HOT, gloss=0.14))
