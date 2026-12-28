import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import outfits
import parts
import rig
import trims
from sew import borrow_weights

# --- The bell: a wide, shallow hat sitting on top of the helmet, its rim level above the brow and the ears. ---

RIM_Z = 1.535
DOME_HEIGHT = 0.150
DOME_RADIUS = 0.240
BELL_CENTRE = np.array([0.0, -0.026, RIM_Z + DOME_HEIGHT])
# t, radius, drop from the crown: a shallow mushroom-cap curve. Past the rim (t > 1) it curls back in and up, like a turned brim.
BELL_PROFILE = np.array([
    (0.00, 0.0000, 0.0000), (0.20, 0.0624, 0.0075), (0.42, 0.1248, 0.0240), (0.65, 0.1824, 0.0510),
    (0.85, 0.2232, 0.0930), (0.97, 0.2376, 0.1290), (1.00, 0.2400, 0.1500), (1.05, 0.2280, 0.1433),
])
BELL_LOBES = 16
BELL_SCALLOP = 0.011


def dome_point(a: np.ndarray, t: np.ndarray) -> np.ndarray:
    """A point on the bell. `a` is the azimuth (0 at her back, ±pi at her face), `t` runs crown (0) past the rim (1)."""
    radius = np.interp(t, BELL_PROFILE[:, 0], BELL_PROFILE[:, 1])
    drop = np.interp(t, BELL_PROFILE[:, 0], BELL_PROFILE[:, 2])
    lobe = BELL_SCALLOP * rig.smoothstep(0.85, 1.0, t) * np.cos(BELL_LOBES * a)
    radius = radius + lobe
    z = BELL_CENTRE[2] - drop
    return BELL_CENTRE + np.stack([radius * np.sin(a), radius * np.cos(a), z - BELL_CENTRE[2]], axis=-1)


def bell_dome() -> bpy.types.Object:
    a = np.linspace(0, 2 * np.pi, 112, endpoint=False)
    rows = [dome_point(a, np.full_like(a, t)) for t in np.linspace(0, 1.05, 26)]
    return parts.rigid(parts.grid('bell', 'bell', np.array(rows), wrap=True), 'head')


# A thin second flounce riding just under the main rim: smaller, lower, and painted more lavender.
FRILL_RADIUS = DOME_RADIUS * 0.88
FRILL_DROP = 0.026
FRILL_LOBES = 16


def bell_underfrill() -> bpy.types.Object:
    a = np.linspace(0, 2 * np.pi, 112, endpoint=False)
    wave = 0.009 * np.cos(FRILL_LOBES * a + 0.35)
    rows = [
        BELL_CENTRE + np.stack([FRILL_RADIUS * np.sin(a), FRILL_RADIUS * np.cos(a), np.full_like(a, -(DOME_HEIGHT - 0.004))], axis=-1),
        BELL_CENTRE + np.stack([(FRILL_RADIUS + wave) * np.sin(a), (FRILL_RADIUS + wave) * np.cos(a), np.full_like(a, -(DOME_HEIGHT - FRILL_DROP))], axis=-1),
    ]
    return parts.rigid(parts.grid('underfrill', 'frill', np.array(rows), wrap=True), 'head')


# --- Fine tentacles hanging from the rim at her sides and back only, never across her face: a mix of rigid wisps and swinging chains. ---

# Azimuth in degrees (0 at her back, +-180 at her face), how far it hangs, and whether it is held rigid.
# Longest at the sides, shortest at the back; nothing placed within 90 degrees of the front.
RIM_TENTACLES = (
    (-90, 0.280, False), (-70, 0.268, False), (-50, 0.233, True), (-30, 0.180, True), (-15, 0.132, True),
    (0, 0.080, True), (15, 0.132, True), (30, 0.180, True), (50, 0.233, True), (70, 0.268, False), (90, 0.280, False),
)


def ribbon_chain(tag: str, base: str, path: np.ndarray, width, thick: float, face: np.ndarray,
                  links: int, steps: int = 10) -> tuple[bpy.types.Object, dict[str, tuple[str, Vector, Vector]]]:
    """A thin streamer bound along its length to `links` bones, named for the game's ribbon physics."""
    obj = parts.tube(f'ribbon{tag}', 'ribbon', path, width, thick, face, steps, caps=True)
    height = len(path)
    along = np.concatenate([np.repeat(np.linspace(0, 1, height), steps), [0.0, 1.0]])
    levels = np.linspace(0, 1, links + 1)
    nodes = [path[int(round(v * (height - 1)))] for v in levels]
    names = [f'ribbon{base}_{tag}_{i + 1}' for i in range(links)]
    bones = {name: ((base.lower() if i == 0 else names[i - 1]), Vector(nodes[i]), Vector(nodes[i + 1])) for i, name in enumerate(names)}
    scaled = along * links - 0.5
    table = np.zeros((len(along), links))
    for i in range(links):
        table[:, i] = np.clip(1 - np.abs(np.clip(scaled, 0, links - 1) - i), 0, 1)
    rig.assign(obj, names, table)
    return obj, bones


def bell_fringe() -> tuple[list[bpy.types.Object], dict[str, tuple[str, Vector, Vector]]]:
    out, bones = [], {}
    for i, (degrees, length, rigid) in enumerate(RIM_TENTACLES):
        a = np.radians(degrees)
        root = dome_point(np.array([a]), np.array([1.0]))[0]
        outward = (root - BELL_CENTRE) * np.array([1.0, 1.0, 0.0])
        outward /= np.linalg.norm(outward)
        control = [root, root + outward * length * 0.16 - [0, 0, length * 0.42],
                   root + outward * length * 0.20 - [0, 0, length * 0.80], root + outward * length * 0.12 - [0, 0, length]]
        path = parts.spline(control, 14)

        def width(t: float, base: float = 0.0040) -> float:
            return base * (1 - t) ** 0.8 + 0.0004

        if rigid:
            obj = parts.tube(f'fringe{i}', 'ribbon', path, width, 0.0016, outward, 8)
            parts.rigid(obj, 'head')
            out.append(obj)
        else:
            obj, chain = ribbon_chain(f'wisp{i}', 'Head', path, width, 0.0016, outward, links=3, steps=8)
            out.append(obj)
            bones.update(chain)
    return out, bones


# --- Three long streamers at the back, frilled, hanging from the hips to the calves. ---

STREAMERS = {
    'Centre': [(0.0, 0.150, 0.958), (0.0, 0.205, 0.78), (0.0, 0.200, 0.56), (0.0, 0.165, 0.34), (0.0, 0.130, 0.235)],
    'LeftOf': [(0.058, 0.150, 0.948), (0.082, 0.205, 0.75), (0.078, 0.200, 0.52), (0.062, 0.165, 0.33), (0.048, 0.130, 0.27)],
    'RightOf': [(-0.058, 0.150, 0.938), (-0.080, 0.202, 0.74), (-0.074, 0.198, 0.50), (-0.058, 0.163, 0.31), (-0.044, 0.128, 0.25)],
}


def hip_streamers() -> tuple[list[bpy.types.Object], dict[str, tuple[str, Vector, Vector]]]:
    out, bones = [], {}
    for tag, control in STREAMERS.items():
        path = parts.spline([np.array(p) for p in control], 28)

        def width(t: float) -> float:
            return 0.0118 * (1 - 0.62 * t) * (1 + 0.20 * np.sin(t * 9 * np.pi))

        obj, chain = ribbon_chain(tag, 'Hips', path, width, 0.0020, np.array([0.0, 1.0, 0.05]), links=4, steps=12)
        out.append(obj)
        bones.update(chain)
    return out, bones


# --- A ruffled overskirt: a flounced cone instead of a pleated one, swung by the same chains as `egirl`'s skirt. ---

HEM_TOP, HEM_LOW = 0.978, 0.700
SKIRT_AXIS = np.array([0.0, -0.015])
SKIRT_FLARE = 0.62
SKIRT_ROOT = 0.05
# The game's skirt ring always has 4 links per chain (src/strands.ts), unlike the flexible ribbon chains.
SKIRT_LINKS = 4
SKIRT_CHAIN_ANGLES = np.radians(np.linspace(0, 360, 6, endpoint=False))
RUFFLE_TIERS = 3
RUFFLE_LOBES = 7


def bell_skirt(under: bpy.types.Object) -> tuple[bpy.types.Object, dict[str, tuple[str, Vector, Vector]]]:
    """A hip skirt that ripples like a swimming bell, with chains all around for the game to swing."""
    down = np.linspace(0, 1, 16)
    z = HEM_TOP + (HEM_LOW - HEM_TOP) * down

    source = np.vstack([rig.positions(bpy.data.objects['body'].data), rig.positions(under.data)])
    source = source[np.abs(source[:, 0]) < 0.2]
    ways = np.linspace(0, 2 * np.pi, 90, endpoint=False)
    reach = np.array([((source[np.abs(source[:, 2] - height) < 0.012][:, :2] - SKIRT_AXIS) @ np.stack([np.cos(ways), np.sin(ways)])).max(0) for height in z])
    apart = np.cos(ways[:, None] - ways[None, :])
    girth = np.where(apart > 0.05, reach[:, None, :] / np.maximum(apart, 0.05), np.inf).min(2) + (0.006 + 0.012 * down)[:, None]
    waist = trims.around(parts.surface_tree(under), np.array([*SKIRT_AXIS, z[0]]), np.array([1.0, 0, 0]), np.array([0, 1.0, 0]), len(ways), 0.12)
    girth[0] = np.linalg.norm(waist[:, :2] - SKIRT_AXIS, axis=1) + 0.001
    for row in range(1, len(z)):
        girth[row] = np.maximum(girth[row], girth[row - 1] + SKIRT_FLARE * (z[row - 1] - z[row]))

    turn = np.linspace(0, 2 * np.pi, 144, endpoint=False)

    def outline(angles: np.ndarray) -> np.ndarray:
        radius = np.array([np.interp(angles, ways, row, period=2 * np.pi) for row in girth])
        return np.stack([SKIRT_AXIS[0] + radius * np.cos(angles), SKIRT_AXIS[1] + radius * np.sin(angles), np.repeat(z[:, None], len(angles), 1)], 2)

    base = outline(turn)
    grid_down, grid_turn = np.repeat(down, len(turn)), np.tile(turn, len(down))
    # Ripples running down the bell in overlapping waves, and a scalloped margin that buckles into lobes near the hem.
    ripple = 0.015 * np.sin(grid_down * np.pi * RUFFLE_TIERS - 0.5) * rig.smoothstep(0.0, 0.2, grid_down)
    scallop = 0.019 * grid_down ** 1.6 * np.cos(RUFFLE_LOBES * grid_turn)
    flat = base.reshape(-1, 3)
    out_dir = flat[:, :2] - SKIRT_AXIS
    out_dir /= np.linalg.norm(out_dir, axis=1, keepdims=True)
    flat[:, :2] += out_dir * (ripple + scallop)[:, None]
    flat[:, 2] += 0.4 * np.minimum(scallop, 0)
    rows = flat.reshape(len(down), len(turn), 3)
    obj = parts.grid('skirt', 'skirt', rows, wrap=True)

    count = len(SKIRT_CHAIN_ANGLES)
    levels = np.linspace(SKIRT_ROOT, 1, SKIRT_LINKS + 1)
    ring = outline(SKIRT_CHAIN_ANGLES)
    nodes = np.array([[[np.interp(v, down, ring[:, c, a]) for a in range(3)] for v in levels] for c in range(count)])
    bones, names = {}, []
    for c in range(count):
        for i in range(SKIRT_LINKS):
            name = f'skirt{c + 1}_{i + 1}'
            bones[name] = ('hips' if i == 0 else f'skirt{c + 1}_{i}', Vector(nodes[c, i]), Vector(nodes[c, i + 1]))
            names.append(name)
    between = np.interp(grid_turn % (2 * np.pi), [*SKIRT_CHAIN_ANGLES, 2 * np.pi], np.arange(count + 1))
    between = np.floor(between) + rig.smoothstep(0.0, 1.0, between % 1)
    along = (grid_down - SKIRT_ROOT) / (1 - SKIRT_ROOT) * SKIRT_LINKS - 0.5
    table = np.zeros((len(grid_turn), len(names) + 1))
    for c in range(count):
        apart_c = np.abs((between - c + count / 2) % count - count / 2)
        for i in range(SKIRT_LINKS):
            table[:, c * SKIRT_LINKS + i] = np.clip(1 - apart_c, 0, 1) * np.clip(1 - np.abs(np.clip(along, 0, SKIRT_LINKS - 1) - i), 0, 1)
    sewn = rig.smoothstep(SKIRT_ROOT + 0.06, SKIRT_ROOT - 0.02, grid_down)
    table *= (1 - sewn)[:, None]
    table[:, -1] = sewn
    rig.assign(obj, [*names, 'hips'], table)
    tailor.mark_loose(obj, 0.6 * rig.smoothstep(SKIRT_ROOT, 1.0, grid_down))

    hem = parts.resample(rows[-1], 108, 2)
    piping = tailor.tape('skirtEdge', 'ribbon', hem, np.array([0, 0, 1.0]), 0.0072, 0.0020)
    borrow_weights(piping, [obj], 2)
    return parts.join('skirt', [obj, piping]), bones


# --- A thin frilled flounce standing proud of the glove cuff. ---

def frill_cuff(loop: np.ndarray, axis: np.ndarray, waves: int, amplitude: float) -> bpy.types.Object:
    centre = loop.mean(0)

    def shape(row: np.ndarray, i: int) -> np.ndarray:
        if i < 2:
            return row
        out = row - centre
        out -= axis * (out @ axis)[:, None]
        out /= np.linalg.norm(out, axis=1, keepdims=True)
        angle = np.arange(len(row)) / len(row) * 2 * np.pi
        grow = min((i - 1) / 3, 1.0)
        wobble = amplitude * grow * np.sin(waves * angle)
        lift = 0.12 * amplitude * grow * np.cos(waves * angle)
        return row + out * wobble[:, None] + axis * lift[:, None]

    profile = [(-0.0015, -0.003), (0.0010, 0.0015), (0.0052, 0.006), (0.0095, 0.011), (0.0118, 0.0155)]
    return parts.band('frillCuffL', 'frill', loop, axis, profile, shape)


def build() -> outfits.Clothes:
    outfits.without_jacket_and_shorts()
    suit = tailor.fitted('bodysuit', 'suit', (*tailor.TORSO, *tailor.ARMS, *tailor.LEGS), [tailor.above(tailor.BOOT_TOP)], 0.006,
                         opening=lambda co: tailor.sleeve_end(co, 0.975), hips=0.009, legs=0.009, slack=0.022, bending=7.0, frames=24)
    collar = trims.stand_collar(tailor.neckline(suit), 'collar', [(a * 0.55, b * 0.50) for a, b in trims.COLLAR])

    skirt, skirt_bones = bell_skirt(suit)
    bell = bell_dome()
    underfrill = bell_underfrill()
    fringe, fringe_bones = bell_fringe()
    streamers, streamer_bones = hip_streamers()

    glove = outfits.handwear(guards=False)[0]
    wrist = np.array(rig.joints()['handL'][1])
    cuff_loop = min(tailor.loops(glove), key=lambda p: np.linalg.norm(p.mean(0) - wrist))
    axis = np.array(rig.joints()['foreTwistL'][2]) - np.array(rig.joints()['foreTwistL'][1])
    axis /= np.linalg.norm(axis)
    cuff = frill_cuff(cuff_loop, axis, waves=13, amplitude=0.0062)
    borrow_weights(cuff, [glove], 2)

    bones = {**skirt_bones, **fringe_bones, **streamer_bones}
    return outfits.Clothes(
        [suit, *outfits.sewn_to(suit, [collar]), skirt, bell, underfrill, *fringe, *streamers],
        [glove, cuff],
        bones,
        sealed=outfits.SUITED,
    )
