import math
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

import bpy
from mathutils import Matrix, Vector

import aquarium_signs
from kit import ASSETS, Build, bake_occlusion, export, render, srgb, studio, triangles

PREVIEW = Path('/tmp/rr-art/aquarium')
OUT = ASSETS / 'aquarium.glb'
TAU = 2 * math.pi

# --------------------------------------------------------------------- palette --
STEEL_DARK = srgb(0x3A4650)
STEEL_DARKER = srgb(0x1E262C)
GLOW_TEAL = srgb(0x6BFBEF)
GLOW_MAGENTA = srgb(0xFF6AC0)
ROCK_DARK = srgb(0x55564C)
WHITE = srgb(0xFFFFFF)

CORAL_MAGENTA = srgb(0xE23D9C)
CORAL_YELLOW = srgb(0xFFD23F)
CORAL_TEAL = srgb(0x22C2AE)

def tint_var(color, spread=0.05, seed=None):
    rng = random.Random(seed)
    return tuple(max(0.0, min(1.0, c + rng.uniform(-spread, spread))) for c in color)


def rect_panel(b: Build, finish: str, tint, p_bl: Vector, u_vec: Vector, v_vec: Vector, w: float, h: float,
               uv_name: str | None = None) -> None:
    """Flat rectangle: bl corner + right axis (u) + up axis (v). Visible-face normal = u x v."""
    bl = Vector(p_bl)
    br = bl + Vector(u_vec) * w
    tr = br + Vector(v_vec) * h
    tl = bl + Vector(v_vec) * h
    uv = None
    if uv_name:
        u0, v0, u1, v1 = aquarium_signs.uv(uv_name)
        uv = [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]
    b.quad(finish, tint, [bl, br, tr, tl], uv)


def ring(center: Vector, radius: float, segments: int, normal_z: float = 1.0) -> list:
    return [center + Vector((math.cos(a) * radius, math.sin(a) * radius, 0)) * (1 if normal_z > 0 else 1)
            for a in (TAU * i / segments for i in range(segments))]


def disc(b: Build, finish: str, tint, center: Vector, radius: float, segments: int = 20, up: bool = True) -> None:
    """A filled flat polygon in the XY plane, facing +Z (up) or -Z (down)."""
    pts = ring(Vector(center), radius, segments)
    if not up:
        pts = list(reversed(pts))
    b.quad(finish, tint, pts)


# ============================================================== structural --

def lamp_jelly(name: str = 'lamp_jelly') -> bpy.types.Object:
    """Street light replacement: a glowing jellyfish on a slim stem, at the shared LAMP positions."""
    build = Build(name)
    h = 3.3
    bell_h = h - 0.1  # where the pole meets the bell, so the two profiles share a radius and a height
    build.lathe('metal', STEEL_DARK, [(0.055, 0), (0.065, 0.05), (0.045, h * 0.78), (0.03, bell_h)], steps=14)
    build.lathe('lamp', GLOW_TEAL, [(0.03, bell_h), (0.1, bell_h + 0.08), (0.24, bell_h + 0.14),
                                     (0.36, bell_h + 0.26), (0.32, bell_h + 0.36), (0.12, bell_h + 0.4), (0.0, bell_h + 0.37)], steps=22)
    build.lathe('lamp', srgb(0xBFFFF5), [(0.0, bell_h + 0.39), (0.08, bell_h + 0.4)], steps=16)
    rng = random.Random(5)
    for i in range(9):
        a = TAU * i / 9 + rng.uniform(-0.15, 0.15)
        r = 0.27 * rng.uniform(0.85, 1.05)
        base = Vector((math.cos(a) * r, math.sin(a) * r, bell_h - 0.01))
        length = rng.uniform(0.35, 0.68)
        mid = base + Vector((math.cos(a) * 0.05, math.sin(a) * 0.05, -length * 0.55))
        tip = base + Vector((0, 0, -length))
        tint = GLOW_MAGENTA if i % 3 == 0 else GLOW_TEAL
        build.tube('lamp', tint, [base, mid, tip], radius=lambda t: 0.02 * (1 - 0.75 * t), steps=5, caps=True)
    return build.finish()


# ================================================================= gallery --

def cylinder_tank(name: str = 'cylinder_tank') -> bpy.types.Object:
    """Floor-to-ceiling tank: brass head and feet, turquoise glow inside, a little coral at the base.
    Rising bubbles are animated in the shader (src/aquarium.ts), not modelled here."""
    build = Build(name)
    r, h = 0.85, 4.1
    brass = srgb(0xC9A227)
    build.lathe('metal', brass, [(r * 0.96, 0), (r + 0.05, 0.06), (r + 0.05, 0.16), (r * 0.96, 0.2)], steps=28)
    build.lathe('metal', brass, [(r * 0.96, h - 0.2), (r + 0.05, h - 0.16), (r + 0.05, h - 0.06), (r * 0.96, h)], steps=28)
    for i in range(4):
        a = TAU * i / 4 + math.pi / 4
        build.tube('metal', tint_var(brass, 0.03, i), [(math.cos(a) * r * 0.75, math.sin(a) * r * 0.75, 0), (math.cos(a) * r * 0.95, math.sin(a) * r * 0.95, -0.18)],
                   radius=0.03, steps=8, caps=True)
    build.lathe('lamp', srgb(0x8CF5EA), [(r * 0.2, 0.05), (r * 0.9, 0.08)], steps=20)
    rng = random.Random(9)
    corals: list = [('table', CORAL_TEAL), ('branch', CORAL_MAGENTA), ('fan', CORAL_YELLOW)]
    for i, (kind, tint) in enumerate(corals):
        a = TAU * i / len(corals) + 0.6
        pos = Vector((math.cos(a) * r * 0.45, math.sin(a) * r * 0.45, 0.1))
        prev = build.frame
        build.frame = prev @ Matrix.Translation(pos) @ Matrix.Scale(0.88, 4)
        if kind == 'table':
            _draw_coral_table(build, tint, 500 + i, r=0.26)
        elif kind == 'branch':
            _branch(build, 'paint', tint, Vector((0, 0, 0)), Vector((0, 0, 1)), 0.05, 0.3, 2, rng)
        else:
            _draw_coral_fan(build, tint, 500 + i, h=0.36)
        build.frame = prev
    return build.finish()


# ==================================================================== reef --

def _branch(build: Build, finish: str, tint, origin: Vector, dirv: Vector, radius: float, length: float, depth: int, rng: random.Random) -> None:
    tip = origin + dirv * length
    build.tube(finish, tint, [origin, origin + dirv * length * 0.5, tip], radius=lambda t: radius * (1 - 0.65 * t), steps=5, caps=(depth == 0))
    if depth <= 0:
        return
    for _ in range(rng.randint(2, 3)):
        spread = Vector((rng.uniform(-1, 1), rng.uniform(-1, 1), rng.uniform(0.3, 1))).normalized()
        child_dir = (dirv * 0.6 + spread * 0.8).normalized()
        _branch(build, finish, tint, origin + dirv * length * rng.uniform(0.45, 0.85), child_dir, radius * 0.68, length * rng.uniform(0.55, 0.75), depth - 1, rng)


def _draw_coral_table(build: Build, tint, seed: int, r: float = 0.32, h: float = 0.18) -> None:
    rng = random.Random(seed)
    build.lathe('paint', tint, [(0.015, 0), (0.03, h * 0.5), (r * 0.85, h * 0.9)], steps=10)
    segments = 22
    rim = []
    for i in range(segments):
        a = TAU * i / segments
        rr = r * (1 + 0.1 * math.sin(a * 5 + rng.uniform(0, 1)))
        rim.append(Vector((math.cos(a) * rr, math.sin(a) * rr, h * 0.9 + rng.uniform(-0.01, 0.02))))
    inner = [Vector((p.x * 0.82, p.y * 0.82, p.z - 0.015)) for p in rim]
    build.loft('paint', tint, [inner, rim], caps=False)
    disc(build, 'paint', tint_var(tint, 0.06, seed), Vector((0, 0, h * 0.85)), r * 0.8, segments=segments)


def _draw_coral_fan(build: Build, tint, seed: int, h: float = 0.42) -> None:
    rng = random.Random(seed)
    build.tube('skin', tint_var(tint, 0.03, seed), [(0, 0, 0), (0, 0.01, h * 0.15)], radius=0.02, steps=5, caps=True)
    n = 8
    for i in range(n):
        t = i / (n - 1)
        a = -1.1 + 2.2 * t
        length = h * (0.55 + 0.45 * math.sin(t * math.pi)) * rng.uniform(0.9, 1.05)
        tip = Vector((math.sin(a) * length, 0.015, h * 0.15 + math.cos(a) * length))
        mid = tip * 0.55 + Vector((0, 0.01, h * 0.1))
        build.tube('skin', tint_var(tint, 0.04, seed + i), [Vector((0, 0, h * 0.1)), mid, tip], radius=lambda t: 0.018 * (1 - 0.6 * t), steps=3, caps=True)


def starfish(name: str = 'starfish', tint=None, seed: int = 200) -> bpy.types.Object:
    build = Build(name)
    tint = tint or srgb(0xFF8A4D)
    arms = 5
    pts = []
    for i in range(arms * 2):
        a = TAU * i / (arms * 2)
        r = 0.15 if i % 2 == 0 else 0.055
        pts.append(Vector((math.cos(a) * r, math.sin(a) * r, 0.012)))
    build.quad('skin', tint, pts)
    build.lathe('skin', tint_var(tint, 0.05, seed), [(0.03, 0), (0.04, 0.02), (0.0, 0.032)], steps=10)
    return build.finish()

# ======================================================================= facade --

def porthole(b: Build, x: float, z: float, radius: float, kind: int) -> None:
    """A round window with light behind it, and the shadow of a fish that swims past."""
    b.lathe('lamp', tuple(v * 0.16 for v in GLOW_TEAL), [(0, 0), (radius, 0)], center=(x, -0.02, z), steps=26, axis='Y')
    rim = [Vector((x + math.cos(TAU * i / 26) * radius * 1.06, -0.05, z + math.sin(TAU * i / 26) * radius * 1.06)) for i in range(27)]
    b.tube('metal', srgb(0xC9A227), rim, radius=0.10, steps=8, caps=False)
    way, size = (1 if kind % 2 else -1), radius * 0.55
    body = [(math.cos(TAU * i / 14) * size, math.sin(TAU * i / 14) * size * 0.46) for i in range(14)]
    tail = [(-size * 0.8, 0.0), (-size * 1.45, size * 0.42), (-size * 1.45, -size * 0.42)]
    for outline in (body, tail):
        placed = [(x + u * way, z + v + radius * 0.08) for u, v in outline]
        b.slab('paint', srgb(0x06222E), placed if way > 0 else placed[::-1], 0.03, center=(0, -0.07, 0))


def aquarium_facade(name: str = 'aquarium_facade') -> bpy.types.Object:
    """Front at y=0 (-Y faces the approaching skater), floor at z=0, foundation down to z=foundation."""
    build = Build(name)
    width, height, foundation, depth = 46.0, 16.0, -3.6, 2.6
    opening_w, opening_h = 8.4, 5.9
    tile_top = opening_h + (height - opening_h) * 0.56  # tiles fill the lower band, the title sits above
    tile_y, rim_y, eye_y = -0.05, -0.3, -0.2  # each layer a bit further in front so nothing hides behind the wall

    def tile_wall(cx: float, cz: float, w: float, h: float, rows: int, cols: int) -> None:
        """Flat tile quads (two triangles each), cheap enough for a wall covered edge to edge."""
        for r in range(rows):
            for c in range(cols):
                tw, th = w / cols, h / rows
                x0, x1 = cx - w / 2 + tw * c + 0.015, cx - w / 2 + tw * (c + 1) - 0.015
                z0, z1 = cz - h / 2 + th * r + 0.015, cz - h / 2 + th * (r + 1) - 0.015
                wave = math.sin(c * 0.9 + r * 0.4) > 0.3
                # The blue tiles are glass with light behind it, so the waves of the mosaic also show after dark.
                deep = 0.030 + 0.065 * (0.5 + 0.5 * math.sin(c * 1.7 + r * 2.3))
                tint = tuple(v * deep for v in GLOW_TEAL) if wave else (WHITE if (r + c) % 2 == 0 else srgb(0xE6F5F8))
                build.quad('lamp' if wave else 'plaster', tint, [Vector((x0, tile_y, z0)), Vector((x1, tile_y, z0)), Vector((x1, tile_y, z1)), Vector((x0, tile_y, z1))])

    # Side piers either side of the mouth, each a vertical slab reaching into the water, backing mass set
    # slightly behind y=0 so the tiles in front of it are never hidden.
    side_w = (width - opening_w) / 2
    for sign in (-1, 1):
        cx = sign * (opening_w / 2 + side_w / 2)
        build.box('plaster', WHITE, (cx, depth / 2 + 0.02, (height + foundation) / 2), (side_w, depth, height - foundation), bevel=0.04)
        tile_wall(cx, (opening_h + tile_top) / 2, side_w - 0.6, tile_top - opening_h, rows=7, cols=max(3, int(side_w * 1.1)))
        build.box('steel', STEEL_DARKER, (cx, depth * 1.02 / 2 + 0.02, foundation * 0.4), (side_w - 0.3, depth * 1.05, 0.5), bevel=0.02)
        for i in range(4):
            porthole(build, sign * (opening_w / 2 + 3.1 + i * 4.6), 2.9 + 0.5 * math.sin(i * 1.9), 1.35 - 0.2 * (i % 2), i)
    # Lintel above the opening.
    lintel_h = height - opening_h
    build.box('plaster', WHITE, (0, depth / 2 + 0.02, opening_h + lintel_h / 2), (width, depth, lintel_h), bevel=0.04)
    tile_wall(0, (opening_h + tile_top) / 2, width - 1.2, tile_top - opening_h, rows=5, cols=24)
    # Whale-mouth opening: a smooth rounded lip, swept like a real rim instead of stacked boxes.
    arch_steps = 24
    arch = [Vector((-opening_w / 2, 0.0, 0.0))]
    for i in range(1, arch_steps):
        t = i / arch_steps
        a = math.pi * (1 - t)  # sweeps left foot (x=-w/2) to right foot (x=+w/2), matching the fixed endpoints
        x = math.cos(a) * opening_w / 2
        z = max(opening_h - opening_w / 2 + math.sin(a) * opening_w / 2, 0.0)
        arch.append(Vector((x, 0.0, z)))
    arch.append(Vector((opening_w / 2, 0.0, 0.0)))
    build.tube('plaster', srgb(0xFFE6EC), [Vector((p.x, rim_y, p.z)) for p in arch], radius=0.42, steps=10, caps=True)
    build.tube('paint', srgb(0xC94C78), [Vector((p.x, rim_y - 0.02, p.z)) for p in arch], radius=0.46, steps=10, caps=False)
    build.tube('neon', tuple(v * 0.6 for v in GLOW_MAGENTA), [Vector((p.x * 1.13, rim_y - 0.30, p.z * 1.09)) for p in arch], radius=0.07, steps=6, caps=False)
    # A friendly pair of cartoon eyes above the shoulders of the mouth.
    for sign in (-1, 1):
        ex, ez = sign * (opening_w / 2 + 1.1), opening_h + 1.4
        build.lathe('gloss', WHITE, [(0.0, 0), (0.58, 0), (0.62, 0.1), (0.0, 0.18)], center=(ex, eye_y, ez), steps=22, axis='Y')
        build.lathe('paint', srgb(0x16202A), [(0.0, 0), (0.3, 0), (0.32, 0.03), (0.0, 0.05)], center=(ex - sign * 0.08, eye_y - 0.1, ez + 0.03), steps=16, axis='Y')
        build.lathe('gloss', WHITE, [(0.0, 0), (0.09, 0.03)], center=(ex - sign * 0.16, eye_y - 0.16, ez + 0.14), steps=10, axis='Y')
    # Wave-shaped roofline: a smooth ridge swept along the top edge, like the curve of a whale's back.
    roof_steps = 48
    roof = [Vector((-width / 2 + width * i / roof_steps, 0.0, height + 0.85 * math.sin(math.pi * i / roof_steps * 5))) for i in range(roof_steps + 1)]
    build.tube('metal', srgb(0x2C6E8C), [Vector((p.x, depth * 0.3, p.z)) for p in roof], radius=0.4, steps=8, caps=True)
    build.tube('lamp', GLOW_TEAL, [Vector((p.x, -0.06, p.z)) for p in roof], radius=0.08, steps=6, caps=True)
    # Title band and big lettering, mounted right on the front face, readable from a distance.
    rect_panel(build, 'aquarium_signs', WHITE, Vector((-width * 0.42, -0.07, tile_top + 0.3)), Vector((1, 0, 0)), Vector((0, 0, 1)),
               width * 0.84, height - tile_top - 0.6, uv_name='facade_title')
    # Submerged foundation, darker and rougher, reaching down to the waterline.
    for sign in (-1, 1):
        cx = sign * (opening_w / 2 + side_w / 2)
        build.box('sand', ROCK_DARK, (cx, depth / 2 + 0.02, foundation * 0.45), (side_w + 0.4, depth + 0.4, 0.1), bevel=0.0)
    return build.finish()


ASSETS_LIST = [
    lambda: [lamp_jelly()],
    lambda: [cylinder_tank()],
    lambda: [starfish()],
    lambda: [aquarium_facade()],
]


def _frame(objs: list[bpy.types.Object]) -> tuple[float, float, float, float]:
    xs = [v.co for o in objs for v in o.data.vertices] if objs[0].data else []
    if not xs:
        return 1.0, 1.0, 1.0, 0.0
    zmax = max(v.z for v in xs)
    xmax = max(abs(v.x) for v in xs)
    ymax = max(abs(v.y) for v in xs)
    zmin = min(v.z for v in xs)
    return max(zmax, 0.3), max(xmax, 0.3), max(ymax, 0.3), zmin


def main() -> None:
    PREVIEW.mkdir(parents=True, exist_ok=True)
    arg = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv and len(sys.argv) > sys.argv.index('--') + 1 else ''
    bpy.ops.wm.read_factory_settings(use_empty=True)

    def lights_before() -> set:
        return {o for o in bpy.data.objects if o.type == 'LIGHT'}

    before = lights_before()
    studio()
    day_sun = next(iter(lights_before() - before))
    day_world = bpy.context.scene.world
    before = lights_before()
    studio(dusk=True)
    dusk_sun = next(iter(lights_before() - before))
    dusk_world = bpy.context.scene.world

    def set_lighting(dusk: bool) -> None:
        bpy.context.scene.world = dusk_world if dusk else day_world
        day_sun.hide_render = dusk
        dusk_sun.hide_render = not dusk

    set_lighting(False)
    tri_report: dict[str, int] = {}
    all_tops: list[bpy.types.Object] = []
    col = 0
    for make in ASSETS_LIST:
        objs = make()
        top = objs[0]
        if arg and arg not in ('preview', 'full') and top.name != arg:
            for o in objs:
                bpy.data.objects.remove(o, do_unlink=True)
            continue
        h, xr, yr, zmin = _frame(objs)
        dist = max(h, xr, yr) * 2.3 + 1.5
        target = (0, 0, h * 0.5)
        floor_height = min(zmin - 0.1, 0.0)
        for o in objs:
            tri_report.update(triangles([o]))
        if arg not in ('preview',):
            bake_occlusion(objs)
        render(str(PREVIEW / f'{top.name}_wide.png'), target, dist, azimuth=25, elevation=14, lens=32, ground=(0.05, 0.12, 0.16), floor_height=floor_height)
        render(str(PREVIEW / f'{top.name}_close.png'), (0, 0, min(h * 0.5, 1.8)), max(2.6, h), azimuth=-25, elevation=10, lens=45, ground=(0.05, 0.12, 0.16), floor_height=floor_height)
        if arg not in ('preview',):
            set_lighting(True)
            render(str(PREVIEW / f'{top.name}_dusk_wide.png'), target, dist, azimuth=25, elevation=14, lens=32, ground=(0.02, 0.04, 0.07), floor_height=floor_height)
            set_lighting(False)
        col += 1
        top.location = Vector((col * 50.0, 0.0, 0.0))
        all_tops.append(top)
        if arg and arg not in ('preview', 'full'):
            break
    print('TRIANGLES', tri_report, file=sys.stderr)
    if arg not in ('preview',) and all_tops:
        for top in all_tops:
            top.location = Vector((0, 0, 0))
        export(OUT, all_tops)


if __name__ == '__main__':
    main()
