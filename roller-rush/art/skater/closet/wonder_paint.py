import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import WHITE, Atlas, blend, heart, rgb
from closet.bunny_paint import card_face
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, foot_space, paint_gloves, paint_sock, paint_skate, paint_skin

SUIT_COLOR = rgb(0x2F9FD0)
PIPE_COLOR = rgb(0x15121A)
APRON_FABRIC = rgb(0xF7F3EC)
APRON_EDGE = rgb(0xF6F2EA)
HEAD_BOW_COLOR = rgb(0x171319)
THIGH_BAND_COLOR = rgb(0xF8F5EE)
WAIST_BOW_COLOR = rgb(0xF8F4EC)
SHOULDER_STRAP_COLOR = WHITE
THIGH_BOW_COLOR = rgb(0x120F13)
LEG_STRAP_COLOR = rgb(0x120F13)
SKATE_HEART = rgb(0xC8182C)

# Must match wonder_cut.CARD_TAG: it marks the cards behind the bow on her helmet.
CARD_TAG = 2.0


def paint_suit(wear: Atlas) -> None:
    """A white panel down the front of the bodice, edged in black, and a black seam down each side of her back."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    bodice = (f.z > 1.0) & ~f.sleeve
    side = 0.046 + 0.24 * np.clip(f.z - 1.03, 0, 1) - f.ax
    color = blend(flat(SUIT_COLOR, p, 0.05, 60), APRON_FABRIC, edge(side) * f.front * bodice)
    color = blend(color, PIPE_COLOR, line(side, 0.0024) * bodice)
    wear.fill(at, color, creases(p, f, 0.0007), 0.28, extra=0.45)


def paint_trim(wear: Atlas) -> None:
    """Black piping on every seam, and the cards behind the bow on her helmet."""
    at, p, _, c = wear.select('collar')
    tag = np.round(c[:, 2])
    card = tag == CARD_TAG
    color = np.broadcast_to(PIPE_COLOR, p.shape).copy()
    height = np.zeros(len(p))
    if card.any():
        face_color, face_height = card_face(c[card, 0], c[card, 1], tag[card])
        color[card] = face_color
        height[card] = face_height
    wear.fill(at, color, height, np.where(card, 0.34, 0.26), extra=np.where(card, 0.45, 0.4))


def paint_apron(wear: Atlas) -> None:
    """Fabric with a gathered rim and a painted-on patch pocket, both in the edge colour."""
    at, p, _, c = wear.select('coat')
    u, v, total = c.T
    rim = np.minimum(np.minimum(u, total - u), v.max() - v)
    edge_band = line(rim - 0.009, 0.0038)
    color = blend(flat(APRON_FABRIC, p, 0.04, 50), APRON_EDGE, edge_band)
    pocket_u, pocket_v = total / 2, v.max() * 0.40
    frame = line(np.minimum(0.016 - np.abs(u - pocket_u), 0.020 - np.abs(v - pocket_v)), 0.0012)
    color = blend(color, APRON_EDGE, frame)
    wear.fill(at, color, 0.0006 * edge_band + 0.0004 * frame, 0.55, extra=0.5)


def paint_frills(wear: Atlas) -> None:
    """Shared 'frill' bucket, told apart by height: white sock trim low, black thigh bows at mid-leg, the white straps of the apron high."""
    at, p, _, _ = wear.select('frill')
    z = p[:, 2]
    low, high = z < 0.45, z > 0.85
    color = np.where(low[:, None], np.broadcast_to(WHITE, p.shape), np.where(high[:, None], np.broadcast_to(SHOULDER_STRAP_COLOR, p.shape), np.broadcast_to(THIGH_BOW_COLOR, p.shape)))
    rough = np.where(low, 0.55, np.where(high, 0.50, 0.32))
    wear.fill(at, color, 0.0, rough, extra=0.5)


def paint_thigh_band(wear: Atlas) -> None:
    at, p, _, _ = wear.select('tights')
    wear.fill(at, flat(THIGH_BAND_COLOR, p, 0.05, 70), 0.0, 0.42, extra=0.4)


def paint_waist_bow(wear: Atlas) -> None:
    at, p, _, _ = wear.select('lining')
    wear.fill(at, flat(WAIST_BOW_COLOR, p, 0.04, 60), 0.0, 0.50, extra=0.5)


def paint_skates(gear: Atlas) -> None:
    paint_skate(gear, SkatePaint(leather=rgb(0x121014), crease=rgb(0x201C22), counter=rgb(0x0E0C10), stay=WHITE, thread=WHITE,
                                badge=WHITE, badge_rim=SUIT_COLOR, scuff=rgb(0x2A262E), tongue=rgb(0x121014), label=WHITE,
                                sole=rgb(0x0E0C10), welt=WHITE, heel=rgb(0x0E0C10), lace=WHITE, lace_shade=rgb(0xC9C5CC),
                                metal=WHITE, wheel=SUIT_COLOR, tread=rgb(0x1C1A20), ring=WHITE, hub=WHITE, stopper=rgb(0x0E0C10), gloss=0.22))
    at, p, _, c = gear.select('leather')
    q = foot_space(p)
    y, z = q[:, 1], q[:, 2]
    flap = c[:, 2] < 0.06
    outside = (q[:, 0] > 0.02) & ~flap
    dist = np.hypot(y - 0.012, z - 0.118)
    disc = edge(0.0140 - dist) * outside
    color = blend(gear.color[at], WHITE, disc)
    pip = edge(heart((y - 0.012) / 0.0105, (z - 0.1145) / 0.0105) * 0.0105) * disc
    color = blend(color, SKATE_HEART, pip)
    gear.color[at] = color
    gear.height[at] += 0.0007 * disc


def paint_belt(wear: Atlas) -> None:
    """Shared 'belt' bucket: the waistband at her hips, and the leg straps lower down (goth_cut.strap hardcodes this bucket)."""
    at, p, _, _ = wear.select('belt')
    waist = p[:, 2] > 0.96
    color = np.where(waist[:, None], np.broadcast_to(WHITE, p.shape), np.broadcast_to(LEG_STRAP_COLOR, p.shape))
    wear.fill(at, color, 0.0, np.where(waist, 0.46, 0.34), extra=0.5)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_suit(wear)
    paint_trim(wear)
    paint_apron(wear)
    paint_frills(wear)
    paint_thigh_band(wear)
    paint_belt(wear)
    paint_waist_bow(wear)
    plain(wear, 'ribbon', HEAD_BOW_COLOR, 0.42, extra=0.5)
    paint_gloves(wear, WHITE, WHITE * 0.92)
    paint_sock(wear, base=WHITE, stripes=())
    paint_skin(wear, look=MakeUp(lips=rgb(0xC8182C), lids=rgb(0x8C5A66), ink=rgb(0x15121A), polish=SUIT_COLOR))
    plain_helmet(gear, SUIT_COLOR, PIPE_COLOR, rgb(0x14121A))
    paint_skates(gear)
