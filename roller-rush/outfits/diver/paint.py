import numpy as np

from atlas import HELMET, Atlas, bell, blend, fractal, noise, rgb, step, stitches
from designs import Figure, creases, flat
from recipes import SkatePaint, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin, paint_straps

GAUGE_POINT = np.array([0.019, 0.0838, 1.1298])


def corselet_rim_point(azimuth: np.ndarray) -> np.ndarray:
    """Same closed rim curve as the cutter: lets the painter find the seam between the plate and its rolled edge."""
    x = 0.182 * np.sin(azimuth)
    y = -0.018 - 0.128 * np.cos(azimuth)
    z = 1.258 - 0.150 * np.clip(np.cos(azimuth), 0, None) ** 1.6 - 0.105 * np.clip(-np.cos(azimuth), 0, None) ** 1.6
    return np.stack([x, y, z], axis=-1)


RIM_SAMPLE = corselet_rim_point(np.linspace(0, 2 * np.pi, 200, endpoint=False))

IVORY = rgb(0xECE4D0)
SEAM_GREY = rgb(0x8C8070)
BRASS = rgb(0xD6A03E)
BRASS_DARK = rgb(0x8A6A2E)
BRASS_BRIGHT = rgb(0xF2D98A)
COPPER = rgb(0xC47042)
LEAD = rgb(0x34363B)
ROPE = rgb(0xC9A463)
GLASS = rgb(0x8FBFAE)
DARK_GLASS = rgb(0x122856)
GLOW = rgb(0xFFB25A)
LEATHER, LEATHER_DEEP = rgb(0x4A2F1C), rgb(0x2E1C10)
RUBBER, RUBBER_DEEP = rgb(0x7A2A1C), rgb(0x4A160E)
RED, RED_DEEP = rgb(0xD0202A), rgb(0x7A1018)
BOOT_LEATHER, BOOT_SOLE = rgb(0x241C16), rgb(0x1A1410)


def paint_suit(wear: Atlas) -> None:
    """Clean ivory canvas, warm grey double seams, one flat pocket on the right thigh."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    color = flat(IVORY, p, 0.045, 22)
    height = creases(p, f, 0.0018)

    # One flat pocket on the right thigh.
    on_pocket_leg = f.leg & (f.side < 0)
    po, pz = f.outseam, f.z - 0.60
    half_w, top, bottom = 0.046, 0.012, -0.086
    d_side = half_w - np.abs(po)
    d_top, d_bottom = top - pz, pz - bottom
    edge = np.minimum(d_side, np.minimum(d_top, d_bottom))
    seam = step(0.005, 0.0015, np.abs(edge)) * on_pocket_leg * (d_side > -0.01) * (d_top > -0.01) * (d_bottom > -0.01)
    flap = step(0.004, 0.0015, np.abs(pz - (top - 0.022))) * on_pocket_leg * (d_side > -0.01) * (pz < top) * (pz > bottom)
    pocket_line = np.maximum(seam, flap)
    color = blend(color, SEAM_GREY, 0.8 * pocket_line)
    height -= 0.0003 * pocket_line

    # Double seams: centre front and back, and the outer seam of every sleeve and leg.
    torso = (~f.sleeve) & (~f.leg)
    along = np.where(f.sleeve, f.seam, f.outseam)
    for offset in (0.0034, 0.0068):
        thread = stitches(np.abs(along) - offset, f.z, 0.0048, 0.0009) * (f.sleeve | f.leg)
        color = blend(color, SEAM_GREY, thread)
        height += 0.0004 * thread
    for offset in (0.0032, 0.0064):
        thread = stitches(f.ax - offset, f.z, 0.0048, 0.0009) * torso
        color = blend(color, SEAM_GREY, thread)
        height += 0.0004 * thread
    wear.fill(at, color, height, 0.65 + 0.06 * (fractal(p, 24, 3, 2) - 0.5), extra=0.5)


def paint_suit_collar(wear: Atlas) -> None:
    at, p, _, c = wear.select('collar')
    color = flat(IVORY, p, 0.05, 30)
    color = blend(color, SEAM_GREY, stitches(c[:, 1] - 0.0045, c[:, 0], 0.0045, 0.0009))
    wear.fill(at, color, 0.0004 * np.abs(np.sin(c[:, 0] * 800)), 0.7, extra=0.5)


def paint_belt(wear: Atlas) -> None:
    """Brown leather belt and gauntlet cuffs."""
    at, p, _, _ = wear.select('belt')
    color = flat(LEATHER, p, 0.12, 55)
    color = blend(color, LEATHER_DEEP, 0.3 * step(0.5, 0.8, fractal(p, 40, 3, 3)))
    wear.fill(at, color, 0.0005 * fractal(p, 120, 2), 0.52, extra=0.5)


def paint_straps_and_webbing(wear: Atlas) -> None:
    paint_straps(wear, LEATHER, BRASS * 0.8)


def paint_rope(wear: Atlas) -> None:
    at, p, _, c = wear.select('rope')
    u, v, _ = c.T
    twist = np.abs(np.sin((u * 3 + v) * 2200))
    color = flat(ROPE, p, 0.08, 30) * (0.85 + 0.25 * twist)[:, None]
    wear.fill(at, color, 0.0006 * twist, 0.72, extra=0.6)


def paint_sheath(gear: Atlas) -> None:
    at, p, _, c = gear.select('sheath')
    u, v, _ = c.T
    color = flat(LEATHER, p, 0.10, 45)
    color = blend(color, LEATHER_DEEP, 0.5 * step(0.4, 0.75, fractal(p, 70, 3, 4)))
    stitch = stitches(np.minimum(u, c[:, 2] - u) - 0.003, v, 0.0045, 0.0009)
    color = blend(color, rgb(0x8C7050), stitch)
    gear.fill(at, color, 0.0004 * stitch, 0.58, extra=0.4)


def paint_hose(gear: Atlas) -> None:
    """Signal-red corrugated rubber, the outfit's one accent colour."""
    at, p, _, c = gear.select('hose')
    _, v, _ = c.T
    rib = 0.5 + 0.5 * np.sin(v / 0.0021 * 2 * np.pi)
    color = flat(RED, p, 0.08, 40)
    color = blend(color, RED_DEEP, 0.4 * step(0.3, 0.8, rib))
    gear.fill(at, color, 0.0006 * rib, 0.5 - 0.1 * rib, extra=0.35)


def polished_metal(p: np.ndarray, n: np.ndarray, base: np.ndarray, rough: float) -> tuple[np.ndarray, np.ndarray]:
    """Even, polished metal: darker and rougher only down in the grooves."""
    groove = step(0.35, 0.72, 1 - np.abs(n[:, 2])) * step(0.4, 0.78, fractal(p, 46, 2, 13))
    bright = step(0.5, 0.86, fractal(p, 20, 2, 3)) * step(0.3, 0.75, n[:, 2])
    color = blend(np.broadcast_to(base, p.shape), BRASS_BRIGHT, 0.2 * bright)
    color = blend(color, BRASS_DARK, 0.4 * groove)
    return color, rough + 0.3 * groove


def paint_brass(gear: Atlas) -> None:
    """Flat polished brass, one colour: dark only where the rolled rim meets the plate and a thin centre seam."""
    at, p, n, _ = gear.select('brass')
    rim_dist = np.linalg.norm(p[:, None, :] - RIM_SAMPLE[None, :, :], axis=2).min(axis=1)
    rim_seam = step(0.015, 0.003, rim_dist)
    centre_seam = step(0.0012, 0.0002, np.abs(p[:, 0]))
    color = blend(np.broadcast_to(BRASS, p.shape), BRASS_DARK, 0.6 * rim_seam)
    color = blend(color, BRASS_DARK, 0.35 * centre_seam)

    # Tank gauge: an amber dial that glows after dark.
    face = np.hypot((p - GAUGE_POINT)[:, 0], (p - GAUGE_POINT)[:, 2])
    dial = step(0.0125, 0.0105, face) * step(0.0, 0.004, (p - GAUGE_POINT)[:, 1])
    needle = step(0.0012, 0.0006, np.abs((p - GAUGE_POINT)[:, 0] * 0.6 - (p - GAUGE_POINT)[:, 2] * 0.8)) * dial
    color = blend(color, rgb(0xF2EADB), 0.6 * dial)
    color = blend(color, rgb(0x2A1C10), needle)
    light = dial * (1 - needle)

    gear.fill(at, color, 0.0008 * dial, 0.30, metal=1.0, light=light)


def window_glass(p: np.ndarray, n: np.ndarray, centre: np.ndarray) -> np.ndarray:
    """Dark blue glass with one soft highlight at the upper left and a thin light rim at the lower right."""
    up_ref = np.array([0.0, 0.0, 1.0])
    plane_up = up_ref - n * (up_ref * n).sum(1, keepdims=True)
    plane_up /= np.linalg.norm(plane_up, axis=1, keepdims=True) + 1e-9
    plane_right = np.cross(n, plane_up)
    delta = p - centre
    u, v = (delta * plane_right).sum(1), (delta * plane_up).sum(1)
    radius = np.linalg.norm(delta, axis=1).max() if len(delta) else 1.0

    highlight = bell(np.hypot(u + 0.42 * radius, v - 0.42 * radius), 0.4 * radius)
    rim_band = bell(np.hypot(u, v) - radius * 0.9, radius * 0.12) * step(0.0, 0.2 * radius, u) * step(0.0, 0.2 * radius, -v)

    color = blend(np.broadcast_to(DARK_GLASS, p.shape), rgb(0xEAF4FF), 0.55 * np.clip(highlight, 0, 1))
    color = blend(color, rgb(0xCFE6FF), 0.4 * np.clip(rim_band, 0, 1))
    return color


def paint_porthole_glass(gear: Atlas) -> None:
    """The forehead and side windows are dark blue glass; the back window glows amber after dark."""
    at, p, n, _ = gear.select('porthole')
    on_head = p[:, 2] > 1.35
    is_front = on_head & (np.abs(p[:, 0]) < 0.025)
    is_left = on_head & ~is_front & (p[:, 0] > 0)
    is_right = on_head & ~is_front & (p[:, 0] <= 0)
    is_back = ~on_head

    color = np.broadcast_to(DARK_GLASS, p.shape).copy()
    for mask in (is_front, is_left, is_right):
        if mask.any():
            color[mask] = window_glass(p[mask], n[mask], p[mask].mean(0))

    pale = flat(GLASS, p, 0.04, 10)
    glint = step(0.6, 0.9, noise(p * [900, 900, 900], 1.0, 4))
    pale = blend(pale, rgb(0xFFFFFF), 0.35 * glint)
    color = np.where(is_back[:, None], pale, color)

    light = np.where(is_back, 1.0, 0.0)
    rough = np.where(is_back, 0.10, 0.05)
    gear.fill(at, color, 0.0002 * glint * is_back, rough, light=light)


def paint_belt_buckle(gear: Atlas) -> None:
    at, p, _, _ = gear.select('clasp')
    color, rough = polished_metal(p, np.broadcast_to([0, 0, 1.0], p.shape), BRASS, 0.3)
    gear.fill(at, color, 0.0006 * fractal(p, 150, 2), rough, 1.0)


def paint_lead_weights(gear: Atlas) -> None:
    """Dark lead blocks on the belt. Only overwrites that patch: `paint_boots` already painted the rest of 'metal'."""
    at, p, _, _ = gear.select('metal')
    is_weight = p[:, 2] > 0.6
    scuff = step(0.5, 0.8, fractal(p, 60, 3, 5))
    lead = blend(np.broadcast_to(LEAD, p.shape), rgb(0x44474E), 0.35 * scuff)
    color = np.where(is_weight[:, None], lead, gear.color[at])
    rough = np.where(is_weight, 0.6, gear.rough[at])
    metal = np.where(is_weight, 0.05, gear.metal[at])
    height = np.where(is_weight, 0.0004 * scuff, gear.height[at])
    gear.fill(at, color, height, rough, metal)


def paint_boots(gear: Atlas) -> None:
    paint_skate(gear, SkatePaint(
        leather=BOOT_LEATHER, crease=rgb(0x362A1E), counter=rgb(0x2A2018), stay=BRASS, thread=rgb(0x8C7050),
        badge=BRASS, badge_rim=BOOT_SOLE, scuff=rgb(0x55483A), tongue=BOOT_LEATHER, label=BRASS, sole=BOOT_SOLE,
        welt=rgb(0x4A3A28), heel=BOOT_SOLE, lace=rgb(0x3A2E22), lace_shade=BOOT_SOLE, metal=BRASS,
        wheel=RED, tread=RED_DEEP, ring=BRASS, hub=rgb(0xD8C8A8), stopper=rgb(0x2A2018),
    ))


def paint_helmet_shell(gear: Atlas) -> None:
    """Polished copper dome, brass only at the rim and the vent covers it shares this coat with."""
    at, p, n, _ = gear.select('shell')
    up = (p - HELMET) / np.linalg.norm(p - HELMET, axis=1, keepdims=True)
    polar = np.arccos(np.clip(up[:, 2], -1, 1)) / np.pi
    color = blend(np.broadcast_to(COPPER, p.shape), rgb(0xE8A878), 0.18 * step(0.3, 0.75, n[:, 2]) * step(0.5, 0.85, fractal(p, 22, 2, 3)))
    rim = step(0.74, 0.80, polar)
    color = blend(color, BRASS, 0.5 * rim)
    gear.fill(at, color, 0.0004 * rim, 0.30 - 0.05 * rim, metal=1.0)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_suit(wear)
    paint_suit_collar(wear)
    paint_belt(wear)
    paint_straps_and_webbing(wear)
    paint_rope(wear)
    paint_gloves(wear, RUBBER, RUBBER_DEEP)
    paint_scrunchie(wear, LEATHER, BRASS)
    paint_skin(wear)

    paint_helmet_shell(gear)
    paint_helmet_lining(gear, LEATHER)
    paint_brass(gear)
    paint_porthole_glass(gear)
    paint_belt_buckle(gear)
    paint_sheath(gear)
    paint_hose(gear)
    paint_boots(gear)
    paint_lead_weights(gear)
