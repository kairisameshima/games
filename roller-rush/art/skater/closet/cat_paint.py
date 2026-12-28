import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet.uniform_paint import fur, plain
from designs import flat, rim_line, edge
from recipes import MakeUp, SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

CREAM, GINGER, SOOT = rgb(0xFFF3E2), rgb(0xE07E2E), rgb(0x241C1C)
PINK, RED, GOLD = rgb(0xF59AAE), rgb(0xD02A3A), rgb(0xE8B23C)


def calico(p: np.ndarray, frequency: float = 13) -> np.ndarray:
    """Cream with large ginger and black patches."""
    color = blend(flat(CREAM, p, 0.04, 60), GINGER, step(0.52, 0.55, fractal(p, frequency, 2, 5)))
    return blend(color, SOOT, step(0.57, 0.60, fractal(p, frequency, 2, 23)))


def paint(wear: Atlas, gear: Atlas) -> None:
    for coat in ('suit', 'trousers'):
        at, p, _, _ = wear.select(coat)
        wear.fill(at, flat(SOOT, p, 0.08, 70), 0.0003 * fractal(p, 200, 2), 0.62, extra=0.7)
    at, p, _, _ = wear.select('fur')
    # Trims are cream. The tail is patched, with a black tip.
    tail = (p[:, 1] > 0.10) & (p[:, 2] > 0.86) & (p[:, 2] < 1.30)
    patched = blend(calico(p, 11), SOOT, step(0.150, 0.170, p[:, 0]))
    fur(wear, np.where(tail[:, None], patched, flat(CREAM, p, 0.04, 60)), at, p)
    at, p, _, _ = wear.select('lining')
    collar = p[:, 2] > 1.2
    knit = np.abs(np.sin(np.arctan2(p[:, 1] + 0.01, np.abs(p[:, 0]) - 0.073) * 26))
    stripes = step(-0.15, 0.15, np.sin(p[:, 2] * 2 * np.pi / 0.056))
    legs = blend(flat(CREAM, p, 0.04, 60), GINGER, stripes) * (0.84 + 0.16 * knit)[:, None]
    wear.fill(at, np.where(collar[:, None], RED, legs), 0.0010 * knit * ~collar, np.where(collar, 0.4, 0.92), extra=np.where(collar, 0.3, 0.9))
    plain(wear, 'belt', CREAM, 0.6)
    plain(wear, 'strap', SOOT, 0.8)
    plain(gear, 'clasp', GOLD, 0.2, 1.0)

    at, p, n, _ = gear.select('headset')
    inner = (n[:, 1] < -0.35) & (p[:, 1] < p[:, 1].mean() + 0.004)
    color = np.where((p[:, 0] > 0)[:, None], SOOT, GINGER)
    gear.fill(at, np.where(inner[:, None], PINK, color), 0.0006 * fractal(p, 300, 2), 0.8)
    _, p, _, _ = gear.select('shell')
    fill_shell(gear, blend(calico(p), SOOT, edge(0.010 - (p[:, 2] - rim_line(p)))), 0.0, 0.22)
    paint_helmet_lining(gear, SOOT)

    paint_gloves(wear, SOOT, PINK)
    paint_scrunchie(wear, RED * 0.6, RED)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC85868), lids=rgb(0xB06A3C), ink=SOOT, polish=RED))
    paint_skate(gear, SkatePaint(leather=CREAM, crease=rgb(0xD8C6AC), counter=GINGER, stay=SOOT, thread=GINGER, badge=RED, badge_rim=SOOT, tongue=CREAM, label=RED,
                                 sole=SOOT, welt=GINGER, heel=SOOT, lace=SOOT, lace_shade=SOOT, metal=GOLD, wheel=GINGER, tread=rgb(0x8A4A1A), ring=CREAM, hub=CREAM,
                                 stopper=PINK))
