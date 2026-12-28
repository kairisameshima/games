import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import CREAM, GOLD, HELMET, WHITE, Atlas, blend, fractal, heart, noise, rgb, step, stitches
from designs import Figure, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, fill_shell, foot_space, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

SATIN, SATIN_LIFT = rgb(0x18161E), rgb(0x2E2938)
RED_SATIN, RED_DEEP = rgb(0xB5173A), rgb(0x7C0F26)
PINK_EAR = rgb(0xE9A7BE)
CARD_BG = rgb(0xF4EFE0)
LOOK = MakeUp(lips=RED_SATIN, lids=rgb(0x2C2630), ink=rgb(0x15111B), polish=RED_SATIN)

# Metres. Shared with bunny_cut.py: keep both files matching.
CARD_W, CARD_H = 0.050, 0.075
# Meshes around a leg, how much taller than wide they are, and half the width of a cord.
NET_MESHES, MESH_TALL, CORD = 22, 1.25, 0.0010
NET_TOP = 1.02
NET = rgb(0x0E0B12)


def seg_dist(u: np.ndarray, v: np.ndarray, a: tuple[float, float], b: tuple[float, float]) -> np.ndarray:
    du, dv = b[0] - a[0], b[1] - a[1]
    t = np.clip(((u - a[0]) * du + (v - a[1]) * dv) / (du * du + dv * dv), 0, 1)
    return np.hypot(u - a[0] - t * du, v - a[1] - t * dv)


def letter_stroke(index: int, u: np.ndarray, v: np.ndarray, size: float) -> np.ndarray:
    """Distance in metres to the stroke of A (0), K (1) or Q (2), each about `size` tall."""
    u, v = u / size, v / size
    if index == 0:
        segs = (((-0.46, -0.5), (0.0, 0.55)), ((0.46, -0.5), (0.0, 0.55)), ((-0.20, -0.05), (0.20, -0.05)))
    elif index == 1:
        segs = (((-0.38, -0.55), (-0.38, 0.55)), ((-0.38, 0.0), (0.40, 0.55)), ((-0.38, 0.05), (0.40, -0.55)))
    else:
        ring = np.abs(np.hypot(u, v * 1.08) - 0.40) * size
        tail = seg_dist(u, v, (0.05, -0.32), (0.42, -0.62)) * size
        return np.minimum(ring, tail)
    return np.min([seg_dist(u, v, a, b) for a, b in segs], axis=0) * size


def diamond_field(x: np.ndarray, y: np.ndarray, size: float) -> np.ndarray:
    return size - np.abs(x) * 1.25 - np.abs(y)


def club_field(x: np.ndarray, y: np.ndarray, size: float) -> np.ndarray:
    petal = np.maximum.reduce([
        size * 0.46 - np.hypot(x, y - size * 0.40),
        size * 0.46 - np.hypot(x + size * 0.38, y - size * 0.02),
        size * 0.46 - np.hypot(x - size * 0.38, y - size * 0.02),
    ])
    stem = np.minimum(size * 0.14 - np.abs(x), np.minimum(y + size * 0.60, size * 0.05 - y))
    return np.maximum(petal, stem)


def suit_glyph(index: np.ndarray, x: np.ndarray, y: np.ndarray, size: float) -> np.ndarray:
    """Positive inside a heart (0), spade (1), diamond (2) or club (3), in metres."""
    return np.where(index == 0, heart(x / size, y / size) * size,
           np.where(index == 1, heart(x / size, -y / size) * size,
           np.where(index == 2, diamond_field(x, y, size), club_field(x, y, size))))


# --- Bodysuit: black satin with six raised, gold-stitched boning seams. ---

def paint_suit(wear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    x, y, z = p.T
    color = flat(SATIN, p, 0.05, 90)
    height = creases(p, f, 0.0006)

    theta = np.arctan2(x, -y)
    radius = np.hypot(x, y)
    seam = (theta - np.round(theta / (np.pi / 3)) * (np.pi / 3)) * radius
    on_bodice = step(0.895, 0.915, z) * step(1.205, 1.185, z)
    ridge = line(seam, 0.0021) * on_bodice
    height += 0.0016 * ridge
    color = blend(color, SATIN_LIFT, 0.5 * ridge)
    thread = stitches(np.abs(seam) - 0.0019, z, 0.0048, 0.00085) * on_bodice
    color = blend(color, GOLD, thread)
    height += 0.0003 * thread

    rough = 0.30 + 0.05 * (fractal(p, 55, 2) - 0.5) - 0.06 * ridge
    wear.fill(at, color, height, np.clip(rough, 0.18, 0.40), extra=0.55)


# --- Collar, bow tie, back lacing, puff tail, ears, cuffs and the garter's cards: all the 'collar' bucket. ---

def card_face(u: np.ndarray, v: np.ndarray, card_id: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    mu, mv = u * (CARD_W / 2), v * CARD_H
    color = np.broadcast_to(CARD_BG, (len(u), 3)).copy()
    edge_dist = np.minimum(np.minimum(CARD_W / 2 - np.abs(mu), mv), CARD_H - mv)
    border = line(edge_dist - 0.0030, 0.0022)
    color = blend(color, GOLD, border)

    cx, cy = CARD_W / 2 - 0.0105, CARD_H - 0.0135
    lu, lv = (mu - cx), (mv - cy)
    size = 0.0115
    for index in range(3):
        stroke = letter_stroke(index, lu, lv, size)
        color = blend(color, RED_SATIN, line(stroke, 0.0018) * (card_id == index))
    pip = heart(lu / 0.0078, (mv - (cy - 0.0145)) / 0.0078) * 0.0078
    color = blend(color, RED_SATIN, edge(pip, 0.0006))

    big = heart(mu / 0.0290, (mv - CARD_H * 0.42) / 0.0290) * 0.0290
    color = blend(color, RED_SATIN, edge(big, 0.0012))
    height = 0.0004 * border + 0.0006 * edge(big, 0.0012)
    return color, height


def paint_trim(wear: Atlas) -> None:
    at, p, n, c = wear.select('collar')
    tag = np.round(c[:, 2])
    color = np.broadcast_to(WHITE, p.shape).copy()
    height = np.zeros(len(p))
    rough = np.full(len(p), 0.42)
    metal = np.zeros(len(p))
    extra = np.full(len(p), 0.45)
    light = np.zeros(len(p))

    gold = np.isin(tag, (10, 13, 14, 18))
    color = blend(color, GOLD, gold.astype(float))
    rough, metal, extra = np.where(gold, 0.30, rough), np.where(gold, 0.55, metal), np.where(gold, 0.25, extra)
    light = np.where(gold, 0.40, light)

    black = tag == 12
    color = blend(color, SATIN, black.astype(float))
    rough, extra = np.where(black, 0.30, rough), np.where(black, 0.5, extra)

    puff = tag == 15
    color = np.where(puff[:, None], flat(CREAM, p, 0.08, 40), color)
    rough, extra = np.where(puff, 0.58, rough), np.where(puff, 0.85, extra)

    ear = tag == 17
    face = c[:, 0]
    inside = face > 0.0
    ear_color = np.where(inside[:, None], np.broadcast_to(PINK_EAR, p.shape), np.broadcast_to(SATIN, p.shape))
    color = np.where(ear[:, None], ear_color, color)
    rough = np.where(ear, np.where(inside, 0.52, 0.30), rough)
    extra = np.where(ear, np.where(inside, 0.55, 0.5), extra)
    rim = edge(0.0016 - np.abs(face)) * ear
    color = blend(color, GOLD, rim)
    metal = np.where(rim > 0.5, 0.5, metal)

    card = tag < 5
    if card.any():
        face_color, face_height = card_face(c[card, 0], c[card, 1], tag[card])
        full_color = color.copy()
        full_color[card] = face_color
        full_height = height.copy()
        full_height[card] = face_height
        color, height = full_color, full_height
        rough = np.where(card, 0.34, rough)
        extra = np.where(card, 0.45, extra)

    wear.fill(at, color, height, np.clip(rough, 0.16, 0.62), metal, extra=extra, light=light)


# --- Garter: red satin with a gold edge. ---

def paint_garter(wear: Atlas) -> None:
    at, p, _, c = wear.select('belt')
    _, v, _ = c.T
    share = v / max(float(v.max()), 1e-6)
    gold_edge = step(0.16, 0.10, share) + step(0.84, 0.90, share)
    color = blend(flat(RED_SATIN, p, 0.08, 70), GOLD, gold_edge)
    wear.fill(at, color, 0.0003 * (fractal(p, 90, 2) - 0.5) + 0.0006 * gold_edge, 0.32, gold_edge * 0.6, extra=0.5)


# --- Cufflinks: domed gold heart and spade. ---

def paint_cufflinks(gear: Atlas) -> None:
    at, p, _, _ = gear.select('clasp')
    color = flat(GOLD, p, 0.1, 150)
    gear.fill(at, color, 0.0002 * fractal(p, 300, 2), 0.22, 1.0)


# --- Helmet: black lacquer with a band of large gold card suits. ---

def paint_helmet(gear: Atlas) -> None:
    _, p, _, _ = gear.select('shell')
    x, y, z = p.T
    color = np.broadcast_to(SATIN, p.shape) * (0.97 + 0.05 * fractal(p, 20, 2))[:, None]
    azimuth = np.arctan2(x, y - HELMET[1])
    count = 8
    turn = azimuth / (2 * np.pi) * count
    index = np.floor(turn).astype(int) % 4
    local_x = (turn - np.floor(turn) - 0.5) * (2 * np.pi * 0.125 / count)
    local_y = z - 1.578
    size = 0.0165
    field = suit_glyph(index, local_x, local_y, size)
    on_band = step(1.560, 1.572, z) * step(1.600, 1.588, z)
    glyph = edge(field, 0.0007) * on_band
    color = blend(color, GOLD, glyph)
    rough = 0.16 + 0.05 * fractal(p, 30, 2) - 0.06 * glyph
    scratch = step(0.9, 0.97, noise(p * [260, 260, 30], 1.0, 5)) * step(0.55, 0.75, fractal(p, 22, 2, 8))
    color = blend(color, rgb(0x2A2534), 0.2 * scratch)
    fill_shell(gear, color, 0.0008 * glyph, np.clip(rough, 0.08, 0.32), glyph * 0.5, light=glyph * 0.4)
    paint_helmet_lining(gear, rgb(0x241F2C))


# --- Boots: black patent leather, gold hardware, red laces and heel, an ace of hearts at the ankle. ---

def paint_skates(gear: Atlas) -> None:
    paint_skate(gear, SkatePaint(leather=SATIN, crease=rgb(0x2C2834), counter=rgb(0x201C26), stay=GOLD, thread=GOLD, badge=CREAM, badge_rim=GOLD,
                                 scuff=rgb(0x100E14), tongue=SATIN, label=GOLD, sole=rgb(0x14121A), welt=GOLD, heel=RED_SATIN, lace=RED_SATIN, lace_shade=RED_DEEP,
                                 metal=GOLD, wheel=GOLD, tread=rgb(0x8A6A1E), ring=GOLD, hub=GOLD, stopper=RED_DEEP, gloss=0.30, shine=0.12), lit_welt=True)

    at, p, _, c = gear.select('leather')
    q = foot_space(p)
    y, z = q[:, 1], q[:, 2]
    flap = c[:, 2] < 0.06
    outside = (q[:, 0] > 0.02) & ~flap
    dist = np.hypot(y - 0.012, z - 0.118)
    disc = edge(0.0150 - dist) * outside
    color = blend(gear.color[at], CREAM, disc)
    rim = line(dist - 0.0140, 0.0012) * outside
    color = blend(color, GOLD, rim)
    pip = edge(heart((y - 0.012) / 0.0095, (z - 0.1145) / 0.0095) * 0.0095) * disc
    color = blend(color, RED_SATIN, pip)
    gear.color[at] = color
    gear.height[at] += 0.0008 * disc - 0.0003 * rim

    toe = edge(-y - 0.095) * ~flap
    gear.color[at] = blend(gear.color[at], GOLD, 0.8 * toe)
    gear.metal[at] = np.maximum(gear.metal[at], toe)


# --- Legs: black fishnet with a seam at the back, drawn on her skin. ---

def paint_fishnet(wear: Atlas) -> None:
    at, p, n, _ = wear.select('skin')
    f = Figure(p, n)
    leg = ~f.sleeve & (f.z < NET_TOP)
    # The net has as many meshes at the ankle as at the thigh, so they shrink with the leg, in height as well.
    levels = np.linspace(0, NET_TOP, 80)
    reach = np.array([np.median(f.reach[leg & (np.abs(f.z - np.clip(z, 0.16, 0.80)) < 0.012)]) for z in levels])
    girth = 2 * np.pi * reach
    climbed = np.concatenate([[0], np.cumsum(np.diff(levels) * 2 / (girth[1:] + girth[:-1]))])
    around, up = NET_MESHES * f.turn / (2 * np.pi), NET_MESHES / MESH_TALL * np.interp(f.z, levels, climbed)
    # Meshes for each metre across a cord.
    pace = NET_MESHES * np.hypot(1, 1 / MESH_TALL) / np.interp(f.z, levels, girth)
    away = np.min([np.abs((way % 1) - 0.5) for way in (around + up, around - up)], axis=0) / pace
    seam = np.abs(np.angle(np.exp(1j * (f.turn + np.pi / 2)))) * np.maximum(f.reach, 0.02)
    cord = np.maximum(edge(CORD - away, 0.0004), edge(0.0016 - seam, 0.0004)) * leg
    wear.color[at] = blend(wear.color[at], NET, 0.96 * cord)
    wear.height[at] += 0.0007 * cord
    wear.rough[at] += (0.55 - wear.rough[at]) * cord


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_suit(wear)
    paint_trim(wear)
    paint_garter(wear)
    paint_cufflinks(gear)
    paint_helmet(gear)
    paint_skates(gear)
    paint_scrunchie(wear, rgb(0x120F16), GOLD)
    paint_skin(wear, look=LOOK)
    paint_fishnet(wear)
