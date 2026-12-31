import numpy as np

from atlas import Atlas, blend, rgb
from designs import Figure, creases, line
from outfits.shared.mirage_paint import BRONZE, DEEP_BROWN, LINEN, TURQUOISE, sand_linen, sunburst
from outfits.shared.uniform_paint import net, plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin

def paint_mantle(wear: Atlas) -> None:
    at, p, _, _ = wear.select('suit')
    x, _, z = p.T
    height = z - (1.042 - np.clip(x * 0.56, -0.082, 0.082))
    braid = line(np.abs(height - 0.058) - 0.034, 0.005)
    color = net(p, sand_linen(p), BRONZE * 0.50, x, height, mesh=0.023)
    wear.fill(at, blend(color, DEEP_BROWN, braid), 0.0008 * braid, 0.66, extra=0.7)


def paint_poncho(wear: Atlas) -> None:
    """Hand-crocheted open diamond net over the warm sand linen."""
    at, p, n, c = wear.select('cape')
    u, v, _ = c.T
    color = net(p, sand_linen(p), LINEN * 0.55, u, v, mesh=0.025)
    wear.fill(at, color, 0.0005 * np.sin(u * 900) * np.sin(v * 900), 0.58, extra=0.6)


def paint_pants(wear: Atlas) -> None:
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    wear.fill(at, sand_linen(p), creases(p, f, 0.0008), 0.70, extra=0.6)


def paint_badges(gear: Atlas) -> None:
    """The sun medallion and the plain buckle, both stamped bronze."""
    at, p, _, c = gear.select('clasp')
    u, v, _ = c.T
    rays = sunburst(u - u.mean(), v - v.mean())
    color = np.broadcast_to(BRONZE, p.shape) * (0.82 + 0.3 * rays)[:, None]
    gear.fill(at, color, 0.0010 * rays, 0.26, metal=1.0)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_mantle(wear)
    paint_poncho(wear)
    paint_pants(wear)
    plain(wear, 'frill', LINEN, 0.55, extra=0.6)
    plain(wear, 'belt', DEEP_BROWN, 0.55)
    plain(gear, 'sheath', DEEP_BROWN, 0.60)
    plain(gear, 'metal', BRONZE, 0.22, 1.0)
    plain(wear, 'strap', DEEP_BROWN, 0.60)
    plain(wear, 'collar', BRONZE, 0.36)
    plain(gear, 'mask', TURQUOISE, 0.14, 0.4)
    paint_badges(gear)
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
