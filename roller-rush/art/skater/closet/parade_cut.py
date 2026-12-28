import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import outfits
import parts
import rig
import trims
from sew import borrow_weights, stiffen

COAT_HEM = tailor.WAIST - 0.006
TAIL_LINKS = 3
TAIL_ROWS = 14
TAIL_COLUMNS = 9
TAIL_GAP = 0.012
HELMET = gear.HELMET
# A small shako: a clean cylinder, high enough at the front to clear her eyebrows, with a flat gold-banded
# rim. A sliver of the sport helmet's own rim can still show at the very back; it is painted the same way.
HAT_RADIUS, HAT_TOP_RADIUS, HAT_HEIGHT = 0.150, 0.145, 0.150
# The sport helmet's own rim is higher at the brow than at the nape; a shako that ignores this either
# covers the eyes or leaves the helmet showing at the back, so its base follows the rim, smoothed so the
# edge reads as one clean curve instead of the helmet's own sharper kinks.
_RIM_SAMPLES = np.linspace(0, 2 * np.pi, 96, endpoint=False)
_RIM_SMOOTH = np.convolve(np.tile(gear.rim_height(_RIM_SAMPLES), 3), np.ones(11) / 11, mode='same')[96:192]


def rim_base(azimuth: np.ndarray) -> np.ndarray:
    return np.interp(np.asarray(azimuth) % (2 * np.pi), _RIM_SAMPLES, _RIM_SMOOTH, period=2 * np.pi)

PLUME_LINKS = 4
PLUME_HEIGHT = 0.22
PLUME_RADIUS = 0.045


def oriented(obj: bpy.types.Object, point: np.ndarray, normal: np.ndarray, tangent: np.ndarray) -> bpy.types.Object:
    """Moves a part built around +Z onto a surface, with +X turned to face `tangent`."""
    normal = normal / np.linalg.norm(normal)
    tangent = tangent - normal * (tangent @ normal)
    tangent /= np.linalg.norm(tangent)
    bitangent = np.cross(normal, tangent)
    basis = np.stack([tangent, bitangent, normal], axis=1)
    rig.place(obj.data, rig.positions(obj.data) @ basis.T + point)
    return obj


def cast(tree: BVHTree, start: tuple[float, float, float], direction: tuple[float, float, float], lift: float = 0.0018) -> tuple[np.ndarray, np.ndarray]:
    """The point on a surface that a ray meets first, raised a little, and which way the surface faces there."""
    hit, normal, _, _ = tree.ray_cast(Vector(start), Vector(direction))
    if hit is None:
        raise ValueError(f'Nothing to sew on at {start}')
    return np.array(hit) + np.array(normal) * lift, np.array(normal)


def tail_rail(sign: float, coat: bpy.types.Object, trousers: bpy.types.Object) -> tuple[bpy.types.Object, dict[str, tuple[str, Vector, Vector]]]:
    """One swallow tail hanging from the coat's back waist, with a chain of bones along each long edge so it can fold.

    Its rest shape is authored directly instead of simulated: a cloth sim over such a long, thin panel settles
    into unpredictable wrinkles, and the bone chains give it its motion once it is in the game anyway. It curves
    over the seat, then creases into a fold partway down before it hangs free.
    """
    tree = parts.surface_tree(coat, trousers)
    knee = np.array(rig.joints()['shinL'][1])
    top_z, hem_z = COAT_HEM - 0.004, knee[2] + 0.026
    half_top = 0.048
    fold = 0.42
    down = np.linspace(0, 1, TAIL_ROWS)
    across = np.linspace(-1, 1, TAIL_COLUMNS)
    # Sampled every couple of rows near the top, so the tail's inner face follows the curve of the seat
    # instead of a single flat depth.
    hip_z = top_z + (hem_z - top_z) * fold * 0.6
    hip_hits = [cast(tree, (sign * x, 0.4, hip_z), (0, -1, 0))[0] for x in (0.01, 0.045, 0.085)]
    hip_y = np.interp(np.abs(across) * half_top + sign * 0, [0.01, 0.045, 0.085], [h[1] for h in hip_hits])
    y_top, _ = cast(tree, (sign * 0.03, 0.4, top_z), (0, -1, 0))
    points = np.empty((TAIL_ROWS, TAIL_COLUMNS, 3))
    for i, v in enumerate(down):
        half = half_top * (1 - 0.5 * v)
        centre_x = sign * (TAIL_GAP / 2 + half)
        x = centre_x + across * half
        z = top_z + (hem_z - top_z) * v
        near = np.clip(v / fold, 0, 1)
        far = np.clip((v - fold) / (1 - fold), 0, 1)
        hugging = y_top[1] * (1 - near) + hip_y * near
        # Room for her hip, which swings out when she shifts her weight.
        y = hugging + 0.010 + 0.018 * near + (0.018 + 0.075 * far ** 1.25) * far
        # The crease where it stops hugging the seat and starts to hang free.
        y -= 0.004 * np.exp(-((v - fold) / 0.05) ** 2)
        points[i] = np.stack([x, y, np.full(TAIL_COLUMNS, z)], axis=1)
    side = 'L' if sign > 0 else 'R'
    obj = parts.grid(f'tail{side}', 'coat', points)
    hung = points

    inner_col, outer_col = (0, TAIL_COLUMNS - 1) if sign > 0 else (TAIL_COLUMNS - 1, 0)
    rails = {'In': (inner_col, -1.0 if sign > 0 else 1.0), 'Out': (outer_col, 1.0 if sign > 0 else -1.0)}
    names, bones = [], {}
    for label, (col, _) in rails.items():
        nodes = [hung[int(round(t * (TAIL_ROWS - 1))), col] for t in np.linspace(0, 1, TAIL_LINKS + 1)]
        for i in range(TAIL_LINKS):
            name = f'flapHips_tail{label}{side}_{i + 1}'
            bones[name] = ('hips' if i == 0 else f'flapHips_tail{label}{side}_{i}', Vector(nodes[i]), Vector(nodes[i + 1]))
            names.append(name)

    grid_u, grid_v = np.tile(across, TAIL_ROWS), np.repeat(down, TAIL_COLUMNS)
    rail_u = np.array([u for _, u in rails.values()])
    share = np.exp(-((grid_u[:, None] - rail_u[None, :]) / 1.05) ** 2)
    share /= share.sum(1, keepdims=True)
    along = grid_v * TAIL_LINKS - 0.5
    table = np.zeros((len(grid_u), len(names) + 1))
    for c in range(2):
        for i in range(TAIL_LINKS):
            table[:, c * TAIL_LINKS + i] = share[:, c] * np.clip(1 - np.abs(np.clip(along, 0, TAIL_LINKS - 1) - i), 0, 1)
    sewn = rig.smoothstep(0.07, -0.02, grid_v)
    table *= (1 - sewn)[:, None]
    table[:, -1] = sewn
    rig.assign(obj, [*names, 'hips'], table)
    tailor.mark_loose(obj, 1.2 * rig.smoothstep(0.0, 0.85, grid_v))

    lining = bpy.data.objects.new(f'tail{side}Lining', obj.data.copy())
    bpy.context.scene.collection.objects.link(lining)
    for group in obj.vertex_groups:
        lining.vertex_groups.new(name=group.name)
    parts.shell_mesh(lining, -0.0024)
    lining.data.flip_normals()
    parts.label(lining, 'lining')
    return parts.join(f'tail{side}', [obj, lining]), bones


# Collar to hem, a little left and right of the middle, in a slight V.
BUTTON_ROWS = 7
# The inner and the outer end of an epaulette, sideways from the middle of her.
BOARD_ENDS = (0.078, 0.158)
# The two belts are painted on the coat (see parade_paint.py). One runs through these points, in x and z, the other is its mirror image.
BELT_SHOULDER, BELT_HIP = np.array([0.092, 1.285]), np.array([-0.100, 1.000])
BELT_CROSSING = 1.149


def belt_distance(x: float, z: float) -> float:
    way = (BELT_HIP - BELT_SHOULDER) / np.linalg.norm(BELT_HIP - BELT_SHOULDER)
    return float((x - BELT_SHOULDER[0]) * way[1] - (z - BELT_SHOULDER[1]) * way[0])


BUTTON_TOP, BUTTON_HEM = 1.265, COAT_HEM + 0.022


def front_buttons(coat: bpy.types.Object) -> list[bpy.types.Object]:
    """Two columns of domed gold buttons beside the belts."""
    tree = parts.surface_tree(coat)
    out = []
    for sign in (1.0, -1.0):
        for share in np.linspace(0, 1, BUTTON_ROWS):
            x, z = sign * (0.072 - 0.022 * share), BUTTON_TOP + (BUTTON_HEM - BUTTON_TOP) * share
            if min(abs(belt_distance(side * x, z)) for side in (1, -1)) > 0.032:
                out.append(tailor.aim(tailor.boss('frontButton', 0.0105, 0.0105, 0.0060, steps=22), *cast(tree, (x, -0.4, z), (0, 1, 0))))
    for button in out:
        parts.label(button, 'brass')
    return out


def belt_plate(coat: bpy.types.Object) -> bpy.types.Object:
    """Round gold plate with a star, where the belts cross on the breastbone."""
    tree = parts.surface_tree(coat)
    point, out = cast(tree, (0, -0.4, BELT_CROSSING), (0, 1, 0))
    plate = tailor.boss('beltPlate', 0.035, 0.035, 0.007, power=1.0, steps=36)
    parts.label(plate, 'brass')
    tailor.aim(plate, point, out)
    borrow_weights(plate, [coat], 2)
    return plate


def epaulette(coat: bpy.types.Object) -> bpy.types.Object:
    """A 9.5 x 8 cm gold board on top of the shoulder, with 24 gold cords hanging from its outer edge."""
    sleeve = parts.surface_tree(coat)
    depth = rig.joints()['armL'][1].y
    near, far = (np.array(sleeve.ray_cast(Vector((x, depth, 1.6)), Vector((0, 0, -1)))[0]) for x in BOARD_ENDS)
    along = far - near
    outward = np.cross(along, [0, 1.0, 0])
    outward /= np.linalg.norm(outward)
    centre = (near + far) / 2
    board = tailor.boss('epauletteBoardL', 0.0475, 0.040, 0.009, power=0.3, steps=30)
    parts.label(board, 'epaulette')
    oriented(board, centre, outward, along)
    # The shoulder is round and the board is flat, so it rests on the highest point.
    corners = rig.positions(board.data)
    hits = [sleeve.ray_cast(Vector(corner + outward * 0.08), Vector(-outward)) for corner in corners]
    rise = max(0.08 - distance for spot, _, _, distance in hits if spot is not None) + 0.0015
    centre = centre + outward * rise
    rig.place(board.data, corners + outward * rise)

    fringe = []
    sideways = along / np.linalg.norm(along)
    across = np.cross(outward, along)
    across /= np.linalg.norm(across)
    tip = centre + outward * 0.0030 + sideways * 0.045
    for i, share in enumerate(np.linspace(-1, 1, 24)):
        root = tip + across * share * 0.037 - sideways * 0.010 * share ** 2
        length = 0.050 + 0.003 * np.sin(i * 1.7)
        # Out over the edge of the board, then straight down outside of the sleeve.
        path = np.array([root + sideways * 0.016 * np.sin(u * np.pi / 2) + np.array([0, 0, -length]) * u ** 1.4 for u in np.linspace(0, 1, 9)])
        path[1:] = parts.clear(path[1:], sleeve, 0.0035)
        fringe.append(parts.tube(f'fringe{i}', 'epaulette', path, lambda u: 0.0021 - 0.0004 * u, lambda u: 0.0021 - 0.0004 * u, across, 5, power=0.75))
    outfits.sewn_to(coat, [board], 0)
    stiffen(board)
    # The cords start on the board and hang down along the sleeve.
    cords = parts.join('cords', fringe)
    outfits.sewn_to(board, [cords], 0)
    held = rig.weights(cords)
    outfits.sewn_to(coat, [cords], 0)
    drop = rig.smoothstep(0.0, 0.045, tip[2] - rig.positions(cords.data)[:, 2])[:, None]
    rig.assign(cords, [g.name for g in cords.vertex_groups], held * (1 - drop) + rig.weights(cords) * drop)
    return parts.join('epauletteL', [board, cords])


def boot_buttons(boots: list[bpy.types.Object]) -> list[bpy.types.Object]:
    boot = next(o for o in boots if o.name == 'boot')
    tree = parts.surface_tree(boot)
    ankle = np.array(rig.joints()['footL'][1])
    buttons = []
    for z in np.linspace(ankle[2] + 0.018, tailor.BOOT_TOP - 0.010, 5):
        point, out = cast(tree, (ankle[0] - 0.01, ankle[1], z), (1.0, 0, 0))
        button = tailor.aim(tailor.boss('bootButton', 0.0052, 0.0052, 0.0026, steps=18), point, out)
        parts.label(button, 'brass')
        buttons.append(parts.rigid(button, 'footL'))
    return buttons


def shako_point(azimuth: np.ndarray, t: np.ndarray) -> np.ndarray:
    """A small cylinder that clears her eyebrows at the front and still covers the helmet's rim at the back."""
    azimuth, t = np.broadcast_arrays(np.asarray(azimuth, dtype=float), np.asarray(t, dtype=float))
    radius = HAT_RADIUS + (HAT_TOP_RADIUS - HAT_RADIUS) * t
    x = np.cos(azimuth) * radius
    y = np.sin(azimuth) * radius
    z = rim_base(azimuth) + 0.007 + HAT_HEIGHT * t
    return HELMET + np.stack([x, y, z], axis=-1)


def visor() -> bpy.types.Object:
    """Glossy black peak, 5 cm deep, tilted sharply down, ending above her eyebrows."""
    turn = np.linspace(-1, 1, 17)
    azimuth = np.radians(-90) + turn * 0.46
    base = shako_point(azimuth, np.full(17, -0.01))
    reach = 0.050 * np.cos(turn * np.pi / 2 * 0.9) ** 0.6
    tilt = np.radians(25)
    direction = np.array([0, -np.cos(tilt), -np.sin(tilt)])
    rows = [base + np.outer(reach * v, direction) for v in np.linspace(0, 1, 6)]
    rows.append(rows[-1] - np.array([0, 0, 0.0016]))
    peak = parts.grid('visor', 'mask', np.array(rows))
    return parts.rigid(peak, 'head')


def shako() -> list[bpy.types.Object]:
    """Tall, narrow cylinder shell, a gold chain and badge up front, and a visor below the rim."""
    columns = np.linspace(0, 2 * np.pi, 48, endpoint=False)
    levels = np.linspace(0.0, 1.0, 9)
    rows = np.array([shako_point(columns, t) for t in levels])
    shell = parts.grid('shakoShell', 'shell', rows, wrap=True, close_ends=True)

    front = np.radians(-90) + np.linspace(-0.85, 0.85, 20)
    path = shako_point(front, np.full(20, 0.12)) + 0.003 * np.stack([np.cos(front), np.sin(front), np.zeros(20)], axis=1)
    links = []
    for i in range(len(path) - 1):
        centre = (path[i] + path[i + 1]) / 2
        along = path[i + 1] - path[i]
        along /= np.linalg.norm(along)
        outward = (centre - HELMET) * [1, 1, 0]
        outward /= np.linalg.norm(outward)
        links.append(tailor.chain_link(centre, along, outward if i % 2 else np.cross(along, outward), 0.0050, 0.0050, 0.0011))
    chain = parts.join('browChain', links)
    parts.label(chain, 'brass')
    return [parts.rigid(shell, 'head'), parts.rigid(chain, 'head'), visor()]


def plume_feather(base: np.ndarray, lean: np.ndarray, length: float, half: float) -> bpy.types.Object:
    """One soft, rounded feather of the shaving-brush bundle: narrow foot, full drop-shaped body."""
    up = np.array([0, 0, 1.0])
    axis = (up + lean) / np.linalg.norm(up + lean)
    side = np.cross(axis, np.array([1.0, 0, 0]))
    side /= np.linalg.norm(side)
    path = [base + axis * length * v + lean * length * v * 0.5 for v in np.linspace(0, 1, 9)]

    def width(t: float) -> float:
        return half * (0.18 + 0.95 * np.sin(np.pi * t ** 0.8) ** 0.8)

    return parts.tube('plumeFeather', 'plume', np.array(path), width, lambda t: half * 0.45, side, 8, power=0.5)


def plume() -> tuple[bpy.types.Object, dict[str, tuple[str, Vector, Vector]]]:
    """A full, soft shaving-brush plume in a small gold cup, swung by a single chain of bones."""
    base = HELMET + np.array([0, 0, rim_base(-np.pi / 2) + 0.007 + HAT_HEIGHT])
    cup = tailor.boss('plumeCup', PLUME_RADIUS * 0.72, PLUME_RADIUS * 0.72, 0.014, power=0.9, steps=28)
    parts.label(cup, 'brass')
    tailor.aim(cup, base, np.array([0, 0, 1.0]))
    base = base + np.array([0, 0, 0.010])

    rng = np.random.default_rng(41)
    count = 24
    blades = [cup]
    for i in range(count):
        a = 2 * np.pi * i / count + rng.uniform(-0.08, 0.08)
        spread = PLUME_RADIUS * rng.uniform(0.3, 0.75)
        lean = np.array([np.cos(a) * spread, np.sin(a) * spread, 0]) / PLUME_HEIGHT
        length = PLUME_HEIGHT * rng.uniform(0.88, 1.0)
        half = PLUME_RADIUS * rng.uniform(0.38, 0.5)
        root = base + np.array([np.cos(a), np.sin(a), 0]) * PLUME_RADIUS * 0.18
        blades.append(plume_feather(root, lean, length, half))
    obj = parts.join('plume', blades)

    co = rig.positions(obj.data)
    t = np.clip((co[:, 2] - base[2]) / PLUME_HEIGHT, 0, 1)
    along = t * PLUME_LINKS - 0.5
    names = [f'tailHead_plume_{i + 1}' for i in range(PLUME_LINKS)]
    table = np.zeros((len(co), PLUME_LINKS + 1))
    for i in range(PLUME_LINKS):
        table[:, i] = np.clip(1 - np.abs(np.clip(along, 0, PLUME_LINKS - 1) - i), 0, 1)
    sewn = rig.smoothstep(0.15, -0.02, t)
    table *= (1 - sewn)[:, None]
    table[:, -1] = sewn
    rig.assign(obj, [*names, 'head'], table)

    nodes = [base + np.array([0, 0, PLUME_HEIGHT * v]) for v in np.linspace(0, 1, PLUME_LINKS + 1)]
    bones = {names[i]: ('head' if i == 0 else names[i - 1], Vector(nodes[i]), Vector(nodes[i + 1])) for i in range(PLUME_LINKS)}
    return obj, bones


def build() -> outfits.Clothes:
    outfits.without_jacket_and_shorts()
    coat = tailor.fitted('coat', 'coat', (*tailor.TORSO, *tailor.ARMS), [tailor.above(COAT_HEM)], 0.0068,
                         opening=lambda co: tailor.sleeve_end(co, 0.985), hips=0.012, legs=0.010, slack=0.004, bending=12.0, frames=22)
    collar = trims.stand_collar(tailor.neckline(coat), 'collar', [(a * 1.08, b * 1.22) for a, b in trims.COLLAR])
    outfits.sewn_to(coat, [collar], 3)

    trousers = tailor.fitted('trousers', 'trousers', (rig.BELLY, *tailor.LEGS), [tailor.below(1.010), tailor.above(tailor.BOOT_TOP)], 0.0095,
                             hips=0.020, legs=0.009, slack=0.025, bending=5.0, frames=22)

    tail_l, bones_l = tail_rail(1.0, coat, trousers)
    tail_r, bones_r = tail_rail(-1.0, coat, trousers)
    buttons = front_buttons(coat)
    outfits.sewn_to(coat, buttons, 0)

    gauntlet = tailor.gauntlet(coat)
    outfits.sewn_to(coat, [gauntlet], 3)

    boots = gear.skate()
    boots += boot_buttons(boots)

    plume_obj, plume_bones = plume()
    bones = {**bones_l, **bones_r, **plume_bones}

    return outfits.Clothes(
        whole=[coat, collar, trousers, tail_l, tail_r, *buttons, belt_plate(coat), *shako(), plume_obj],
        left=[gauntlet, epaulette(coat), *outfits.handwear(guards=False)],
        bones=bones,
        boots=boots,
        sealed=outfits.SUITED,
    )
