import numpy as np

from atlas import Atlas, blend, fractal, rgb, step, stitches
from designs import Figure, creases, edge, flat, line
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

# Jet, dark garnet, crimson and warm antique gold: Velvet Thorn's own colours, swapped for Lilac Thorn's
# deep plum, lavender, pale orchid and cool silver in alt.py. Everything else stays as it is.
JET, GARNET, CRIMSON, GOLD = rgb(0x1A1420), rgb(0x4A0F22), rgb(0xA81B3C), rgb(0xC6933E)
DEEP_GOLD = GOLD * 0.70
BLACK = rgb(0x0C0A10)
BLUSH = CRIMSON + (np.ones(3) - CRIMSON) * 0.40

# Where the boned bodice runs, and the pitch of its channels.
BODICE_LOW, BODICE_HIGH = 0.945, 1.235
BONE_PITCH = 0.0300


def rose_field(x: np.ndarray, y: np.ndarray, size: float) -> np.ndarray:
    """Positive inside a small five-petal rose, in the same units as `size`."""
    best = size * 0.24 - np.hypot(x, y)
    for k in range(5):
        a = 2 * np.pi * k / 5
        cx, cy = 0.58 * size * np.cos(a), 0.58 * size * np.sin(a)
        best = np.maximum(best, size * 0.46 - np.hypot(x - cx, y - cy))
    return best


def lace_strip(x: np.ndarray, z: np.ndarray, centre_x: float, vine_amp: float, period: float, rose_every: float, rose_size: float) -> np.ndarray:
    """A wandering thorn vine with small barbs, and a rose wherever it loops back on itself."""
    local = x - centre_x
    vine_x = vine_amp * np.sin(z * 2 * np.pi / period)
    vine = line(local - vine_x, 0.0020)
    rose_z = np.round(z / rose_every) * rose_every
    rose = edge(rose_field(local - vine_x, z - rose_z, rose_size))
    quarter = period * 0.25
    frac = (z % quarter) / quarter
    side = np.where((np.floor(z / quarter).astype(int) % 2) == 0, 1.0, -1.0)
    barb = line(local - vine_x - side * 0.0085 * np.clip(1 - np.abs(frac - 0.5) * 2.6, 0, 1), 0.0014) * (np.abs(frac - 0.5) < 0.40)
    return np.maximum(np.maximum(vine, rose), barb * (1 - rose))


def paint_suit(wear: Atlas) -> None:
    """Black-cherry velvet with six raised, gold-stitched boning channels, and a rose-and-thorn lace
    panel down the centre front and along both princess seams."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    x, ax, z = f.x, f.ax, f.z
    panels = step(0.042, 0.062, ax) * step(0.140, 0.090, ax)
    velvet = blend(GARNET, CRIMSON, np.maximum(panels, step(1.128, 1.222, z)))
    color = blend(flat(JET, p, 0.07, 85), velvet, step(0.925, 1.004, z))
    height = 0.0010 * (fractal(p * [1, 1, 0.6], 340, 3) - 0.5)

    on_bodice = step(BODICE_LOW, BODICE_LOW + 0.02, z) * step(BODICE_HIGH, BODICE_HIGH - 0.02, z)
    channel = (ax - 0.010) % BONE_PITCH - BONE_PITCH / 2
    boning = line(channel, 0.0017) * on_bodice
    thread = stitches(np.abs(channel) - 0.0021, z, 0.0050, 0.0009) * on_bodice
    color = blend(color, JET + (np.ones(3) - JET) * 0.14, 0.55 * boning)
    color = blend(color, GOLD, thread)
    height += 0.0022 * boning + 0.0004 * thread

    peak_x = 0.066
    centre_mask = step(0.048, 0.034, ax) * step(BODICE_LOW - 0.01, BODICE_LOW + 0.03, z) * step(BODICE_HIGH + 0.01, BODICE_HIGH - 0.05, z) * f.front
    seam_mask = step(0.014, 0.008, np.abs(ax - peak_x)) * step(BODICE_LOW + 0.05, BODICE_LOW + 0.09, z) * step(BODICE_HIGH + 0.01, BODICE_HIGH - 0.02, z)
    centre_lace = lace_strip(x, z, 0.0, 0.016, 0.100, 0.055, 0.0145) * centre_mask
    seam_lace = lace_strip(ax, z, peak_x, 0.009, 0.080, 0.058, 0.0115) * seam_mask
    lace = np.maximum(centre_lace, seam_lace)
    color = blend(color, BLUSH, 0.82 * lace)
    height += 0.0014 * lace

    rough = np.clip(0.50 - 0.10 * boning - 0.06 * lace, 0.30, 0.56)
    metal = 0.30 * thread
    wear.fill(at, color, height + creases(p, f, 0.0006), rough, metal, extra=0.60 - 0.15 * lace)


def paint_trim(wear: Atlas) -> None:
    """Antique gold cord everywhere: the bust line, both legs, the glove tops. Black lace at the very top
    of the stockings, where the tape binds their lace band."""
    at, p, n, c = wear.select('collar')
    f = Figure(p, n)
    stocking_top = (~f.sleeve) & (p[:, 2] < 0.70)
    twist = 0.5 + 0.5 * np.sin(c[:, 0] * 900)
    gold = blend(np.broadcast_to(DEEP_GOLD, p.shape), np.broadcast_to(GOLD, p.shape), twist)
    lace = flat(BLACK, p, 0.05, 80)
    color = np.where(stocking_top[:, None], lace, gold)
    rough = np.where(stocking_top, 0.46, 0.22)
    metal = np.where(stocking_top, 0.0, 0.75)
    extra = np.where(stocking_top, 0.50, 0.30)
    wear.fill(at, color, 0.0002 * fractal(p, 260, 2), rough, metal, extra=extra)


def paint_ribbon(wear: Atlas) -> None:
    """Rich crimson satin for the back lacing and its bow. Above the helmet rim, the rosette: pleated
    loops deepening from a crimson curl to dark garnet at their pinched foot."""
    at, p, _, c = wear.select('ribbon')
    on_head = p[:, 2] > 1.30
    lace = flat(CRIMSON, p, 0.06, 70)
    along = np.clip(c[:, 1] / 0.050, 0, 1)
    rose = blend(flat(GARNET, p, 0.08, 90), BLUSH, step(0.30, 0.85, along))
    color = np.where(on_head[:, None], rose, lace)
    rough = np.where(on_head, 0.40, 0.26)
    extra = np.where(on_head, 0.55, 0.35)
    wear.fill(at, color, 0.0005 * fractal(p, 150, 2), rough, extra=extra)


def paint_tights(wear: Atlas) -> None:
    """Black opera gloves and black stockings with a back seam, deepening into a scalloped lace band
    just below their top."""
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    leg = ~f.sleeve
    top = 0.635
    seam = line(f.outseam, 0.0017) * leg
    band = step(top - 0.050, top - 0.044, p[:, 2]) * step(top, top - 0.006, p[:, 2]) * leg
    scallop = edge(0.010 * np.sin(f.turn * 16) - (top - p[:, 2] - 0.006), 0.003) * leg * step(top - 0.006, top - 0.018, p[:, 2])
    color = np.broadcast_to(BLACK, p.shape) * (0.90 + 0.10 * fractal(p, 200, 2))[:, None]
    color = blend(color, BLACK * 1.35, 0.5 * seam)
    color = blend(color, GARNET, 0.86 * band)
    color = blend(color, CRIMSON, scallop)
    color = blend(color, GOLD, line(p[:, 2] - top + 0.040, 0.002) * leg)
    rough = np.where(leg, 0.42, 0.30)
    extra = np.where(leg, 0.35, 0.55)
    wear.fill(at, color, 0.0004 * band + 0.0003 * scallop, rough, extra=extra)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_suit(wear)
    paint_trim(wear)
    paint_ribbon(wear)
    paint_tights(wear)
    plain(gear, 'clasp', GOLD, 0.20, 0.85)
    plain(gear, 'stud', rgb(0x0A0609), 0.30, 0.55)
    plain_helmet(gear, JET, GOLD, GARNET)
    paint_gloves(wear, BLACK, rgb(0x2A1F28))
    paint_scrunchie(wear, GARNET, CRIMSON)
    paint_skin(wear, look=MakeUp(lips=rgb(0x7A1B32), lids=rgb(0x3C1E30), ink=rgb(0x120E14), polish=rgb(0x6B0F24)))
    paint_skate(gear, SkatePaint(leather=JET, crease=rgb(0x2A2230), counter=rgb(0x201A26), stay=GOLD, thread=GOLD, badge=GOLD, badge_rim=GARNET,
                                 scuff=rgb(0x14101A), tongue=JET, label=GOLD, sole=rgb(0x120E16), welt=GOLD, heel=GARNET, lace=CRIMSON, lace_shade=GARNET,
                                 metal=GOLD, wheel=GARNET, tread=rgb(0x3A1420), ring=GOLD, hub=GOLD, stopper=CRIMSON, gloss=0.26, shine=0.3))
