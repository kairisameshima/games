import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.jewellery import bangles
from outfits.shared.mirage import aviator_goggles, sand_scarf, sun_medallion, sun_necklace
from outfits.shared.rave_hair import braids
from outfits.shared.suits import bra_opening
from outfits.shared.frills import on_cone
from outfits.shared.uniform import bind_edges, covered_briefs
from sew import settle_waist

TOP_HEM = 1.145
LACE_GAP = 0.011
SKIRT_HEM, SKIRT_FLARE, SKIRT_ROOM = 0.684, 0.36, 0.003
# Folds of the cloth, scallops in each row, and half the width of one in radians. Neighbours overlap.
FOLDS, SWAGS, SWAG_HALF = 24, 11, np.radians(18.0)
# The cloth ends where the lower row of lace hides its hem.
CLOTH_END = 0.86
# Where a row of lace is sewn on and how far its points reach, as a share of the skirt. The cloth shows above them and between them.
UPPER, LOWER = (0.50, 0.83), (0.62, 0.985)
# Where the gauze is sewn in, as a share of the skirt, and its length in metres.
GAUZE_SEAM, GAUZE_LENGTH = 0.58, 0.340


def laced_back(co: np.ndarray) -> np.ndarray:
    """A scoop neck in front; a narrow laced gap up the spine behind."""
    back_gap = np.where(co[:, 1] > 0.02, np.abs(co[:, 0]) - LACE_GAP, 1.0)
    return np.minimum(bra_opening(co), back_gap)


def bando_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """A woven sunburst crop top, laced up the spine."""
    top = tailor.fitted('bando', 'suit', tailor.TORSO, [tailor.above(TOP_HEM)], 0.0046, opening=laced_back, hips=0.007, slack=0.004, bending=12.0, frames=14)
    return top, bind_edges(top, 0.010)


def lace_cords(top: bpy.types.Object) -> bpy.types.Object:
    """Crossed cords zigzag up the laced gap at her spine."""
    rows = np.linspace(TOP_HEM + 0.006, 1.297, 8)
    tree = parts.surface_tree(top, bpy.data.objects['body'])
    cords = []
    for i in range(len(rows) - 1):
        for sign in (1.0, -1.0):
            x = np.linspace(sign * 0.032, -sign * 0.032, 8)
            z = np.linspace(rows[i], rows[i + 1], 8)
            y = [tree.ray_cast((u, 0.5, v), (0, -1, 0))[0].y + 0.0065 for u, v in zip(x, z)]
            path = np.stack([x, y, z], 1)
            cords.append(parts.tube(f'lace{i}{int(sign)}', 'metal', path, 0.0018, 0.0012, np.array([0, -1.0, 0]), 6))
    cord = parts.join('laceCords', cords)
    return sewn_to(top, [cord], 2)[0]


def sheer(cloth: bpy.types.Object) -> bpy.types.Object:
    cloth.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', np.ones(len(cloth.data.vertices), dtype=np.float32))
    return cloth


def outward(turn: np.ndarray) -> np.ndarray:
    return np.stack([np.cos(turn), np.sin(turn), np.zeros_like(turn)], -1)


def chart(obj: bpy.types.Object, values: np.ndarray) -> None:
    """Tells the painter where it is on a piece: three numbers for every point, in the order of its rows."""
    corner = np.empty(len(obj.data.loops), dtype=np.int32)
    obj.data.loops.foreach_get('vertex_index', corner)
    obj.data.attributes['coat'].data.foreach_set('vector', values.reshape(-1, 3)[corner].astype(np.float32).ravel())


def gathers(turn: np.ndarray) -> np.ndarray:
    """-1 to 1 over uneven folds, the way cloth bunches under a belt."""
    bent = turn + 0.055 * np.sin(3 * turn + 1.0) + 0.030 * np.sin(5 * turn + 0.4)
    return np.cos(FOLDS * bent) * (0.78 + 0.22 * np.sin(7 * turn + 2.0))


def gathered_cloth(cone: tailor.Cone) -> tuple[bpy.types.Object, tailor.Bones]:
    """The skirt itself. Its folds start flat under the belt and open on the way down."""
    turn, share = np.linspace(0, 2 * np.pi, FOLDS * 8, endpoint=False), np.array([0, 0.05, 0.11, 0.18, 0.27, 0.37, 0.48, 0.60, 0.72, CLOTH_END])
    down = np.broadcast_to(share[:, None], (len(share), len(turn)))
    rows = on_cone(cone, turn, down)
    fold = gathers(turn)
    # The lace presses them flat.
    depth = (0.0026 + 0.0108 * share ** 0.7) * (1 - 0.6 * rig.smoothstep(0.38, 0.58, share))
    rows += (fold[None, :] * depth[:, None])[..., None] * outward(turn)
    cloth = parts.grid('gatheredCloth', 'skirt', rows, wrap=True, flip=True)
    chart(cloth, np.stack([np.broadcast_to(turn, down.shape), np.broadcast_to(fold, down.shape), down], -1))
    return cloth, tailor.swing(cloth, cone, np.tile(turn, len(share)), down.ravel())


def swag_rows(across: np.ndarray, fall: np.ndarray, start: float, tip: float) -> np.ndarray:
    """How far down the skirt every point of a swag is. It hangs from a point at either side and is round below, with a small point in the middle."""
    bow = np.maximum(1 - np.abs(across) ** 2.0, 0)
    top = start + (tip - start) * 0.44 * bow ** 0.8
    bottom = start + (tip - start) * (0.36 + 0.54 * np.maximum(1 - np.abs(across) ** 2.0, 0) ** 0.8 + 0.10 * np.exp(-(across / 0.20) ** 2))
    return top + (bottom - top) * fall[:, None]


def swag(cone: tailor.Cone, middle: float, start: float, tip: float, lift: float, crown: bool) -> list[bpy.types.Object]:
    """A cupped scallop of lace with a rolled gold edge, along its top as well for a `crown` that nothing covers. It starts on the folds and its rim turns away from them."""
    def place(across: np.ndarray, fall: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
        turn, down = middle + across * SWAG_HALF, swag_rows(across, fall, start, tip)
        rise = fall[:, None]
        out = lift * (0.72 + 0.28 * rise) + 0.0050 * (1 - across[None, :] ** 2) * rise + 0.0060 * rise ** 3 + 0.0012 * np.cos(3 * np.pi * across)[None, :]
        return on_cone(cone, turn, down) + out[..., None] * outward(turn), turn, down

    def corded(fall: float, picot: float) -> bpy.types.Object:
        fine = np.linspace(-1, 1, 31)
        path, turn, down = place(fine, np.array([fall]))
        thick = 0.0014 + picot * np.abs(np.cos(np.linspace(0, 15 * np.pi, len(fine))))
        cord = parts.tube('swagCord', 'rope', path[0], lambda t: np.interp(t, np.linspace(0, 1, len(fine)), thick), 0.0014, outward(turn), 5, caps=False)
        tailor.swing(cord, cone, np.repeat(turn, 5), np.repeat(down[0], 5))
        return cord

    across, fall = np.linspace(-1, 1, 15), np.array([0, 0.2, 0.4, 0.58, 0.74, 0.87, 1.0])
    rows, turn, down = place(across, fall)
    lace = parts.grid('swag', 'frill', rows, flip=True)
    tailor.swing(lace, cone, np.tile(turn, len(fall)), down.ravel())
    rim = (down[-1:] - down) * (cone.z[0] - cone.z[-1])
    chart(lace, np.stack([np.broadcast_to(across * SWAG_HALF * 0.24, rim.shape), rim, down * (cone.z[0] - cone.z[-1])], -1))
    return [lace, corded(0.985, 0.0011), *([corded(0.02, 0.0004)] if crown else [])]


def hung(cone: tailor.Cone, obj: bpy.types.Object, turn: float, down: float) -> bpy.types.Object:
    """Fixes a small hard piece to one spot of the skirt, so that it swings without bending."""
    count = len(obj.data.vertices)
    tailor.swing(obj, cone, np.full(count, turn), np.full(count, down))
    return obj


def spot(cone: tailor.Cone, turn: float, down: float, out: float) -> np.ndarray:
    return on_cone(cone, np.array([turn]), np.array([[down]]))[0, 0] + out * outward(np.array(turn))


def drop(cone: tailor.Cone, turn: float, down: float, out: float) -> list[bpy.types.Object]:
    """A turquoise bead on a gold cap, hanging from the point of a swag."""
    top = spot(cone, turn, down, out) - tailor.UP * 0.0005
    a = np.linspace(0, 2 * np.pi, 8, endpoint=False)
    ring = np.stack([np.cos(a), np.sin(a), np.zeros(8)], 1)
    bead = [top + ring * r - tailor.UP * z for r, z in ((0.0010, 0.0035), (0.0026, 0.0060), (0.0040, 0.0100), (0.0037, 0.0135), (0.0020, 0.0162), (0.0003, 0.0170))]
    cap = [top + ring * r - tailor.UP * z for r, z in ((0.0006, -0.0004), (0.0019, 0.0010), (0.0023, 0.0036), (0.0016, 0.0046))]
    pieces = [parts.grid('bead', 'fin', np.array(bead), wrap=True, flip=True, close_ends=True), parts.grid('beadCap', 'rope', np.array(cap), wrap=True, flip=True, close_ends=True)]
    for obj in pieces:
        parts.face_outward(obj)
        hung(cone, obj, turn, down)
    return pieces


def lace_skirt(briefs: bpy.types.Object) -> tuple[list[bpy.types.Object], dict, tailor.Cone]:
    """Gathered cloth under two rows of lace scallops, the upper one over the gaps of the lower one."""
    close = tailor.cone_around([briefs], SKIRT_HEM, SKIRT_FLARE)
    cone = tailor.Cone(close.z, close.ways, close.girth + SKIRT_ROOM)
    cloth, bones = gathered_cloth(cone)
    pieces = [cloth]
    for i in range(SWAGS):
        middle = 2 * np.pi * (i + 0.5) / SWAGS
        # Every second one lies over its neighbours.
        tuck = 0.0024 * (i % 2)
        pieces += swag(cone, middle, *LOWER, 0.0100 + tuck, False)
        pieces += swag(cone, middle - np.pi / SWAGS, *UPPER, 0.0140 + tuck, True)
        pieces += drop(cone, middle, 0.985, 0.0100 + tuck + 0.0120)
    return pieces, bones, cone


def coin_belt(cone: tailor.Cone) -> list[bpy.types.Object]:
    """Two rows of stamped coins that lie on the cloth below the belt."""
    coins = []
    for count, size, down, out, shift in ((30, 0.0085, 0.060, 0.0065, 0.0), (20, 0.0165, 0.135, 0.0110, 0.5)):
        for i in range(count):
            turn = 2 * np.pi * (i + shift) / count
            coin = tailor.aim(tailor.boss('coin', size, size, size * 0.24, steps=12), spot(cone, turn, down, out), outward(np.array(turn)) + tailor.UP * 0.18)
            # Gold of the cloth, not of the hard parts: only cloth is kept clear of a lifted leg, and coins on it would sink in.
            parts.label(coin, 'rope')
            coins.append(hung(cone, coin, turn, down))
    return coins


def stones(belt: bpy.types.Object) -> list[bpy.types.Object]:
    """Turquoise in gold settings around the belt, with the medallion in front. Six large stones carry the look, and a small one sits between two of them."""
    tree, pieces = parts.surface_tree(belt), []
    for i in range(1, 14):
        turn, size = -np.pi / 2 + 2 * np.pi * i / 14, 0.0180 if i % 2 == 0 else 0.0065
        out = outward(np.array(turn))
        # The belt hollows at her back, so a setting sits on the furthest of three spots below it.
        hits = [np.array(tree.ray_cast((*(tailor.SKIRT_AXIS + 0.4 * out[:2] + shift * size * np.array([-out[1], out[0]])), tailor.WAIST), tuple(-out))[0]) for shift in (-1, 0, 1)]
        point = hits[1] + out * (max((hit - hits[1]) @ out for hit in hits) + 0.0006)
        setting, stone = tailor.boss('setting', size * 1.22, size * 1.22, 0.0030, steps=18), tailor.boss('stone', size, size, 0.0046 + 0.12 * size, steps=18)
        parts.label(stone, 'mask')
        pieces += [tailor.aim(setting, point, out), tailor.aim(stone, point + out * 0.0008, out)]
    return pieces


def gauze_falls(cone: tailor.Cone) -> list[bpy.types.Object]:
    """Sheer gauze sewn inside the cloth at both hips. It comes out below the lace and falls to the knee in one long point."""
    falls, reach, heights = [], cone.z[0] - cone.z[-1], np.linspace(0, 1, len(cone.z))
    for middle, sign in ((np.radians(8), 1), (np.radians(172), -1)):
        across, fall = np.linspace(-1, 1, 37), np.linspace(0, 1, 18)
        # Cut like a kerchief: one corner hangs down a little behind the middle.
        side = (across * sign - 0.2) / np.where(across * sign > 0.2, 0.8, 1.2)
        length = GAUZE_LENGTH * (1 - 0.56 * np.abs(side) ** 0.85)
        below = GAUZE_SEAM * reach + fall[:, None] * length[None, :]
        turn, down = middle + across * np.radians(23), below / reach
        ring = cone.at(turn)
        girth = np.hypot(ring[..., 0] - tailor.SKIRT_AXIS[0], ring[..., 1] - tailor.SKIRT_AXIS[1])
        # Below the cloth nothing holds it out any more.
        held = np.minimum(down, CLOTH_END)
        radius = np.stack([np.interp(held[:, j], heights, girth[:, j]) for j in range(len(across))], 1) - 0.016 + 0.07 * np.maximum(down - CLOTH_END, 0) * reach
        radius += np.cos(4 * np.pi * across[None, :] + 0.7 * fall[:, None]) * (0.002 + 0.013 * fall[:, None] ** 0.8)
        rows = np.stack([tailor.SKIRT_AXIS[0] + radius * np.cos(turn), tailor.SKIRT_AXIS[1] + radius * np.sin(turn), cone.z[0] - below], -1)
        gauze = parts.grid('gauze', 'ribbon', rows, flip=True)
        tailor.swing(gauze, cone, np.tile(turn, len(fall)), np.minimum(down, 1).ravel())
        # A fine cord along the cut edge gives something so sheer a clear shape.
        hem = parts.tube('gauzeHem', 'rope', rows[-1], 0.0017, 0.0013, outward(turn), 5, caps=False)
        tailor.swing(hem, cone, np.repeat(turn, len(hem.data.vertices) // len(turn)), np.full(len(hem.data.vertices), 1.0))
        falls += [sheer(gauze), hem]
    return falls


def arm_cuff() -> bpy.types.Object:
    """A gold band around the left upper arm."""
    body = bpy.data.objects['body']
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    axis = (elbow - shoulder) / np.linalg.norm(elbow - shoulder)
    ring = tailor.wrap('armCuff', 'clasp', body, shoulder + (elbow - shoulder) * 0.58, axis,
                       [(0.0002, -0.008), (0.0034, -0.007), (0.0044, 0), (0.0034, 0.007), (0.0002, 0.008)], 44, 0.045, 0.08)
    return sewn_to(body, [ring], 1)[0]


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    top, top_edges = bando_top()
    cords = lace_cords(top)
    briefs = covered_briefs('trousers')
    skirt, skirt_bones, cone = lace_skirt(briefs[0])
    coins, gauze = coin_belt(cone), gauze_falls(cone)
    locks, hair_bones = braids(False)
    bones = {**skirt_bones, **hair_bones}
    belt = tailor.belt(body, width=0.032, ease=0.0060)
    medallion = tailor.aim(sun_medallion(0.026), *tailor.front_of(belt, 0.0, tailor.WAIST))
    settings = stones(belt)
    for obj in (belt, medallion, *settings):
        sewn_to(body, [obj], 3)
        settle_waist(obj)
    kneepads = legwear(body, socks=False)
    clothes = Clothes([top, *top_edges, cords, *skirt, *coins, *gauze, belt, medallion, *settings, *briefs,
                       *sun_necklace(), *sand_scarf(), *aviator_goggles()],
                      [arm_cuff(), *bangles(), *kneepads, *handwear(guards=False)],
                      bones, swinging=[*skirt, *coins, *gauze], braids=locks)
    return clothes
