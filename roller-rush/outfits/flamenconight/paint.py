import numpy as np

from atlas import SKIN, Atlas, blend, fractal, rgb, step
from designs import Figure, creases, flat, line
from outfits.shared.uniform_paint import net, petals, plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

SCARLET, WINE = rgb(0xD0142A), rgb(0x6A0A18)
BLACK, ONYX, GOLD, DARK_GOLD = rgb(0x15111A), rgb(0x2A2430), rgb(0xE8AE4E), rgb(0x8E5A22)
PETAL, PETAL_DEEP = rgb(0xE8243C), rgb(0x7E0C1C)


def dots(u: np.ndarray, v: np.ndarray, pitch: float, radius: float) -> np.ndarray:
    """Rows of dots, every other one shifted by half a step."""
    row = np.floor(v / pitch)
    a = (u / pitch + 0.5 * (row % 2)) % 1 - 0.5
    return step(radius + 0.0006, radius - 0.0006, np.hypot(a * pitch, (v / pitch - row - 0.5) * pitch))


def paint(wear: Atlas, gear: Atlas) -> None:
    # The bodice is black lace: small punched holes over a satin ground, darker in its folds.
    at, p, n, c = wear.select('suit')
    f = Figure(p, n)
    holes = dots(np.arctan2(f.x, -f.y - 0.02) * 0.116, f.z, 0.015, 0.0030)
    seam = np.maximum(line(f.ax - 0.040 - 0.20 * np.abs(f.z - 1.01), 0.0011), line(f.x, 0.0011) * ~f.front)
    color = blend(flat(BLACK, p, 0.06, 70), ONYX, 0.55 * holes)
    wear.fill(at, color, creases(p, f, 0.0008) - 0.0016 * holes - 0.0006 * seam, 0.18, metal=0.05, extra=0.58)
    at, p, _, _ = wear.select('skirt')
    wear.fill(at, flat(BLACK * 0.92, p, 0.08, 40), 0.0, 0.24, extra=0.55)
    # Ruffles are scarlet, darker in their folds, with black dots, same as the daytime dress.
    at, p, _, c = wear.select('frill')
    fold = fractal(p * [1, 1, 0.3], 50, 3)
    color = np.broadcast_to(SCARLET, p.shape) * (0.86 + 0.24 * fold)[:, None]
    wear.fill(at, blend(color, BLACK, dots(c[:, 0], c[:, 1] + 0.004, 0.0215, 0.0056)), 0.0004 * fold, 0.44, extra=0.7)
    plain(wear, 'lining', BLACK, 0.38)
    petals(wear, PETAL_DEEP, PETAL)
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    wear.fill(at, net(p, SKIN, BLACK, f.outseam, f.z, 0.013), 0.0, 0.50, extra=0.3)
    plain(wear, 'collar', BLACK, 0.32)
    plain(wear, 'belt', BLACK, 0.24)
    plain(wear, 'trousers', BLACK, 0.48)
    plain(wear, 'strap', BLACK, 0.76)
    # The comb is pierced, so it is dark between its bars; everything else in this bucket (bangles, pendant) is solid gold.
    at, p, _, _ = gear.select('clasp')
    tall = p[:, 2] > 1.6
    spoke = np.abs(np.sin(np.arctan2(p[:, 0], p[:, 2] - 1.62) * 11))
    bars = np.where(tall, step(0.25, 0.45, spoke), 1.0)
    gear.fill(at, blend(np.broadcast_to(DARK_GOLD * 0.6, p.shape), GOLD, bars), 0.0010 * bars, 0.15, metal=0.4 + 0.6 * bars)
    plain_helmet(gear, BLACK, GOLD, WINE)
    paint_gloves(wear, BLACK, ONYX)
    paint_scrunchie(wear, SCARLET, WINE)
    paint_skin(wear, look=MakeUp(lips=rgb(0xB01030), lids=rgb(0x3A1E26), ink=BLACK, polish=SCARLET))
    paint_skate(gear, SkatePaint(leather=BLACK, crease=ONYX, counter=BLACK, stay=SCARLET, thread=GOLD, badge=GOLD, badge_rim=BLACK, scuff=WINE, tongue=BLACK, label=GOLD, sole=BLACK,
                                 welt=GOLD, heel=BLACK, lace=SCARLET, lace_shade=WINE, metal=GOLD, wheel=BLACK, tread=ONYX, ring=GOLD, hub=GOLD, stopper=SCARLET, gloss=0.28))
