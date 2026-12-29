import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import gadgets_school_signs as gs  # noqa: E402
import oni_shape  # noqa: E402
from kit import ASSETS, Build, bake_occlusion, export, render, srgb, studio, triangles  # noqa: E402

from mathutils import Vector  # noqa: E402


class B(Build):
    """Build, but `box()` takes a half-extent like every other call in this file (radius-style, centered)."""

    def box(self, finish, tint, center, half, **kw):
        return super().box(finish, tint, center, tuple(2 * h for h in half), **kw)


MODE = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'build'
OUT = ASSETS / 'gadgets_school.glb'
RENDER = Path('/tmp/rr-art/gadgets_school')
RENDER.mkdir(parents=True, exist_ok=True)
SIGNS = 'gadgets_school_signs'

# ------------------------------------------------------------------ palette
TIMBER = srgb(0xC9A06B)
TIMBER2 = srgb(0xA8794A)
TIMBER_DARK = srgb(0x7A5A38)
CARDBOARD = srgb(0xC3A06C)
CARDBOARD2 = srgb(0xAD865A)
CARDBOARD_DARK = srgb(0x8A6840)
TAPE = srgb(0xDCD1B4)
PAD_WHITE = srgb(0xF0ECE0)
MAT_BLUE = srgb(0x2E6FA3)
MAT_GREEN = srgb(0x2E8C5C)
MAT_TRIM = srgb(0xF4EFE2)
DESK_TAN = srgb(0xDCC094)
STEEL = srgb(0x8A9099)
STEEL_D = srgb(0x565B63)
STEEL_DK = srgb(0x3B3F45)
CHROME = srgb(0xC9CDD2)
CHAIR_RED = srgb(0xC0392B)
CHAIR_BLUE = srgb(0x2E6FA3)
WHITE = srgb(0xFFFFFF)
CREAM = srgb(0xFFF1D8)
RED = srgb(0xD8362E)
YELLOW = srgb(0xFFCC2E)
NAVY = srgb(0x293055)
BLACKISH = srgb(0x22201E)
RUBBER_BLACK = srgb(0x1C1C1E)
GOLD2 = srgb(0xFFCE63)
DARUMA_RED = srgb(0xBE3428)
BARK = srgb(0x8A6B4A)
PENNANT_COLORS = [srgb(0xFA674E), srgb(0x21CDD0), srgb(0xFFB32D), srgb(0xFF436A), srgb(0xFFF1D8)]


def lighten(color, amount):
    return tuple(min(1.0, v + (1.0 - v) * amount) for v in color)


def darken(color, amount):
    return tuple(max(0.0, v * (1.0 - amount)) for v in color)


def panel(b, finish, tint, p_bl, u_vec, v_vec, w, h, uv_name=None):
    """Flat rectangle: bl corner + right axis (u) + up axis (v). Visible-face normal = u x v."""
    bl = Vector(p_bl)
    br = bl + Vector(u_vec) * w
    tr = br + Vector(v_vec) * h
    tl = bl + Vector(v_vec) * h
    uv = None
    if uv_name:
        u0, v0, u1, v1 = gs.uv(uv_name)
        uv = [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]
    b.quad(finish, tint, [bl, br, tr, tl], uv)


def digit_panel(b, i, p_bl, u_vec, v_vec, w, h):
    bl = Vector(p_bl)
    br = bl + Vector(u_vec) * w
    tr = br + Vector(v_vec) * h
    tl = bl + Vector(v_vec) * h
    u0, v0, u1, v1 = gs.uv_digit(i)
    uv = [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]
    b.quad(SIGNS, WHITE, [bl, br, tr, tl], uv)


def radial_disc(b, finish, tint, center, radius, uv_name, segments=28, flip=False):
    """A flat n-gon disc in the XY plane, UV-mapped from its own polar coordinates into one atlas cell."""
    cx, cy, cz = center
    u0, v0, u1, v1 = gs.uv(uv_name)
    corners, uvs = [], []
    for i in range(segments):
        a = 2 * math.pi * i / segments
        corners.append((cx + math.cos(a) * radius, cy + math.sin(a) * radius, cz))
        pu, pv = 0.5 + 0.5 * math.cos(a), 0.5 + 0.5 * math.sin(a)
        uvs.append((u0 + pu * (u1 - u0), v0 + pv * (v1 - v0)))
    if flip:
        corners, uvs = list(reversed(corners)), list(reversed(uvs))
    b.quad(finish, tint, corners, uvs)


def radial_disc_vert(b, finish, tint, center, rx, rz, uv_name, segments=28, flip=False):
    """An oval n-gon disc standing in the XZ plane (faces -Y), UV-mapped from its own polar coordinates."""
    cx, cy, cz = center
    u0, v0, u1, v1 = gs.uv(uv_name)
    corners, uvs = [], []
    for i in range(segments):
        a = 2 * math.pi * i / segments
        corners.append((cx + math.cos(a) * rx, cy, cz + math.sin(a) * rz))
        pu, pv = 0.5 + 0.5 * math.cos(a), 0.5 + 0.5 * math.sin(a)
        uvs.append((u0 + pu * (u1 - u0), v0 + pv * (v1 - v0)))
    if not flip:
        corners, uvs = list(reversed(corners)), list(reversed(uvs))
    b.quad(finish, tint, corners, uvs)


def quiz_board(b, center, radius=0.85, depth=0.05):
    """A huge quiz-show 'wrong way' disc: white board with a thick red cross, glowing at night."""
    cx, cy, cz = center
    segments = 28
    corners = [(cx + math.cos(2 * math.pi * i / segments) * radius, cy - depth, cz + math.sin(2 * math.pi * i / segments) * radius)
               for i in range(segments)]
    b.quad('paint', WHITE, corners)
    b.lathe('steel', STEEL_D, [(radius * 0.97, 0.0), (radius * 1.03, depth * 0.3), (radius * 0.97, depth * 0.6)],
            center=(cx, cy - depth * 0.6, cz), steps=segments, axis='Y', caps=False)
    bar_len, bar_w = radius * 1.7, radius * 0.34
    for sgn in (-1, 1):
        b.box('neon', RED, (cx, cy - depth - 0.015, cz), (bar_len / 2, 0.012, bar_w / 2),
              rotate=(0, sgn * math.radians(45), 0), bevel=0.01)


def tape_strip(b, center, length, width, rot_z, tint=TAPE, depth=0.002):
    """A flat strip of packing tape pressed onto a box face."""
    b.box('paint', tint, center, (length / 2, width / 2, depth / 2), rotate=(0, 0, rot_z), bevel=0.001, segments=1)


def taped_box(b, center, size, tint, seed=0, flap=False):
    """A cardboard box with a crossed-tape seam and, optionally, one torn-open top flap."""
    cx, cy, cz = center
    hw, hd, hh = size[0] / 2, size[1] / 2, size[2] / 2
    b.box('corrugated', tint, center, (hw, hd, hh), bevel=0.01, dense=0.0)
    top_z = cz + hh + 0.001
    tape_strip(b, (cx, cy, top_z), size[1] * 0.98, 0.07, math.radians(90))
    tape_strip(b, (cx, cy, top_z), size[0] * 0.98, 0.07, 0.0)
    for s in (-1, 1):
        tape_strip(b, (cx + s * hw, cy, cz), hd * 1.6, 0.06, math.radians(90))
    if flap:
        fw, fh = hw * 1.3, hw * 0.9
        b.box('corrugated', darken(tint, 0.08), (cx + hw * 0.1, cy - hd * 0.3, top_z + fh * 0.32),
              (fw / 2, 0.006, fh / 2), rotate=(math.radians(-58), 0, math.radians(6)), bevel=0.008, segments=1)


def desk(b, cx, cy, top_z, w, d, tint=DESK_TAN, leg_tint=STEEL_D, top_thick=0.035, leg_w=0.035, leg_bottom=0.0):
    """A classroom desk: laminate top, four tube legs (from `leg_bottom` up), a thin under-shelf."""
    b.box('plaster', tint, (cx, cy, top_z - top_thick / 2), (w / 2, d / 2, top_thick / 2), bevel=0.01)
    b.box('plaster', darken(tint, 0.12), (cx, cy - d / 2 + 0.006, top_z - 0.01), (w / 2 - 0.01, 0.004, 0.01), bevel=0.002, segments=1)
    leg_top = top_z - top_thick
    for sx in (-1, 1):
        for sy in (-1, 1):
            lx, ly = cx + sx * (w / 2 - leg_w), cy + sy * (d / 2 - leg_w)
            b.tube('steel', leg_tint, [(lx, ly, leg_bottom), (lx, ly, leg_top)], leg_w * 0.6, steps=6)
    shelf_z = leg_bottom + (leg_top - leg_bottom) * 0.4
    b.box('metal', srgb(0xB7BCC2), (cx, cy + d * 0.05, shelf_z), (w / 2 - leg_w * 1.4, d / 2 - leg_w * 1.6, 0.006), bevel=0.006, segments=1)
    for sx in (-1, 1):
        b.tube('steel', leg_tint, [(cx + sx * (w / 2 - leg_w), cy - d / 2 + leg_w, leg_bottom),
                                    (cx + sx * (w / 2 - leg_w), cy + d / 2 - leg_w, leg_bottom)], leg_w * 0.4, steps=5)


def chair(b, cx, cy, seat_z, tint, rot=0.0, leg_len=0.44):
    """A stackable classroom chair: moulded plastic seat + back, steel tube frame of realistic leg length."""
    sw, sd = 0.34, 0.32
    cos_r, sin_r = math.cos(rot), math.sin(rot)

    def rotate(px, py):
        return cx + px * cos_r - py * sin_r, cy + px * sin_r + py * cos_r

    b.box('plaster', tint, (*rotate(0, 0), seat_z), (sw / 2, sd / 2, 0.018), rotate=(0, 0, rot), bevel=0.012)
    back_h = 0.3
    bx, by = rotate(0, sd / 2 - 0.02)
    b.box('plaster', tint, (bx, by, seat_z + back_h / 2 + 0.03), (sw / 2 - 0.02, 0.016, back_h / 2),
          rotate=(math.radians(-8), 0, rot), bevel=0.012)
    for sx in (-1, 1):
        for sy in (-1, 1):
            lx, ly = rotate(sx * (sw / 2 - 0.02), sy * (sd / 2 - 0.02))
            b.tube('steel', STEEL_D, [(lx, ly, seat_z - leg_len), (lx, ly, seat_z)], 0.012, steps=5)


def flower(b, center, scale=1.0, petal_tint=srgb(0xFFEAF0), core_tint=srgb(0xF9C94E), petals=5):
    """A small folded-paper flower: cupped petal quads around a round core."""
    cx, cy, cz = center
    r = 0.09 * scale
    for i in range(petals):
        a = i * (2 * math.pi / petals)
        px, py = cx + math.cos(a) * r, cy + math.sin(a) * r
        b.box('paint', petal_tint, (px, py, cz), (r * 0.62, 0.006, r * 0.48),
              rotate=(0, 0, a + math.radians(90)), bevel=0.02, segments=1)
    b.lathe('paint', core_tint, [(0.0, 0.0), (r * 0.42, 0.01), (r * 0.3, 0.03)], center=(cx, cy, cz), steps=6)


def hazard_stripe(b, center, length, height, depth, rotate=(0, 0, 0), stripe=0.09, colors=(YELLOW, BLACKISH)):
    """A diagonal red/black (here yellow/black) warning band, built from thin painted diagonal slats."""
    n = max(2, int(length / stripe) + 2)
    cx, cy, cz = center
    for i in range(n):
        t = (i - n / 2) * stripe
        tint = colors[i % len(colors)]
        b.box('paint', tint, (cx + t, cy, cz), (stripe / 2, depth / 2, height / 2),
              rotate=(rotate[0], rotate[1], rotate[2] + math.radians(32)), bevel=0.004, segments=1)


def bulb_row(b, p0, p1, spacing, tint=GOLD2, scale=1.0):
    p0, p1 = Vector(p0), Vector(p1)
    length = (p1 - p0).length
    n = max(2, round(length / spacing) + 1)
    for i in range(n):
        p = p0.lerp(p1, i / (n - 1))
        b.lathe('lamp', tint, [(0.0, 0.0), (0.016 * scale, 0.008 * scale), (0.018 * scale, 0.022 * scale), (0.0, 0.032 * scale)],
                center=tuple(p), steps=6)


# ------------------------------------------------------------------ assets

def build_barrier_a():
    """Vaulting box (tobibako): five numbered, tapering wooden tiers under a padded white top, with a
    gym mat laid flat on each side."""
    b = B('school_barrier_a')
    tiers = 5
    base_w, base_d, tier_h = 1.05, 0.70, 0.15
    shrink_w, shrink_d = 0.06, 0.045
    pad_h = 0.09
    H = tiers * tier_h + pad_h
    z = 0.0
    top_w = top_d = 0.0
    for i in range(tiers):
        w = base_w - i * shrink_w
        d = base_d - i * shrink_d
        tint = TIMBER if i % 2 == 0 else TIMBER2
        b.box('timber', tint, (0.0, 0.0, z + tier_h / 2), (w / 2, d / 2, tier_h / 2), bevel=0.012)
        digit_w, digit_h = 0.1, 0.1
        digit_panel(b, i + 1, (-digit_w / 2, -d / 2 - 0.001, z + tier_h / 2 - digit_h / 2), (1, 0, 0), (0, 0, 1), digit_w, digit_h)
        for s in (-1, 1):
            b.box('timber', darken(tint, 0.2), (s * (w / 2 - 0.02), -d / 2 + 0.01, z + tier_h - 0.01), (0.01, 0.01, 0.006), bevel=0.002, segments=1)
        z += tier_h
        top_w, top_d = w, d
    pad_w, pad_d = top_w + 0.06, top_d + 0.06
    b.box('rubber', PAD_WHITE, (0.0, 0.0, z + pad_h / 2), (pad_w / 2, pad_d / 2, pad_h / 2), bevel=0.02)
    seam_tint = darken(PAD_WHITE, 0.1)
    for s in (-1, 1):
        b.box('rubber', seam_tint, (s * (pad_w / 2 - 0.01), 0.0, z + pad_h - 0.005), (0.006, pad_d / 2 - 0.02, 0.003), bevel=0.001, segments=1)

    def mat(mx, my, mw, md, tint):
        mh = 0.045
        b.box('rubber', tint, (mx, my, mh / 2), (mw / 2, md / 2, mh / 2), bevel=0.012)
        b.box('rubber', MAT_TRIM, (mx, my, mh - 0.004), (mw / 2 - 0.02, md / 2 - 0.02, 0.002), bevel=0.004, segments=1)

    mat_d = 0.95
    mat_w = (2.0 - base_w) / 2 - 0.03
    for s, tint in ((-1, MAT_BLUE), (1, MAT_GREEN)):
        mx = s * (base_w / 2 + 0.03 + mat_w / 2)
        mat(mx, 0.0, mat_w, mat_d, tint)
    W, D = 2.0, mat_d
    obj = b.finish()
    return obj, (W, D, H)


def build_barrier_b():
    """A row of three classroom desks pushed together, a 'congratulations, culture festival' banner
    taped across the front, book stacks and a dropped bag for colour."""
    b = B('school_barrier_b')
    W, D, top_z = 2.13, 0.85, 0.84
    n = 3
    desk_w = W / n - 0.02
    for i in range(n):
        cx = -W / 2 + desk_w / 2 + i * (desk_w + 0.02 / (n - 1))
        desk(b, cx, 0.0, top_z, desk_w, D)
    book_colors = [RED, srgb(0x2E6FA3), srgb(0xD9A52E)]
    for i, cx in enumerate((-0.6, 0.05, 0.75)):
        h = 0.03
        b.box('cloth', book_colors[i % len(book_colors)], (cx, -0.15, top_z + h / 2), (0.1, 0.07, h / 2), bevel=0.004)
    b.box('cloth', srgb(0x8A6840), (-0.85, 0.2, top_z + 0.06), (0.09, 0.07, 0.06), rotate=(0.1, 0, 0.3), bevel=0.012)
    banner_h, banner_z0 = 0.34, top_z - 0.5
    panel(b, SIGNS, WHITE, (-W / 2 + 0.05, -D / 2 - 0.01, banner_z0), (1, 0, 0), (0, 0, 1),
          W - 0.1, banner_h, uv_name='bunkasai_banner')
    for s in (-1, 1):
        b.tube('steel', STEEL_D, [(s * (W / 2 - 0.04), -D / 2 - 0.01, top_z), (s * (W / 2 - 0.04), -D / 2 - 0.01, banner_z0 + banner_h)], 0.012, steps=6)
    H = top_z
    obj = b.finish()
    return obj, (W, D, H)


def hurdle(b, cx, bar_z=0.85, bar_w=0.92, base_half=0.32):
    """One athletics hurdle: white steel A-legs and a red/white striped crossbar."""
    for s in (-1, 1):
        for d in (-1, 1):
            b.tube('chrome', WHITE, [(cx + s * bar_w / 2, 0.0, 0.0), (cx + s * base_half * 0.6, d * base_half, 0.0)], 0.014, steps=5)
            b.tube('chrome', WHITE, [(cx + s * base_half * 0.6, d * base_half, 0.0), (cx + s * bar_w / 2 * 0.3, 0.0, bar_z)], 0.014, steps=5)
    stripe = 0.1
    n = max(2, int(bar_w / stripe) + 2)
    for i in range(n):
        t = (i - n / 2) * stripe
        tint = RED if i % 2 == 0 else WHITE
        if abs(t) > bar_w / 2:
            continue
        b.box('paint', tint, (cx + t, 0.0, bar_z), (stripe / 2, 0.05, 0.05), rotate=(0, 0, math.radians(28)), bevel=0.004, segments=1)
    b.box('steel', STEEL_D, (cx, 0.0, bar_z), (bar_w / 2 + 0.03, 0.02, 0.012), bevel=0.004)


def build_barrier_wide():
    """Six athletics hurdles side by side, white steel legs and red/white striped crossbars,
    spanning all three lanes."""
    b = B('school_barrier_wide')
    W, D, H = 6.7, 0.9, 0.85
    n_hurdles = 6
    for i in range(n_hurdles):
        cx = -W / 2 + W * (i + 0.5) / n_hurdles
        hurdle(b, cx, bar_z=H, bar_w=W / n_hurdles * 0.86)
    obj = b.finish()
    return obj, (W, D, H)


def build_gate(name, width, post_offset, sign_uv, flower_deco=False):
    """Slide-under gantry: thin posts at the lane edges, a hanging painted board (lower edge 1.37,
    top 2.53), a yellow/black warning band along the bottom and a row of small bulbs."""
    b = B(name)
    lower_z, top_z = 1.37, 2.53
    board_h = top_z - lower_z
    D = 0.9
    post_r = 0.045
    board_front = -0.08
    for s in (-1, 1):
        px = s * post_offset
        b.tube('bark', BARK, [(px, 0.0, 0.0), (px, 0.0, top_z + 0.1)], post_r, steps=8)
        for a in range(3):
            az = top_z * (0.2 + a * 0.3)
            b.tube('cloth', PENNANT_COLORS[a % len(PENNANT_COLORS)], [(px - post_r, 0.0, az), (px + post_r, 0.0, az + 0.1)], 0.01, steps=4)
        b.lathe('steel', STEEL_D, [(post_r * 1.6, 0.0), (post_r * 1.6, 0.012), (0.0, 0.06)], center=(px, 0.0, 0.0), steps=8)
    board_w = 2 * post_offset - 0.12
    panel(b, SIGNS, WHITE, (-board_w / 2, board_front, lower_z), (1, 0, 0), (0, 0, 1), board_w, board_h, uv_name=sign_uv)
    b.box('paint', darken(CREAM, 0.3), (0.0, board_front + 0.015, (lower_z + top_z) / 2), (board_w / 2 + 0.02, 0.012, board_h / 2 + 0.02), bevel=0.01)
    for s in (-1, 1):
        b.tube('steel', STEEL_DK, [(s * board_w / 2, -0.02, top_z - 0.02), (s * (board_w / 2 - 0.1), 0.0, top_z - 0.02)], 0.01, steps=5)
        b.tube('steel', STEEL_DK, [(s * board_w / 2, -0.02, top_z - 0.02), (s * post_offset, 0.0, top_z + 0.02)], 0.01, steps=5)
    hazard_stripe(b, (0.0, board_front - 0.015, lower_z - 0.01), board_w, 0.08, 0.02, stripe=max(0.09, board_w / 18))
    bulb_row(b, (-board_w / 2, board_front - 0.03, lower_z - 0.04), (board_w / 2, board_front - 0.03, lower_z - 0.04),
             max(0.28, board_w / 16), scale=0.8)
    if flower_deco:
        n_flowers = max(3, round(width / 1.7))
        for i in range(n_flowers):
            fx = -board_w / 2 + board_w * (i + 0.5) / n_flowers
            flower(b, (fx, board_front - 0.03, top_z + 0.05), scale=1.1, petals=4)
    obj = b.finish()
    return obj, (width, D, top_z)


def chair_upside_down(b, cx, cy, feet_z, tint, rot=0.0):
    """A chair flipped onto its back: legs pointing up, seat and backrest hanging below them."""
    sw, sd, leg_len = 0.34, 0.32, 0.4
    cos_r, sin_r = math.cos(rot), math.sin(rot)

    def rotate(px, py):
        return cx + px * cos_r - py * sin_r, cy + px * sin_r + py * cos_r

    seat_z = feet_z - leg_len
    for sx in (-1, 1):
        for sy in (-1, 1):
            lx, ly = rotate(sx * (sw / 2 - 0.02), sy * (sd / 2 - 0.02))
            b.tube('steel', STEEL_D, [(lx, ly, feet_z), (lx, ly, seat_z)], 0.012, steps=5)
    b.box('plaster', tint, (*rotate(0, 0), seat_z), (sw / 2, sd / 2, 0.018), rotate=(0, 0, rot), bevel=0.012)
    back_h = 0.3
    bx, by = rotate(0, sd / 2 - 0.02)
    b.box('plaster', tint, (bx, by, seat_z - back_h / 2 - 0.03), (sw / 2 - 0.02, 0.016, back_h / 2),
          rotate=(math.radians(8), 0, rot), bevel=0.012)


def build_wall_a():
    """Go-around wall: a tower of real stacked school desks, legs showing between the tiers, two
    chairs upside down lashed to the top with rope and yellow tape, a huge maru/batsu disc up front."""
    b = B('school_wall_a')
    W, D, H = 2.2, 1.2, 3.8
    chair_h = 0.46
    n_tiers = 4
    tier_h = (H - chair_h) / n_tiers
    desk_w, desk_d = W - 0.1, D - 0.22
    tints = [DESK_TAN, darken(DESK_TAN, 0.06)]
    z = 0.0
    for i in range(n_tiers):
        top = z + tier_h
        desk(b, 0.0, D * 0.08, top, desk_w - i * 0.02, desk_d - i * 0.015, tint=tints[i % 2], leg_bottom=z)
        z = top
    for cx, tint in ((-W * 0.2, CHAIR_RED), (W * 0.2, CHAIR_BLUE)):
        chair_upside_down(b, cx, D * 0.08, H, tint, rot=math.radians(14 if cx < 0 else -10))
    rope = srgb(0xD9C9A0)
    for rz in (H - chair_h * 0.3, H - chair_h * 0.75):
        b.tube('cloth', rope, [(-W * 0.35, D * 0.08, rz), (W * 0.35, D * 0.08, rz)], 0.016, steps=6)
    for tx in (-0.1, 0.35):
        tape_strip(b, (tx, D * 0.08 - 0.3, H - chair_h * 0.5), 0.5, 0.09, math.radians(70))
    hazard_stripe(b, (0.0, -D / 2 - 0.01, 0.1), W, 0.16, 0.02)
    quiz_board(b, (0.0, -D / 2 - 0.02, H * 0.5), radius=0.85)
    obj = b.finish()
    return obj, (W, D, H)


# Share of the board's height, up and down from its middle, that the hands cover.
HAND_REACH = 0.42


def cutout(b, uv_name, outline, corner, size, y, thickness=0.03, mirror=False):
    """A painted board, cut along an outline in millimetres. `corner` and `size` tell which part of the wall its picture shows."""
    u0, v0, u1, v1 = gs.uv(uv_name)
    left, top = corner
    points = [(oni_shape.WIDTH - x, z) for x, z in reversed(outline)] if mirror else outline
    at = [((x - oni_shape.MIDDLE) / 1000, (oni_shape.HEIGHT - z) / 1000) for x, z in points]
    own = [(oni_shape.WIDTH - x if mirror else x, z) for x, z in points]
    uv = [(u0 + (x - left) / size[0] * (u1 - u0), v1 - (z - top) / size[1] * (v1 - v0)) for x, z in own]
    # The outline runs clockwise as seen from the front.
    b.quad(SIGNS, WHITE, [(x, y, z) for x, z in reversed(at)], uv[::-1])
    for (ax, az), (bx, bz) in zip(at, at[1:] + at[:1]):
        b.quad('corrugated', CARDBOARD, [(ax, y, az), (bx, y, bz), (bx, y + thickness, bz), (ax, y + thickness, az)])


def build_wall_b():
    """Go-around wall: festival scenery in layers. An oni, cut out of board, stands before a painted fire and holds
    the round sign with the cross. His horns reach over the backdrop."""
    b = B('school_wall_b')
    W, D, H = oni_shape.WIDTH / 1000, 1.2, oni_shape.HEIGHT / 1000
    scenery_y, figure_y, sign_y, hand_y = 0.10, -0.06, -0.13, -0.19
    scenery_h = H - oni_shape.SCENERY_TOP / 1000
    u0, v0, u1, v1 = gs.uv('oni_scenery')
    b.quad(SIGNS, WHITE, [(-W / 2, scenery_y, 0.0), (W / 2, scenery_y, 0.0), (W / 2, scenery_y, scenery_h), (-W / 2, scenery_y, scenery_h)],
           [(u1, v0), (u1, v1), (u0, v1), (u0, v0)])
    # The frame is behind the picture. In front, it would shade the corners, and the shade of a corner spreads over the whole picture.
    for z in (0.03, scenery_h - 0.03):
        b.box('timber', TIMBER_DARK, (0.0, scenery_y + 0.035, z), (W / 2, 0.03, 0.03), bevel=0.006)
    for x in (-W / 2 + 0.03, W / 2 - 0.03):
        b.box('timber', TIMBER_DARK, (x, scenery_y + 0.035, scenery_h / 2), (0.03, 0.03, scenery_h / 2 - 0.06), bevel=0.006)
    for z in (H * 0.2, H * 0.5, H * 0.76):
        b.box('timber', TIMBER2, (0.0, scenery_y + 0.09, z), (W / 2 - 0.05, 0.025, 0.05), bevel=0.006)
    for side in (-1, 1):
        b.tube('steel', STEEL_D, [(side * W * 0.3, scenery_y + 0.12, scenery_h - 0.3), (side * W * 0.34, D / 2, 0.02)], 0.02, steps=5)

    cutout(b, 'oni', oni_shape.figure_outline(), (0, 0), (oni_shape.WIDTH, oni_shape.HEIGHT), figure_y)
    sign_z, radius = H - oni_shape.BOARD_Y / 1000, oni_shape.BOARD_RADIUS / 1000
    # No corner of the board lies behind a hand, or its shade would spread over the white.
    turns = [2 * math.pi * i / 40 for i in range(40) if abs(math.sin(2 * math.pi * i / 40)) > HAND_REACH]
    rim = [(math.cos(a) * radius, sign_z + math.sin(a) * radius) for a in turns]
    b.quad('paint', WHITE, [(x, sign_y, z) for x, z in rim])
    b.lathe('steel', STEEL_D, [(radius * 0.97, -0.015), (radius * 1.03, 0.0), (radius * 1.03, 0.03), (radius * 0.97, 0.045)],
            center=(0.0, sign_y, sign_z), steps=40, axis='Y', caps=False)
    for side in (-1, 1):
        b.box('neon', RED, (0.0, sign_y - 0.012, sign_z), (radius * 0.85, 0.012, radius * 0.17), rotate=(0, side * math.radians(45), 0), bevel=0.01)
        cutout(b, 'oni_hand', oni_shape.hand_outline(), (oni_shape.HAND_LEFT, oni_shape.HAND_TOP), (oni_shape.HAND_SIZE, oni_shape.HAND_SIZE), hand_y, mirror=side < 0)
    hazard_stripe(b, (0.0, figure_y - 0.03, 0.1), W, 0.14, 0.02)
    return b.finish(), (W, D, H)


def build_stack():
    """A wall of taped cardboard boxes she smashes through: slightly misaligned, one box with a
    loose torn flap, chalk-marker labels for handmade character."""
    b = B('school_stack')
    W, D, H = 2.0, 0.9, 1.15
    tiers = [(0.0, 0.42, [(-0.62, CARDBOARD), (0.0, CARDBOARD2), (0.62, CARDBOARD)]),
             (0.42, 0.37, [(-0.4, CARDBOARD2), (0.35, CARDBOARD)]),
             (0.79, 0.36, [(-0.1, CARDBOARD)])]
    label_colors = [srgb(0x2E6FA3), srgb(0xC0392B), srgb(0x2E8C5C)]
    for ti, (z, h, boxes) in enumerate(tiers):
        for bi, (cx, tint) in enumerate(boxes):
            w = 0.74 if len(boxes) > 1 else 1.1
            taped_box(b, (cx, 0.0, z + h / 2), (w, D - 0.04, h), tint, flap=(z > 0.7))
            label_tint = label_colors[(ti + bi) % len(label_colors)]
            b.box('paint', label_tint, (cx + w * 0.18, -D / 2 - 0.001, z + h * 0.55), (w * 0.14, 0.003, h * 0.1), bevel=0.003, segments=1)
    obj = b.finish()
    return obj, (W, D, H)


def build_stack_piece(name, tint, flap, crushed=False):
    """A single flying cardboard box fragment for the smash debris, origin at its own centre."""
    b = B(name)
    size = (0.38, 0.3, 0.26) if not crushed else (0.34, 0.26, 0.14)
    taped_box(b, (0.0, 0.0, 0.0), size, tint, flap=flap)
    obj = b.finish()
    return obj, size


def build_crawl():
    """One 1.5m tiling module of the crawl tunnel: three thick round arches, both feet on the deck,
    wrapped rainbow-order in crepe paper and paper flowers, coloured paper strips hanging at the
    sides, small bulbs along the curve -- a colourful tunnel seen from either end."""
    b = B('school_crawl')
    length, width = 1.5, 6.9
    inner_h, inner_w, outer_h = 1.42, 6.6, 2.1
    rib_r = 0.095
    half_w = inner_w / 2
    rib_ys = [length * 0.2, length * 0.5, length * 0.8]
    rainbow = [RED, srgb(0xFFB32D), YELLOW, srgb(0x2E8C5C), srgb(0x21CDD0), srgb(0x6A5ACD)]

    def rib_profile(y, steps=16):
        pts = []
        for i in range(steps + 1):
            t = i / steps
            x = -half_w + t * inner_w
            h = inner_h + (outer_h - inner_h) * math.sin(t * math.pi) ** 0.7
            pts.append((x, y, h))
        return pts

    for ri, y in enumerate(rib_ys):
        steps = 16
        path = rib_profile(y, steps)
        b.tube('metal', WHITE, path, rib_r, steps=6)
        for i in range(1, steps, 3):
            tint = rainbow[(i + ri * 2) % len(rainbow)]
            b.lathe('paint', tint, [(rib_r * 1.2, -rib_r * 0.55), (rib_r * 1.2, rib_r * 0.55)],
                    center=path[i], steps=6, axis='X')
        for i in (4, 12):
            flower_vert(b, path[i], scale=1.6, petal_tint=rainbow[(i + ri) % len(rainbow)])
        for x in (-half_w, half_w):
            b.tube('steel', STEEL_D, [(x, y, 0.0), (x, y, inner_h * 0.3)], rib_r * 0.7, steps=6)
        bulb_row(b, (path[2][0], y, path[2][2] - rib_r * 1.3), (path[-3][0], y, path[-3][2] - rib_r * 1.3),
                 0.5, tint=GOLD2, scale=1.0)

    # Strips of light under the roof. Without them it is a black lid over her at night.
    for s in (-1, 1):
        b.tube('neon', srgb(0xC9782A), [(s * 1.25, 0.0, outer_h - 0.16), (s * 1.25, length, outer_h - 0.16)], 0.03, steps=6, caps=False)

    strip_colors = [RED, srgb(0xFFB32D), YELLOW, srgb(0x2E8C5C), srgb(0x21CDD0), srgb(0xFF436A)]
    for side_y in (rib_ys[0] - 0.12, rib_ys[-1] + 0.12):
        for i in range(7):
            x = -half_w * 0.9 + i * (half_w * 1.8 / 6)
            tint = strip_colors[i % len(strip_colors)]
            drop = 0.35 + 0.1 * math.sin(i * 1.7)
            top_h = inner_h * 0.95
            b.quad('cloth', tint, [(x - 0.06, side_y, top_h), (x + 0.06, side_y, top_h),
                                    (x + 0.05, side_y, top_h - drop), (x - 0.05, side_y, top_h - drop)])
    obj = b.finish()
    return obj, (width, length, outer_h)


def build_crawl_front():
    """Entrance frame for the crawl tunnel: two posts and a lintel carrying the hand-painted
    'crouch down' sign."""
    b = B('school_crawl_front')
    width, depth, H = 6.9, 0.35, 2.6
    half_w = width / 2 - 0.1
    post_w = 0.09
    for s in (-1, 1):
        px = s * half_w
        b.box('timber', TIMBER2, (px, 0.0, H * 0.42), (post_w / 2, depth / 2, H * 0.42), bevel=0.01)
    lintel_h = 0.5
    b.box('timber', TIMBER, (0.0, 0.0, H - lintel_h / 2), (half_w + post_w / 2, depth / 2, lintel_h / 2), bevel=0.012)
    hazard_stripe(b, (0.0, -depth / 2 - 0.003, H - lintel_h - 0.03), width - 0.3, 0.08, 0.015)
    # Its lower edge leaves room to slide below, so it covers the lintel.
    sign_w, sign_h, sign_z = 2.6, 1.2, 1.32
    panel(b, SIGNS, WHITE, (-sign_w / 2, -depth / 2 - 0.03, sign_z), (1, 0, 0), (0, 0, 1),
          sign_w, sign_h, uv_name='crawl_sign')
    for s in (-1, 1):
        b.tube('steel', STEEL_D, [(s * sign_w / 2, -depth / 2 - 0.03, sign_z + sign_h),
                                   (s * sign_w / 2, -depth / 2 - 0.03, sign_z)], 0.01, steps=5)
    obj = b.finish()
    return obj, (width, depth, H)


def build_pad_rim():
    """Wooden rim of a floor taiko drum: lathed timber ring with a rope groove and iron studs, flush
    in the deck."""
    b = B('school_pad_rim')
    radius, H = 0.95, 0.13
    inner_r = radius * 0.84
    b.lathe('timber', TIMBER, [(radius, 0.0), (radius, H * 0.75), (radius * 0.95, H * 0.95),
                                (inner_r, H), (inner_r, H * 0.55)], steps=36, caps=False)
    rope_z = H * 0.55
    b.lathe('cloth', srgb(0xD9C9A0), [(radius * 0.9, rope_z - 0.012), (radius * 0.94, rope_z), (radius * 0.9, rope_z + 0.012)], steps=36)
    n_studs = 20
    for i in range(n_studs):
        a = 2 * math.pi * i / n_studs
        sx, sy = math.cos(a) * radius * 0.97, math.sin(a) * radius * 0.97
        b.lathe('chrome', STEEL_D, [(0.0, 0.0), (0.012, 0.006), (0.013, 0.012), (0.0, 0.016)], center=(sx, sy, H * 0.35), steps=6)
    obj = b.finish()
    return obj, (radius * 2, radius * 2, H)


def build_pad_skin():
    """Taiko drum head: a stretched hide disc carrying the three-comma (mitsu-tomoe) mon."""
    b = B('school_pad_skin')
    radius, z = 0.77, 0.10
    radial_disc(b, SIGNS, WHITE, (0.0, 0.0, z), radius, 'drum_skin', segments=32)
    obj = b.finish()
    return obj, (radius * 2, radius * 2, 0.01)


def build_board():
    """One 3.5m module of the chalkboard wall she skates along: a leaning green blackboard with
    chalk-drawn class art, wooden frame and chalk tray, braced by a pipe scaffold behind."""
    b = B('school_board')
    length = 3.5
    board_top_x, board_top_z = 0.75, 3.3
    slant = math.hypot(board_top_x, board_top_z)
    angle = math.atan2(board_top_x, board_top_z)
    frame_w = 0.06
    foot_r = 0.07
    b.lathe('timber', TIMBER_DARK, [(foot_r * 1.3, 0.0), (foot_r * 1.1, 0.02), (foot_r * 0.5, 0.06), (foot_r * 0.5, 0.1)],
            center=(0.0, length * 0.08, 0.0), steps=10)
    b.lathe('timber', TIMBER_DARK, [(foot_r * 1.3, 0.0), (foot_r * 1.1, 0.02), (foot_r * 0.5, 0.06), (foot_r * 0.5, 0.1)],
            center=(0.0, length * 0.92, 0.0), steps=10)
    face_y = -0.05
    along = Vector((math.sin(angle), 0.0, math.cos(angle)))
    normal = Vector((math.cos(angle), 0.0, -math.sin(angle)))

    def at(along_t, out):
        base = Vector((0.0, 0.0, 0.0)) + along * along_t
        return base + normal * out

    foot_pt, top_pt = at(0.0, 0.0), at(slant, 0.0)
    c_bottom_0 = foot_pt + Vector((0.0, face_y, 0.0))
    c_top_0 = top_pt + Vector((0.0, face_y, 0.0))
    c_top_len = top_pt + Vector((0.0, face_y + length, 0.0))
    c_bottom_len = foot_pt + Vector((0.0, face_y + length, 0.0))
    u0, v0, u1, v1 = gs.uv('board_chalk')
    # Corners wound so the visible face normal points -X (toward the skater). Standing on that
    # side with +Z up, "right" is world -Y, so u0 (image left) sits at the far (+Y) end.
    b.quad(SIGNS, WHITE, [tuple(c_bottom_0), tuple(c_top_0), tuple(c_top_len), tuple(c_bottom_len)],
           [(u1, v0), (u1, v1), (u0, v1), (u0, v0)])
    frame_tint = TIMBER_DARK
    for yy in (0.0, length):
        a = at(0.0, -frame_w * 0.4) + Vector((0.0, yy, 0.0))
        bpt = at(slant, -frame_w * 0.4) + Vector((0.0, yy, 0.0))
        b.tube('timber', frame_tint, [tuple(a), tuple(bpt)], frame_w, steps=8)
    for t in (0.0, slant):
        a = at(t, -frame_w * 0.4)
        bpt = at(t, -frame_w * 0.4) + Vector((0.0, length, 0.0))
        b.tube('timber', frame_tint, [tuple(a), tuple(bpt)], frame_w, steps=8)
    tray_out = -frame_w * 0.9
    tray = at(0.0, tray_out)
    b.box('timber', TIMBER2, (tray.x, length / 2, tray.z - 0.03), (0.07, length / 2 - 0.1, 0.02),
          rotate=(0, -angle, 0), bevel=0.01)
    for i, cx in enumerate((-0.9, -0.5, 0.6)):
        tint = CREAM if i != 2 else darken(CREAM, 0.3)
        b.box('rubber', tint, (tray.x + 0.02, length / 2 + cx, tray.z), (0.012, 0.09, 0.012),
              rotate=(0, -angle, 0), bevel=0.004, segments=1)
    scaffold_x, scaffold_bot = 1.5, -3.4
    for yy in (length * 0.12, length * 0.88):
        b.tube('steel', STEEL_D, [(scaffold_x, yy, board_top_z), (scaffold_x, yy, scaffold_bot)], 0.045, steps=8)
        b.tube('steel', STEEL_D, [(board_top_x, yy, board_top_z), (scaffold_x, yy, board_top_z * 0.3)], 0.035, steps=6)
    n_rung = 5
    for i in range(n_rung):
        z = scaffold_bot + (board_top_z - scaffold_bot) * (i + 0.5) / n_rung
        b.tube('steel', STEEL_D, [(scaffold_x, length * 0.12, z), (scaffold_x, length * 0.88, z)], 0.025, steps=6)
    for i in range(3):
        z = scaffold_bot + (board_top_z - scaffold_bot) * 0.2 * i
        b.tube('steel', STEEL_DK, [(scaffold_x - 0.03, length * 0.12, z), (scaffold_x + 0.03, length * 0.4, z + 0.5)], 0.015, steps=5)
    obj = b.finish()
    return obj, (board_top_x + scaffold_x, length, board_top_z - scaffold_bot)


def build_board_end():
    """End post for the chalkboard run: a steel cap post with a vertical neon strip, bright at night."""
    b = B('school_board_end')
    H = 3.35
    radius = 0.07
    b.tube('steel', STEEL_D, [(0.0, 0.0, 0.0), (0.0, 0.0, H)], radius, steps=10)
    b.lathe('chrome', CHROME, [(radius * 1.3, 0.0), (radius * 1.3, 0.03), (0.0, 0.05)], center=(0.0, 0.0, H), steps=10)
    b.lathe('steel', STEEL_DK, [(radius * 1.2, 0.0), (radius * 1.2, 0.02), (radius * 0.9, 0.04)], center=(0.0, 0.0, 0.0), steps=10)
    b.box('neon', GOLD2, (0.0, -radius * 0.95, H / 2), (0.02, 0.012, H * 0.42), bevel=0.006)
    obj = b.finish()
    return obj, (radius * 2, radius * 2, H)


def balloon(b, center, scale=1.0, tint=RED, string_len=0.9):
    """A simple round party balloon on a knotted neck, tied off with a dangling string."""
    cx, cy, cz = center
    profile = [(0.0, 0.0), (0.1 * scale, 0.03 * scale), (0.17 * scale, 0.12 * scale), (0.19 * scale, 0.26 * scale),
               (0.15 * scale, 0.4 * scale), (0.06 * scale, 0.48 * scale), (0.0, 0.5 * scale)]
    b.lathe('gloss', tint, profile, center=(cx, cy, cz), steps=12)
    b.lathe('rubber', darken(tint, 0.2), [(0.015 * scale, 0.0), (0.02 * scale, -0.02 * scale), (0.0, -0.035 * scale)],
            center=(cx, cy, cz), steps=6)
    b.tube('cloth', srgb(0xF0ECE0), [(cx, cy, cz - 0.035 * scale), (cx, cy, cz - string_len)], 0.004, steps=4)


def flower_vert(b, center, scale=1.0, petal_tint=srgb(0xFFEAF0), core_tint=srgb(0xF9C94E)):
    """Like `flower()`, but standing in the XZ plane (petals face -Y) for a vertical wreath ring."""
    cx, cy, cz = center
    r = 0.09 * scale
    for i in range(5):
        a = i * (2 * math.pi / 5)
        px, pz = cx + math.cos(a) * r, cz + math.sin(a) * r
        b.box('paint', petal_tint, (px, cy, pz), (r * 0.62, 0.006, r * 0.48),
              rotate=(0, a + math.radians(90), 0), bevel=0.0, segments=1)
    b.lathe('paint', core_tint, [(0.0, 0.0), (r * 0.42, 0.01), (r * 0.3, 0.03)], center=(cx, cy, cz), steps=5, axis='Y')


def build_arch():
    """Festival start gate: two thick flower-wrapped pillars standing outside the track, joined by a
    full round flower arch, a star-painted 'start' marquee at the crown, balloon clusters at both
    ends and trailing ribbons."""
    b = B('school_arch')
    tower_x = 5.3
    pillar_r = 0.45
    base_z, pillar_top = -3.6, 6.3
    clear_half, clear_h = 4.3, 6.2
    rainbow = [RED, srgb(0xFFB32D), YELLOW, srgb(0x2E8C5C), srgb(0x21CDD0), srgb(0x6A5ACD), srgb(0xFF436A)]

    for s in (-1, 1):
        px = s * tower_x
        b.lathe('plaster', srgb(0xEDE6D4), [(pillar_r, 0.0), (pillar_r, pillar_top - base_z)], center=(px, 0.0, base_z), steps=14)
        b.lathe('steel', STEEL_DK, [(pillar_r * 1.08, 0.0), (pillar_r * 1.08, 0.06), (pillar_r * 0.9, 0.1)], center=(px, 0.0, base_z), steps=14)
        n_rings = 5
        for ri in range(n_rings):
            rz = base_z + (pillar_top - base_z) * (ri + 0.5) / n_rings
            n_fl = 9
            for i in range(n_fl):
                a = 2 * math.pi * i / n_fl + ri * 0.3
                fx, fy = px + math.cos(a) * pillar_r, math.sin(a) * pillar_r
                flower_vert(b, (fx, fy, rz), scale=2.3, petal_tint=rainbow[(i + ri) % len(rainbow)])
        for bz in (0.4, 1.6):
            for i, btint in enumerate((RED, srgb(0x21CDD0), GOLD2)):
                balloon(b, (px + s * (0.5 + i * 0.22), 0.25 + i * 0.1, bz + i * 0.3), scale=1.1, tint=btint, string_len=0.45)
        for rz in (2.4, 4.6):
            b.box('cloth', rainbow[int(rz) % len(rainbow)], (px + s * (pillar_r + 0.02), 0.0, rz), (0.03, 0.1, 0.5),
                  rotate=(0, 0, 0), bevel=0.01)

    arch_inner = tower_x - pillar_r
    crown_z = 8.0
    arch_r = 0.32
    n_arch = 22
    arch_path = []
    for i in range(n_arch + 1):
        t = i / n_arch
        x = -arch_inner + 2 * arch_inner * t
        hz = pillar_top + (crown_z - pillar_top) * math.cos(math.pi / 2 * abs(x) / arch_inner)
        arch_path.append((x, 0.0, hz))
    b.tube('metal', srgb(0xEDE6D4), arch_path, arch_r, steps=10)
    for i in range(2, n_arch - 1, 2):
        flower_vert(b, arch_path[i], scale=2.4, petal_tint=rainbow[i % len(rainbow)])

    sign_w, sign_h = 3.0, 1.1
    sign_z = crown_z + arch_r + 0.1
    panel(b, SIGNS, WHITE, (-sign_w / 2, -arch_r - 0.05, sign_z), (1, 0, 0), (0, 0, 1), sign_w, sign_h, uv_name='start_sign')
    b.box('timber', TIMBER2, (0.0, -arch_r - 0.07, sign_z + sign_h / 2), (sign_w / 2 + 0.04, 0.04, 0.035), bevel=0.008)
    b.box('timber', TIMBER2, (0.0, -arch_r - 0.07, sign_z - 0.02), (sign_w / 2 + 0.04, 0.04, 0.035), bevel=0.008)
    for sx in (-1, 1):
        b.tube('steel', STEEL_DK, [(sx * sign_w / 2, -arch_r - 0.02, crown_z), (sx * sign_w / 2, -arch_r - 0.07, sign_z)], 0.014, steps=5)

    assert sign_z >= clear_h and arch_inner < tower_x and tower_x - pillar_r >= clear_half
    total_h = sign_z + sign_h - base_z
    obj = b.finish()
    return obj, (tower_x * 2, 0.9, total_h)


def build_mover():
    """Daruma mascot costume: a round, top-heavy body on two stubby swinging legs."""
    body = B('school_mover')
    body_len, width, H = 1.5, 0.92, 0.88
    radius_y, radius_x = body_len / 2, width / 2
    profile = [(0.0, 0.0), (radius_x * 0.78, H * 0.04), (radius_x, H * 0.22), (radius_x * 0.98, H * 0.5),
               (radius_x * 0.8, H * 0.78), (radius_x * 0.5, H * 0.94), (radius_x * 0.18, H * 0.99), (0.0, H)]
    rings = []
    steps = 24
    for r, h in profile:
        ring = []
        for i in range(steps):
            a = 2 * math.pi * i / steps
            ring.append((math.cos(a) * r, math.sin(a) * r * (radius_y / radius_x), h))
        rings.append(ring)
    body.loft('cloth', DARUMA_RED, rings, caps=True)
    belt_h = H * 0.42
    belt_r = radius_x * 0.99
    belt_ring_out = [(math.cos(2 * math.pi * i / steps) * belt_r * 1.01, math.sin(2 * math.pi * i / steps) * belt_r * 1.01 * (radius_y / radius_x), belt_h)
                      for i in range(steps)]
    belt_ring_in = [(p[0] * 0.995, p[1] * 0.995, p[2] - 0.03) for p in belt_ring_out]
    body.loft('cloth', srgb(0xF4EFE2), [belt_ring_in, belt_ring_out], caps=False)
    face_z = H * 0.4
    face_r_at_h = radius_x * 0.99  # body radius near face_z, interpolated from the profile
    face_y = -face_r_at_h * (radius_y / radius_x) - 0.004
    face_rx, face_rz = width * 0.3, H * 0.26
    gold = srgb(0xE8C458)
    radial_disc_vert(body, 'gloss', gold, (0.0, face_y + 0.012, face_z), face_rx + 0.035, face_rz + 0.035, 'daruma_face')
    radial_disc_vert(body, SIGNS, WHITE, (0.0, face_y, face_z), face_rx, face_rz, 'daruma_face')
    belly_w, belly_h = width * 0.3, H * 0.16
    panel(body, SIGNS, WHITE, (-belly_w / 2, face_y + 0.01, H * 0.08), (1, 0, 0), (0, 0, 1), belly_w, belly_h, uv_name='daruma_belly')
    # twisted cloth headband (hachimaki), tied with two trailing tails at the back
    band = srgb(0xE6E6E6)
    band_r = radius_x * 0.78
    band_ring = [(math.cos(2 * math.pi * i / 16) * band_r, math.sin(2 * math.pi * i / 16) * band_r * (radius_y / radius_x), H * 0.98)
                 for i in range(16)]
    band_ring_lo = [(p[0] * 0.99, p[1] * 0.99, p[2] - 0.04) for p in band_ring]
    body.loft('cloth', band, [band_ring_lo, band_ring], caps=False)
    for s in (-1, 1):
        body.quad('cloth', srgb(0xD8362E), [(s * 0.03, radius_y * 0.9, H * 0.94), (s * 0.1, radius_y * 0.9, H * 0.94),
                                             (s * 0.08, radius_y * 0.9, H * 0.76), (s * 0.02, radius_y * 0.9, H * 0.76)])
    body.lathe('cloth', srgb(0xF4EFE2), [(0.0, 0.0), (radius_x * 0.22, 0.01), (radius_x * 0.1, 0.07), (0.0, 0.09)],
               center=(0.0, 0.0, H), steps=12)
    # small arms holding a folded fan on each side
    arm_z = H * 0.55
    fan_colors = [srgb(0xFA674E), srgb(0x21CDD0)]
    for s in (-1, 1):
        ax = s * radius_x * 0.95
        body.tube('cloth', DARUMA_RED, [(s * radius_x * 0.55, 0.0, arm_z), (ax, 0.0, arm_z + 0.02)], 0.07, steps=8)
        for i in range(5):
            a = math.radians(20 + i * 20) * s
            body.quad('paint', fan_colors[i % 2], [(ax, 0.0, arm_z), (ax + math.sin(a) * 0.22, s * 0.015, arm_z + math.cos(a) * 0.22 - 0.1),
                                                     (ax + math.sin(a + s * 0.35) * 0.22, s * 0.015, arm_z + math.cos(a + s * 0.35) * 0.22 - 0.1)])
    obj = body.finish()
    hip_h = H * 0.08
    shin_len = hip_h + 0.02
    sock_white = srgb(0xF4F0E8)
    sandal_red = srgb(0xC0392B)
    for s in (-1, 1):
        side = 'left' if s < 0 else 'right'
        leg = B(f'school_mover_{side}')
        leg.box('cloth', sock_white, (0.0, 0.0, -shin_len / 2 + 0.01), (0.09, 0.09, shin_len / 2), bevel=0.02)
        leg.lathe('rubber', sandal_red, [(0.15, 0.0), (0.17, 0.015), (0.16, 0.03)], center=(0.0, 0.02, -hip_h + 0.03), steps=10)
        for strap in (-0.06, 0.04):
            leg.box('cloth', sandal_red, (0.0, strap, -hip_h + 0.09), (0.16, 0.012, 0.02), bevel=0.004, segments=1)
        leg_obj = leg.finish(parent=obj)
        leg_obj.location = (s * radius_x * 0.42, 0.0, hip_h)
    return obj, (body_len, width, H)


# ------------------------------------------------------------------ pipeline

BUILDERS = [
    ('school_barrier_a', build_barrier_a), ('school_barrier_b', build_barrier_b), ('school_barrier_wide', build_barrier_wide),
    ('school_gate_a', lambda: build_gate('school_gate_a', 2.2, 1.0, 'gate_a_sign')),
    ('school_gate_wide', lambda: build_gate('school_gate_wide', 6.9, 3.45, 'gate_wide_banner', flower_deco=True)),
    ('school_wall_a', build_wall_a), ('school_wall_b', build_wall_b),
    ('school_stack', build_stack),
    ('school_stack_piece_a', lambda: build_stack_piece('school_stack_piece_a', CARDBOARD, flap=True)),
    ('school_stack_piece_b', lambda: build_stack_piece('school_stack_piece_b', CARDBOARD2, flap=False)),
    ('school_stack_piece_c', lambda: build_stack_piece('school_stack_piece_c', CARDBOARD_DARK, flap=False, crushed=True)),
    ('school_crawl', build_crawl), ('school_crawl_front', build_crawl_front),
    ('school_pad_rim', build_pad_rim), ('school_pad_skin', build_pad_skin),
    ('school_board', build_board), ('school_board_end', build_board_end),
    ('school_mover', build_mover),
    ('school_arch', build_arch),
]

ONLY = None
if '--' in sys.argv:
    args = sys.argv[sys.argv.index('--') + 1:]
    MODE = args[0] if args else 'build'
    if len(args) > 1:
        ONLY = set(args[1:])


def main():
    import bpy as _bpy
    _bpy.ops.wm.read_factory_settings(use_empty=True)
    objects = []
    sizes = {}
    for name, fn in BUILDERS:
        if ONLY and name not in ONLY:
            continue
        obj, size = fn()
        objects.append(obj)
        sizes[obj.name] = size
        print(f'BUILT {obj.name} size={tuple(round(s, 3) for s in size)}', file=sys.stderr)

    top_level = [o for o in objects if o.parent is None]
    tris = triangles([o for o in objects] + [c for o in objects for c in o.children_recursive])
    for name in sizes:
        print(f'TRIS {name} {tris.get(name, 0)}', file=sys.stderr)

    below_ground = {'school_board': (3.3 + -3.4) / 2}

    def target_z(obj, size):
        return below_ground.get(obj.name, size[2] * 0.4)

    def target_ground(obj):
        return None if obj.name == 'school_board' else (0.32, 0.26, 0.22)

    if MODE in ('preview', 'contact'):
        cursor = 0.0
        slots = {}
        for obj in top_level:
            size = sizes[obj.name]
            cursor += max(size) * 0.6 + 6.0
            obj.location.x = cursor
            slots[obj.name] = cursor
            cursor += max(size) * 0.6 + 6.0

    if MODE == 'preview':
        studio()
        for obj in top_level:
            size = sizes[obj.name]
            dist = max(4.0, max(size) * 2.3)
            render(str(RENDER / f'{obj.name}_prev.png'), (slots[obj.name], 0, target_z(obj, size)), dist,
                   azimuth=-30, elevation=14, ground=target_ground(obj))
        return

    if MODE == 'contact':
        for dusk, tag in ((False, 'sunset'), (True, 'dusk')):
            for o in list(_bpy.data.objects):
                if o.type == 'LIGHT':
                    _bpy.data.objects.remove(o)
            for world in list(_bpy.data.worlds):
                _bpy.data.worlds.remove(world)
            for light in list(_bpy.data.lights):
                _bpy.data.lights.remove(light)
            studio(dusk=dusk)
            out = RENDER / tag
            out.mkdir(parents=True, exist_ok=True)
            for obj in top_level:
                size = sizes[obj.name]
                tz = target_z(obj, size)
                ground = target_ground(obj)
                game_dist = max(7.0, max(size) * 1.5)
                render(str(out / f'{obj.name}_game.png'), (slots[obj.name], 0, tz), game_dist,
                       azimuth=-35, elevation=10, lens=35, size=(640, 480), ground=ground)
                close_dist = max(1.6, min(size[0], size[2]) * 2.2)
                render(str(out / f'{obj.name}_close.png'), (slots[obj.name], 0, tz), close_dist,
                       azimuth=-25, elevation=16, lens=55, size=(640, 480), ground=ground)
        return

    for obj in top_level:
        for other in top_level:
            other.hide_render = other is not obj
        bake_occlusion([obj, *obj.children_recursive], floor=target_ground(obj) is not None)
    for obj in top_level:
        obj.hide_render = False
    export(OUT, top_level)


main()
