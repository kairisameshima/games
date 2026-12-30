import math
import random
import sys
from collections.abc import Callable
from pathlib import Path

import bpy
from mathutils import Euler, Matrix, Vector

sys.path.insert(0, str(Path(__file__).parent))
import festival_signs as festival
import kit
import school_signs as signs
from kit import Build, srgb

ATLASES = {'school_signs': signs, 'festival_signs': festival}

OUT = kit.ASSETS / 'school.glb'
PREVIEW = Path('/tmp/rr-art/school')
PREVIEW.mkdir(parents=True, exist_ok=True)
FONT = '/tmp/rr-art/fonts/DelaGothicOne-Regular.ttf'
FONT_BRUSH = '/tmp/rr-art/fonts/YuseiMagic-Regular.ttf'

MODE = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv and len(sys.argv) > sys.argv.index('--') + 1 else 'full'
PREVIEW_MODE = MODE == 'preview'
ONLY = MODE if MODE not in ('preview', 'full') else None

TAU = 2 * math.pi
Point = tuple

# --------------------------------------------------------------------------- palette

CREAM = srgb(0xEFE6CE)
CREAM2 = srgb(0xE3D8B9)
NAVY = srgb(0x2B3A5C)
RED = srgb(0xC23A3A)
GOLD = srgb(0xE0A830)
GINKGO = srgb(0xE8B52A)
GINKGO2 = srgb(0xC98A1E)
SKY_BLUE = srgb(0x6FAFD6)
TIMBER = srgb(0xB98A5E)
TIMBER2 = srgb(0x9A6B47)
WHITE_TENT = srgb(0xF2F0E6)
STRIPE_RED = srgb(0xD23B3B)
IRON = srgb(0x2B2E33)
PAPER_WHITE = srgb(0xFAF6E8)


def tint_var(color, spread=0.04, seed=None):
    rng = random.Random(seed)
    return tuple(max(0.0, min(1.0, c + rng.uniform(-spread, spread))) for c in color)


def lerp3(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))


def scale3(c, k):
    return tuple(min(1.0, x * k) for x in c)


# --------------------------------------------------------------------------- generic helpers

def rect_panel(b: Build, finish: str, tint, p_bl: Vector, u_vec: Vector, v_vec: Vector, w: float, h: float,
               uv_name: str | None = None) -> None:
    """Flat rectangle: bl corner + right axis (u) + up axis (v). Visible-face normal = u x v."""
    bl = Vector(p_bl)
    br = bl + Vector(u_vec) * w
    tr = br + Vector(v_vec) * h
    tl = bl + Vector(v_vec) * h
    uv = None
    if uv_name:
        u0, v0, u1, v1 = ATLASES[finish].uv(uv_name)
        uv = [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]
    b.quad(finish, tint, [bl, br, tr, tl], uv)


def add_text(b: Build, text: str, size: float, extrude: float, bevel: float, finish: str, tint, matrix: Matrix,
             align_x: str = 'CENTER', align_y: str = 'CENTER', font_path: str = FONT, resolution: int = 1,
             bevel_res: int = 1) -> None:
    """Converts a Blender text object to geometry and welds it into `b`'s bmesh."""
    font = bpy.data.fonts.load(font_path, check_existing=True)
    data = bpy.data.curves.new('sign_text', 'FONT')
    data.body = text
    data.font = font
    data.size = size
    data.extrude = extrude / 2
    data.bevel_depth = bevel
    data.bevel_resolution = bevel_res
    data.resolution_u = resolution
    data.align_x = align_x
    data.align_y = align_y
    obj = bpy.data.objects.new('sign_text', data)
    bpy.context.scene.collection.objects.link(obj)
    bpy.context.view_layer.update()
    depsgraph = bpy.context.evaluated_depsgraph_get()
    mesh = bpy.data.meshes.new_from_object(obj.evaluated_get(depsgraph))
    slot = b._slot(finish)
    vmap = {}
    for v in mesh.vertices:
        vmap[v.index] = b.bm.verts.new(matrix @ Vector(v.co))
    for poly in mesh.polygons:
        try:
            face = b.bm.faces.new([vmap[i] for i in poly.vertices])
        except ValueError:
            continue
        face.material_index = slot
        face.smooth = True
        for loop in face.loops:
            loop[b.tint] = (*tint, 1)
    b.bm.normal_update()
    bpy.data.objects.remove(obj)
    bpy.data.meshes.remove(mesh)
    bpy.data.curves.remove(data)


def pompom(b: Build, tint, center: Point, radius: float, petals: int = 10, rings: int = 3) -> None:
    """A paper flower pompom (花紙): overlapping lens-shaped petals around a core, built from lathes."""
    b.lathe('cloth', tint, [(0, -radius * 0.2), (radius * 0.35, 0), (0, radius * 0.2)],
            center=center, steps=10)
    for ring in range(rings):
        rr = radius * (0.55 + 0.45 * ring / max(1, rings - 1))
        n = petals - ring * 2
        for i in range(n):
            a = TAU * i / n + ring * 0.3
            px = center[0] + math.cos(a) * rr
            py = center[1] + math.sin(a) * rr * 0.3
            pz = center[2] + math.sin(a) * rr
            petal = [(0, -radius * 0.22), (radius * 0.16, 0), (0, radius * 0.22), (-radius * 0.16, 0)]
            b.lathe('cloth', tint_var(tint, spread=0.05, seed=ring * 20 + i), petal, center=(px, py, pz), steps=6, axis='Y')


def paper_lantern(b: Build, tint, center: Point, radius: float = 0.16, height: float = 0.26) -> None:
    b.lathe('lamp', tint, [(0, -height / 2), (radius, -height * 0.22), (radius * 1.05, 0), (radius, height * 0.22),
                           (0, height / 2)], center=center, steps=14)
    b.tube('timber', srgb(0x3A2E20), [(center[0], center[1], center[2] + height / 2),
           (center[0], center[1], center[2] + height / 2 + 0.05)], 0.012, steps=6)
    b.tube('timber', srgb(0x3A2E20), [(center[0], center[1], center[2] - height / 2),
           (center[0], center[1], center[2] - height / 2 - 0.05)], 0.012, steps=6)


def tape_wrap(b: Build, radius: float, z0: float, z1: float, cx: float = 0, cy: float = 0, band: float = 0.09) -> None:
    """Candy-stripe red/white tape spiralled round a pole, like a Japanese festival chōchin pole."""
    n = max(2, int((z1 - z0) / band))
    for i in range(n):
        z = z0 + band * (i + 0.5)
        color = RED if i % 2 == 0 else PAPER_WHITE
        b.lathe('paint', color, [(radius * 1.01, -band / 2 * 0.96), (radius * 1.01, band / 2 * 0.96)], center=(cx, cy, z), steps=12)


def speaker_horn(b: Build, center: Point, tint=srgb(0xDCDCD6)) -> None:
    b.lathe('metal', tint, [(0.03, 0), (0.035, 0.05), (0.09, 0.18), (0.1, 0.2)], center=center, axis='Y', steps=14)
    b.lathe('metal', scale3(tint, 0.6), [(0, 0), (0.025, 0.02)], center=(center[0], center[1] - 0.02, center[2]), axis='Y', steps=10)


def tent_frame(b: Build, w: float, d: float, h: float, stripe_a, stripe_b, n_stripes: int = 6,
               frame_tint=srgb(0xECECE4)) -> float:
    """White PVC-pipe tent shell shared by the class stalls: four corner poles, a ridge, a striped
    pitched awning roof and a scalloped valance. Returns the valance's front-bottom z."""
    for sx, sy in ((-1, -1), (1, -1), (-1, 1), (1, 1)):
        x, y = sx * (w / 2 - 0.05), (sy + 1) / 2 * d
        b.tube('metal', frame_tint, [(x, y, 0), (x, y, h)], 0.028, steps=8, caps=True)
    b.tube('metal', frame_tint, [(-w / 2 + 0.05, d, h), (w / 2 - 0.05, d, h)], 0.024, steps=8, caps=True)
    b.tube('metal', frame_tint, [(-w / 2 + 0.05, 0, h), (w / 2 - 0.05, 0, h)], 0.024, steps=8, caps=True)
    ridge_h = h + 0.5
    b.tube('metal', frame_tint, [(0, -0.1, h), (0, -0.1, ridge_h), (0, d + 0.1, ridge_h), (0, d + 0.1, h)], 0.02, steps=8, caps=True)
    seg = w / n_stripes
    front_drop, slope_d = 0.42, 0.55
    for i in range(n_stripes):
        x0, x1 = -w / 2 + i * seg, -w / 2 + (i + 1) * seg
        tint = stripe_a if i % 2 == 0 else stripe_b
        cross = [(0, h + 0.05), (-slope_d, h + 0.05 + (ridge_h - h)), (-slope_d - 0.02, h + 0.03 + (ridge_h - h)), (0.02, h + 0.03)]
        rings = [[(x, y, z) for y, z in cross] for x in (x0, x1)]
        b.loft('cloth', tint, rings)
    valance_z = h - front_drop * 0.15
    n_scallop = max(4, n_stripes * 2)
    for i in range(n_scallop):
        x = -w / 2 + w * (i + 0.5) / n_scallop
        tint = stripe_a if (i // 2) % 2 == 0 else stripe_b
        r = w / n_scallop * 0.52
        outline = [(r * math.cos(a), -r * math.sin(a) * 0.6) for a in (math.pi * k / 8 for k in range(9))]
        b.slab('cloth', tint, outline, 0.03, center=(x, -0.02, h + 0.04))
    return valance_z


def stall_sign(b: Build, uv_name: str, w: float, h: float, cx: float, cy: float, z: float, post_tint=srgb(0x5A4432)) -> None:
    rect_panel(b, 'school_signs', PAPER_WHITE, Vector((cx - w / 2, cy - 0.02, z - h / 2)), Vector((1, 0, 0)), Vector((0, 0, 1)), w, h, uv_name=uv_name)
    b.box('timber', post_tint, (cx - w / 2 - 0.03, cy, z), (0.04, 0.04, h + 0.1), bevel=0.008)
    b.box('timber', post_tint, (cx + w / 2 + 0.03, cy, z), (0.04, 0.04, h + 0.1), bevel=0.008)


def stool(b: Build, center: Point, tint=srgb(0xB98A5E)) -> None:
    cx, cy, cz = center
    b.lathe('timber', tint, [(0.18, 0.42), (0.19, 0.44), (0.17, 0.46)], center=(cx, cy, cz), steps=16)
    for a in range(3):
        ang = TAU * a / 3
        b.tube('metal', srgb(0x8A8A82), [(cx, cy, cz), (cx + math.cos(ang) * 0.14, cy + math.sin(ang) * 0.14, cz - 0.4)], 0.016, steps=6)


def bamboo_screen(b: Build, cx: float, cy: float, z0: float, w: float, h: float, tint=srgb(0xC9A85A)) -> None:
    """Yoshizu reed screen wall panel."""
    b.box('bark', tint, (cx, cy, z0 + h / 2), (w, 0.03, h), bevel=0.004, dense=0.08)
    b.box('timber', srgb(0x6B5438), (cx, cy, z0 + h - 0.05), (w + 0.04, 0.05, 0.04), bevel=0.006)
    b.box('timber', srgb(0x6B5438), (cx, cy, z0 + 0.05), (w + 0.04, 0.05, 0.04), bevel=0.006)


def game_cam(target_z: float, distance: float, cam_height: float = 2.4) -> float:
    """Elevation (degrees) that puts the camera at an absolute height, matching the in-game chase camera."""
    return math.degrees(math.asin(max(-0.99, min(0.99, (cam_height - target_z) / distance))))


# --------------------------------------------------------------------------- building modules
# Every module shares a 15 m frontage and a 3.3 m storey height, so the three kinds of block
# alternate along the yard without a seam, like a real campus built up over the decades.

# --------------------------------------------------------------------------- class stalls
# White PVC-pipe tents with striped awnings, each run up by a different class: 3.5-7 m wide,
# hand-painted signboards, folding tables, and the clutter of a one-day shop.

def build_stall_takoyaki() -> bpy.types.Object:
    w, d, h = 4.2, 3.0, 2.1
    b = Build('stall_takoyaki')
    tent_frame(b, w, d, h, STRIPE_RED, WHITE_TENT, n_stripes=6)
    stall_sign(b, 'takoyaki_menu', 1.3, 1.0, 0, -0.35, h * 0.56)
    counter_h = 0.85
    b.box('timber', TIMBER, (0, 1.1, counter_h / 2), (w - 0.6, 0.55, counter_h), bevel=0.012)
    b.box('plaster', srgb(0xECECE4), (0, 1.1, counter_h + 0.02), (w - 0.5, 0.6, 0.04))
    plate_tint = srgb(0x9A9A92)
    for i in range(3):
        x = -1.1 + i * 1.0
        b.lathe('metal', plate_tint, [(0.26, 0), (0.28, 0.03), (0.0, 0.05)], center=(x, 1.0, counter_h + 0.06), steps=20)
        for hole in range(6):
            a = TAU * hole / 6
            hx, hy = x + math.cos(a) * 0.14, 1.0 + math.sin(a) * 0.14
            tako_tint = tint_var(srgb(0xD9A35A), spread=0.05, seed=hole + i * 10)
            b.lathe('paint', tako_tint, [(0.045, 0), (0.05, 0.03), (0.0, 0.045)], center=(hx, hy, counter_h + 0.09), steps=10)
    b.box('metal', srgb(0x6B6B64), (0, 0.45, counter_h + 0.35), (0.5, 0.012, 0.012), rotate=(0, math.radians(-8), 0))
    b.lathe('lamp', srgb(0xFF8A3A), [(0, -0.03), (0.025, 0.03), (0, 0.06)], center=(0, 0.42, counter_h + 0.6), steps=10)
    for x, bin_tint in ((-1.6, srgb(0xE24A3A)), (1.6, srgb(0xE8E8E0))):
        b.lathe('plaster', bin_tint, [(0.16, 0), (0.17, 0.02), (0.17, 0.3), (0.16, 0.32)], center=(x, 1.4, 0.16), steps=14)
    bamboo_screen(b, -w / 2 + 0.05, d - 0.1, 0, 0.1, h * 0.9)
    bamboo_screen(b, w / 2 - 0.05, d - 0.1, 0, 0.1, h * 0.9)
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_stall_yakisoba() -> bpy.types.Object:
    w, d, h = 4.6, 3.0, 2.1
    b = Build('stall_yakisoba')
    tent_frame(b, w, d, h, srgb(0x3F8F4F), WHITE_TENT, n_stripes=6)
    stall_sign(b, 'yakisoba_menu', 1.3, 1.0, -w * 0.22, -0.35, h * 0.56)
    counter_h = 0.85
    b.box('timber', TIMBER2, (0, 1.1, counter_h / 2), (w - 0.6, 0.55, counter_h), bevel=0.012)
    griddle_tint = srgb(0x2A2A28)
    b.box('metal', griddle_tint, (0, 1.0, counter_h + 0.05), (w - 1.2, 0.5, 0.06), bevel=0.01)
    rng = random.Random(2)
    noodle_tint = srgb(0xE0C070)
    for i in range(10):
        nx = rng.uniform(-(w - 1.6) / 2, (w - 1.6) / 2)
        ny = rng.uniform(0.8, 1.2)
        b.tube('paint', tint_var(noodle_tint, spread=0.05, seed=i), [(nx, ny, counter_h + 0.09), (nx + 0.08, ny + 0.05, counter_h + 0.1)], 0.012, steps=5)
    b.box('metal', srgb(0x4A4A46), (w / 2 - 0.5, 1.0, counter_h - 0.3), (0.35, 0.35, 0.5), bevel=0.012)
    for sx in (-1, 1):
        b.lathe('steel', srgb(0xC9C9C0), [(0.02, 0), (0.022, 0.25)], center=(sx * (w - 1.3) / 2, 1.3, counter_h), axis='Z', steps=8)
    bamboo_screen(b, -w / 2 + 0.05, d - 0.1, 0, 0.1, h * 0.9)
    bamboo_screen(b, w / 2 - 0.05, d - 0.1, 0, 0.1, h * 0.9)
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_stall_crepe() -> bpy.types.Object:
    w, d, h = 3.8, 2.6, 2.0
    b = Build('stall_crepe')
    tent_frame(b, w, d, h, srgb(0xE888A8), WHITE_TENT, n_stripes=5)
    stall_sign(b, 'crepe_menu', 1.1, 0.95, 0, -0.3, h * 0.58)
    counter_h = 0.82
    b.box('timber', TIMBER, (0, 1.0, counter_h / 2), (w - 0.6, 0.5, counter_h), bevel=0.012)
    b.box('metal', srgb(0x3A3A38), (0, 0.95, counter_h + 0.04), (0.6, 0.35, 0.02), bevel=0.006)
    colors = [srgb(0xE888A8), srgb(0xE0A830), srgb(0x9A7A4A)]
    for i in range(4):
        x = -1.1 + i * 0.7
        c = colors[i % len(colors)]
        b.lathe('paint', srgb(0xF2E6C8), [(0.09, 0), (0.1, 0.02), (0.02, 0.5)], center=(x, 0.6, counter_h + 0.2), steps=12, axis='Y')
        b.lathe('cloth', c, [(0.11, 0), (0.06, 0.08), (0.0, 0.12)], center=(x, 0.6, counter_h + 0.2 - 0.26), steps=12, axis='Y')
    bamboo_screen(b, -w / 2 + 0.05, d - 0.1, 0, 0.1, h * 0.9)
    bamboo_screen(b, w / 2 - 0.05, d - 0.1, 0, 0.1, h * 0.9)
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_stall_goldfish() -> bpy.types.Object:
    w, d, h = 5.0, 3.4, 2.0
    b = Build('stall_goldfish')
    tent_frame(b, w, d, h, srgb(0x3A7FC0), WHITE_TENT, n_stripes=6)
    stall_sign(b, 'goldfish_sign', 1.3, 1.0, w * 0.3, -0.35, h * 0.56)
    pool_w, pool_d, pool_h = w - 1.2, 1.5, 0.5
    b.box('plaster', srgb(0x3A3A38), (0, 1.3, pool_h / 2), (pool_w, pool_d, pool_h), bevel=0.016)
    b.box('window', srgb(0x4FA8C8), (0, 1.3, pool_h - 0.1), (pool_w - 0.18, pool_d - 0.18, 0.3))
    rng = random.Random(4)
    fish_colors = [srgb(0xE86A3A), srgb(0xF0905A), srgb(0xF2C050)]
    for i in range(7):
        fx = rng.uniform(-pool_w / 2 + 0.3, pool_w / 2 - 0.3)
        fy = 1.3 + rng.uniform(-pool_d / 2 + 0.3, pool_d / 2 - 0.3)
        b.lathe('paint', fish_colors[i % 3], [(0, -0.07), (0.05, -0.03), (0.055, 0.02), (0.02, 0.06)], center=(fx, fy, pool_h * 0.3),
                axis='Y', steps=10)
    for i, (dx, dy) in enumerate([(-pool_w / 2 - 0.2, 0.6), (pool_w / 2 + 0.2, 0.6)]):
        b.tube('timber', TIMBER2, [(dx, 0.5, 0), (dx, 0.5, 0.9)], 0.018, steps=6)
        b.lathe('cloth', PAPER_WHITE, [(0.0, 0), (0.1, 0.02)], center=(dx, 0.5, 0.95), axis='Z', steps=8)
    for i in range(3):
        x = -1.6 + i * 1.6
        b.tube('timber', srgb(0xC9A85A), [(x, 1.95, 0.05), (x, 1.95, 0.4)], 0.01, steps=6)
        b.lathe('paint', srgb(0xF2E6C8), [(0.1, 0), (0.11, 0.015), (0.0, 0.02)], center=(x, 1.95, 0.42), steps=14, axis='Z')
    bamboo_screen(b, -w / 2 + 0.05, d - 0.1, 0, 0.1, h * 0.9)
    bamboo_screen(b, w / 2 - 0.05, d - 0.1, 0, 0.1, h * 0.9)
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_stall_shooting() -> bpy.types.Object:
    w, d, h = 5.5, 3.6, 2.1
    b = Build('stall_shooting')
    tent_frame(b, w, d, h, IRON, WHITE_TENT, n_stripes=6)
    stall_sign(b, 'shooting_sign', 1.3, 1.0, -w * 0.3, -0.35, h * 0.56)
    counter_h = 0.7
    b.box('timber', TIMBER2, (0, 1.0, counter_h / 2), (w - 0.6, 0.5, counter_h), bevel=0.012)
    prize_colors = [GOLD, PAPER_WHITE, RED, SKY_BLUE]
    for i in range(6):
        x = -2.0 + i * 0.8
        c = prize_colors[i % len(prize_colors)]
        b.box('paint', c, (x, 2.3, 0.6 + (i % 2) * 0.1), (0.3, 0.22, 0.45), bevel=0.012)
    for i in range(4):
        x = -1.6 + i * 1.1
        b.box('timber', srgb(0x5A4A3A), (x, 0.95, counter_h + 0.04), (0.5, 0.025, 0.025), rotate=(0, 0, math.radians(2 * i - 4)))
        b.lathe('metal', srgb(0x2A2A28), [(0.012, 0), (0.014, 0.4)], center=(x + 0.2, 0.95, counter_h + 0.06), axis='Y', steps=8)
    bamboo_screen(b, -w / 2 + 0.05, d - 0.1, 0, 0.1, h * 0.9)
    bamboo_screen(b, w / 2 - 0.05, d - 0.1, 0, 0.1, h * 0.9)
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_stall_haunted() -> bpy.types.Object:
    """A black-plastic haunted-house entrance (お化け屋敷), the one stall built as a dark box
    rather than an open tent, with hand-painted ghosts and a dangling curtain doorway."""
    w, d, h = 6.5, 4.5, 2.6
    b = Build('stall_haunted')
    body = srgb(0x100E14)
    b.box('cloth', body, (-w / 2 + 0.08, d / 2, h / 2), (0.16, d, h))
    b.box('cloth', body, (w / 2 - 0.08, d / 2, h / 2), (0.16, d, h))
    b.box('cloth', tint_var(body, spread=0.02, seed=1), (0, d - 0.08, h / 2), (w - 0.3, 0.16, h))
    b.box('cloth', tint_var(body, spread=0.02, seed=2), (0, 0.08, h * 0.92), (w, 0.16, h * 0.16))
    rect_panel(b, 'school_signs', PAPER_WHITE, Vector((-w / 2 + 0.4, -0.03, h * 0.3)), Vector((1, 0, 0)), Vector((0, 0, 1)),
               w * 0.42, h * 0.55, uv_name='haunted_sign')
    door_w, door_h = w * 0.34, h * 0.78
    n_strips = 8
    for i in range(n_strips):
        x = door_w * -0.5 + door_w * (i + 0.5) / n_strips
        sway = 0.03 * math.sin(i * 1.7)
        b.box('cloth', srgb(0x1C1A20), (w * 0.2 + x + sway * 0.1, -0.02, door_h / 2), (door_w / n_strips * 0.82, 0.015, door_h))
    for cx, cy, s in [(-w * 0.3, -0.1, 0.5), (w * 0.35, -0.08, 0.4)]:
        b.lathe('cloth', srgb(0xE8E8E2), [(0, -0.4 * s), (0.28 * s, -0.2 * s), (0.3 * s, 0.1 * s), (0.1 * s, 0.4 * s)], center=(cx, cy, h * 0.55),
                axis='Y', steps=12)
    for x in (-w / 2 + 0.6, w / 2 - 0.6):
        b.lathe('lamp', srgb(0x8A2A2A), [(0, -0.1), (0.1, -0.08), (0.12, 0), (0.1, 0.08), (0, 0.1)], center=(x, -0.15, h * 0.75), steps=14)
    b.box('timber', srgb(0x1A1510), (0, d - 0.05, h + 0.12), (w * 0.6, 0.1, 0.12), bevel=0.008)
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_stall_cafe() -> bpy.types.Object:
    """A class café: three low walls, a chalkboard menu by the door and two outdoor tables."""
    w, d, h = 6.0, 4.0, 2.3
    b = Build('stall_cafe')
    wall_tint = srgb(0xD8CFC0)
    b.box('plaster', wall_tint, (-w / 2 + 0.08, d * 0.3, h / 2), (0.16, d * 0.6, h))
    b.box('plaster', wall_tint, (w / 2 - 0.08, d * 0.3, h / 2), (0.16, d * 0.6, h))
    b.box('plaster', tint_var(wall_tint, seed=1), (0, d - 0.08, h / 2), (w - 0.3, 0.16, h))
    rect_panel(b, 'school_signs', PAPER_WHITE, Vector((-w / 2 + 0.25, -0.02, 0.15)), Vector((1, 0, 0)), Vector((0, 0, 1)),
               1.3, 1.9, uv_name='cafe_board')
    valance_tint = srgb(0xD8A6B0)
    sloped_h = h + 0.1
    cross = [(0, sloped_h), (-0.9, sloped_h - 0.4), (-0.92, sloped_h - 0.46), (0.02, sloped_h - 0.06)]
    rings = [[(x, y, z) for y, z in cross] for x in (-w / 2 + 0.2, w / 2 - 0.2)]
    b.loft('cloth', valance_tint, rings)
    for tx in (-1.1, 1.3):
        b.lathe('timber', TIMBER, [(0.02, 0), (0.02, 0.68), (0.32, 0.72), (0.32, 0.75)], center=(tx, 1.9, 0), steps=12)
        for sx, sy in ((-1, -1), (1, -1), (-1, 1), (1, 1)):
            b.box('timber', TIMBER2, (tx + sx * 0.26, 1.9 + sy * 0.26, 0.36), (0.03, 0.03, 0.72), bevel=0.006)
        stool(b, (tx - 0.5, 1.55, 0))
        stool(b, (tx + 0.5, 2.25, 0))
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def _performer(b: Build, at: Point, face: float, cloth_tint, skin_tint, pose: str) -> None:
    """One stylized band member at life size (about 1.55 m, a student): a seated drummer with
    bent legs and raised sticks, a standing guitarist cradling a flattened body and neck, or a
    vocalist leaning into a mic. Legs, hips, shoulders and head sit without overlap or gaps."""
    x, y, z = at
    c, s = math.cos(face), math.sin(face)

    def world(lx: float, ly: float) -> tuple[float, float]:
        return x + lx * c - ly * s, y + lx * s + ly * c

    hip_z = z + (0.46 if pose == 'drum' else 0.8)
    shoulder_z = hip_z + 0.5
    wx, wy = world(0, 0)
    b.lathe('cloth', cloth_tint, [(0.13, 0.0), (0.16, 0.2), (0.14, 0.42), (0.1, 0.5)], center=(wx, wy, hip_z), steps=10)
    hx, hy = world(0, 0.02)
    b.lathe('skin', skin_tint, [(0.1, 0.0), (0.11, 0.1), (0.09, 0.2), (0.0, 0.26)], center=(hx, hy, shoulder_z), steps=10)
    if pose == 'drum':
        for sx in (-1, 1):
            ax, ay = world(sx * 0.22, 0.12)
            b.tube('cloth', cloth_tint, [(ax, ay, shoulder_z - 0.08), (ax, ay, shoulder_z + 0.1)], 0.045, steps=6)
            tx, ty = world(sx * 0.32, 0.4)
            b.tube('timber', srgb(0xC9A876), [(ax, ay, shoulder_z + 0.1), (tx, ty, shoulder_z + 0.28)], 0.012, steps=5)
        for sx in (-1, 1):
            lx, ly = world(sx * 0.14, 0.34)
            b.tube('cloth', cloth_tint, [(x + sx * 0.1 * c, y + sx * 0.1 * s, z), (lx, ly, hip_z - 0.04)], 0.075, steps=6)
    else:
        for sx in (-1, 1):
            sx2, sy2 = world(sx * 0.1, 0.4)
            b.tube('cloth', cloth_tint, [(x + sx * 0.14 * c, y + sx * 0.14 * s, shoulder_z - 0.05), (sx2, sy2, hip_z + 0.1)], 0.05, steps=6)
        for sx in (-1, 1):
            lx, ly = world(sx * 0.09, 0)
            b.tube('cloth', srgb(0x2A2A28), [(lx, ly, z), (lx, ly, hip_z)], 0.07, steps=6)
    if pose == 'guitar':
        gx, gy = world(0.02, 0.32)
        b.lathe('gloss', srgb(0xB85838), [(0.0, -0.17), (0.11, -0.1), (0.13, 0.05), (0.09, 0.2), (0.0, 0.26)],
                center=(gx, gy, hip_z + 0.2), axis='Y', steps=14)
        nx, ny = world(0.02, 0.3)
        b.tube('timber', srgb(0x3A2A1E), [(nx, ny, hip_z + 0.36), (nx - 0.3 * s, ny + 0.3 * c, hip_z + 0.82)], 0.018, steps=6)


def build_stage_live() -> bpy.types.Object:
    """A small open stage for the light-music club (軽音部): riser, drum kit, amps, spotlights
    with two angled light beams that stay lit all night, a trio of performers, and a neon
    LIVE sign bright enough to read from the track."""
    w, d, riser_h = 7.0, 4.2, 0.5
    b = Build('stage_live')
    b.box('timber', TIMBER2, (0, d / 2, riser_h / 2), (w, d, riser_h), bevel=0.016)
    rect_panel(b, 'school_signs', PAPER_WHITE, Vector((-w / 2 + 0.3, d - 0.05, riser_h + 0.1)), Vector((1, 0, 0)),
               Vector((0, 0, 1)), w - 0.6, 2.4, uv_name='stage_backdrop')
    b.box('metal', IRON, (0, d - 0.1, riser_h + 2.5), (w - 0.2, 0.08, 0.08), bevel=0.01)
    for sx in (-1, 1):
        b.tube('metal', IRON, [(sx * (w / 2 - 0.2), d - 0.1, riser_h), (sx * (w / 2 - 0.2), d - 0.1, riser_h + 2.6)], 0.03, steps=8)
    for i in range(3):
        x = -w / 2 + 1.0 + i * (w - 2.0) / 2
        b.lathe('metal', srgb(0x3A3A38), [(0.09, 0), (0.1, 0.02), (0.02, 0.1)], center=(x, d - 0.1, riser_h + 2.35), axis='Z', steps=12)
        b.lathe('lamp', srgb(0xFFE3A0), [(0.0, 0), (0.07, -0.08)], center=(x, d - 0.1, riser_h + 2.22), axis='Z', steps=12)
    for sx in (-1, 1):
        bx = sx * (w / 2 - 0.2)
        apex = Vector((bx, d - 0.1, riser_h + 2.3))
        aim = Vector((sx * 1.6, d * 0.35, riser_h))
        axis = (aim - apex).normalized()
        half = axis.cross(Vector((0, 0, 1))).normalized() * 0.55
        b.quad('lamp', srgb(0xFFF2C8), [apex, apex, aim - half, aim + half], None)
        b.quad('lamp', srgb(0xFFF2C8), [apex, apex, aim + half, aim - half], None)
    add_text(b, 'LIVE', 0.62, 0.05, 0.012, 'neon', srgb(0xFF3868), Matrix.Translation((0, d - 0.08, riser_h + 2.9)) @ Matrix.Rotation(math.pi / 2, 4, 'X'))
    amp_tint = srgb(0x1A1A1A)
    for ax in (-2.3, 2.3):
        b.box('cloth', amp_tint, (ax, 0.6, riser_h + 0.5), (0.7, 0.5, 1.0), bevel=0.014)
        for r in range(2):
            for c in range(2):
                b.lathe('metal', srgb(0x3A3A3A), [(0.14, 0), (0.15, 0.02), (0.0, 0.03)],
                        center=(ax - 0.17 + c * 0.34, 0.33, riser_h + 0.25 + r * 0.46), axis='Y', steps=14)
    drum_c = (0.6, 1.4, riser_h)
    b.lathe('gloss', srgb(0xC23A3A), [(0.28, 0), (0.3, 0.05), (0.3, 0.45), (0.28, 0.5)], center=drum_c, steps=18)
    b.lathe('paint', srgb(0xE8E8E0), [(0.26, 0.5), (0.26, 0.52)], center=drum_c, steps=18)
    for sx in (-1, 1):
        b.lathe('gloss', srgb(0xE8E0D0), [(0.17, 0), (0.18, 0.02), (0.18, 0.3), (0.17, 0.32)], center=(drum_c[0] + sx * 0.5, drum_c[1] - 0.3, riser_h), steps=14)
    b.lathe('metal', srgb(0xC9C9C0), [(0.01, 0), (0.012, 1.1)], center=(-0.8, 1.9, riser_h), axis='Z', steps=8)
    b.lathe('metal', srgb(0xB9B9B0), [(0.18, 0), (0.19, 0.02), (0.02, 0.03)], center=(-0.8, 1.9, riser_h + 1.0), steps=14, axis='Z')
    for i in range(3):
        x = -w / 2 + 0.4 + i * (w - 0.8) / 2
        b.tube('metal', srgb(0x2A2A28), [(x, 1.0, riser_h), (x, 1.0, riser_h + 1.1)], 0.018, steps=6)
        b.lathe('lamp', PAPER_WHITE, [(0, -0.05), (0.08, -0.04), (0.08, 0.04), (0, 0.05)], center=(x, 0.95, riser_h + 1.15), steps=10)
    _performer(b, drum_c, math.pi, srgb(0x2A3A5A), srgb(0xD9A878), 'drum')
    _performer(b, (-1.3, 0.85, riser_h), math.pi, srgb(0x2A3A5A), srgb(0xE0B090), 'guitar')
    _performer(b, (-0.3, 0.8, riser_h), math.pi, srgb(0x5A2A3A), srgb(0xC98868), 'sing')
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


BUILDERS: dict[str, Callable[[], bpy.types.Object]] = {
    'stall_takoyaki': build_stall_takoyaki, 'stall_yakisoba': build_stall_yakisoba, 'stall_crepe': build_stall_crepe,
    'stall_goldfish': build_stall_goldfish, 'stall_shooting': build_stall_shooting, 'stall_haunted': build_stall_haunted,
    'stall_cafe': build_stall_cafe, 'stage_live': build_stage_live,
}


# --------------------------------------------------------------------------- yard furniture

def build_school_lamp() -> bpy.types.Object:
    """A lamp pole wrapped in a bold red-and-white festival spiral, carrying a big round paper
    lantern lettered 祭, a loudspeaker horn and a small pennant: the closest thing to the camera,
    so it earns real presence rather than a thin black stick."""
    b = Build('school_lamp')
    h, r = 3.5, 0.095
    b.lathe('paint', PAPER_WHITE, [(r * 1.6, 0), (r * 1.3, 0.08), (r, 0.14)], steps=18)
    b.tube('paint', PAPER_WHITE, [(0, 0, 0.14), (0, 0, h)], r, steps=16, caps=False)
    n_wraps = 10
    for i in range(n_wraps):
        z0, z1 = 0.14 + (h * 0.74 - 0.14) * i / n_wraps, 0.14 + (h * 0.74 - 0.14) * (i + 0.65) / n_wraps
        turns = 3
        pts = [(math.cos(TAU * turns * t) * r * 1.03, math.sin(TAU * turns * t) * r * 1.03, z0 + (z1 - z0) * t) for t in (k / 16 for k in range(17))]
        b.tube('paint', RED, pts, 0.028, steps=8, caps=True)
    speaker_horn(b, (0.14, 0, h * 0.82), tint=srgb(0xE4E4DC))
    speaker_horn(b, (-0.07, 0.12, h * 0.82), tint=srgb(0xE4E4DC))
    b.lathe('metal', srgb(0x8A8A82), [(r * 0.7, 0), (r * 0.5, 0.05), (0, 0.08)], center=(0, 0, h * 0.92), steps=12)
    lantern_z = h + 0.16
    b.lathe('lamp', srgb(0xE24A3A), [(0, -0.26), (0.24, -0.16), (0.27, 0.02), (0.22, 0.2), (0, 0.28)], center=(0, 0, lantern_z), steps=18)
    for a in range(8):
        ang = TAU * a / 8
        b.tube('timber', srgb(0x2A2016), [(math.cos(ang) * 0.001, math.sin(ang) * 0.001, lantern_z - 0.26),
               (math.cos(ang) * 0.27, math.sin(ang) * 0.27, lantern_z + 0.02)], 0.006, steps=4)
    for nx, ny in ((0, -1), (1, 0), (0, 1), (-1, 0)):
        rect_panel(b, 'festival_signs', PAPER_WHITE, Vector((nx * 0.255 - ny * 0.14, ny * 0.255 + nx * 0.14, lantern_z - 0.1)),
                   Vector((-ny, nx, 0)), Vector((0, 0, 1)), 0.28, 0.2, uv_name='matsuri')
    b.tube('timber', srgb(0x2A2016), [(0, 0, lantern_z + 0.28), (0, 0, lantern_z + 0.36)], 0.014, steps=8)
    b.tube('timber', srgb(0x2A2016), [(0, 0, lantern_z - 0.26), (0, 0, lantern_z - 0.34)], 0.014, steps=8)
    pole_top = lantern_z + 0.5
    b.tube('metal', srgb(0xB9B9B0), [(0, 0, lantern_z + 0.4), (0, 0, pole_top)], 0.016, steps=8)
    flag_pts = [(0.0, 0.0), (0.3, -0.07), (0.3, -0.19), (0.0, -0.13)]
    b.slab('cloth', GOLD, flag_pts, 0.01, center=(0, 0, pole_top - 0.08))
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_yard_pole() -> bpy.types.Object:
    """A plainer pole for the far side of the yard, anchoring flag strings and lantern strings."""
    b = Build('yard_pole')
    h, r = 3.6, 0.045
    b.lathe('metal', srgb(0xA9A9A0), [(r * 1.4, 0), (r * 1.1, 0.06), (r, 0.1)], steps=12)
    b.tube('metal', srgb(0xA9A9A0), [(0, 0, 0.1), (0, 0, h)], r, steps=10, caps=False)
    tape_wrap(b, r, 0.1, h * 0.5, band=0.12)
    speaker_horn(b, (0.1, 0, h * 0.84))
    b.lathe('metal', srgb(0x8A8A82), [(r * 0.7, 0), (0, 0.03)], center=(0, 0, h + 0.02), steps=8)
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_tateken() -> bpy.types.Object:
    """A standing signboard (立て看板) on an A-frame of raw timber, like the ones students
    nail together for way-finding."""
    b = Build('tateken')
    w, h = 0.9, 1.3
    for sx in (-1, 1):
        b.box('timber', TIMBER2, (sx * (w / 2 - 0.04), 0.05, h * 0.42), (0.05, 0.05, h * 0.88), rotate=(math.radians(-8 * sx), 0, 0))
    rect_panel(b, 'school_signs', PAPER_WHITE, Vector((-w / 2, -0.015, h * 0.42)), Vector((1, 0, 0)), Vector((0, 0, 1)),
               w, h * 0.74, uv_name='tateken_a')
    b.box('timber', TIMBER2, (0, 0.05, h * 0.04), (w + 0.1, 0.05, 0.05), bevel=0.008)
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_chair_stack() -> bpy.types.Object:
    """Stacked classroom chairs, five high, the kind every student has carried down a corridor."""
    b = Build('chair_stack')
    n, seat_h, rise = 6, 0.42, 0.085
    tint = srgb(0xD98A3A)
    for i in range(n):
        z = i * rise
        b.box('plaster', tint_var(tint, spread=0.03, seed=i), (0, 0, z + seat_h * 0.5), (0.38, 0.38, 0.03), bevel=0.01)
        b.box('metal', srgb(0xB9B9B0), (0, -0.16, z + seat_h * 0.25), (0.33, 0.02, seat_h * 0.5), bevel=0.006)
        b.box('plaster', tint_var(tint, spread=0.03, seed=i + 10), (0, -0.17, z + seat_h + 0.18), (0.36, 0.03, 0.36), bevel=0.01,
              rotate=(math.radians(8), 0, 0))
    for sx, sy in ((-1, -1), (1, -1), (-1, 1), (1, 1)):
        b.tube('metal', srgb(0xB9B9B0), [(sx * 0.17, sy * 0.17, 0), (sx * 0.17, sy * 0.17, seat_h * 0.5)], 0.012, steps=6)
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_desk_stack() -> bpy.types.Object:
    """Stacked school desks, upside-down on top of each other the way a classroom clears for a stall."""
    b = Build('desk_stack')
    n, h0, rise = 4, 0.72, 0.1
    top_tint = srgb(0xE8D9B0)
    z = h0
    for i in range(n):
        b.box('plaster', tint_var(top_tint, spread=0.02, seed=i), (0, 0, z), (0.6, 0.42, 0.03), bevel=0.01)
        for sx, sy in ((-1, -1), (1, -1), (-1, 1), (1, 1)):
            b.box('metal', srgb(0xA9A9A0), (sx * 0.27, sy * 0.18, z - 0.19), (0.03, 0.03, 0.34), bevel=0.006)
        z += rise + 0.1
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_notice_board() -> bpy.types.Object:
    """A corkboard bulletin on two posts, carrying the day's programme."""
    b = Build('notice_board')
    w, h = 1.4, 1.0
    for sx in (-1, 1):
        b.box('timber', TIMBER2, (sx * (w / 2 - 0.06), 0, h * 0.5 + 0.1), (0.06, 0.06, h + 0.3), bevel=0.01)
    rect_panel(b, 'school_signs', PAPER_WHITE, Vector((-w / 2, -0.02, h * 0.1)), Vector((1, 0, 0)), Vector((0, 0, 1)),
               w, h, uv_name='notice_board')
    b.box('timber', TIMBER, (0, 0.03, h + 0.1), (w + 0.1, 0.05, 0.07), bevel=0.01)
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_vending_machine() -> bpy.types.Object:
    """A drinks machine, printed on the flanks because she passes it from the side."""
    b = Build('vending_machine')
    w, d, h, skin = 1.0, 0.75, 1.85, 0.004
    b.box('paint', srgb(0xC81C28), (0, d / 2, h / 2), (w, d, h), bevel=0.014)
    up = Vector((0, 0, 1))
    rect_panel(b, 'school_signs', PAPER_WHITE, Vector((-w / 2 + 0.05, -skin, 0.06)), Vector((1, 0, 0)), up, w - 0.1, h - 0.3, uv_name='vending_front')
    for side in (-1, 1):
        corner = Vector((side * (w / 2 + skin), 0.02 if side > 0 else d - 0.02, 0.06))
        rect_panel(b, 'school_signs', PAPER_WHITE, corner, Vector((0, side, 0)), up, d - 0.04, h - 0.1, uv_name='vending_side')
    b.box('lamp', srgb(0xFFF1C8), (0, -0.008, h - 0.13), (w - 0.12, 0.016, 0.15))
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


# Radius and height of a balloon, for one that is a metre in radius.
BALLOON = [(0.0, -1.12), (0.7, -0.68), (1.0, 0.05), (0.74, 0.7), (0.0, 1.02)]
# Degrees. Balloons have so few sides that the usual limit would leave them with edges.
SMOOTH_BALLOONS = 60


def balloon(b: Build, tint, center: Point, radius: float, steps: int = 8) -> None:
    b.lathe('paint', tint, [(r * radius, height * radius) for r, height in BALLOON], center=center, steps=steps)


def arch_point(share: float, span: float, rise: float) -> tuple[Vector, Vector]:
    """A point on an arch with straight legs, `share` of the way along it, and the direction outward."""
    half = span / 2
    leg = rise - half
    length = 2 * leg + math.pi * half
    way = share * length
    if way < leg:
        return Vector((-half, 0, way)), Vector((-1, 0, 0))
    if way > length - leg:
        return Vector((half, 0, length - way)), Vector((1, 0, 0))
    angle = (way - leg) / half
    outward = Vector((-math.cos(angle), 0, math.sin(angle)))
    return Vector((0, 0, leg)) + outward * half, outward


def build_balloon_arch() -> bpy.types.Object:
    """A garland of balloons over the way in, tied in threes that turn as they go along it."""
    b = Build('balloon_arch')
    span, rise = 2.6, 2.6
    colors = [RED, PAPER_WHITE, GOLD, SKY_BLUE, srgb(0xE888A8)]
    clusters, around = 20, 3
    for i in range(clusters):
        spine, outward = arch_point((i + 0.5) / clusters, span, rise)
        for k in range(around):
            turn = TAU * k / around + i * 0.7
            center = spine + outward * math.cos(turn) * 0.15 + Vector((0, math.sin(turn) * 0.15, 0.12))
            balloon(b, colors[(i + k) % len(colors)], center, 0.175 + 0.02 * math.sin(i * 2.3 + k))
    obj = b.finish(sharp=SMOOTH_BALLOONS)
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_flower_arch() -> bpy.types.Object:
    """A paper-flower arch (花紙アーチ): rows of hand-folded pompoms wired to a bent frame."""
    b = Build('flower_arch')
    span, rise = 2.4, 2.4
    frame_rings = []
    steps = 16
    for i in range(steps + 1):
        a = math.pi * i / steps
        frame_rings.append((span / 2 * math.cos(math.pi - a), 0.0, rise * math.sin(a)))
    b.tube('metal', srgb(0x8A8A82), frame_rings, 0.035, steps=8, caps=True)
    colors = [srgb(0xE888A8), PAPER_WHITE, GOLD, srgb(0xE86A5A)]
    n = 13
    for i in range(n):
        t = i / (n - 1)
        a = math.pi * t
        x, z = span / 2 * math.cos(math.pi - a), rise * math.sin(a)
        pompom(b, colors[i % len(colors)], (x, 0.0, z), 0.26, petals=7, rings=2)
    for sx in (-1, 1):
        b.tube('metal', srgb(0x8A8A82), [(sx * span / 2, 0, 0), (sx * span / 2, 0, 0.3)], 0.035, steps=8)
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_chrysanthemum_pot() -> bpy.types.Object:
    """A potted chrysanthemum, the flower of early November, set out along the yard."""
    b = Build('chrysanthemum_pot')
    b.lathe('plaster', srgb(0xB9906A), [(0.16, 0), (0.19, 0.02), (0.17, 0.3), (0.2, 0.32)], steps=16)
    colors = [srgb(0xE0A830), srgb(0xE8E0D0), srgb(0xC23A3A)]
    for i in range(9):
        a = TAU * i / 9
        r = 0.1 + 0.03 * math.sin(i * 1.7)
        x, y = math.cos(a) * r, math.sin(a) * r
        z = 0.42 + 0.04 * math.sin(i * 2.3)
        c = colors[i % len(colors)]
        for petal in range(10):
            pa = TAU * petal / 10
            pr = 0.045
            px, py = x + math.cos(pa) * pr * 0.3, y + math.sin(pa) * pr * 0.3
            b.lathe('cloth', c, [(0, -pr), (pr * 0.18, 0), (0, pr)], center=(px, py, z), steps=6, axis='Y')
        b.tube('bark', srgb(0x4F7A3A), [(x * 0.3, y * 0.3, 0.32), (x, y, z - 0.03)], 0.012, steps=5)
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_bin_set() -> bpy.types.Object:
    """Three sorted festival bins sharing one frame, labelled for burnables, plastics and cans."""
    b = Build('bin_set')
    w, h, d = 1.2, 0.72, 0.42
    for i in range(3):
        x = -w / 2 + w * (i + 0.5) / 3
        b.box('plaster', srgb(0xE8E8E0), (x, 0, h / 2), (w / 3 - 0.04, d, h), bevel=0.012)
    rect_panel(b, 'school_signs', PAPER_WHITE, Vector((-w / 2 + 0.03, -d / 2 - 0.005, h * 0.6)), Vector((1, 0, 0)),
               Vector((0, 0, 1)), w - 0.06, h * 0.26, uv_name='bin_labels')
    for i in range(3):
        x = -w / 2 + w * (i + 0.5) / 3
        b.box('metal', srgb(0x9A9A92), (x, 0, h + 0.015), (w / 3 - 0.08, d - 0.04, 0.03), bevel=0.006)
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


EMBANKMENT_W, EMBANKMENT_DROP = 3.5, 3.2
EMBANKMENT_STONE = srgb(0xA39A86)


def _quay_wall(b: Build, rng: random.Random) -> None:
    """One continuous coursed stone wall, full width, each row touching the next so no gap
    ever shows between embankment tiles: a dark grout reveal between courses, and algae
    green climbing the lowest metre where the tide sits."""
    w, drop = EMBANKMENT_W, EMBANKMENT_DROP
    rows = 9
    row_h = drop / rows
    for r in range(rows):
        z = -row_h * (r + 0.5)
        tint = tint_var(EMBANKMENT_STONE, spread=0.04, seed=r)
        if r > rows * 0.62:
            tint = lerp3(tint, srgb(0x3A5A3E), min(0.55, (r - rows * 0.62) / (rows * 0.38) * 0.65))
        b.box('plaster', tint, (0, 0.15, z), (w, 0.3, row_h - 0.018), bevel=0.004, segments=1)
        if r:
            b.box('plaster', scale3(EMBANKMENT_STONE, 0.55), (0, 0.16, z + row_h / 2), (w, 0.3, 0.015), segments=1)
    for c in range(4):
        x = -w / 2 + w * (c + 0.5) / 4 + rng.uniform(-0.1, 0.1)
        b.box('plaster', scale3(EMBANKMENT_STONE, 0.6), (x, 0.16, -drop * rng.uniform(0.15, 0.85)), (0.02, 0.31, drop * 0.3), segments=1)
    for _ in range(4):
        wx = rng.uniform(-w / 2 + 0.3, w / 2 - 0.3)
        wz = rng.uniform(-drop * 0.85, -drop * 0.15)
        b.tube('bark', srgb(0x5C8F3E), [(wx, -0.02, wz), (wx + rng.uniform(-0.05, 0.05), -0.1, wz + 0.22)], 0.012, steps=5)


def build_embankment() -> bpy.types.Object:
    """A stone sea-wall module where the yard ends at the water: a continuous coursed wall
    down to the waterline, weeds in the joints, a rusted drain pipe and a tide-line of moss."""
    b = Build('embankment')
    w, drop = EMBANKMENT_W, EMBANKMENT_DROP
    rng = random.Random(5)
    _quay_wall(b, rng)
    b.tube('metal', srgb(0x7A5038), [(w / 2 - 0.5, -0.05, 0.15), (w / 2 - 0.5, -0.05, -drop + 0.3)], 0.06, steps=10, caps=True)
    b.box('metal', tint_var(srgb(0x7A5038), spread=0.05, seed=9), (w / 2 - 0.5, -0.1, -drop + 0.3), (0.16, 0.08, 0.12), bevel=0.01)
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=False)
    return obj


def build_embankment_ladder() -> bpy.types.Object:
    """The same quay wall, but with an iron rung ladder down to the water and a mooring ring
    bolted to the top course, set every 30 m along the wall."""
    b = Build('embankment_ladder')
    w, drop = EMBANKMENT_W, EMBANKMENT_DROP
    rng = random.Random(11)
    _quay_wall(b, rng)
    rail_x = 0.0
    iron = srgb(0x3A3A38)
    b.tube('metal', iron, [(rail_x - 0.22, -0.04, 0.1), (rail_x - 0.22, -0.04, -drop + 0.1)], 0.025, steps=8, caps=True)
    b.tube('metal', iron, [(rail_x + 0.22, -0.04, 0.1), (rail_x + 0.22, -0.04, -drop + 0.1)], 0.025, steps=8, caps=True)
    rungs = 10
    for i in range(rungs):
        z = 0.05 - (drop - 0.15) * i / (rungs - 1)
        b.tube('metal', iron, [(rail_x - 0.22, -0.05, z), (rail_x + 0.22, -0.05, z)], 0.018, steps=6, caps=True)
    ring_x = w / 2 - 0.5
    b.tube('metal', srgb(0x4A4844), [(ring_x, -0.08, 0.1), (ring_x, -0.14, 0.1)], 0.02, steps=8, caps=True)
    b.lathe('metal', srgb(0x6A6864), [(0.1, -0.02), (0.13, 0), (0.1, 0.02)], center=(ring_x, -0.2, 0.1), steps=12, axis='Y')
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=False)
    return obj


def build_queue_post() -> bpy.types.Object:
    """A velvet-rope queue post, the kind propped either side of a popular stall's line."""
    b = Build('queue_post')
    h, r = 0.95, 0.07
    b.lathe('metal', GOLD, [(r * 0.2, 0), (r, 0.03), (r * 0.9, 0.05), (r * 0.4, 0.06)], steps=16)
    b.tube('metal', GOLD, [(0, 0, 0.06), (0, 0, h)], 0.03, steps=12)
    b.lathe('metal', GOLD, [(0.07, 0), (0.07, 0.03), (0.0, 0.08)], center=(0, 0, h), steps=14)
    rope_z = h * 0.72
    for a, dz in ((0, 0.015), (math.pi, -0.015)):
        ex, ey = math.cos(a) * r * 1.3, math.sin(a) * r * 1.3
        b.lathe('cloth', srgb(0xA02828), [(0, -0.02), (0.035, 0), (0, 0.02)], center=(ex, ey, rope_z + dz), steps=10, axis='Y')
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_balloon_bunch() -> bpy.types.Object:
    """A small cluster of three festival balloons tied to a stake, cheaper than the full arch."""
    b = Build('balloon_bunch')
    colors = [RED, GOLD, SKY_BLUE]
    b.tube('metal', srgb(0x9A9A92), [(0, 0, 0), (0, 0, 0.9)], 0.012, steps=6)
    for i, c in enumerate(colors):
        a = TAU * i / 3
        cx, cy = math.cos(a) * 0.1, math.sin(a) * 0.1
        balloon(b, c, (cx, cy, 0.9 + i * 0.06), 0.16, steps=10)
        b.tube('cloth', srgb(0xE8E4D8), [(0, 0, 0), (cx, cy, 0.78 + i * 0.06)], 0.004, steps=4)
    obj = b.finish(sharp=SMOOTH_BALLOONS)
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


def build_menu_stand() -> bpy.types.Object:
    """A small menu stand with a paper lantern, the sort propped beside a stall's queue."""
    b = Build('menu_stand')
    w, h = 0.5, 0.9
    b.box('timber', TIMBER2, (-w / 2, 0.02, h / 2), (0.04, 0.04, h), bevel=0.008)
    b.box('timber', TIMBER2, (w / 2, 0.02, h / 2), (0.04, 0.04, h), bevel=0.008)
    rect_panel(b, 'school_signs', PAPER_WHITE, Vector((-w / 2, -0.01, h * 0.3)), Vector((1, 0, 0)), Vector((0, 0, 1)),
               w, h * 0.6, uv_name='takoyaki_menu')
    paper_lantern(b, GOLD, (0, 0.02, h + 0.14), radius=0.12, height=0.22)
    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], floor=True)
    return obj


BUILDERS.update({
    'queue_post': build_queue_post, 'balloon_bunch': build_balloon_bunch, 'menu_stand': build_menu_stand,
})


BUILDERS.update({
    'school_lamp': build_school_lamp, 'yard_pole': build_yard_pole, 'tateken': build_tateken,
    'chair_stack': build_chair_stack, 'desk_stack': build_desk_stack, 'notice_board': build_notice_board,
    'vending_machine': build_vending_machine, 'balloon_arch': build_balloon_arch,
    'flower_arch': build_flower_arch, 'chrysanthemum_pot': build_chrysanthemum_pot, 'bin_set': build_bin_set,
    'embankment': build_embankment, 'embankment_ladder': build_embankment_ladder,
})



# --------------------------------------------------------------------------- welcome gate
# school_facade: the entrance to the festival (入場門), seen from the boardwalk at the end of
# its stretch, with the tunnel passing through the round-topped opening at its centre.

OPEN_HALF = 4.2
OPEN_SPRING = 1.7
PIER_OUT = 6.1
PORTAL_TOP = 13.0
GATE_APEX = 16.0
WING_FAR = 23.0


def _arch_points(steps: int = 20) -> list[tuple[float, float]]:
    """(x, z) of the opening's round top, left spring to right spring, through the apex."""
    return [(-OPEN_HALF * math.cos(math.pi * i / steps), OPEN_SPRING + OPEN_HALF * math.sin(math.pi * i / steps))
            for i in range(steps + 1)]


def bulbs(b: Build, tint, path: list[tuple[float, float]], y: float, spacing: float = 0.62, radius: float = 0.075) -> None:
    """Light bulbs at even distances along a line of (x, z) points, in front of a flat."""
    points = [Vector((x, 0, z)) for x, z in path]
    lengths = [(q - p).length for p, q in zip(points, points[1:])]
    count = max(1, round(sum(lengths) / spacing))
    for i in range(count + 1):
        rest = sum(lengths) * i / count
        for p, q, length in zip(points, points[1:], lengths):
            if rest <= length + 1e-6:
                at = p.lerp(q, rest / length)
                b.lathe('lamp', tint, [(0, -radius), (radius, 0), (0, radius)], center=(at.x, y, at.z), steps=6)
                break
            rest -= length


def lantern_row(b: Build, x0: float, x1: float, z: float, count: int, radius: float = 0.40) -> None:
    """Big paper lanterns side by side on a pole, red and white in turns, like at the gate of a festival."""
    b.tube('timber', srgb(0x3A2418), [(x0, -0.34, z + 0.62), (x1, -0.34, z + 0.62)], 0.045, steps=6)
    for i in range(count):
        x = x0 + (x1 - x0) * (i + 0.5) / count
        paper_lantern(b, scale3(srgb(0xF2432E) if i % 2 else srgb(0xFFD08A), 0.40), (x, -0.34, z), radius=radius, height=radius * 2.5)


def ginkgo_leaf(b: Build, center: Point, size: float, tint, rotate: float = 0.0, notch: float = 0.22, finish: str = 'paint') -> None:
    """A fan-shaped ginkgo-leaf appliqué, cut from painted board and pinned to the flats. As a `lamp` it glows after dark."""
    steps = 10
    outline = []
    for i in range(steps + 1):
        a = math.pi * 0.08 + math.pi * 0.84 * i / steps
        outline.append((math.cos(a) * size, math.sin(a) * size))
    _tip_l, _tip_r = outline[-1], outline[0]
    outline.append((0, size * notch))
    cx, cz = center[0], center[2]
    ca, sa = math.cos(rotate), math.sin(rotate)
    rotated = [(cx + x * ca - z * sa, cz + x * sa + z * ca) for x, z in outline]
    b.slab(finish, tint, rotated, 0.02, center=(0, center[1], 0))


def _facade_pier(b: Build, sign: float) -> None:
    x0, x1 = sign * OPEN_HALF, sign * PIER_OUT
    cx = (x0 + x1) / 2
    width = abs(x1 - x0)
    depth = 1.6
    b.box('plaster', CREAM, (cx, depth / 2, PORTAL_TOP / 2), (width, depth, PORTAL_TOP), dense=1.2)
    for z in (PORTAL_TOP * 0.3, PORTAL_TOP * 0.62):
        b.box('plaster', tint_var(CREAM2, seed=int(z)), (cx, depth + 0.02, z), (width + 0.1, 0.06, 0.1), segments=1)
    tape_wrap(b, width * 0.5, 0.05, PORTAL_TOP * 0.22, cx=cx, cy=depth / 2, band=0.14)
    for dz in (PORTAL_TOP * 0.45, PORTAL_TOP * 0.78):
        for i in range(2):
            pompom(b, [RED, GOLD][i], (cx + sign * width * 0.3 * (1 if i else -1), -0.05, dz), 0.22, petals=9, rings=2)
    paper_lantern(b, GOLD, (cx, -0.12, PORTAL_TOP * 0.3), radius=0.22, height=0.4)
    for i in range(4):
        leaf_z = PORTAL_TOP * (0.15 + 0.2 * i)
        ginkgo_leaf(b, (cx + sign * width * 0.22 * (1 if i % 2 else -1), -0.03, leaf_z), 0.3,
                    GINKGO if i % 2 else GINKGO2, rotate=sign * 0.3 * (i - 1.5))


# Three stepped scenery flats per wing, each its own bolted-on panel with a frame, like a school
# builds a gate: closest to the gate the panels stand tall, then drop in hard steps toward the
# water so the silhouette reads as a row of flats, not one long slope.
_PANELS = [
    {'x0': PIER_OUT, 'x1': 11.4, 'top': PORTAL_TOP, 'bottom': 0.0, 'depth': 0.3, 'tint': RED},
    {'x0': 11.4, 'x1': 17.2, 'top': 8.6, 'bottom': 0.0, 'depth': 0.24, 'tint': NAVY},
    {'x0': 17.2, 'x1': WING_FAR, 'top': 4.6, 'bottom': -3.6, 'depth': 0.18, 'tint': GINKGO2},
]


def _facade_wing(b: Build, sign: float) -> None:
    for panel_index, panel in enumerate(_PANELS):
        x0, x1, top, bottom, depth, tint = panel['x0'], panel['x1'], panel['top'], panel['bottom'], panel['depth'], panel['tint']
        outline = [(x0, bottom), (x1, bottom), (x1, top), (x0, top)]
        outline = [(sign * x, z) for x, z in outline] if sign > 0 else list(reversed([(sign * x, z) for x, z in outline]))
        b.slab('plaster', tint, outline, depth, center=(0, depth / 2, 0))
        frame_tint = scale3(tint, 0.55)
        b.box('timber', frame_tint, (sign * x0, depth * 0.5, (top + bottom) / 2), (0.08, depth + 0.04, top - bottom), bevel=0.01, segments=1)
        b.box('timber', frame_tint, (sign * (x0 + x1) / 2, depth * 0.5, top), (abs(x1 - x0), depth + 0.04, 0.1), bevel=0.01, segments=1)
        cx = sign * (x0 + x1) / 2
        n_leaves = 2 if x1 - x0 < 7 else 3
        for i in range(n_leaves):
            lx = cx + sign * (i - (n_leaves - 1) / 2) * (x1 - x0) / n_leaves
            ginkgo_leaf(b, (lx, -0.05, top - (top - bottom) * 0.42), 1.5, scale3(GINKGO if (i + panel_index) % 2 else PAPER_WHITE, 0.18),
                        rotate=sign * 0.25 * (i - 1), finish='lamp')
        # After dark the flats show by their edges and by the lanterns in front of them.
        edge = [(sign * x0, top), (sign * x1, top), (sign * x1, bottom + 0.3)]
        bulbs(b, GOLD if panel_index % 2 else PAPER_WHITE, edge, -0.10)
        for level in ((0.24, 0.72) if panel_index == 0 else (0.30,)):
            lantern_row(b, sign * (x0 + 0.4), sign * (x1 - 0.4), bottom + (top - bottom) * level, 4)
        n_bunting = max(3, int((x1 - x0) / 1.3))
        for i in range(n_bunting):
            t = (i + 0.5) / n_bunting
            bx = sign * (x0 + (x1 - x0) * t)
            flag_pts = [(0, 0), (0.16, 0), (0, -0.26)]
            b.slab('cloth', [RED, GOLD, SKY_BLUE, PAPER_WHITE][i % 4], flag_pts, 0.01, center=(bx, -0.02, top - 0.05))


def build_facade() -> bpy.types.Object:
    b = Build('school_facade')
    header_depth = 1.1
    arch = _arch_points()
    # Simple rectangle open at the bottom for the track; the header sits only above the opening,
    # so the polygon traces the arch as its own lower boundary (no material inside the tunnel mouth).
    header_outline = [(-OPEN_HALF, OPEN_SPRING), *arch, (OPEN_HALF, OPEN_SPRING), (OPEN_HALF, PORTAL_TOP), (-OPEN_HALF, PORTAL_TOP)]
    b.slab('plaster', CREAM, header_outline, header_depth, center=(0, header_depth / 2, 0))
    for i in range(len(arch) - 1):
        if i % 3:
            continue
        x, z = arch[i]
        paper_lantern(b, [RED, GOLD][i % 2], (x, -0.12, z - 0.18), radius=0.18, height=0.32)
    for sign in (-1, 1):
        _facade_pier(b, sign)
        _facade_wing(b, sign)

    # Crowning pediment carrying the title, centred over the opening and wide enough to read
    # from 150 m: a deep navy board with gold-bevelled edge, the title in lavish 3D lettering.
    crown_h0, crown_h1 = PORTAL_TOP, GATE_APEX
    crown_w = OPEN_HALF * 3.4
    b.box('plaster', NAVY, (0, 0.55, (crown_h0 + crown_h1) / 2 + 0.2), (crown_w, 1.1, crown_h1 - crown_h0 + 0.4), bevel=0.02)
    b.box('metal', GOLD, (0, -0.02, crown_h1 - 0.1), (crown_w + 0.1, 0.1, 0.12), bevel=0.012)
    b.box('metal', GOLD, (0, -0.02, crown_h0 + 0.35), (crown_w + 0.1, 0.1, 0.12), bevel=0.012)
    add_text(b, '銀杏祭', 2.3, 0.26, 0.025, 'paint', srgb(0x1A1008),
             Matrix.Translation((0.04, -0.1, crown_h0 + 2.35)) @ Euler((math.radians(90), 0, 0)).to_matrix().to_4x4(), bevel_res=2)
    add_text(b, '銀杏祭', 2.3, 0.24, 0.025, 'neon', scale3(GINKGO, 0.62),
             Matrix.Translation((0.0, -0.14, crown_h0 + 2.4)) @ Euler((math.radians(90), 0, 0)).to_matrix().to_4x4(), bevel_res=2)
    add_text(b, 'SCHOOL FESTIVAL', 0.56, 0.08, 0.01, 'neon', scale3(PAPER_WHITE, 0.45),
             Matrix.Translation((0.0, -0.12, crown_h0 + 0.7)) @ Euler((math.radians(90), 0, 0)).to_matrix().to_4x4(),
             font_path=FONT_BRUSH)
    half = crown_w / 2 - 0.14
    bulbs(b, PAPER_WHITE, [(-half, crown_h0 + 0.02), (-half, crown_h1 + 0.24), (half, crown_h1 + 0.24), (half, crown_h0 + 0.02), (-half, crown_h0 + 0.02)], -0.08, 0.5)
    bulbs(b, GOLD, [(x * 1.07, OPEN_SPRING + (z - OPEN_SPRING) * 1.07) for x, z in arch], -0.12, 0.5)
    for sx in (-1, 1):
        ginkgo_leaf(b, (sx * 2.6, -0.1, crown_h1 - 0.5), 0.45, GINKGO2, rotate=sx * 0.6)
        pompom(b, RED if sx > 0 else GOLD, (sx * (OPEN_HALF * 1.3), -0.05, crown_h0 + 0.3), 0.24, petals=9, rings=2)

    obj = b.finish()
    if not PREVIEW_MODE:
        kit.bake_occlusion([obj], distance=3.0, floor=True)
    return obj


BUILDERS['school_facade'] = build_facade


def main() -> None:
    kit.reset()
    names = [ONLY] if ONLY else list(BUILDERS.keys())
    objects = [BUILDERS[n]() for n in names if n in BUILDERS]
    for o in objects:
        print('TRIS', o.name, kit.triangles([o]), file=sys.stderr)
        dim = o.dimensions
        print('DIM', o.name, round(dim.x, 2), round(dim.y, 2), round(dim.z, 2), file=sys.stderr)
    for dusk in ((False, True) if not PREVIEW_MODE else (False,)):
        for light in [o for o in bpy.data.objects if o.type == 'LIGHT']:
            bpy.data.objects.remove(light, do_unlink=True)
        kit.studio(dusk=dusk)
        for i, o in enumerate(objects):
            for j, other in enumerate(objects):
                for item in (other, *other.children_recursive):
                    item.hide_render = i != j
            dim = o.dimensions
            distance = max(dim.x, dim.z) * 0.95 + 6
            kit.render(str(PREVIEW / f'{o.name}_{"night" if dusk else "day"}.jpg'), (0, dim.y * 0.4, dim.z * 0.42),
                       distance, azimuth=-28, elevation=game_cam(dim.z * 0.42, distance), lens=35)
        for o in objects:
            for item in (o, *o.children_recursive):
                item.hide_render = False
    if not PREVIEW_MODE:
        kit.export(OUT, objects)


if __name__ == '__main__':
    main()
