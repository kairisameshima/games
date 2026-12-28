import math
import sys
from collections.abc import Callable, Sequence
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from kit import ASSETS, Build, bake_occlusion, export, render, reset, srgb, studio, triangles  # noqa: E402

from mathutils import Vector  # noqa: E402

Color = tuple[float, float, float]
Paint = Callable[[Vector], Color]
Motion = Callable[[Vector], tuple[float, float]]
Knots = Sequence[tuple[float, float]]

MODE = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'build'
SHOTS = Path('/tmp/rr-art/sealife')
BODY, WING = 1, 2
STILL: Motion = lambda co: (0.0, 0.0)

INK = srgb(0x0D1014)
WHITE = srgb(0xF4F3EC)
MOUTH = srgb(0x2A0F12)


def curve(knots: Knots, t: float) -> float:
    """Smooth interpolation that never swings past its knots."""
    if t <= knots[0][0]:
        return knots[0][1]
    for i, ((t0, v0), (t1, v1)) in enumerate(zip(knots, knots[1:])):
        if t > t1:
            continue
        slope = (v1 - v0) / (t1 - t0)
        before = (v0 - knots[i - 1][1]) / (t0 - knots[i - 1][0]) if i else slope
        after = (knots[i + 2][1] - v1) / (knots[i + 2][0] - t1) if i + 2 < len(knots) else slope
        m0 = 0.0 if before * slope <= 0 else 2 * before * slope / (before + slope)
        m1 = 0.0 if after * slope <= 0 else 2 * after * slope / (after + slope)
        span, u = t1 - t0, (t - t0) / (t1 - t0)
        return ((2 * u ** 3 - 3 * u ** 2 + 1) * v0 + (u ** 3 - 2 * u ** 2 + u) * m0 * span
                + (3 * u ** 2 - 2 * u ** 3) * v1 + (u ** 3 - u ** 2) * m1 * span)
    return knots[-1][1]


def step(low: float, high: float, x: float) -> float:
    t = max(0.0, min(1.0, (x - low) / (high - low)))
    return t * t * (3 - 2 * t)


def mix(a: Color, b: Color, t: float) -> Color:
    return tuple(x + (y - x) * t for x, y in zip(a, b))


class Beast(Build):
    """Build whose parts are coloured point by point and carry the motion of the point."""

    def __init__(self, name: str) -> None:
        super().__init__(name)
        self.anim = self.bm.loops.layers.uv.new('Anim')

    def dress(self, before: set, paint: Paint, motion: Motion) -> None:
        for face in self.bm.faces:
            if face in before:
                continue
            for loop in face.loops:
                loop[self.tint] = (*paint(loop.vert.co), 1)
                loop[self.anim].uv = motion(loop.vert.co)

    def body(self, finish: str, start: float, end: float, wide: Knots, top: Knots, bottom: Knots, paint: Paint, motion: Motion,
             around: int = 24, rings: int = 26, lift: Knots = ((0, 0), (1, 0)), square: float = 2.1) -> None:
        """A body along Y, head first. The knots run from 0 at the head to 1 at the tail and hold half sizes in metres."""
        before = set(self.bm.faces)
        rows = []
        for i in range(rings + 1):
            # Rings bunch up at both ends, where the shape turns fastest.
            t = 0.5 - 0.5 * math.cos(math.pi * i / rings)
            w, h, d, z = curve(wide, t), curve(top, t), curve(bottom, t), curve(lift, t)
            row = []
            for k in range(around):
                c, s = math.cos(math.tau * k / around), math.sin(math.tau * k / around)
                x, y = math.copysign(abs(c) ** (2 / square), c), math.copysign(abs(s) ** (2 / square), s)
                row.append(Vector((w * x, start + (end - start) * t, z + (h if s > 0 else d) * y)))
            rows.append(row)
        self.loft(finish, WHITE, rows)
        self.dress(before, paint, motion)

    def fin(self, finish: str, front: Vector, back: Vector, tip: Vector, thick: float, paint: Paint, motion: Motion,
            bulge: float = 0.12, hollow: float = 0.2, blunt: float = 0.08, spans: int = 7, chords: int = 5) -> None:
        """A fin from its root (front to back) to the tip. The leading edge bulges, the trailing edge is hollow, in parts of the span."""
        before = set(self.bm.faces)
        flat = (back - front).cross(tip - front).normalized()
        chord = (back - front).normalized()
        length = (tip - (front + back) / 2).length
        rows = []
        for i in range(spans + 1):
            u = i / spans
            lead = front.lerp(tip, u) - chord * (math.sin(math.pi * u) * bulge * length)
            trail = back.lerp(tip + chord * (blunt * length), u) - chord * (math.sin(math.pi * u) * hollow * length)
            half = thick * (1 - u) ** 0.8 + 0.0015
            row = []
            for k in range(2 * chords):
                a = math.tau * k / (2 * chords)
                row.append(lead.lerp(trail, 0.5 - 0.5 * math.cos(a)) + flat * (math.sin(a) * half))
            rows.append(row)
        self.loft(finish, WHITE, rows)
        self.dress(before, paint, motion)

    def crest(self, finish: str, start: float, end: float, base: Callable[[float], float], tall: float, thick: float, paint: Paint, motion: Motion) -> None:
        """A low fin that runs along the back, or along the belly if `tall` is negative. `base` is the height of the body at a point of its length."""
        before = set(self.bm.faces)
        rows = []
        for i in range(9):
            y = start + (end - start) * i / 8
            high = tall * curve([(0, 0.05), (0.16, 0.72), (0.45, 1.0), (0.88, 0.92), (1, 0.3)], i / 8)
            foot, lean = base(y) * 0.86, abs(high) * 0.45
            row = [Vector((thick, y, foot)), Vector((0.0012, y + lean, foot + high)), Vector((-0.0012, y + lean, foot + high)), Vector((-thick, y, foot))]
            rows.append(row if tall > 0 else row[::-1])
        self.loft(finish, WHITE, rows)
        self.dress(before, paint, motion)

    def fan(self, finish: str, start: float, tall: float, back: float, fork: float, thick: float, paint: Paint, motion: Motion) -> None:
        """A tail fin in one piece, `tall` to both sides. `fork` is how deep its notch goes, from 0, which is round, to 1."""
        before = set(self.bm.faces)
        rows = []
        for i in range(13):
            u = -1 + i / 6
            lead = start + back * (0.78 * abs(u) ** 1.25)
            trail = start + back * (1 - fork * (1 - abs(u)) ** 1.2 if fork else math.sqrt(1 - (0.86 * u) ** 2))
            trail = max(trail, lead + 0.06 * back)
            rows.append([Vector((thick * (1.05 - abs(u)) * math.sin(a), lead + (trail - lead) * (0.5 - 0.5 * math.cos(a)), u * tall)) for a in (math.tau * k / 8 for k in range(8))][::-1])
        self.loft(finish, WHITE, rows)
        self.dress(before, paint, motion)

    def eye(self, at: Vector, radius: float, motion: Motion, iris: Color = INK) -> None:
        for side in (-1, 1):
            before = set(self.bm.faces)
            center = (side * at.x, at.y, at.z)
            self.lathe('gloss', INK, [(radius * math.sin(math.pi * i / 6), -radius * math.cos(math.pi * i / 6)) for i in range(7)], center, 10, 'X')
            self.dress(before, lambda co: INK if (co - Vector(center)).yz.length < radius * 0.62 else iris, motion)


def swimming(length: float, reach: float, head: float, stiff: float = 0.25, waves: float = 0.85) -> Motion:
    """A wave from head to tail. `head` is where the body begins on Y, `stiff` the part of it that hardly moves."""
    rate = math.tau * waves / length

    def motion(co: Vector) -> tuple[float, float]:
        t = max(0.0, min(1.1, (co.y - head) / length))
        return BODY * 100 + rate, reach * (0.07 + 0.93 * max(0.0, (t - stiff) / (1 - stiff)) ** 1.6)
    return motion


def shaded(back: Color, belly: Color, turn: float, soft: float) -> Paint:
    """Dark from above and pale from below, as most of them are."""
    return lambda co: mix(belly, back, step(turn - soft, turn + soft, co.z))


# ---------------------------------------------------------------- large ones

def whale_shark() -> Beast:
    b = Beast('whale_shark')
    length, head = 9.6, -5.0
    move = swimming(length + 1.6, 0.62, head, 0.3, 0.7)
    back, belly = srgb(0x1F3F5C), srgb(0xE9EEEA)

    def coat(co: Vector) -> Color:
        t = (co.y - head) / length
        return mix(mix(belly, back, step(-0.34, 0.06, co.z - 0.12 * step(0, 0.3, t))), srgb(0x16324C), 0.45 * step(0.3, 0.9, co.z))
    # The mouth is a broad slot at the very front, so the skin turns inward there.
    b.body('spotted', head, head + length,
           [(0, 0.80), (0.03, 0.93), (0.1, 1.05), (0.22, 1.08), (0.38, 0.98), (0.58, 0.66), (0.78, 0.33), (0.92, 0.17), (1, 0.12)],
           [(0, 0.17), (0.03, 0.33), (0.1, 0.55), (0.22, 0.82), (0.36, 0.94), (0.58, 0.70), (0.78, 0.38), (0.92, 0.21), (1, 0.17)],
           [(0, 0.15), (0.03, 0.34), (0.1, 0.56), (0.22, 0.76), (0.38, 0.78), (0.58, 0.54), (0.78, 0.29), (0.92, 0.16), (1, 0.14)],
           coat, move, 36, 40, square=2.35)
    before = set(b.bm.faces)
    b.loft('hide', MOUTH, [[Vector((0.78 * math.cos(a) * s, head + y, 0.15 * math.sin(a) * s)) for a in (math.tau * k / 24 for k in range(24))]
                           for s, y in ((0.86, -0.012), (1.0, -0.004))], caps=True)
    b.dress(before, lambda co: MOUTH, move)
    for k in range(5):
        at = head + length * (0.165 + 0.024 * k)
        for side in (-1, 1):
            before = set(b.bm.faces)
            w, h = 1.075, 0.8
            path = [Vector((side * w * math.cos(a), at + 0.05 * math.sin(a), h * math.sin(a))) * Vector((1.0, 1.0, 1.0)).x for a in (math.radians(d) for d in range(-34, 31, 8))]
            b.tube('hide', INK, path, lambda u: 0.018 * math.sin(math.pi * min(1, max(0, u))) + 0.004, 6)
            b.dress(before, lambda co: srgb(0x0A1A28), move)
    b.fin('spotted', Vector((0, head + 4.35, 0.82)), Vector((0, head + 5.6, 0.62)), Vector((0, head + 5.75, 1.95)), 0.10, coat, move, 0.1, 0.2, 0.1)
    b.fin('spotted', Vector((0, head + 6.95, 0.42)), Vector((0, head + 7.5, 0.34)), Vector((0, head + 7.65, 0.92)), 0.05, coat, move, 0.1, 0.2, 0.1)
    for side in (-1, 1):
        b.fin('spotted', Vector((side * 0.9, head + 2.35, -0.36)), Vector((side * 0.84, head + 3.45, -0.42)), Vector((side * 3.05, head + 4.3, -1.05)), 0.12, coat, move, 0.12, 0.16, 0.12, 9)
        b.fin('spotted', Vector((side * 0.4, head + 5.75, -0.44)), Vector((side * 0.36, head + 6.2, -0.4)), Vector((side * 0.95, head + 6.5, -0.72)), 0.04, coat, move)
    tail = head + length
    b.fin('spotted', Vector((0, tail - 0.5, 0.1)), Vector((0, tail + 0.12, 0.0)), Vector((0, tail + 1.65, 2.35)), 0.09, coat, move, 0.1, 0.2, 0.06, 9)
    b.fin('spotted', Vector((0, tail - 0.4, -0.08)), Vector((0, tail + 0.12, 0.05)), Vector((0, tail + 0.95, -1.35)), 0.08, coat, move, 0.1, 0.2, 0.07, 8)
    b.eye(Vector((0.985, head + 0.62, -0.06)), 0.075, move)
    return b


def manta() -> Beast:
    b = Beast('manta')
    span = 2.6
    lead = [(0, -1.0), (0.16, -0.98), (0.26, -0.86), (0.45, -0.46), (0.7, 0.14), (0.88, 0.58), (1, 0.98)]
    trail = [(0, 1.02), (0.12, 0.98), (0.26, 0.74), (0.45, 0.6), (0.7, 0.68), (0.88, 0.84), (1, 1.02)]
    thick = [(0, 0.27), (0.14, 0.25), (0.26, 0.16), (0.45, 0.085), (0.7, 0.04), (0.9, 0.016), (1, 0.004)]
    back, belly = srgb(0x15202C), srgb(0xF1F2EC)

    def beat(co: Vector) -> tuple[float, float]:
        return WING * 100 + 1.75, 0.95 * (abs(co.x) / span) ** 1.7

    def coat(co: Vector) -> Color:
        u = abs(co.x) / span
        if co.z < -0.004:
            dark = max(step(0.84, 0.97, u), step(0.34, 0.6, (co.y - 0.2) * step(0.15, 0.5, u)) * 0.7)
            spots = 1.0 if min((co.xy - Vector(p)).length - r for p, r in (((0.2, 0.3), 0.07), ((-0.26, 0.42), 0.09), ((0.06, 0.62), 0.05), ((-0.1, 0.18), 0.045), ((0.38, 0.52), 0.05))) < 0 else 0.0
            return mix(belly, back, max(dark, spots * 0.85))
        # Two pale shoulders, the mark by which divers tell them apart.
        shoulder = step(0.13, 0.2, u) * (1 - step(0.4, 0.58, u)) * (1 - step(-0.42, -0.1, co.y - u * 0.7))
        return mix(back, srgb(0xC9D3D6), 0.85 * shoulder)
    before = set(b.bm.faces)
    rows = []
    for i in range(41):
        x = -math.cos(math.pi * i / 40)
        u = abs(x)
        y0, y1, h = curve(lead, u), curve(trail, u), curve(thick, u)
        rows.append([Vector((x * span, y0 + (y1 - y0) * (0.5 - 0.5 * math.cos(a)), h * math.sin(a) * (1.0 if math.sin(a) > 0 else 0.62)))
                     for a in (math.tau * k / 20 for k in range(20))])
    b.loft('hide', WHITE, rows)
    b.dress(before, coat, beat)
    for side in (-1, 1):
        before = set(b.bm.faces)
        path = [Vector((side * x, y, z)) for x, y, z in ((0.44, -0.9, 0.02), (0.46, -1.1, 0.0), (0.44, -1.3, -0.05), (0.38, -1.44, -0.13), (0.31, -1.5, -0.22))]
        rows = []
        for i, p in enumerate(path):
            tall = (0.13, 0.15, 0.14, 0.10, 0.03)[i]
            rows.append([p + Vector((0.026 * math.cos(a) * (1 - i * 0.12), 0, tall * math.sin(a))) for a in (math.tau * k / 10 for k in range(10))])
        b.loft('hide', back, rows)
        b.dress(before, lambda co: mix(back, belly, 0.8 * step(0.02, -0.08, co.z)) if co.z < 0 else back, STILL)
    before = set(b.bm.faces)
    b.tube('hide', back, [Vector((0, 0.95 + 0.2 * i, 0.02 + 0.004 * i * i)) for i in range(11)], lambda u: 0.035 * (1 - u) + 0.006, 8)
    b.dress(before, lambda co: back, swimming(2.2, 0.16, 0.9, 0.0, 0.6))
    b.fin('hide', Vector((0, 0.82, 0.13)), Vector((0, 1.06, 0.08)), Vector((0, 1.14, 0.27)), 0.02, lambda co: back, STILL)
    before = set(b.bm.faces)
    b.loft('hide', MOUTH, [[Vector((0.37 * math.cos(a) * s, -0.985 - y, 0.055 * math.sin(a) * s - 0.02)) for a in (math.tau * k / 20 for k in range(20))] for s, y in ((0.9, 0.022), (1.0, 0.0))])
    b.dress(before, lambda co: MOUTH, STILL)
    b.eye(Vector((0.53, -0.86, 0.03)), 0.04, STILL)
    return b


SCUTES = [(0, -0.44), (0, -0.22), (0, 0.0), (0, 0.21), (0, 0.41), (0.25, -0.33), (0.28, -0.1), (0.27, 0.13), (0.2, 0.34), (-0.25, -0.33), (-0.28, -0.1), (-0.27, 0.13), (-0.2, 0.34)]


def turtle() -> Beast:
    b = Beast('turtle')
    amber, brown, line, skin, net = srgb(0xB9782E), srgb(0x4A2E14), srgb(0xE7D9A4), srgb(0x3E5232), srgb(0xD9D6AE)

    def shell(co: Vector) -> Color:
        if co.z < 0.0:
            return srgb(0xE9DEAE)
        p = Vector((co.x / 0.98, co.y))
        ranked = sorted(((p - Vector(s)).length, i) for i, s in enumerate(SCUTES))
        rim = math.hypot(co.x / 0.5, co.y / 0.62)
        if rim > 0.9:
            return line if abs((math.atan2(co.x, co.y) * 12 / math.pi) % 1 - 0.5) > 0.42 else mix(brown, amber, 0.25)
        gap = ranked[1][0] - ranked[0][0]
        rays = 0.5 + 0.5 * math.sin(math.atan2(p.x - SCUTES[ranked[0][1]][0], p.y - SCUTES[ranked[0][1]][1] - 0.05) * 9)
        return mix(line, mix(brown, amber, 0.75 * rays * step(0.02, 0.12, ranked[0][0])), step(0.012, 0.03, gap))

    def scales(co: Vector) -> Color:
        cell = math.sin(co.x * 58) * math.sin(co.y * 52)
        return mix(skin, net, 0.75 * step(0.35, 0.05, abs(cell)) if co.z > -0.03 else 0.9)
    before = set(b.bm.faces)
    rows = []
    for i in range(27):
        r = math.sin(math.pi / 2 * i / 26) if i < 26 else 1.0
        rows.append([Vector((0.5 * r * math.cos(a), 0.62 * r * math.sin(a) * (1 + 0.06 * math.sin(a)), 0.27 * math.sqrt(max(0, 1 - r ** 2.3)) + 0.015)) for a in (math.tau * k / 72 for k in range(72))][::-1])
    rows[0] = [p * 1.0 + Vector((1e-4 * math.cos(k), 1e-4 * math.sin(k), 0)) for k, p in enumerate(rows[0])]
    for r in (0.985, 0.8, 0.45, 0.02):
        rows.append([Vector((0.5 * r * math.cos(a), 0.62 * r * math.sin(a) * (1 + 0.06 * math.sin(a)), -0.03 - 0.1 * math.sqrt(1 - r * r))) for a in (math.tau * k / 72 for k in range(72))][::-1])
    b.loft('gloss', WHITE, rows, caps=False)
    b.dress(before, shell, STILL)
    head = lambda co: (0.0, 0.0)
    b.body('hide', -1.02, -0.5, [(0, 0.02), (0.08, 0.075), (0.3, 0.115), (0.55, 0.1), (1, 0.12)], [(0, 0.02), (0.08, 0.07), (0.3, 0.115), (0.55, 0.095), (1, 0.11)],
           [(0, 0.035), (0.08, 0.06), (0.3, 0.085), (0.55, 0.08), (1, 0.08)], scales, head, 18, 14, lift=[(0, 0.05), (0.5, 0.05), (1, 0.0)])
    b.eye(Vector((0.1, -0.9, 0.085)), 0.026, head)

    def paddle(rate: float, root: float, reach: float) -> Motion:
        return lambda co: (WING * 100 + rate, reach * max(0.0, abs(co.x) - root) ** 1.3)
    for side in (-1, 1):
        b.fin('hide', Vector((side * 0.36, -0.52, -0.02)), Vector((side * 0.42, -0.2, -0.02)), Vector((side * 1.2, 0.12, -0.02)), 0.045, scales, paddle(2.5, 0.34, 0.62), 0.24, 0.02, 0.1, 10, 6)
        b.fin('hide', Vector((side * 0.27, 0.46, -0.03)), Vector((side * 0.14, 0.6, -0.03)), Vector((side * 0.5, 0.9, -0.05)), 0.03, scales, paddle(1.3, 0.2, 0.25), 0.1, -0.12, 0.16)
    b.fin('hide', Vector((0.05, 0.56, -0.02)), Vector((-0.05, 0.56, -0.02)), Vector((0, 0.74, -0.04)), 0.02, scales, STILL, 0, 0, 0)
    return b


def shark(name: str, length: float, back: Color, belly: Color, tips: Color | None, dorsal: float, hammer: float) -> Beast:
    b = Beast(name)
    body, head = length * 0.8, -length * 0.45
    move = swimming(length, length * 0.085, head, 0.28, 0.85)
    k = body / 0.8

    def coat(co: Vector) -> Color:
        t = (co.y - head) / body
        flank = step(-0.012 * k, 0.014 * k, co.z + 0.016 * k * math.sin(t * 9))
        return mix(belly, back, flank)

    def tipped(end: Vector, reach: float) -> Paint:
        return lambda co: mix(coat(co), tips, step(reach, reach * 0.7, (co - end).length)) if tips else mix(coat(co), back, 0.4)
    b.body('hide', head, head + body,
           [(0, 0.010 * k), (0.03, 0.036 * k), (0.1, 0.060 * k), (0.22, 0.074 * k), (0.36, 0.076 * k), (0.55, 0.060 * k), (0.75, 0.034 * k), (0.92, 0.015 * k), (1, 0.011 * k)],
           [(0, 0.006 * k), (0.03, 0.022 * k), (0.1, 0.046 * k), (0.22, 0.066 * k), (0.36, 0.074 * k), (0.55, 0.056 * k), (0.75, 0.034 * k), (0.92, 0.018 * k), (1, 0.014 * k)],
           [(0, 0.010 * k), (0.03, 0.024 * k), (0.1, 0.044 * k), (0.22, 0.060 * k), (0.36, 0.062 * k), (0.55, 0.046 * k), (0.75, 0.027 * k), (0.92, 0.015 * k), (1, 0.012 * k)],
           coat, move, 26, 30)
    if hammer:
        before = set(b.bm.faces)
        rows = []
        for i in range(17):
            x = -1 + i / 8
            sweep, fat = 0.05 * x * x * length * 0.5, (1 - 0.5 * abs(x)) * (1.0 if abs(x) < 0.99 else 0.4)
            rows.append([Vector((x * hammer, head + 0.028 * length + sweep + 0.045 * length * fat * math.cos(a), 0.0125 * length * fat * math.sin(a) + 0.004 * length)) for a in (math.tau * j / 12 for j in range(12))])
        b.loft('hide', back, rows)
        b.dress(before, coat, move)
        b.eye(Vector((hammer * 0.985, head + 0.05 * length, 0.005 * length)), 0.011 * length, move)
    else:
        b.eye(Vector((0.047 * k, head + 0.075 * body, 0.012 * k)), 0.0095 * k, move, srgb(0x6D746A))
    for j in range(5):
        at = head + body * (0.215 + 0.016 * j)
        for side in (-1, 1):
            before = set(b.bm.faces)
            b.tube('hide', INK, [Vector((side * 0.0755 * k * math.cos(a), at + 0.008 * k * math.sin(a), 0.062 * k * math.sin(a))) for a in (math.radians(d) for d in range(-30, 25, 9))], 0.0014 * k, 5)
            b.dress(before, lambda co: mix(back, INK, 0.75), move)
    mouth = [Vector((0.034 * k * math.sin(a), head + body * (0.062 - 0.022 * math.cos(a) if not hammer else 0.1 - 0.02 * math.cos(a)), -0.0345 * k - 0.004 * k * math.cos(a))) for a in (math.radians(d) for d in range(-80, 81, 16))]
    before = set(b.bm.faces)
    b.tube('hide', MOUTH, mouth, 0.0022 * k, 5)
    b.dress(before, lambda co: MOUTH, move)

    def at(t: float, x: float, z: float) -> Vector:
        return Vector((x * k, head + body * t, z * k))
    end = at(0.545, 0, 0.066 + dorsal)
    b.fin('hide', at(0.36, 0, 0.068), at(0.5, 0, 0.058), end, 0.011 * k, tipped(end, 0.05 * k), move, 0.1, 0.22, 0.1)
    end = at(0.815, 0, 0.062)
    b.fin('hide', at(0.74, 0, 0.032), at(0.795, 0, 0.028), end, 0.005 * k, tipped(end, 0.018 * k), move)
    for side in (-1, 1):
        end = at(0.43, side * 0.235, -0.085)
        b.fin('hide', at(0.265, side * 0.058, -0.034), at(0.375, side * 0.054, -0.038), end, 0.010 * k, tipped(end, 0.045 * k), move, 0.1, 0.18, 0.09, 8)
        end = at(0.69, side * 0.07, -0.062)
        b.fin('hide', at(0.6, side * 0.028, -0.036), at(0.655, side * 0.026, -0.034), end, 0.005 * k, tipped(end, 0.018 * k), move)
    end = at(1.235, 0, 0.19)
    b.fin('hide', at(0.955, 0, 0.012), at(1.02, 0, 0.0), end, 0.010 * k, tipped(end, 0.05 * k), move, 0.06, 0.14, 0.03, 9)
    end = at(1.09, 0, -0.095)
    b.fin('hide', at(0.965, 0, -0.008), at(1.02, 0, 0.004), end, 0.008 * k, tipped(end, 0.03 * k), move, 0.08, 0.16, 0.04)
    return b


# ---------------------------------------------------------------- shoals

def fish(name: str, length: float, tall: float, wide: float, paint: Paint, *, finish: str = 'scales', tail: str = 'fork', tail_paint: Color, dorsal: float = 0.3,
         fin_paint: Color, deep: float = 0.42, eye: float = 0.1, streamer: float = 0.0, around: int = 12, rings: int = 11) -> Beast:
    """`tall` and `wide` are half sizes, `deep` is where it is tallest, from 0 at the mouth to 1 at the tail."""
    b = Beast(name)
    body, head = length * 0.8, -length * 0.45
    move = swimming(length, length * 0.12, head, 0.2, 0.8)
    ridge = [(0, 0.1 * tall), (deep * 0.45, 0.7 * tall), (deep, tall), (0.8, 0.36 * tall), (1, 0.18 * tall)]
    keel = [(0, 0.1 * tall), (deep * 0.45, 0.66 * tall), (deep, 0.96 * tall), (0.8, 0.36 * tall), (1, 0.18 * tall)]
    b.body(finish, head, head + body, [(0, 0.12 * wide), (deep * 0.55, 0.92 * wide), (deep, wide), (0.8, 0.34 * wide), (1, 0.14 * wide)], ridge, keel, paint, move, around, rings)
    solid: Paint = lambda co: tail_paint
    finned: Paint = lambda co: fin_paint
    spread, notch, reach = {'fork': (1.15, 0.6, 0.21), 'lyre': (1.35, 0.78, 0.3), 'round': (0.8, 0.0, 0.2)}[tail]
    b.fan(finish, head + body - 0.015 * length, max(tall * spread * (1 if wide / tall < 0.4 else 1.25), length * 0.1), length * reach, notch, wide * 0.12, solid, move)
    b.crest(finish, head + body * deep * 0.62, head + body * 0.88, lambda y: curve(ridge, (y - head) / body), tall * dorsal, wide * 0.12, finned, move)
    b.crest(finish, head + body * 0.48, head + body * 0.88, lambda y: -curve(keel, (y - head) / body), -tall * dorsal * 0.8, wide * 0.12, finned, move)
    for side in (-1, 1):
        b.fin(finish, Vector((side * wide * 0.92, head + body * 0.3, -tall * 0.05)), Vector((side * wide * 0.92, head + body * 0.33, -tall * 0.32)), Vector((side * wide * 2.2, head + body * 0.56, -tall * 0.25)), wide * 0.05, finned, move, 0, 0, 0.12, 3, 3)
    if streamer:
        before = set(b.bm.faces)
        top = Vector((0, head + body * deep, tall * 1.1))
        b.tube(finish, WHITE, [top + Vector((0, streamer * u, streamer * (0.55 * u - 0.5 * u * u))) for u in (i / 7 for i in range(8))], lambda u: 0.006 * (1 - u) + 0.0012, 5)
        b.dress(before, lambda co: WHITE, move)
    b.eye(Vector((wide * 0.6, head + body * 0.13, tall * 0.16)), eye * tall * 0.74, move, srgb(0xE9D27A))
    return b


def sardine() -> Beast:
    back, side, belly = srgb(0x1E5F8C), srgb(0xD5E4EA), srgb(0xF6FAFA)
    return fish('sardine', 0.26, 0.030, 0.017, lambda co: mix(mix(belly, side, step(-0.02, 0.0, co.z)), back, step(0.004, 0.013, co.z)), tail_paint=srgb(0x7FA9BC), fin_paint=srgb(0xA9C6D2),
                dorsal=0.35, deep=0.4, eye=0.24, around=8, rings=7)


def fusilier() -> Beast:
    blue, belly, gold = srgb(0x1593D8), srgb(0xE6F2F2), srgb(0xFFD21F)
    return fish('fusilier', 0.34, 0.046, 0.026, lambda co: mix(mix(belly, blue, step(-0.026, -0.006, co.z)), gold, step(0.014, 0.024, co.z + 0.05 * (co.y + 0.1))), tail_paint=gold, fin_paint=srgb(0x6BB6E0),
                deep=0.4, eye=0.2, around=10, rings=8)


def anthias() -> Beast:
    pink, orange = srgb(0xFF4F8E), srgb(0xFF8A2A)
    return fish('anthias', 0.17, 0.030, 0.014, lambda co: mix(orange, pink, step(-0.02, 0.018, co.z)), tail='lyre', tail_paint=srgb(0xFF6FB0), fin_paint=srgb(0xFF9A5C), dorsal=0.6, deep=0.38, eye=0.2, around=8, rings=7)


def yellow_tang() -> Beast:
    yellow = srgb(0xFFD400)
    return fish('yellow_tang', 0.26, 0.085, 0.022, lambda co: mix(yellow, WHITE, 0.9 * step(0.012, 0.004, abs(co.z)) * step(0.045, 0.06, co.y)), tail_paint=yellow, fin_paint=srgb(0xFFC400), dorsal=0.42, deep=0.46)


def blue_tang() -> Beast:
    blue, ink, yellow = srgb(0x0F3DDB), srgb(0x070B1E), srgb(0xFFD21A)

    def coat(co: Vector) -> Color:
        # The black mark runs from the eye along the back and bends down around a blue field.
        t = (co.y + 0.13) / 0.23
        stripe = step(0.032, 0.018, abs(co.z - 0.045 + 0.02 * math.sin(t * 3))) * step(0.12, 0.2, t) * step(1.0, 0.85, t)
        hook = step(0.03, 0.016, abs(math.hypot((co.y - 0.02) * 1.0, co.z - 0.005) - 0.045)) * step(-0.02, 0.02, co.y)
        return mix(mix(blue, ink, max(stripe, hook * 0.9)), yellow, step(0.055, 0.075, co.y) * step(0.02, 0.008, abs(co.z)))
    return fish('blue_tang', 0.29, 0.078, 0.022, coat, tail_paint=yellow, fin_paint=srgb(0x0B2FB0), dorsal=0.3, deep=0.45, around=16, rings=16)


def clownfish() -> Beast:
    orange, ink = srgb(0xFF6A13), srgb(0x120A08)

    def coat(co: Vector) -> Color:
        nearest = min(abs(co.y - at - 0.012 * math.cos(co.z * 40)) - half for at, half in ((-0.042, 0.011), (0.008, 0.013), (0.052, 0.007)))
        return WHITE if nearest < 0 else ink if nearest < 0.0045 else orange
    return fish('clownfish', 0.19, 0.040, 0.021, coat, finish='gloss', tail='round', tail_paint=orange, fin_paint=orange, dorsal=0.32, deep=0.42, eye=0.18, around=14, rings=26)


def moorish_idol() -> Beast:
    ink, cream, yellow = srgb(0x0E0E12), srgb(0xF6F0DA), srgb(0xFFD93B)

    def coat(co: Vector) -> Color:
        if -0.062 < co.y < -0.018 or 0.052 < co.y < 0.082:
            return ink
        return mix(cream, yellow, step(-0.01, 0.045, co.y))
    return fish('moorish_idol', 0.27, 0.088, 0.02, coat, finish='gloss', tail_paint=ink, fin_paint=cream, dorsal=0.7, deep=0.45, streamer=0.38, around=14, rings=22)


def barracuda() -> Beast:
    back, belly = srgb(0x4E6C78), srgb(0xF3F7F4)

    def coat(co: Vector) -> Color:
        bars = 0.35 * step(0.6, 0.85, math.sin(co.y * 62)) * step(-0.01, 0.02, co.z)
        return mix(mix(belly, back, step(0.008, 0.045, co.z)), srgb(0x1C2C34), bars)
    return fish('barracuda', 1.35, 0.075, 0.052, coat, tail_paint=srgb(0x2B3C44), fin_paint=srgb(0x54707A), dorsal=0.55, deep=0.45, eye=0.2, around=14, rings=22)


def sunfish() -> Beast:
    b = Beast('sunfish')
    back, belly = srgb(0x6E7F8C), srgb(0xE3E7E2)
    coat: Paint = lambda co: mix(mix(belly, back, step(-0.5, 0.5, co.z)), srgb(0xB9C4C8), 0.6 * step(0.35, 0.75, math.sin(co.y * 7 + 2 * math.sin(co.z * 5)) * math.cos(co.z * 6)))
    b.body('hide', -1.05, 0.95, [(0, 0.05), (0.1, 0.17), (0.35, 0.24), (0.7, 0.15), (1, 0.05)], [(0, 0.07), (0.1, 0.36), (0.35, 0.72), (0.7, 0.74), (1, 0.6)],
           [(0, 0.07), (0.1, 0.34), (0.35, 0.68), (0.7, 0.7), (1, 0.58)], coat, STILL, 28, 22)

    def scull(sign: float) -> Motion:
        return lambda co: (BODY * 100 + 0.6, 0.42 * max(0.0, (sign * co.z - 0.6) / 1.2) ** 1.3)
    b.fin('hide', Vector((0, 0.3, 0.62)), Vector((0, 0.92, 0.55)), Vector((0, 1.0, 1.95)), 0.05, coat, scull(1), 0.05, 0.12, 0.1, 9)
    b.fin('hide', Vector((0, 0.3, -0.6)), Vector((0, 0.92, -0.53)), Vector((0, 1.0, -1.85)), 0.05, coat, scull(-1), 0.05, 0.12, 0.1, 9)
    before = set(b.bm.faces)
    rows = [[Vector((0.035 * math.cos(a) * (1 - 0.6 * u), 0.9 + 0.26 * u + 0.03 * math.sin(z * 14) * u, z * 1.0)) for z, a in ((-0.6 + 1.2 * k / 13, 0.0) for k in range(14))]
            + [Vector((-0.035 * (1 - 0.6 * u), 0.9 + 0.26 * u + 0.03 * math.sin(z * 14) * u, z)) for z in (0.6 - 1.2 * k / 13 for k in range(14))] for u in (0.0, 0.5, 1.0)]
    b.loft('hide', back, rows)
    b.dress(before, coat, STILL)
    for side in (-1, 1):
        b.fin('hide', Vector((side * 0.235, -0.3, 0.06)), Vector((side * 0.235, -0.26, -0.18)), Vector((side * 0.42, 0.05, 0.02)), 0.02, coat, STILL, 0, 0, 0.3, 5)
    b.eye(Vector((0.165, -0.78, 0.1)), 0.062, STILL, srgb(0xB9A878))
    return b


ANIMALS: tuple[Callable[[], Beast], ...] = (
    whale_shark, manta, turtle, sunfish,
    lambda: shark('reef_shark', 2.0, srgb(0x6C6A5E), srgb(0xF0EEE4), srgb(0x16140F), 0.115, 0.0),
    lambda: shark('hammerhead', 3.7, srgb(0x5F6E7A), srgb(0xECEEE9), None, 0.15, 0.52),
    sardine, fusilier, anthias, yellow_tang, blue_tang, clownfish, moorish_idol, barracuda,
)


def main() -> None:
    reset()
    objects = []
    for make in ANIMALS:
        beast = make()
        if MODE not in ('build', 'preview') and beast.name != MODE:
            continue
        objects.append(beast.finish(sharp=62))
    print('TRIANGLES', triangles(objects), file=sys.stderr)
    if MODE == 'build':
        bake_occlusion(objects, distance=0.5, samples=24, floor=False)
        export(ASSETS / 'sealife.glb', objects)
    studio()
    SHOTS.mkdir(parents=True, exist_ok=True)
    for shown in objects:
        for other in objects:
            other.hide_render = other is not shown
        size = max(shown.dimensions)
        for view, azimuth, elevation in (('side', -68, 10), ('front', -24, 16), ('below', -50, -28)):
            render(str(SHOTS / f'{shown.name}_{view}.jpg'), (0, 0, 0), size * 1.9, azimuth=azimuth, elevation=elevation, lens=50, ground=None)


main()
