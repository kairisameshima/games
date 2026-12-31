import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, sewn_to
from outfits.shared.bodice import ankle_sock, close_waist
from outfits.shared.suits import HIP_Z, leg_line
from sew import hold_waist, join_thighs, remove_skin, split_skin

STOCKING_TOP = 0.635
SHORTS_MARGIN = 0.030


def bind_edges(cloth: bpy.types.Object, hem: float = 0.020) -> list[bpy.types.Object]:
    """Tape around the armholes, the neckline and the lower edge of a cropped top."""
    edges = []
    for loop in tailor.loops(cloth):
        middle = loop.mean(0)
        if abs(middle[0]) > 0.05:
            edges.append(tailor.tape('armhole', 'collar', loop, np.array([np.sign(middle[0]) * 0.93, 0, 0.36]), 0.010))
        elif np.ptp(loop[:, 2]) < 0.02:
            edges.append(tailor.tape('topHem', 'collar', loop, tailor.UP, hem, 0.0036))
        else:
            edges.append(tailor.tape('neckEdge', 'collar', loop, np.array([0, -0.35, 0.94]), 0.010))
    return sewn_to(cloth, edges)


def high_cut_suit(neckline: tailor.Reshape, regions: tuple[int, ...] = (rig.CHEST, rig.BELLY, rig.SHOULDER, rig.THIGH), hip: float = HIP_Z) -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """A bodysuit whose legs are cut up to `hip`. `neckline` is positive below its upper edge."""
    join_thighs(bpy.data.objects['body'])
    suit = tailor.fitted('bodysuit', 'suit', regions, [], 0.0048, opening=lambda co: np.minimum(neckline(co), co[:, 2] - leg_line(co[:, 0], co[:, 1], hip)),
                         hips=0.009, legs=0.010, slack=0.008, bending=9.0, frames=14)
    edges = []
    for loop in tailor.loops(suit):
        middle = loop.mean(0)
        if middle[2] < 1.0:
            axis = tailor.UP
        else:
            axis = np.array([np.sign(middle[0]) * 0.93, 0, 0.36]) if abs(middle[0]) > 0.05 else np.array([0, -0.30, 0.95])
        edges.append(tailor.tape('edge', 'collar', loop, axis, 0.007, 0.0032, 96))
    return suit, sewn_to(suit, edges, 3)


def feather(root: np.ndarray, way: np.ndarray, out: np.ndarray, length: float, half: float, bend: float = 0.0) -> bpy.types.Object:
    """One flat feather from `root` along `way`. It looks toward `out` and bends that way toward its tip."""
    along, across = np.linspace(0, 1, 10), np.linspace(-1, 1, 5)
    way, out = way / np.linalg.norm(way), out / np.linalg.norm(out)
    side = np.cross(way, out)
    side /= np.linalg.norm(side)
    path = root + np.outer(along * length, way) + np.outer(along ** 2 * bend * length, out)
    wide = half * np.sin(np.pi * (0.07 + 0.88 * along)) ** 0.6
    return parts.grid('feather', 'fur', np.array([path + np.outer(u * wide, side) - np.outer(0.22 * abs(u) * wide, out) for u in across]))


def coins(cloth: bpy.types.Object, loop: np.ndarray, count: int, size: float) -> bpy.types.Object:
    """A row of small gold discs that hang from an edge."""
    ring = parts.resample(loop, count, 3)
    outward = (ring - ring.mean(0)) * [1, 1, 0]
    outward /= np.linalg.norm(outward, axis=1, keepdims=True)
    discs = [tailor.aim(tailor.boss('coin', size, size, size * 0.30, steps=12), point + out * 0.0045 - [0, 0, size * (0.9 + 0.7 * (i % 2))], out) for i, (point, out) in enumerate(zip(ring, outward))]
    return sewn_to(cloth, [parts.join('coins', discs)], 0)[0]


def right_only(pieces: list[bpy.types.Object]) -> list[bpy.types.Object]:
    """Turns pieces that were made for the left side into pieces for the right side."""
    twins = []
    for obj in pieces:
        twin = parts.mirrored(obj, obj.name + 'R')
        # The copied mesh brings the old bone names along, so the weights are written again under the swapped ones.
        rig.assign(twin, [g.name[:-1] + {'L': 'R', 'R': 'L'}[g.name[-1]] if g.name[-1] in 'LR' else g.name for g in obj.vertex_groups], rig.weights(obj))
        twins.append(twin)
        bpy.data.objects.remove(obj)
    return twins


def hat_cone(line: list[tuple[float, float, float]], width: float) -> tuple[bpy.types.Object, list[np.ndarray]]:
    """A soft cone over the helmet along a bent middle line. Also returns its rings, from the bottom up, for a band."""
    path = parts.spline(line, 34)
    share = np.linspace(0, 1, len(path))
    tangent = np.gradient(path, axis=0)
    tangent /= np.linalg.norm(tangent, axis=1, keepdims=True)
    turn = np.linspace(0, 2 * np.pi, 64, endpoint=False)
    rows = []
    for point, along, v in zip(path, tangent, share):
        ahead = np.cross(along, [1.0, 0, 0])
        ahead /= np.linalg.norm(ahead)
        side = np.cross(ahead, along)
        # Soft felt sags into a few creases where it bends.
        radius = width * (1 - v) ** 0.92 + 0.003 + 0.004 * np.sin(v * 34) * np.sin(np.pi * v)
        rows.append(point + np.outer(np.cos(turn) * radius, side) + np.outer(np.sin(turn) * radius * 1.12, ahead))
    # The brim dips toward her nape, so the foot of the cone follows the helmet down to it.
    foot = [np.array([gear.helmet_point(np.array(a), np.array(t), -0.004) for a in turn]) for t in (0.92, 0.84, 0.76)]
    return parts.rigid(parts.grid('hat', 'coat', np.array([*foot, *rows[1:]]), wrap=True, close_ends=True), 'head'), rows


def curled_brim(wide: float, curl: float) -> bpy.types.Object:
    """The brim of a hat, bent up at both sides by `curl`."""
    turn = np.linspace(0, 2 * np.pi, 96, endpoint=False)
    foot = np.array([gear.helmet_point(np.array(a), np.array(0.90), -0.002) for a in turn])
    out = np.stack([np.cos(turn), np.sin(turn), np.zeros(len(turn))], 1)
    lift = curl * np.abs(np.cos(turn)) ** 1.5 + 0.012 * np.clip(-np.sin(turn), 0, 1) - 0.004
    profile = [(0.0, 0.003), (0.35, 0.003), (0.7, 0.0028), (0.95, 0.0022), (1.0, 0.0), (0.95, -0.0022), (0.7, -0.0028), (0.35, -0.003), (0.0, -0.003)]
    rows = [foot + out * (wide * share) + np.outer(lift * share ** 1.8 + thick, tailor.UP) for share, thick in profile]
    return parts.rigid(parts.grid('brim', 'coat', np.array(rows), wrap=True), 'head')


def fluff(name: str, loop: np.ndarray, axis: np.ndarray, radius: float) -> bpy.types.Object:
    """A thick, uneven roll of fur along an edge."""
    around = np.linspace(0, 2 * np.pi, 11)
    roll = parts.band(name, 'fur', parts.resample(loop, 110, 3), axis, [(radius * (0.35 + np.cos(a)), radius * np.sin(a)) for a in around])
    tailor.weld(roll)
    parts.face_outward(roll)
    parts.shell_mesh(roll, np.random.default_rng(5).uniform(-0.12, 0.38, len(roll.data.vertices)) * radius)
    return roll


def shorts_panel(name: str, top: float, hem: float, room: float = 1.0) -> bpy.types.Object:
    """With less `room` the cloth follows the seat instead of stretching flat across it."""
    join_thighs(bpy.data.objects['body'])
    hold_waist(top)
    return tailor.fitted(name, 'trousers', (rig.BELLY, rig.THIGH), [tailor.below(top), tailor.above(hem)], 0.0040, hips=0.008 * room, legs=0.006 * room, slack=0.006, bending=9.0, frames=14)


def tight_shorts(top: float, hem: float, room: float = 1.0) -> list[bpy.types.Object]:
    """Close-fitting shorts with a band at the waist and thin tape at the legs."""
    shorts = shorts_panel('shorts', top, hem, room)
    bands = [tailor.tape('waistband' if loop[:, 2].mean() > 0.9 else 'legHem', 'belt', loop, tailor.UP, 0.024 if loop[:, 2].mean() > 0.9 else 0.007, 0.0030) for loop in tailor.loops(shorts)]
    return [shorts, *sewn_to(shorts, bands)]


def remove_skin_under_shorts(top: float, hem: float) -> None:
    """Skin has to reach under both edges, since the shorts slide when she moves."""
    remove_skin(lambda co: np.minimum(co[:, 2] - hem, top - co[:, 2]) - SHORTS_MARGIN)


def remove_skin_under_cutoffs(top: float, hem: float) -> None:
    """Keep an even overlap at the leg opening without leaving whole faces across the inner fold."""
    edge = hem + 0.012
    split_skin(edge)
    remove_skin(lambda co: np.minimum(co[:, 2] - edge, top - SHORTS_MARGIN - co[:, 2]))


def tuck_laces(boots: list[bpy.types.Object], height: float = 0.163) -> list[bpy.types.Object]:
    """End the lacing and tongue under the cuff of the leg warmer."""
    kept = []
    for obj in boots:
        name = obj.name.split('.')[0]
        if name in ('lace', 'eyelet') and rig.positions(obj.data)[:, 2].max() > height:
            bpy.data.objects.remove(obj)
            continue
        if name == 'tongue':
            tailor.trim(obj, lambda co: height - co[:, 2])
        kept.append(obj)
    return kept


def leg_warmers(top: float, ease: float) -> bpy.types.Object:
    """A loose knitted tube from the boot of the left leg up to `top`."""
    return tailor.fitted('legWarmers', 'lining', tailor.LEGS, [tailor.below(top), tailor.above(tailor.BOOT_TOP - 0.010)], ease, frames=0)


def hanging_panel(cone: tailor.Cone, middle: float, half: float, length: float, point: float = 0.20, columns: int = 21) -> tuple[bpy.types.Object, tailor.Bones]:
    """A strip of cloth that hangs from the belt around the angle `middle`, on the bones of a skirt. Its sides are shorter than its middle by the share `point`."""
    across, down = np.linspace(-1, 1, columns), np.linspace(0, 1, 26)
    turn = middle + across * half
    ring, heights = cone.at(turn), np.linspace(0, 1, len(cone.z))
    shares = down[:, None] * length * (1 - point * np.abs(across))[None, :]
    rows = np.stack([np.stack([np.interp(shares[:, i], heights, ring[:, i, axis]) for axis in range(3)], 1) for i in range(len(across))], 1)
    rows[..., :2] += (0.003 + 0.004 * shares * np.cos(across * 7))[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
    cloth = parts.grid('panel', 'skirt', rows, flip=True)
    return cloth, tailor.swing(cloth, cone, np.tile(turn, len(down)), shares.ravel())


def stockings(band: str) -> list[bpy.types.Object]:
    """Thigh-high stockings for the left leg, held by a band of the coat `band`."""
    socks = tailor.fitted('stockings', 'tights', tailor.LEGS, [tailor.below(STOCKING_TOP), tailor.above(tailor.BOOT_TOP - 0.045)], 0.0022, frames=0)
    bands = [tailor.tape('stockingBand', band, loop, tailor.UP, 0.026, 0.0030) for loop in tailor.loops(socks) if loop[:, 2].mean() > 0.5]
    return [socks, *sewn_to(socks, bands)]


def covered_briefs(coat: str, *, gusset: float | None = None) -> list[bpy.types.Object]:
    """Opaque briefs for under a skirt."""
    join_thighs(bpy.data.objects['body'])
    return tailor.briefs(coat, gusset=gusset)


def press_front(top: bpy.types.Object, pieces: list[bpy.types.Object]) -> None:
    """Lay out trim in the front elevation. Negative Y is its stand-off from the shirt."""
    tree = parts.surface_tree(top, bpy.data.objects['body'])
    for piece in pieces:
        co = rig.positions(piece.data)
        co[:, 1] += [tree.ray_cast((x, -0.5, z), (0, 1, 0))[0].y for x, _, z in co]
        rig.place(piece.data, co)


def winter_uniform(top: bpy.types.Object, trim: list[bpy.types.Object], *, hem: float, flare: float, socks: float) -> Clothes:
    """A long-sleeved uniform tucked into a belted, independently swinging pleated skirt."""
    skirt, bones = tailor.skirt(top, hem=hem, flare=flare)
    waist = tailor.belt(top, width=0.049, ease=0.003)
    co = rig.positions(top.data)
    # In the rest pose the cuffs are at waist height too.
    tuck = rig.smoothstep(0.998, 0.975, co[:, 2]) * (np.abs(co[:, 0]) < 0.19)
    co[:, :2] *= 1 - 0.12 * tuck[:, None]
    rig.place(top.data, co)
    elbow, wrist = np.array(rig.joints()['foreL'][1]), np.array(rig.joints()['handL'][1])
    axis = (wrist - elbow) / np.linalg.norm(wrist - elbow)
    for loop in tailor.loops(top):
        side = loop[:, 0].mean()
        if abs(side) > 0.2:
            trim.append(tailor.tape('cuff', 'lining', loop, axis * [np.sign(side), 1, 1], 0.027, 0.004))
    close_waist(top, [waist], trim)
    return Clothes([top, *trim, waist, skirt, *covered_briefs('trousers')],
                   [*ankle_sock(socks, False), *handwear(guards=False)], bones, swinging=[skirt], sealed=(rig.UPPER_ARM,))


def remove_skin_under_sleeves(opening: tailor.Reshape | None = None) -> None:
    """The two sides of the underarm fold face each other, hiding the sleeve from cover rays."""
    shoulder = np.array(rig.joints()['armL'][1])

    def fold(co: np.ndarray) -> np.ndarray:
        x, y, z = co.T
        depth = shoulder[2] - z
        inside = np.minimum.reduce((0.038 - np.abs(np.abs(x) - shoulder[0]), 0.066 - np.abs(y), depth, 0.090 - depth))
        return inside if opening is None else np.minimum(inside, opening(co) - 0.010)

    remove_skin(fold)


def slim_under_sleeves(share: float) -> None:
    """Draws the upper arms in where short sleeves hide them, or they come through the cloth when she bends her arms. Call it once the clothes are cut."""
    body = bpy.data.objects['body']
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    axis = (elbow - shoulder) / np.linalg.norm(elbow - shoulder)
    hem = np.linalg.norm(elbow - shoulder) * share
    co = rig.positions(body.data)
    for sign in (1, -1):
        flip = np.array([sign, 1, 1])
        arm = (tailor.armhole(co) < 0) & (co[:, 0] * sign > 0) & (co[:, 2] > elbow[2])
        q = co[arm] * flip
        along = (q - shoulder) @ axis
        hidden = rig.smoothstep(0.0, 0.025, along) * rig.smoothstep(hem - 0.006, hem - 0.026, along)
        middle = shoulder + np.outer(along, axis)
        co[arm] = (middle + (q - middle) * (1 - 0.16 * hidden)[:, None]) * flip
    rig.place(body.data, co)


def skirt_cone(under: bpy.types.Object, hem: float = tailor.SKIRT_HEM, flare: float = tailor.SKIRT_FLARE, room: float = 0.0) -> tailor.Cone:
    """The shape a skirt hangs in, with the same space for moving hips as the pleated one. `room` widens all of it."""
    close = tailor.cone_around([under], hem, flare)
    down = np.linspace(0, 1, len(close.z))
    return tailor.Cone(close.z, close.ways, close.girth + room + tailor.SKIRT_HIP_ROOM * np.clip(down / 0.1, 0, 1)[:, None])


def smooth_skirt(under: bpy.types.Object, hem: float, flare: float, room: float = 0.0) -> tuple[bpy.types.Object, tailor.Bones]:
    """A short skirt without pleats that falls in a few soft folds."""
    cone = skirt_cone(under, hem, flare, room)
    turn, down = np.linspace(0, 2 * np.pi, 144, endpoint=False), np.linspace(0, 1, len(cone.z))
    rows = cone.at(turn)
    rows[..., :2] += (0.0045 * down[:, None] * np.cos(9 * turn))[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
    obj = parts.grid('skirt', 'skirt', rows, wrap=True, flip=True)
    return obj, tailor.swing(obj, cone, np.tile(turn, len(down)), np.repeat(down, len(turn)))


def stamp_id(obj: bpy.types.Object, value: float) -> bpy.types.Object:
    """Overwrites the `coat` corner attribute with (0, 0, value): several unrelated parts share the 'collar'
    bucket, so the painter tells them apart by this id rather than by guessing from position."""
    n = len(obj.data.loops)
    data = np.zeros((n, 3), dtype=np.float32)
    data[:, 2] = value
    obj.data.attributes['coat'].data.foreach_set('vector', data.ravel())
    return obj
