"""Paint shared between outfits, and the classic look. Everything is a function of position on the skater, so patterns cross UV seams."""
import sys
from collections.abc import Callable
from pathlib import Path
from typing import NamedTuple

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
from atlas import (
    AMBER, ANKLE, BLUSH, CREAM, CRIMSON, DEEP_TEAL, ELBOW, EYE, FADED, FOOT_HEADING, GOLD, HELMET, INDIGO, INK, LIP, MOUTH, NAVY, NOSE, PALE_DENIM,
    RED, SHADE, SHOULDER, SKIN, TEAL, THREAD, WHITE, Atlas, bell, blend, fractal, heart, noise, rgb, seam_field, star, step, stitches,
)


class SkatePaint(NamedTuple):
    """Colours of a boot and what is bolted to it."""
    leather: np.ndarray = WHITE
    crease: np.ndarray = rgb(0xC9BCA6)
    counter: np.ndarray = CREAM * 0.97
    stay: np.ndarray = RED
    thread: np.ndarray = rgb(0xB9A88C)
    badge: np.ndarray = RED
    badge_rim: np.ndarray = NAVY
    scuff: np.ndarray = rgb(0xA8968A)
    tongue: np.ndarray = CREAM
    label: np.ndarray = RED
    sole: np.ndarray = INK
    welt: np.ndarray = CREAM
    heel: np.ndarray = rgb(0x2A2330)
    lace: np.ndarray = RED * 1.05
    lace_shade: np.ndarray = CRIMSON
    metal: np.ndarray = rgb(0xD0D3DA)
    wheel: np.ndarray = rgb(0xDB2038)
    tread: np.ndarray = rgb(0x7E2A34)
    ring: np.ndarray = CREAM
    hub: np.ndarray = CREAM
    stopper: np.ndarray = rgb(0xE79B2A)
    # Patent and metallic boots are shinier than leather.
    gloss: float = 0.0
    shine: float = 0.0


def paint_jacket(atlas: Atlas) -> None:
    at, p, n, _ = atlas.select('jacket')
    x, y, z = p.T
    sign = np.where(x >= 0, 1, -1)
    sleeve = (np.abs(x) - 0.128) * 0.93 + (z - 1.2) * 0.36 > 0
    axis = (ELBOW - SHOULDER) / np.linalg.norm(ELBOW - SHOULDER)
    arm = (np.stack([np.abs(x), y, z], 1) - SHOULDER) @ axis
    band = np.where(sleeve, arm - 0.078, 1.222 - z)
    color = blend(np.broadcast_to(GOLD, p.shape), AMBER, 0.55 * step(1.16, 1.0, z) * ~sleeve + 0.5 * step(0.1, 0.32, arm) * sleeve)
    color = color * (0.95 + 0.1 * fractal(p, 14, 3))[:, None]
    color = blend(color, RED, step(0.0308, 0.0298, np.abs(band)) - step(0.0212, 0.0202, np.abs(band)))
    color = blend(color, CREAM, step(0.0212, 0.0202, np.abs(band)))
    # Embroidered star on the back and a small one on the chest.
    height = np.zeros(len(p))
    for where, cx, cz, radius in ((n[:, 1] > 0.1, 0.0, 1.222, 0.082), (n[:, 1] < -0.1, 0.071, 1.222, 0.021)):
        field = np.where(where & ~sleeve, star(x - cx, z - cz, radius), -1)
        rim = radius * 0.13
        color = blend(color, NAVY, step(-rim * 1.05, -rim * 0.95, field))
        color = blend(color, CREAM, step(-0.0006, 0.0006, field))
        color = blend(color, RED, step(rim - 0.0006, rim + 0.0006, field))
        thread = np.sin((x + z) * 4200) * 0.00005
        height += step(-rim * 1.1, -rim * 0.8, field) * (0.0007 + thread)
    distance, along = seam_field('jacket', p)
    height -= 0.0011 * bell(distance, 0.0013)
    height += 0.0011 * (fractal(p, 95, 2, 5) - 0.5) * bell(distance, 0.013)
    for offset in (0.0048, 0.0082):
        thread = stitches(distance - offset, along)
        color = blend(color, GOLD * 0.8, 0.75 * thread)
        height += thread * 0.00025 - 0.00022 * bell(distance - offset, 0.0014)
    # Slanted welt pockets.
    front = (n[:, 1] < 0.1) & ~sleeve
    a, b = np.array([0.058, 1.128]), np.array([0.098, 1.046])
    q = np.stack([np.abs(x), z], 1)
    t = np.clip((q - a) @ (b - a) / ((b - a) @ (b - a)), 0, 1)
    gap = np.where(front, np.linalg.norm(q - a - t[:, None] * (b - a), axis=1), 1)
    height += 0.0012 * step(0.0085, 0.0075, gap) - 0.0022 * bell(gap, 0.0012)
    color = blend(color, NAVY, 0.8 * bell(gap, 0.0012))
    color = blend(color, AMBER * 0.86, stitches(gap - 0.0066, t * 0.09))
    # Creases gather where the arm bends and above the waistband.
    bend = bell(arm - 0.2, 0.05) * sleeve + 0.6 * bell(z - 1.03, 0.025) * ~sleeve
    crease = 1 - np.abs(noise(p * [1, 1, 1.9], 38, 9) * 2 - 1)
    height += 0.0011 * bend * crease ** 2 + 0.0004 * (fractal(p, 48, 2, 2) - 0.5)
    atlas.fill(at, color, height, 0.46 + 0.12 * (fractal(p, 30, 3, 4) - 0.5) + 0.12 * bell(distance, 0.004), extra=0.4)


def paint_ribs(atlas: Atlas) -> None:
    at, p, _, c = atlas.select('rib')
    u, v, around = c.T
    knit = np.abs(np.sin(np.pi * u / (around / np.round(around / 0.0052))))
    color = blend(np.broadcast_to(RED, p.shape), CRIMSON, 0.75 * (1 - knit))
    for low, high, where in ((0.034, 0.041, around > 0.55), (0.047, 0.054, around > 0.55), (0.030, 0.0365, (around > 0.3) & (around < 0.55)), (0.0215, 0.0285, around < 0.3)):
        stripe = step(low - 0.0006, low + 0.0006, v) * step(high + 0.0006, high - 0.0006, v) * where
        color = blend(color, CREAM * (0.8 + 0.2 * knit)[:, None], stripe)
    row = np.abs(np.sin(np.pi * v / 0.0024))
    color *= (0.93 + 0.12 * fractal(p, 260, 2))[:, None]
    atlas.fill(at, color, 0.0013 * knit ** 0.8 + 0.00018 * row, 0.86, extra=0.7)


def paint_zip(atlas: Atlas, metal: np.ndarray = rgb(0xE3C684), tape: np.ndarray = NAVY, thread: np.ndarray = GOLD) -> None:
    at, p, _, c = atlas.select('zip')
    u, v, _ = c.T
    middle = u - u.max() / 2
    teeth = step(0.0036, 0.0031, np.abs(middle))
    bite = np.sin(2 * np.pi * (v / 0.0036 + 0.5 * (middle > 0)))
    color = blend(np.broadcast_to(tape, p.shape), metal * (0.7 + 0.3 * step(-0.2, 0.4, bite))[:, None], teeth)
    stitch = stitches(np.abs(middle) - 0.0098, v, 0.0038)
    color = blend(color, thread, stitch)
    atlas.fill(at, color, 0.0011 * teeth * step(-0.3, 0.5, bite) + 0.0002 * np.sin((v + middle) * 5200) * (1 - teeth), 0.75 - 0.45 * teeth, teeth)


def denim(p: np.ndarray, fade: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    slub = noise(p * [1100, 1100, 70], 1.0, 3) * 0.6 + noise(p * [90, 90, 900], 1.0, 4) * 0.4
    color = blend(np.broadcast_to(INDIGO, p.shape), FADED, fade)
    color = color * (0.86 + 0.28 * slub)[:, None]
    twill = np.sin((p[:, 0] * 0.8 + p[:, 1] * 0.8 + p[:, 2]) * 2 * np.pi / 0.0021)
    return color, 0.00012 * twill + 0.0002 * slub


def paint_denim(atlas: Atlas) -> None:
    at, p, n, _ = atlas.select('denim')
    x, y, z = p.T
    side = np.abs(np.abs(x) - 0.082)
    fade = 0.5 * bell(side, 0.05) * bell(z - 0.79, 0.09) * (n[:, 1] < 0) + 0.55 * bell(side, 0.055) * bell(z - 0.885, 0.06) * (n[:, 1] > 0)
    whisker = np.sin((z + np.abs(x) * 0.55) * 260 + 2.5 * noise(p, 30)) * 0.5 + 0.5
    fade += 0.22 * whisker ** 3 * bell(z - 0.87, 0.045) * bell(np.abs(x) - 0.095, 0.05) * (n[:, 1] < 0.2)
    fade += 0.3 * (fractal(p, 22, 4, 7) - 0.45)
    color, height = denim(p, np.clip(fade, 0, 0.9))
    distance, along = seam_field('shorts', p)
    height += 0.0011 * step(0.0062, 0.0052, distance) - 0.001 * bell(distance, 0.0009)
    rub = step(0.0085, 0.004, distance) * noise(p, 420, 2)
    color = blend(color, PALE_DENIM, 0.5 * rub)
    # Four seams meet at the inseam, where the cut follows the mesh in a zigzag. Leave the thread out there.
    clear = step(0.052, 0.078, np.linalg.norm(p - [0, -0.02, 0.785], axis=1))
    for offset in (0.0022, 0.0049):
        thread = stitches(distance - offset, along, 0.0036, 0.00075) * clear
        color = blend(color, THREAD, thread)
        height += 0.0004 * thread
    # Centre seam and fly topstitching.
    for offset in (0.0022, 0.0049):
        thread = stitches(np.abs(x) - offset, z, 0.0036, 0.00075) * (z > 0.8) * clear
        color = blend(color, THREAD, thread)
        height += 0.0004 * thread
    height -= 0.0012 * bell(x, 0.0009) * (z > 0.8)
    height += 0.0012 * fractal(p, 34, 3, 11)
    atlas.fill(at, color, height, 0.82 - 0.06 * fade, extra=0.75)


def paint_denim_trim(atlas: Atlas, print_on: Callable[[np.ndarray, np.ndarray, np.ndarray], np.ndarray] | None = None) -> None:
    """Pockets and rolled hems. `print_on` gives the colour of a printed cloth, denim is the default."""
    at, p, _, c = atlas.select('denim_trim')
    u, v, around = c.T
    pocket = around < 0.2
    color, height = denim(p, np.where(pocket, 0.22 + 0.5 * bell(u - around / 2, 0.035) * bell(v - 0.05, 0.03) + 0.25 * (fractal(p, 40, 3, 8) - 0.5), 0))
    pale = PALE_DENIM * (0.86 + 0.24 * noise(p * [900, 900, 120], 1.0, 3))[:, None]
    color = np.where(pocket[:, None], color, pale)
    if print_on:
        color = print_on(u, p[:, 2], p)
    base = v[pocket].max() if pocket.any() else 0.11
    edge = np.minimum(np.minimum(u, around - u), np.minimum(v, base - v))
    for offset in (0.0028, 0.0056):
        thread = stitches(edge - offset, u + v, 0.0036, 0.00075) * pocket
        color = blend(color, THREAD, thread)
        height += 0.0004 * thread
    for offset in (0.0, 0.0042):
        arc = v - 0.052 - offset - 0.016 * np.abs(2 * u / around - 1) ** 1.5
        thread = stitches(arc, u, 0.0036, 0.0008) * pocket * (edge > 0.007)
        color = blend(color, THREAD, thread)
        height += 0.0004 * thread
    tab = pocket & (u < 0.0045) & (v > 0.022) & (v < 0.036)
    color[tab] = RED
    height += 0.0006 * tab
    thread = stitches(v - 0.034, u, 0.0036, 0.0008) * ~pocket
    color = blend(color, THREAD, thread)
    atlas.fill(at, color, height + 0.0008 * fractal(p, 70, 3, 5), 0.86, extra=0.75)


def paint_sock(atlas: Atlas, base: np.ndarray = WHITE, stripes: tuple[tuple[float, float, np.ndarray], ...] = ((0.372, 0.394, RED), (0.340, 0.362, TEAL))) -> None:
    at, p, _, c = atlas.select('sock')
    u, _, around = c.T
    z = p[:, 2]
    knit = np.abs(np.sin(np.pi * u / (around / np.round(around / 0.0056))))
    color = np.broadcast_to(base, p.shape) * (0.86 + 0.14 * knit)[:, None]
    for low, high, tint in stripes:
        stripe = step(low - 0.0012, low + 0.0012, z) * step(high + 0.0012, high - 0.0012, z)
        color = blend(color, tint * (0.8 + 0.2 * knit)[:, None], stripe)
    color *= (0.95 + 0.08 * fractal(p, 300, 2))[:, None]
    grime = step(0.25, 0.19, z) * fractal(p, 60, 3, 3)
    color = blend(color, rgb(0x9C8F86), 0.35 * grime)
    atlas.fill(at, color, 0.0010 * knit + 0.0002 * np.abs(np.sin(np.pi * z / 0.0026)), 0.9, extra=0.8)


def paint_knee_sleeves(atlas: Atlas, base: np.ndarray = rgb(0x2C2B40), piping_tint: np.ndarray = TEAL) -> None:
    at, p, _, c = atlas.select('neoprene')
    u, v, _ = c.T
    top = v.max()
    edge = np.minimum(v, top - v)
    holes = np.hypot((u / 0.0072 + 0.5 * (np.floor(v / 0.0062) % 2)) % 1 - 0.5, (v / 0.0062) % 1 - 0.5)
    dots = step(0.27, 0.18, holes) * (edge > 0.03)
    color = np.broadcast_to(base, p.shape) * (0.9 + 0.2 * fractal(p, 120, 2))[:, None]
    color = blend(color, INK, 0.8 * dots)
    piping = step(0.0022, 0.0014, np.abs(edge - 0.0215))
    color = blend(color, piping_tint, piping)
    color = blend(color, CREAM, stitches(edge - 0.0175, u))
    atlas.fill(at, color, -0.0007 * dots + 0.0007 * piping + 0.0003 * fractal(p, 200, 2), 0.82, extra=0.6)


def paint_caps(gear: Atlas, cap: np.ndarray = TEAL, plate: np.ndarray = TEAL, emblem: np.ndarray = CREAM, lit: bool = False) -> None:
    """Knee caps and the splints of the wrist guards. `lit` makes the emblem glow."""
    for name, tint in (('cap', cap), ('plate', plate)):
        at, p, _, c = gear.select(name)
        if not len(p):
            continue
        u, v, around = c.T
        radial = np.hypot((u - around / 2) / (around / 2), (v - v.max() / 2) / (v.max() / 2))
        scuff = step(0.52, 0.72, fractal(p * [1, 1, 2.4], 85, 4, 6)) * step(0.95, 0.35, radial)
        color = np.broadcast_to(tint, p.shape) * (0.94 + 0.1 * fractal(p, 25, 2))[:, None]
        color = blend(color, blend(np.broadcast_to(tint, p.shape), WHITE, np.full(len(p), 0.45)), 0.7 * scuff)
        height = -0.0003 * scuff
        mark = np.zeros(len(p))
        if name == 'cap':
            mark = step(-0.0005, 0.0005, star(u - around / 2, -(v - v.max() / 2), 0.017)) * (1 - 0.5 * scuff)
            color = blend(color, emblem, mark)
        rivet = np.min([np.hypot(u - around / 2 - a, v - v.max() / 2 - b) for a in (-0.042, 0.042) for b in (-0.056, 0.056)], axis=0) if name == 'cap' else np.ones(len(p))
        head = step(0.0048, 0.0042, rivet)
        color = blend(color, rgb(0xD5D8DE), head)
        gear.fill(at, color, height + 0.001 * head, 0.24 + 0.4 * scuff, head, light=mark * lit)


def paint_straps(atlas: Atlas, base: np.ndarray = rgb(0x2A2942), accent: np.ndarray = TEAL * 0.9) -> None:
    at, p, _, c = atlas.select('strap')
    u, v, _ = c.T
    web = np.abs(np.sin(np.pi * u / 0.0021)) * 0.6 + 0.4 * np.abs(np.sin(np.pi * v / 0.0011))
    color = np.broadcast_to(base, p.shape) * (0.75 + 0.35 * web)[:, None]
    wrist = p[:, 2] > 0.8
    middle = v - (v[wrist].max() / 2 if wrist.any() else 0)
    color = blend(color, accent, step(0.0042, 0.0034, np.abs(middle)) * (wrist & (np.abs(p[:, 0]) > 0.2)))
    atlas.fill(at, color, 0.0004 * web, 0.85, extra=0.5)


def paint_gloves(atlas: Atlas, back: np.ndarray = rgb(0x34324E), inside: np.ndarray = rgb(0x8C6A55)) -> None:
    at, p, n, _ = atlas.select('glove')
    palm = step(0.1, 0.5, -n[:, 0])
    pores = np.hypot((p[:, 1] * 260) % 1 - 0.5, (p[:, 2] * 260) % 1 - 0.5)
    color = blend(np.broadcast_to(back, p.shape), inside, palm) * (0.88 + 0.22 * fractal(p, 150, 3))[:, None]
    color = blend(color, back * 0.55, 0.6 * step(0.3, 0.2, pores) * (1 - palm))
    atlas.fill(at, color, -0.0004 * step(0.3, 0.2, pores) * (1 - palm) + 0.0008 * fractal(p, 160, 3) * palm, 0.72, extra=0.5)


def paint_scrunchie(atlas: Atlas, shade: np.ndarray = DEEP_TEAL, light: np.ndarray = TEAL) -> None:
    at, p, _, _ = atlas.select('scrunchie')
    fold = fractal(p, 180, 3)
    atlas.fill(at, blend(np.broadcast_to(shade, p.shape), light, fold), 0.001 * fold, 0.95, extra=0.9)


class Complexion(NamedTuple):
    """Colours of her skin. `fold` tints the places that little light reaches, and `sheen` is the highlight of a full make-up."""
    base: np.ndarray = SKIN
    shade: np.ndarray = SHADE
    blush: np.ndarray = BLUSH
    bright: np.ndarray = rgb(0xE2B193)
    lids: np.ndarray = rgb(0x8E4452)
    freckle: np.ndarray = rgb(0x8A4A2E)
    fold: np.ndarray = rgb(0xD98068) * 1.1
    sheen: np.ndarray = rgb(0xF0C6A6)
    rouge: np.ndarray = rgb(0xC9566F)


class MakeUp(NamedTuple):
    """A full face of make-up, with nail polish to match."""
    lips: np.ndarray
    lids: np.ndarray
    # Liner, and the small hearts under the eyes.
    ink: np.ndarray
    polish: np.ndarray


# Middle of each nail of the left hand at rest, the way it faces, and the way the finger points.
NAILS = np.array([
    [(0.3169, -0.0828, 0.8563), (0.482, -0.841, 0.244), (-0.216, -0.384, -0.898)], [(0.3381, -0.0490, 0.7915), (0.851, -0.465, -0.242), (-0.279, -0.011, -0.960)],
    [(0.3420, -0.0229, 0.7806), (0.958, -0.142, -0.249), (-0.249, 0.022, -0.968)], [(0.3465, 0.0065, 0.7902), (0.969, 0.071, -0.237), (-0.244, 0.113, -0.963)],
    [(0.3415, 0.0294, 0.8171), (0.797, 0.581, -0.164), (-0.294, 0.136, -0.946)],
])


def make_up(color: np.ndarray, p: np.ndarray, look: MakeUp, tone: Complexion) -> np.ndarray:
    """Shapes the face the way a make-up artist does: shade under the cheekbones, along the jaw and beside the nose, light on top of them."""
    ax, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]
    mirror = np.stack([ax, y, z], 1)
    face = z > 1.36
    front = face * (y < -0.05)
    ear, mouth = np.array([0.096, -0.035, 1.468]), np.array([0.054, -0.108, 1.448])
    share = np.clip((mirror - ear) @ (mouth - ear) / ((mouth - ear) @ (mouth - ear)), 0, 1)
    hollow = bell(np.linalg.norm(mirror - ear - share[:, None] * (mouth - ear), axis=1), 0.0115) * (1 - 0.45 * share)
    jaw = step(1.434, 1.404, z) * step(0.028, 0.06, ax)
    nose = bell(ax - 0.0125, 0.0036) * step(1.472, 1.482, z) * step(1.522, 1.506, z) * (y < -0.1)
    color = blend(color, tone.shade * 0.92, face * np.maximum.reduce([0.55 * hollow, 0.4 * jaw, 0.35 * nose]))
    color = blend(color, tone.rouge, 0.42 * bell(np.linalg.norm((mirror - [0.068, -0.095, 1.473]) * [0.8, 0.8, 1.5], axis=1), 0.016) * face)
    bridge = bell(ax, 0.0042) * step(1.468, 1.476, z) * step(1.516, 1.504, z) * (y < -0.11)
    color = blend(color, tone.sheen, face * np.maximum(0.45 * bridge, 0.5 * bell(np.linalg.norm((mirror - [0.066, -0.098, 1.489]) * [0.8, 0.8, 1.7], axis=1), 0.011)))

    smoke = bell(np.linalg.norm((mirror - EYE - [0.004, 0, 0.0165]) * [0.6, 0.6, 1.05], axis=1), 0.0165)
    under = bell(np.linalg.norm((mirror - EYE - [0.007, 0, -0.0165]) * [0.5, 0.5, 1.7], axis=1), 0.0075)
    color = blend(color, look.lids, face * np.maximum(0.8 * smoke, 0.5 * under))
    color = blend(color, look.ink, step(-0.0002, 0.0004, heart((ax - EYE[0] - 0.013) / 0.0084, (z - EYE[2] + 0.0322) / 0.0084) * 0.0084) * front)
    # The wing goes from the outer corner of the eye up and out, thinning toward its tip.
    along = np.clip(((ax - EYE[0] - 0.020) * 0.86 + (z - EYE[2] + 0.0005) * 0.51) / 0.0195, 0, 1)
    off = np.hypot(ax - EYE[0] - 0.020 - 0.0168 * along, z - EYE[2] + 0.0005 - 0.0099 * along)
    return blend(color, look.ink, step(0.0004, -0.0004, off - 0.0027 * (1 - along)) * front)


def nails(p: np.ndarray, n: np.ndarray) -> np.ndarray:
    """1 on the finger nails."""
    flip = np.stack([np.where(p[:, 0] < 0, -1.0, 1.0), np.ones(len(p)), np.ones(len(p))], 1)
    q, facing = p * flip, n * flip
    mask = np.zeros(len(p))
    for middle, out, along in NAILS:
        off = q - middle
        field = 1 - np.hypot(off @ along / 0.0068, off @ np.cross(along, out) / 0.0047)
        mask = np.maximum(mask, step(0.0, 0.14, field) * (np.abs(off @ out) < 0.006) * (facing @ out > 0.15))
    return mask


def paint_skin(atlas: Atlas, zinc: np.ndarray | None = None, socks: np.ndarray | None = None, top: np.ndarray | None = None, look: MakeUp | None = None,
               tone: Complexion = Complexion()) -> None:
    """`zinc` is sun cream on the nose and the cheeks. `socks` show between long trousers and the boots, and a `top` in the armholes of a vest."""
    at, p, n, _ = atlas.select('skin')
    x, y, z = p.T
    ax = np.abs(x)
    face = z > 1.36
    color = np.broadcast_to(tone.base, p.shape).copy()
    color = blend(color, tone.shade, 0.32 * (fractal(p, 16, 3) - 0.4))
    mirror = np.stack([ax, y, z], 1)
    cheek = bell(np.linalg.norm(mirror - [0.058, -0.108, 1.468], axis=1), 0.027) * face
    tip = bell(np.linalg.norm(p - NOSE, axis=1), 0.013) * face
    chin = bell(np.linalg.norm(p - [0, -0.118, 1.405], axis=1), 0.016) * face
    ear = step(0.094, 0.104, ax) * face
    color = blend(color, tone.blush, (0.46 * cheek + 0.42 * tip) * (0.3 if look else 1) + 0.18 * chin + 0.5 * ear)
    color = blend(color, tone.bright, face * (0.4 * bell(np.linalg.norm(p - [0, -0.135, 1.51], axis=1), 0.022) + 0.35 * bell(np.linalg.norm(mirror - [0.045, -0.115, 1.488], axis=1), 0.013)))
    # Lids carry a warm tint and a defined crease.
    lid = bell(np.linalg.norm((mirror - EYE - [0, 0, 0.019]) * [0.7, 0.6, 1.25], axis=1), 0.0135) * face
    color = blend(color, tone.lids, 0.55 * lid)
    line = bell(np.linalg.norm((mirror - EYE - [0.004, 0, -0.018]) * [0.55, 0.5, 1.5], axis=1), 0.008) * face
    color = blend(color, tone.shade, 0.35 * line)

    wide = np.clip(ax / 0.0325, 0, 1)
    centre = MOUTH[2] + 0.0032 * wide ** 2
    upper = 0.0088 * (1 - wide ** 2.2) * (1 - 0.22 * bell(ax, 0.0045)) + 0.0004
    lower = 0.0104 * (1 - wide ** 2.4) + 0.0004
    inside = np.where(z > centre, (z - centre) / upper, (centre - z) / lower)
    lips = step(1.1, 0.86, inside) * (ax < 0.0335) * (y < -0.085) * face
    lipstick = look.lips if look else LIP
    color = blend(color, np.where((z > centre)[:, None], lipstick * 0.86, lipstick * 1.08), 0.88 * lips)
    seam = bell(z - centre, 0.0011) * (ax < 0.034) * (y < -0.085) * face
    color = blend(color, rgb(0x5C2226), 0.75 * seam)

    if socks is not None:
        color = blend(color, socks, step(0.440, 0.436, z))
    if top is not None:
        rib = 0.9 + 0.1 * np.abs(np.sin(np.arctan2(x, -y - 0.02) * 90))
        color = blend(color, top * rib[:, None], step(0.0, 0.0012, 0.122 - (z - 1.2) * 0.387 - ax) * (z < 1.32) * (z > 0.85))
    speck = noise(p, 520, 21)
    freckle = step(0.83, 0.9, speck) * face * (bell(np.linalg.norm(mirror - [0.034, -0.125, 1.474], axis=1), 0.022) + 0.5 * tip)
    color = blend(color, tone.freckle, 0.6 * freckle)
    if zinc is not None:
        stripe = step(0.0085, 0.006, np.abs(z - 1.4735 - 0.004 * noise(p, 90, 8))) * step(0.066, 0.058, ax) * step(-0.075, -0.09, y) * face
        color = blend(color, zinc, 0.9 * stripe)
    hand = (ax > 0.28) & (z < 1.0)
    elbow = bell(np.linalg.norm(mirror - ELBOW - [0, 0.03, 0], axis=1), 0.03)
    color = blend(color, tone.blush, 0.3 * elbow)
    knuckle = hand * step(0.86, 0.80, z) * (0.5 + 0.5 * noise(p, 60, 3))
    color = blend(color, tone.blush, 0.28 * knuckle)
    color = blend(color, tone.blush, 0.25 * (z < 0.75) * (n[:, 1] > 0) * fractal(p, 26, 2, 4))
    polish = nails(p, n) if look else np.zeros(len(p))
    if look:
        color = blend(make_up(color, p, look, tone), look.polish, polish)
    ao = atlas.occlusion[at]
    color = blend(color, color * tone.fold, 0.35 * (1 - ao))
    pores = 0.00022 * (fractal(p, 620, 2, 2) - 0.5) * (1 - lips)
    crease = 0.0005 * np.abs(np.sin(x * 900 + 3 * noise(p, 200))) * lips
    rough = 0.5 - 0.1 * face * bell(np.linalg.norm(p - [0, -0.13, 1.5], axis=1), 0.035) - 0.2 * lips - 0.32 * polish + 0.08 * (fractal(p, 90, 2) - 0.5)
    atlas.fill(at, color, pores - crease, rough, extra=1.0)


def fill_shell(gear: Atlas, color: np.ndarray, height: np.ndarray | float, rough: np.ndarray | float, metal: np.ndarray | float = 0.0, light: np.ndarray | float = 0.0) -> None:
    """Paints the outside of the helmet as given, and foam where the shell curls inward."""
    at, p, n, _ = gear.select('shell')
    outward = ((p - HELMET + [0, 0, 0.03]) * n).sum(1) > 0.02
    foam = rgb(0x2B2838) * (0.85 + 0.3 * fractal(p, 260, 2))[:, None]
    gear.fill(at, np.where(outward[:, None], color, foam), np.where(outward, height, 0.0008 * fractal(p, 300, 2)), np.where(outward, rough, 0.95),
              np.where(outward, metal, 0.0), light=np.where(outward, light, 0.0))


def paint_helmet_lining(gear: Atlas, trim: np.ndarray = INK) -> None:
    for name, tint, rough in (('shell_trim', trim, 0.55), ('liner', rgb(0x34304A), 0.95), ('buckle', rgb(0x1A1822), 0.36)):
        at, p, _, _ = gear.select(name)
        gear.fill(at, np.broadcast_to(tint, p.shape) * (0.9 + 0.2 * fractal(p, 150, 2))[:, None], 0.0004 * fractal(p, 260, 2), rough)


def paint_helmet(gear: Atlas) -> None:
    _, p, _, _ = gear.select('shell')
    x, y, z = p.T
    ax = np.abs(x)
    color = np.broadcast_to(RED, p.shape) * (0.97 + 0.05 * fractal(p, 18, 2))[:, None]
    color = blend(color, CREAM, step(0.0172, 0.0166, ax))
    color = blend(color, CREAM, step(0.0262, 0.0256, ax) * step(0.0216, 0.0222, ax))
    # Roundel on the back, where the chase camera looks, and stars on the sides.
    disc = np.where(y > 0.05, np.hypot(x, (z - 1.572) * 1.06), 1)
    color = blend(color, NAVY, step(0.0288, 0.0282, disc))
    color = blend(color, CREAM, step(0.0258, 0.0252, disc) * step(0.0236, 0.0242, disc))
    color = blend(color, GOLD, step(-0.0004, 0.0004, np.where(y > 0.05, star(x, (z - 1.572) * 1.06, 0.0205), -1)))
    side = np.where(ax > 0.07, star((y + 0.052) * -1.0, z - 1.563, 0.021), -1)
    color = blend(color, NAVY, step(-0.0032, -0.0026, side))
    color = blend(color, CREAM, step(-0.0004, 0.0004, side))
    scratch = step(0.9, 0.97, noise(p * [260, 260, 30], 1.0, 5)) * step(0.55, 0.75, fractal(p, 22, 2, 8))
    color = blend(color, WHITE, 0.25 * scratch)
    fill_shell(gear, color, -0.0001 * scratch, 0.16 + 0.35 * scratch + 0.05 * fractal(p, 40, 2))


def foot_space(p: np.ndarray) -> np.ndarray:
    c, s = np.cos(FOOT_HEADING), np.sin(FOOT_HEADING)
    q = p - ANKLE
    return np.stack([q[:, 0] * c + q[:, 1] * s, -q[:, 0] * s + q[:, 1] * c, q[:, 2]], 1)


def paint_skate(gear: Atlas, paint: SkatePaint = SkatePaint(), lit_welt: bool = False) -> None:
    at, p, n, c = gear.select('leather')
    q = foot_space(p)
    x, y, z = q.T
    flap = c[:, 2] < 0.06
    color = np.broadcast_to(paint.leather, p.shape) * (0.95 + 0.06 * fractal(p, 40, 3))[:, None]
    height = 0.00028 * (fractal(p, 480, 2, 3) - 0.5)
    crease = 1 - np.abs(np.sin(z * 520 + 2.2 * noise(p, 60) + y * 40))
    flex = bell(z - 0.088, 0.024) * step(0.045, -0.03, y)
    height += 0.0007 * crease ** 4 * flex
    color = blend(color, paint.crease, 0.45 * crease ** 4 * flex)
    # Heel counter, back stay and toe stitching.
    counter = np.maximum(-(y - 0.004) - 0.0, z - 0.074 - 0.006 * np.sin(y * 60))
    stay = np.abs(x) - 0.0085
    inside = step(0.0008, -0.0008, np.where(~flap, counter, 1))
    height += 0.0008 * inside
    color = blend(color, paint.counter, inside)
    backstay = step(0.0006, -0.0006, stay) * (y > 0.02) * ~flap
    color = blend(color, paint.stay, backstay)
    height += 0.0011 * backstay
    toe = np.abs(np.hypot(x * 1.15, y + 0.108) - 0.047 - 0.004 * np.cos(x * 90))
    for distance, along, where in ((counter + 0.003, y + z, (y > -0.002) & ~flap), (stay + 0.0022, z, (y > 0.02) & ~flap), (toe, x, (y < -0.108) & (z > 0.012) & ~flap), (toe - 0.003, x, (y < -0.108) & (z > 0.012) & ~flap),
                                   (np.minimum(c[:, 0], c[:, 2] - c[:, 0]) - 0.0032, c[:, 1], flap)):
        thread = stitches(np.where(where, distance, 1), along, 0.0032, 0.0007)
        color = blend(color, paint.thread, thread)
        height += 0.0003 * thread - 0.0002 * bell(np.where(where, distance, 1), 0.0012)
    badge = np.where((x > 0.02) & ~flap, star(y - 0.012, z - 0.118, 0.0155), -1)
    color = blend(color, paint.badge_rim, step(-0.0026, -0.002, badge))
    color = blend(color, paint.badge, step(-0.0004, 0.0004, badge))
    scuff = step(0.5, 0.75, fractal(p, 75, 4, 4)) * (step(-0.13, -0.165, y) + 0.7 * step(0.03, 0.012, z))
    color = blend(color, paint.scuff, 0.5 * scuff)
    gear.fill(at, color, height, 0.38 - paint.gloss + 0.25 * scuff + 0.08 * fractal(p, 120, 2), paint.shine)

    at, p, _, c = gear.select('tongue')
    high = foot_space(p)[:, 2]
    label = step(0.196, 0.1975, high)
    color = blend(np.broadcast_to(paint.tongue, p.shape) * (0.93 + 0.1 * fractal(p, 120, 2))[:, None], paint.label, label)
    color = blend(color, paint.tongue, step(-0.0004, 0.0004, star(c[:, 0] - c[:, 2] / 2, high - 0.2085, 0.0072)))
    gear.fill(at, color, 0.0005 * np.abs(np.sin(high * 420)), 0.6)

    at, p, _, _ = gear.select('sole')
    q = foot_space(p)
    lift = 0.02 * step(-0.055, 0.02, q[:, 1])
    welt = step(-0.0022, -0.0014, q[:, 2] - lift)
    gear.fill(at, blend(np.broadcast_to(paint.sole, p.shape), paint.welt, welt), 0.0003 * np.abs(np.sin(q[:, 1] * 900)), 0.62, light=welt * lit_welt)
    at, p, _, _ = gear.select('heel')
    layers = np.abs(np.sin(foot_space(p)[:, 2] * np.pi / 0.0085))
    gear.fill(at, np.broadcast_to(paint.heel, p.shape) * (0.75 + 0.35 * layers)[:, None], 0.0005 * layers, 0.5)

    at, p, _, c = gear.select('lace')
    twist = np.sin((c[:, 1] * 2 + c[:, 0] * 3) * 1900) * 0.5 + 0.5
    gear.fill(at, blend(np.broadcast_to(paint.lace_shade, p.shape), paint.lace, twist), 0.0003 * twist, 0.8)
    at, p, _, _ = gear.select('metal')
    brushed = fractal(p * [1, 6, 1], 160, 3)
    gear.fill(at, np.broadcast_to(paint.metal, p.shape) * (0.86 + 0.18 * brushed)[:, None], 0.00012 * brushed, 0.26 + 0.2 * brushed, 1.0)

    axles = [np.array([0.0, y, -0.074]) for y in (-0.116, 0.028)]
    for name in ('wheel', 'hub'):
        at, p, _, _ = gear.select(name)
        q = foot_space(p)
        radius = np.min([np.hypot(q[:, 1] - a[1], q[:, 2] - a[2]) for a in axles], axis=0)
        if name == 'wheel':
            tread = step(0.0296, 0.0306, radius)
            grit = fractal(p, 210, 3)
            color = blend(np.broadcast_to(paint.wheel, p.shape), paint.tread, 0.65 * tread * grit)
            ring = step(0.0009, 0.0004, np.abs(radius - 0.0262)) * (np.abs(q[:, 0]) > 0.05)
            gear.fill(at, blend(color, paint.ring, ring), 0.0004 * tread * grit, 0.28 + 0.4 * tread)
        else:
            steel = step(0.0098, 0.0092, radius)
            color = blend(np.broadcast_to(paint.hub, p.shape), rgb(0xCFD2D8), steel)
            gear.fill(at, color, 0.0, 0.34, steel, step(0.0108, 0.012, radius))
    at, p, _, _ = gear.select('rubber')
    gear.fill(at, np.broadcast_to(paint.stopper, p.shape) * (0.86 + 0.2 * fractal(p, 130, 3))[:, None], 0.0004 * fractal(p, 160, 2), 0.6)


def paint_classic(wear: Atlas, gear: Atlas) -> None:
    paint_jacket(wear)
    paint_ribs(wear)
    paint_zip(wear)
    paint_denim(wear)
    paint_denim_trim(wear)
    paint_sock(wear)
    paint_knee_sleeves(wear)
    paint_caps(gear)
    paint_straps(wear)
    paint_gloves(wear)
    paint_scrunchie(wear)
    paint_skin(wear)
    paint_helmet(gear)
    paint_helmet_lining(gear)
    paint_skate(gear)
