import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import flat, line
from outfits.shared.mirage_paint import BRONZE, DEEP_BROWN, TURQUOISE, sunburst
from outfits.shared.uniform_paint import filigree, plain, plain_helmet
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
    color = flat(RUST_PINK * np.array([0.96, 0.78, 0.70]), p, 0.05, 60) * ((0.90 + 0.20 * crush) * (0.68 + 0.32 * fold ** 0.8))[:, None]
    wear.fill(at, color, 0.0007 * crush + 0.0002 * fractal(p, 420, 2), 0.78, extra=0.6)


def paint_scarf(wear: Atlas) -> None:
    """The sand scarf around the helmet, gold with a fine rust curl."""
    at, p, _, _ = wear.select('frill')
    lace = filigree(p)
    wear.fill(at, blend(flat(GOLD_LACE, p, 0.06, 60), RUST_PINK, lace), 0.0006 * lace, 0.50, extra=0.6)


def paint_lace(wear: Atlas) -> None:
    """Gold lace, close enough to stay one light shape from afar: a solid scalloped rim, ribs that fan out from above, and rows of petal-shaped holes around a small sun."""
    at, p, _, c = wear.select('towel')
    across, rim, _ = c.T
    fan = np.arctan2(across, 0.105 - rim) / 0.105
    rib = np.abs((fan + 0.5) % 1 - 0.5)
    ribs = line(rib * 0.0095, 0.0009, SOFT) * step(0.0095, 0.0110, rim)
    arcs = np.max([line(rim - at_rim, 0.0010, SOFT) for at_rim in (0.0095, 0.0225, 0.0355)], 0)
    loops = line(np.hypot((across + 0.5) % 0.0074 - 0.0037, rim - 0.0050) - 0.0026, 0.0007, SOFT)
    reach = np.hypot(across, rim - 0.0290)
    clear = step(0.0135, 0.0145, reach)
    # Holes between two ribs and two arcs. Cloth of the same gold is left around each.
    petals = np.max([step(1, 0.8, np.hypot(rib * 0.0095 / 0.0030 - 1.58, (rim - at_rim) / 0.0044)) for at_rim in (0.0160, 0.0290, 0.0430)], 0) * clear
    sun = np.maximum(line(reach - 0.0078, 0.0012, SOFT), step(0.0094, 0.0100, reach) * step(0.0134, 0.0126, reach) * step(0.35, 0.60, np.cos(12 * np.arctan2(across, rim - 0.0290))))
    raised = np.maximum.reduce([arcs * clear, ribs * clear, loops, step(0.0024, 0.0018, rim), sun])
    pearl = step(0.0062, 0.0054, reach)
    gold = flat(GOLD_LACE, p, 0.05, 80) * (0.94 + 0.20 * raised)[:, None]
    color = blend(blend(gold, flat(RUST_PINK * 0.52, p, 0.05, 60), petals), rgb(0xF4E6C8), pearl)
    wear.fill(at, color, 0.0010 * raised - 0.0006 * petals + 0.0016 * np.sqrt(np.clip(1 - (reach / 0.0064) ** 2, 0, 1)) * pearl, 0.52 - 0.10 * raised + 0.16 * petals - 0.28 * pearl, metal=0.10 * (1 - petals), extra=0.15)


def paint_veils(wear: Atlas) -> None:
    """Soft dusty pink muslin, darker in its folds and paler toward the point."""
    at, p, _, c = wear.select('ribbon')
    fold, along = 0.5 + 0.5 * c[:, 0], np.clip(c[:, 1], 0, 1)
    color = blend(np.broadcast_to(RUST_PINK * 0.80 + rgb(0xF4E6C8) * 0.16, p.shape), RUST_PINK * 0.62 + rgb(0xF4E6C8) * 0.38, along)
    wear.fill(at, color * (0.74 + 0.26 * fold)[:, None], 0.0002 * fractal(p, 420, 2), 0.72, extra=0.4)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_top(wear)
    paint_underskirt(wear)
    paint_cloth(wear)
    paint_lace(wear)
    paint_scarf(wear)
    plain(wear, 'rope', GOLD_LACE, 0.34, 0.7)
    plain(wear, 'fin', TURQUOISE, 0.16, 0.0)
    paint_veils(wear)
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
