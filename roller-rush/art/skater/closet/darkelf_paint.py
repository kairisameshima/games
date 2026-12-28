import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, noise, rgb, step
from closet.uniform_paint import plain
from designs import Figure, edge, flat, line, rim_line
from recipes import Complexion, MakeUp, SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

GOLD, DARK_GOLD = rgb(0xE0B656), rgb(0x7E5A1E)
LEATHER, SILK, DEEP_SILK, JADE = rgb(0x221A2C), rgb(0x3E2A78), rgb(0x1E1440), rgb(0x22C488)
DUSK = Complexion(base=rgb(0x8C8296), shade=rgb(0x645A72), blush=rgb(0x8E6A88), bright=rgb(0xACA2B4), lids=rgb(0x4A2C66), freckle=rgb(0x766C82), fold=rgb(0xB0A0C0) * 1.1, sheen=rgb(0xCEC4D8), rouge=rgb(0x8E5A86))
PANEL_TOP, PANEL_LOW = 0.99, 0.56


def filigree(p: np.ndarray) -> np.ndarray:
    """1 on thin curling lines."""
    field = noise(p, 48, 6) + 0.35 * noise(p, 110, 2)
    return step(0.10, 0.04, np.abs((field * 5) % 1 - 0.5))


def paint_armor(wear: Atlas) -> None:
    at, p, _, _ = wear.select('suit')
    scroll = filigree(p)
    gem = np.where(p[:, 1] < -0.03, np.hypot(p[:, 0] / 0.8, p[:, 2] - 1.150) - 0.0125, 1.0)
    color = blend(flat(GOLD, p, 0.08, 90), DARK_GOLD, 0.8 * scroll)
    stone = edge(-gem)
    color = blend(color, JADE, stone)
    wear.fill(at, color, 0.0009 * (1 - scroll) + 0.0012 * stone, 0.24 - 0.12 * stone, metal=0.9 * (1 - stone), light=0.4 * stone)


def paint_silk(wear: Atlas) -> None:
    """Two panels that darken upward, with a gold border and a row of moons."""
    at, p, _, c = wear.select('skirt')
    u, v, total = c.T
    rim = np.minimum(np.minimum(u, total - u), v.max() - v)
    fall = np.clip((PANEL_TOP - p[:, 2]) / (PANEL_TOP - PANEL_LOW), 0, 1)
    color = blend(flat(DEEP_SILK, p, 0.05, 60), SILK, fall)
    across, height = u - total / 2, p[:, 2] - 0.680
    moon = np.minimum(0.022 - np.hypot(across, height), np.hypot(across - 0.010, height - 0.004) - 0.018)
    gold = np.maximum(line(rim - 0.006, 0.0034), edge(moon))
    color = blend(color, GOLD, gold)
    wear.fill(at, color, 0.0006 * gold, 0.36, metal=0.8 * gold, extra=0.4)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_armor(wear)
    paint_silk(wear)
    for coat in ('coat', 'tights'):
        at, p, n, _ = wear.select(coat)
        f = Figure(p, n)
        scroll = filigree(p) * edge(0.020 - np.abs(f.seam if coat == 'coat' else f.outseam))
        wear.fill(at, blend(flat(LEATHER, p, 0.14, 50), GOLD, scroll), 0.0006 * scroll, 0.46 - 0.2 * scroll, metal=0.8 * scroll, extra=0.3)
    plain(wear, 'collar', GOLD, 0.26, 0.9)
    plain(wear, 'belt', LEATHER, 0.40)
    plain(wear, 'trousers', DEEP_SILK, 0.40)
    plain(wear, 'strap', LEATHER, 0.80)
    at, p, _, _ = wear.select('fur')
    tip = step(0.11, 0.22, np.abs(p[:, 0]))
    wear.fill(at, blend(np.broadcast_to(DUSK.base, p.shape), DUSK.blush, 0.6 * tip) * (0.96 + 0.08 * fractal(p, 90, 2))[:, None], 0.0, 0.50, extra=0.4)
    at, p, _, _ = gear.select('clasp')
    scroll = filigree(p)
    gear.fill(at, blend(flat(GOLD, p, 0.08, 120), DARK_GOLD, 0.6 * scroll), 0.0006 * (1 - scroll), 0.22, 1.0)
    at, p, _, _ = gear.select('mask')
    gear.fill(at, flat(JADE, p, 0.10, 120), 0.0, 0.05, light=0.5)

    _, p, _, _ = gear.select('shell')
    rim = p[:, 2] - rim_line(p)
    gold = np.maximum(edge(0.016 - rim), filigree(p) * edge(0.046 - rim))
    fill_shell(gear, blend(flat(LEATHER, p, 0.05), GOLD, gold), 0.0005 * gold, 0.18 + 0.06 * gold, metal=gold)
    paint_helmet_lining(gear, LEATHER)

    paint_gloves(wear, LEATHER, DEEP_SILK)
    paint_scrunchie(wear, DARK_GOLD, GOLD)
    paint_skin(wear, look=MakeUp(lips=rgb(0x4E2458), lids=rgb(0x2E1A48), ink=rgb(0xE6E0F4), polish=GOLD), tone=DUSK)
    paint_skate(gear, SkatePaint(leather=LEATHER, crease=rgb(0x3A2E48), counter=LEATHER, stay=DEEP_SILK, thread=GOLD, badge=JADE, badge_rim=GOLD, scuff=rgb(0x443852), tongue=LEATHER, label=GOLD,
                                 sole=LEATHER, welt=GOLD, heel=LEATHER, lace=GOLD, lace_shade=DARK_GOLD, metal=GOLD, wheel=JADE, tread=rgb(0x146A4C), ring=GOLD, hub=LEATHER, stopper=SILK))
