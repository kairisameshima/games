import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import Figure
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

# Silver chainmail for the primary set; alt.py swaps it to Liquid Gold.
CHROME, CHROME_SHADE = rgb(0xCDD4E2), rgb(0x5C6478)
ACCENT = rgb(0xE81C78)


def mirror_tiles(around: np.ndarray, along: np.ndarray, pitch: float) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Rows of small angled mirror tiles, each catching the light its own way."""
    row = np.floor(along / pitch)
    shift = 0.5 * (row % 2)
    u = (around / pitch + shift) % 1 - 0.5
    v = (along / pitch) % 1 - 0.5
    grout = np.maximum(np.abs(u), np.abs(v))
    tile = step(0.46, 0.41, grout)
    cell = np.floor(around / pitch + shift) * 53.7 + row * 17.3
    r1, r2, r3 = (np.modf(np.sin(cell * k + k) * 43758.5)[0] % 1 for k in (1.0, 2.3, 3.7))
    height = tile * (0.0004 + (u * (r1 - 0.5) + v * (r2 - 0.5)) * 0.0040)
    return tile, r3, height


def paint(wear: Atlas, gear: Atlas) -> None:
    # Mirror tiles over the whole suit: the draped halter above, the flares below, wrapped around each leg.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    around = np.where(f.leg, f.outseam, np.arctan2(f.x, -f.y - 0.02) * 0.14)
    tile, flicker, bump = mirror_tiles(around, f.z, 0.038)
    glint = 0.30 + 0.70 * flicker
    color = blend(np.broadcast_to(CHROME_SHADE, p.shape), CHROME, tile * glint)
    wear.fill(at, color, bump, 0.20, metal=0.35 + 0.55 * tile, extra=0.10)

    plain(wear, 'collar', ACCENT, 0.18, 0.55)
    plain(wear, 'belt', ACCENT, 0.22, 0.85)
    plain(wear, 'strap', CHROME_SHADE, 0.80)
    plain_helmet(gear, CHROME, ACCENT, CHROME_SHADE)
    plain(gear, 'clasp', ACCENT, 0.16, 0.85)

    at, p, _, _ = gear.select('chain')
    shimmer = fractal(p, 300, 2)
    gear.fill(at, np.broadcast_to(CHROME, p.shape) * (0.85 + 0.30 * shimmer)[:, None], 0.0006 * shimmer, 0.16, metal=0.90)

    paint_gloves(wear, CHROME_SHADE, ACCENT)
    paint_scrunchie(wear, CHROME_SHADE, ACCENT)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC8185A), lids=rgb(0x5C6478), ink=rgb(0x201A28), polish=ACCENT))
    paint_skate(gear, SkatePaint(leather=CHROME, crease=CHROME_SHADE, counter=CHROME, stay=ACCENT, thread=rgb(0xE9EDF6), badge=ACCENT, badge_rim=CHROME_SHADE,
                                 scuff=CHROME_SHADE, tongue=CHROME, label=ACCENT, sole=CHROME_SHADE, welt=rgb(0xE9EDF6), heel=CHROME_SHADE, lace=CHROME,
                                 lace_shade=CHROME_SHADE, metal=rgb(0xE9EDF6), wheel=ACCENT, tread=CHROME_SHADE, ring=CHROME, hub=ACCENT, stopper=ACCENT,
                                 gloss=0.16, shine=0.6))
