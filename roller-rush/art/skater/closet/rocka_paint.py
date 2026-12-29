import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import SKIN, Atlas, blend, fractal, rgb, step
from closet.uniform_paint import plain
from designs import HELMET, Figure, creases, edge, flames, flat, rim_line
from recipes import MakeUp, SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

DRESS, DOT = rgb(0x17151A), rgb(0xF8F4EC)
RED, RED_DEEP = rgb(0xD8192C), rgb(0x8E0C1A)
FLAME, FLAME_HEART = rgb(0xFF7A1A), rgb(0xFFD24A)
CHROME, NYLON, TYRE = rgb(0xDCDFE6), rgb(0x1B1618), rgb(0x121114)


def polka(u: np.ndarray, v: np.ndarray, pitch: float, radius: float) -> np.ndarray:
    """Dots in rows, every other one shifted by half a step."""
    row = np.floor(v / pitch)
    a, b = ((u / pitch + 0.5 * (row % 2)) % 1 - 0.5) * pitch, (v / pitch - row - 0.5) * pitch
    return edge(radius - np.hypot(a, b))


def polka_around(p: np.ndarray, count: int, pitch: float, radius: float) -> np.ndarray:
    """`count` dots in every row around her body. They stay round where her waist brings them closer together."""
    x, y = p[:, 0], p[:, 1] + 0.020
    row = np.floor(p[:, 2] / pitch)
    turn = (np.arctan2(y, x) / (2 * np.pi) * count + 0.5 * (row % 2)) % 1 - 0.5
    return edge(radius - np.hypot(turn / count * 2 * np.pi * np.hypot(x, y), p[:, 2] - (row + 0.5) * pitch))


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    dots = polka_around(p, 20, 0.0300, 0.0068)
    wear.fill(at, blend(flat(DRESS, p, 0.05, 60), DOT, dots), creases(p, f, 0.0007), 0.55, extra=0.5)
    at, p, _, c = wear.select('skirt')
    wear.fill(at, blend(flat(DRESS, p, 0.05, 40), DOT, polka(c[:, 0], c[:, 1], 0.0460, 0.0112)), 0.0, 0.55, extra=0.5)
    at, p, _, c = wear.select('ribbon')
    wear.fill(at, blend(flat(RED, p, 0.05, 60), DOT, polka(c[:, 0], c[:, 1], 0.021, 0.0050)), 0.0, 0.55, extra=0.5)
    for coat, tint in (('frill', RED), ('lining', RED_DEEP)):
        at, p, _, _ = wear.select(coat)
        fold = fractal(p * [1, 1, 0.3], 50, 3)
        wear.fill(at, flat(tint, p, 0.04, 60) * (0.84 + 0.26 * fold)[:, None], 0.0005 * fold, 0.50, extra=0.6)
    # Sheer black nylons, dark where the leg turns away, with a seam up the back.
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    back = np.abs(np.abs(f.turn) - np.pi / 2) * f.reach
    seam = edge(0.0018 - back) * (n[:, 1] > 0)
    wear.fill(at, blend(blend(np.broadcast_to(SKIN, p.shape), NYLON, np.full(len(p), 0.62)), NYLON * 0.5, seam), 0.0, 0.40, extra=0.3)
    plain(wear, 'collar', RED, 0.40)
    plain(wear, 'belt', RED, 0.22)
    plain(wear, 'trousers', RED, 0.60)
    plain(wear, 'strap', TYRE, 0.80)
    plain(gear, 'clasp', CHROME, 0.14, 1.0)
    # Hot-rod flames lick up from the rim to the scarf.
    _, p, _, _ = gear.select('shell')
    rise = p[:, 2] - rim_line(p)
    tongue = flames(np.arctan2(p[:, 1] - HELMET[1], p[:, 0] - HELMET[0]) * 0.108, rise + 0.016, 0.0283, 0.088)
    # Yellow in the middle and orange along the edge, as they are airbrushed on a car.
    fire = blend(np.broadcast_to(FLAME, p.shape), FLAME_HEART, step(0.0015, 0.0070, tongue))
    fill_shell(gear, blend(blend(flat(DRESS, p, 0.03), fire, edge(tongue)), RED, edge(0.008 - rise)), 0.0, 0.10)
    paint_helmet_lining(gear, RED_DEEP)
    paint_gloves(wear, TYRE, NYLON)
    paint_scrunchie(wear, RED_DEEP, RED)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC01022), lids=rgb(0x9A7466), ink=rgb(0x100C0E), polish=rgb(0xC01022)))
    paint_skate(gear, SkatePaint(leather=DRESS, crease=TYRE, counter=RED, stay=RED, thread=DOT, badge=DOT, badge_rim=RED, scuff=rgb(0x4A464C), tongue=RED, label=DOT, sole=TYRE,
                                 welt=DOT, heel=TYRE, lace=DOT, lace_shade=rgb(0xC8C4C4), metal=CHROME, wheel=TYRE, tread=TYRE, ring=DOT, hub=CHROME, stopper=RED, gloss=0.20))
