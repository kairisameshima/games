import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import flat, line
from outfits.shared.mirage_paint import BRONZE, DEEP_BROWN, TURQUOISE, sunburst
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin

RUST_PINK = rgb(0xC77D5E)
GOLD_LACE = rgb(0xD9A860)
# How softly a thread of lace ends, in metres.
SOFT = 0.0003


def paint_top(wear: Atlas) -> None:
    """A woven bronze sunburst crop top."""
    at, p, _, c = wear.select('suit')
    u, v, _ = c.T
    rays = sunburst(u - u.mean(), v - v.mean())
    color = blend(np.broadcast_to(BRONZE * 0.82, p.shape), BRONZE * 1.25, rays)
    wear.fill(at, color, 0.0008 * rays, 0.30, metal=0.6, extra=0.6)


def paint_underskirt(wear: Atlas) -> None:
    """The hidden briefs, in the same warm tone as the cloth above them."""
    at, p, _, _ = wear.select('trousers')
    wear.fill(at, flat(RUST_PINK, p, 0.06, 60), 0.0003 * fractal(p, 200, 2), 0.60, extra=0.5)


def paint_cloth(wear: Atlas) -> None:
    """Deep terracotta muslin, crushed along its folds."""
    at, p, _, c = wear.select('skirt')
    fold = 0.5 + 0.5 * np.clip(c[:, 1], -1, 1)
    crush = fractal(p * [1, 1, 0.16], 120, 3)
    color = flat(RUST_PINK * np.array([0.72, 0.60, 0.56]), p, 0.05, 60) * ((0.90 + 0.20 * crush) * (0.50 + 0.50 * fold ** 0.8))[:, None]
    wear.fill(at, color, 0.0007 * crush + 0.0002 * fractal(p, 420, 2), 0.78, extra=0.6)


def paint_lace(wear: Atlas) -> None:
    """Gold lace on dark net: picot loops along the rim, arcs and ribs that fan out from above, and a small sun in the middle of each swag."""
    at, p, _, c = wear.select('frill')
    across, rim, _ = c.T
    net = np.maximum(line((across + rim + 0.5) % 0.0060 - 0.0030, 0.00042, SOFT), line((across - rim + 0.5) % 0.0060 - 0.0030, 0.00042, SOFT))
    arcs = np.max([line(rim - at_rim, 0.0009, SOFT) for at_rim in (0.0105, 0.0235, 0.0365)], 0)
    fan = np.arctan2(across, 0.105 - rim)
    ribs = line(((fan / 0.105 + 0.5) % 1 - 0.5) * 0.0095, 0.0008, SOFT) * step(0.0095, 0.0110, rim)
    loops = line(np.hypot((across + 0.5) % 0.0074 - 0.0037, rim - 0.0060) - 0.0030, 0.0007, SOFT)
    seam = step(0.0026, 0.0020, rim)
    reach = np.hypot(across, rim - 0.0300)
    sun = np.maximum(line(reach - 0.0082, 0.0011, SOFT), step(0.0098, 0.0104, reach) * step(0.0170, 0.0160, reach) * step(0.35, 0.60, np.cos(12 * np.arctan2(across, rim - 0.0300))))
    clear = step(0.0172, 0.0180, reach)
    thread = np.maximum.reduce([0.62 * net * clear, arcs * clear, ribs * clear, loops, seam, sun])
    pearl = step(0.0060, 0.0052, reach)
    ground = flat(RUST_PINK * 0.40 + DEEP_BROWN * 0.20, p, 0.05, 60)
    color = blend(blend(ground, flat(GOLD_LACE, p, 0.05, 80), thread), rgb(0xF4E6C8), pearl)
    wear.fill(at, color, 0.0010 * thread + 0.0016 * np.sqrt(np.clip(1 - (reach / 0.0062) ** 2, 0, 1)) * pearl, 0.66 - 0.22 * thread - 0.38 * pearl, metal=0.12 * thread, extra=0.15)


def paint_streamers(wear: Atlas) -> None:
    """Sheer gauze in a dusty pink, paler toward its hem."""
    at, p, _, c = wear.select('ribbon')
    along = c[:, 1] / max(c[:, 1].max(), 1e-6)
    pale = rgb(0xF4E6C8)
    wear.fill(at, blend(np.broadcast_to(RUST_PINK * 0.72 + pale * 0.10, p.shape), RUST_PINK * 0.62 + pale * 0.34, along), 0.0, 0.62, extra=0.5)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_top(wear)
    paint_underskirt(wear)
    paint_cloth(wear)
    paint_lace(wear)
    plain(wear, 'rope', GOLD_LACE, 0.34, 0.7)
    plain(wear, 'fin', TURQUOISE, 0.16, 0.0)
    paint_streamers(wear)
    plain(wear, 'belt', DEEP_BROWN, 0.5)
    plain(wear, 'strap', DEEP_BROWN, 0.55)
    plain(gear, 'metal', BRONZE, 0.20, 1.0)
    plain(gear, 'clasp', BRONZE, 0.22, 1.0)
    plain(gear, 'chain', BRONZE, 0.20, 1.0)
    plain(wear, 'collar', BRONZE, 0.36)
    plain(gear, 'mask', TURQUOISE, 0.14, 0.4)
    plain_helmet(gear, BRONZE * 0.8, BRONZE, DEEP_BROWN)
    paint_knee_sleeves(wear, DEEP_BROWN, BRONZE)
    paint_caps(gear, BRONZE, BRONZE, rgb(0xF4E6C8))
    paint_gloves(wear, DEEP_BROWN, rgb(0x8C6A42))
    paint_scrunchie(wear, DEEP_BROWN, BRONZE)
    paint_skin(wear, look=MakeUp(lips=rgb(0xA8584C), lids=rgb(0x7A5438), ink=DEEP_BROWN, polish=BRONZE))
    paint_skate(gear, SkatePaint(leather=DEEP_BROWN, crease=rgb(0x6B4A24), counter=DEEP_BROWN, stay=BRONZE, thread=rgb(0xE8D8A8), badge=BRONZE,
                                 badge_rim=DEEP_BROWN, tongue=DEEP_BROWN, label=rgb(0xE8D8A8), sole=DEEP_BROWN, welt=rgb(0x6B4A24), heel=DEEP_BROWN,
                                 lace=rgb(0xE8D8A8), lace_shade=rgb(0x8C6A1E), metal=BRONZE, wheel=TURQUOISE, tread=DEEP_BROWN, ring=BRONZE,
                                 hub=DEEP_BROWN, stopper=DEEP_BROWN, gloss=0.12))
