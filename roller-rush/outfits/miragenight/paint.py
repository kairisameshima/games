import numpy as np

from atlas import Atlas, blend, fractal, rgb
from designs import flat
from outfits.shared.mirage_paint import BRONZE, DEEP_BROWN, TURQUOISE, sunburst
from outfits.shared.uniform_paint import filigree, plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin

RUST_PINK = rgb(0xC77D5E)
GOLD_LACE = rgb(0xD9A860)


def paint_top(wear: Atlas) -> None:
    """A woven bronze sunburst crop top."""
    at, p, _, c = wear.select('suit')
    u, v, _ = c.T
    rays = sunburst(u - u.mean(), v - v.mean())
    color = blend(np.broadcast_to(BRONZE * 0.82, p.shape), BRONZE * 1.25, rays)
    wear.fill(at, color, 0.0008 * rays, 0.30, metal=0.6, extra=0.6)


def paint_underskirt(wear: Atlas) -> None:
    """The hidden briefs, in the same warm tone as the petals above them."""
    at, p, _, _ = wear.select('trousers')
    wear.fill(at, flat(RUST_PINK, p, 0.06, 60), 0.0003 * fractal(p, 200, 2), 0.60, extra=0.5)


def paint_petals(wear: Atlas) -> None:
    """Scalloped rust-pink petals, with a gold lace curl along every edge."""
    at, p, _, _ = wear.select('skirt')
    lace = filigree(p)
    wear.fill(at, blend(flat(RUST_PINK, p, 0.06, 60), GOLD_LACE, lace), 0.0006 * lace, 0.52, extra=0.6)


def paint_lace_petal(wear: Atlas) -> None:
    """The contrast gold-lace petal."""
    at, p, _, _ = wear.select('frill')
    lace = filigree(p)
    wear.fill(at, blend(flat(GOLD_LACE, p, 0.06, 60), RUST_PINK, lace), 0.0006 * lace, 0.50, extra=0.6)


def paint_streamers(wear: Atlas) -> None:
    """Sheer gauze streamers fading from rust to gold."""
    at, p, n, c = wear.select('ribbon')
    along = c[:, 1] / max(c[:, 1].max(), 1e-6)
    wear.fill(at, blend(np.broadcast_to(RUST_PINK, p.shape), GOLD_LACE, along), 0.0, 0.40, extra=0.7)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_top(wear)
    paint_underskirt(wear)
    paint_petals(wear)
    paint_lace_petal(wear)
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
