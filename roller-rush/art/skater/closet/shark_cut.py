import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import outfits
import parts
import rig
import trims
from closet.uniform import remove_skin_under_shorts
from outfits import Clothes
from sew import borrow_weights, hold_waist, settle_waist

UP = np.array([0, 0, 1.0])
# Ribbed hem and cuff profile: (outward, along the axis), from the body out to the free edge.
RIB = [(-0.003, -0.012), (0.002, -0.003), (0.0055, 0.004), (0.0065, 0.014), (0.006, 0.026), (0.0045, 0.036), (0.001, 0.0405), (-0.003, 0.036)]
# Hem of the hoodie, a roomy drop below the natural waist.
HEM = 0.935
# The shorts reach far enough under the hoodie to stay there when she bends.
SHORTS_TOP, SHORTS_HEM = 0.975, 0.630
# Links of the tail, from the thick base at the hips to the crescent fin.
LINKS = 3


def unit(v: np.ndarray) -> np.ndarray:
    return v / np.linalg.norm(v)


def ribbed_edge(name: str, loop: np.ndarray, axis: np.ndarray, skin, depth: float = 0.0035) -> bpy.types.Object:
    return parts.band(name, 'rib', parts.resample(loop, 56, 5), axis, RIB, lambda row, i: parts.clear(row, skin, depth))


def kangaroo_pocket(top: bpy.types.Object) -> bpy.types.Object:
    """A patch pocket riding on the belly, stitched shut at the sides and open at the top."""
    surface = parts.surface_tree(top)
    rows = []
    for v in np.linspace(0, 1, 11):
        row = []
        half = 0.088 - 0.006 * v
        z = 1.0 - v * 0.055
        for u in np.linspace(-1, 1, 25):
            x = u * half
            hit, normal, _, _ = surface.ray_cast(Vector((x, -0.5, z)), Vector((0, 1, 0)), 0.3)
            edge = min(1 - abs(u), v, 1 - v)
            lift = 0.0012 + 0.0034 * min(1, edge * 6)
            row.append(np.array(hit) + np.array(normal) * lift if hit else np.array((x, -0.14, z)))
        rows.append(row)
    return parts.grid('pocket', 'suit', np.array(rows))


def hoodie() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """Roomy pullover: ribbed hem and cuffs, a soft crew collar and a kangaroo pocket."""
    top = tailor.fitted('hoodie', 'suit', (*tailor.TORSO, *tailor.ARMS), [tailor.above(HEM)], 0.021,
                         opening=lambda co: tailor.sleeve_end(co, 0.965), hips=0.028, legs=0.0, slack=0.055, bending=4.0, frames=24)
    bones = rig.joints()
    skin = parts.surface_tree(bpy.data.objects['body'])
    out = []

    hem_loop = min(tailor.loops(top), key=lambda p: p[:, 2].mean())
    out.append(ribbed_edge('hem', hem_loop, -UP, skin, 0.004))

    for loop in tailor.loops(top):
        if abs(loop[:, 0].mean()) < 0.18:
            continue
        side = 'L' if loop[:, 0].mean() > 0 else 'R'
        axis = unit(np.array(bones['foreTwist' + side][2]) - np.array(bones['foreTwist' + side][1]))
        out.append(ribbed_edge('cuff' + side, loop, axis, skin, 0.003))

    out.append(trims.stand_collar(tailor.neckline(top), 'rib', [(a * 0.72, b * 0.68) for a, b in trims.COLLAR]))
    out.append(kangaroo_pocket(top))

    for obj in out:
        borrow_weights(obj, [top], 2)
        settle_waist(obj)
    settle_waist(top)
    return top, out


def widen_hem(co: np.ndarray) -> np.ndarray:
    """Flares the last few centimetres of each leg a touch, so the hem sits open rather than clinging."""
    out = co.copy()
    z = co[:, 2]
    grow = np.clip((0.655 - z) / 0.05, 0, 1) * 0.009
    for sign in (1, -1):
        leg = co[:, 0] * sign > 0.012
        out[leg, 0] += sign * grow[leg]
    return out


def boardshorts() -> bpy.types.Object:
    """Coral boardshorts to mid-thigh, roomy enough to skate in, with a hem that opens slightly."""
    shorts = tailor.fitted('boardshorts', 'trousers', (rig.BELLY, rig.THIGH), [tailor.below(SHORTS_TOP), tailor.above(SHORTS_HEM)], 0.0155,
                            reshape=widen_hem, hips=0.024, legs=0.02, frames=22)
    return shorts


def shorts_hems(shorts: bpy.types.Object) -> list[bpy.types.Object]:
    """A clean rolled edge at each leg opening, instead of the raw cut of the cloth. Both legs, always."""
    skin = parts.surface_tree(bpy.data.objects['body'])
    profile = [(-0.002, -0.006), (0.0017, -0.002), (0.0032, 0.002), (0.0034, 0.012), (0.0024, 0.02), (0.0006, 0.0255), (-0.0022, 0.022)]
    legs = sorted((p for p in tailor.loops(shorts) if p[:, 2].mean() < 0.8 and len(p) > 16), key=lambda p: p[:, 0].mean())
    out = []
    for i, loop in enumerate(legs):
        side = 'L' if i == len(legs) - 1 else 'R'
        band = parts.band('shortsHem' + side, 'denim_trim', parts.resample(loop, 64, 5), -UP, profile, lambda row, i: parts.clear(row, skin, 0.003))
        borrow_weights(band, [shorts], 3)
        out.append(band)
    return out


def fin_blade(name: str, root: np.ndarray, lean: np.ndarray, length: float, height: float) -> bpy.types.Object:
    """A rigid dorsal fin: thin, tall and swept back. The path runs level so its height stays truly vertical."""
    back = unit(np.array([0.0, lean[1], 0.0])) if abs(lean[1]) > 1e-6 else np.array([0.0, 1.0, 0.0])
    path = parts.spline([root, root + back * length * 0.32, root + back * length * 0.64, root + back * length], 16)
    peak = height * 0.48
    path = path + np.array([0.0, 0.0, peak])
    far = lambda t: height * 0.05 + peak * (1 - t) ** 0.7
    thin = lambda t: length * 0.028 + length * 0.018 * (1 - t)
    return parts.tube(name, 'fin', path, thin, far, UP, 14, power=0.7)


def dorsal_fin() -> bpy.types.Object:
    """A fin on top of the hood, 14 cm high, leaning back and clear of the front-facing wardrobe camera."""
    root = gear.helmet_point(np.array(np.pi / 2), np.array(0.22)) + np.array([0, 0, 0.006])
    fin = fin_blade('dorsal', root, unit(np.array([0, 0.22, 1.0])), 0.1, 0.14)
    return parts.rigid(fin, 'head')


def back_fin(top: bpy.types.Object) -> bpy.types.Object:
    """A second, larger dorsal fin, 17 cm high, standing between her shoulder blades. Visible from the side."""
    surface = parts.surface_tree(top, bpy.data.objects['body'])
    z = 1.18
    hits = [surface.ray_cast(Vector((0, y, z)), Vector((0, -1, 0)), 0.6) for y in (0.5, 0.35, 0.25)]
    found = next((h for h in hits if h[0] is not None), None)
    root = np.array(found[0]) + np.array(found[1]) * 0.004 if found else np.array([0, 0.115, z])
    fin = fin_blade('backFin', root, unit(np.array([0, 0.34, 1.0])), 0.15, 0.17)
    borrow_weights(fin, [top], 2)
    return fin


def hood() -> tuple[bpy.types.Object, np.ndarray]:
    """The hood of the hoodie, pulled up over the helmet as a shark's head, open around her face."""
    columns = np.linspace(0, 2 * np.pi, 64, endpoint=False) + np.pi / 2
    levels = np.linspace(0.0, 1.22, 34)
    scale = 1.055
    dome = np.array([gear.HELMET + (gear.helmet_point(columns, t) - gear.HELMET) * scale for t in levels])
    obj = parts.grid('hood', 'suit', dome, wrap=True, close_ends=True, flip=True)

    def opening(co: np.ndarray) -> np.ndarray:
        x, y, z = (co - gear.HELMET).T
        azimuth = np.arctan2(y, x)
        front = np.cos(azimuth + np.pi / 2)
        cutoff = -0.175 + 0.215 * np.clip((front + 1) / 2, 0, 1) ** 1.25
        return z - cutoff

    tailor.trim(obj, opening)
    parts.rigid(obj, 'head')
    loops = tailor.loops(obj)
    opening_loop = max(loops, key=len)
    return obj, opening_loop


def teeth_row(opening_loop: np.ndarray) -> bpy.types.Object:
    """A row of white triangular teeth, 3 cm high, around the opening of the hood."""
    rng = np.random.default_rng(42)
    loop = parts.resample(opening_loop, 30, 4)
    teeth = []
    for i, point in enumerate(loop):
        ahead = unit(loop[(i + 1) % len(loop)] - loop[i - 1])
        radial = unit(np.array([point[0] - gear.HELMET[0], point[1] - gear.HELMET[1], 0]))
        down = unit(-UP * 1.3 + radial * 0.6)
        height = 0.030 + rng.uniform(-0.004, 0.004)
        base_w, base_h = 0.0082 + rng.uniform(-0.0012, 0.0012), 0.0034 + rng.uniform(-0.0006, 0.0006)
        width = lambda u, w=base_w: w * (1 - u) ** 0.6 + 0.0005
        thick = lambda u, h=base_h: h * (1 - u) ** 0.6 + 0.0004
        path = np.array([point, point + down * height * 0.5, point + down * height])
        teeth.append(parts.tube('tooth', 'teeth', path, width, thick, ahead, 8, power=0.55))
    obj = parts.join('teeth', teeth)
    return parts.rigid(obj, 'head')


def crescent_outline(count: int = 16) -> np.ndarray:
    """Closed loop in local (along, height) metres: an upper lobe of 22 cm, a lower lobe of 14 cm, both
    pointed and swept back, with a deep round notch between them. The stalk meets it at 3.5 cm across."""
    stalk_r = 0.0175
    upper_tip, lower_tip, notch = np.array([0.16, 0.22]), np.array([0.125, -0.14]), np.array([0.07, 0.022])
    stalk_top, stalk_bottom = np.array([0.0, stalk_r]), np.array([0.0, -stalk_r])

    def bow(a: np.ndarray, b: np.ndarray, bulge: np.ndarray, n: int) -> np.ndarray:
        t = np.linspace(0, 1, n)
        return a[None, :] * (1 - t)[:, None] + b[None, :] * t[:, None] + bulge[None, :] * (4 * t * (1 - t))[:, None]

    leading_upper = bow(stalk_top, upper_tip, np.array([0.05, 0.02]), count)
    trailing_upper = bow(upper_tip, notch, np.array([0.07, -0.015]), count)
    leading_lower = bow(notch, lower_tip, np.array([0.03, -0.012]), count)
    trailing_lower = bow(lower_tip, stalk_bottom, np.array([0.055, 0.0]), count)
    return np.concatenate([leading_upper[:-1], trailing_upper[:-1], leading_lower[:-1], trailing_lower[:-1]])


def crescent_fin(stalk_end: np.ndarray) -> bpy.types.Object:
    """A flat, upright shark-tail fin: 3 cm thick at the stalk, thin at the edge."""
    outline = crescent_outline()
    along, height = outline[:, 0], outline[:, 1]
    thickness = np.maximum(0.015 * np.exp(-np.clip(along, 0, None) / 0.05), 0.0012)
    along_axis, up_axis, side_axis = np.array([0.0, 1.0, 0.0]), UP, np.array([1.0, 0.0, 0.0])
    centre = stalk_end[None, :] + along[:, None] * along_axis[None, :] + height[:, None] * up_axis[None, :]
    front = centre + thickness[:, None] * side_axis[None, :]
    back = centre - thickness[:, None] * side_axis[None, :]
    fin = parts.grid('tailFin', 'fin', np.array([front, back]), wrap=True, close_ends=True)
    return fin


def shark_tail() -> tuple[bpy.types.Object, dict[str, tuple[str, Vector, Vector]]]:
    """A thick tail from the lower back, hanging at about 35 degrees, that ends in an upright crescent fin."""
    hips = np.array(rig.joints()['hips'][1])
    root = hips + np.array([0.0, 0.05, -0.01])
    angle = np.radians(35)
    lean = np.array([0.0, np.sin(angle), -np.cos(angle)])
    reach = 0.30
    ctrl = [root, root + lean * reach * 0.4, root + lean * reach * 0.75, root + lean * reach]
    steps = 20
    samples = 36
    path = parts.spline(ctrl, samples)
    t = np.linspace(0, 1, samples)
    base_radius, stalk_r = 0.08, 0.0175

    def width(u: float) -> float:
        return stalk_r + (base_radius - stalk_r) * (1 - u) ** 0.8

    stalk = parts.tube('tailStalk', 'fin', path, width, width, UP, steps, power=0.85)
    fin = crescent_fin(path[-1])
    for obj in (stalk, fin):
        parts.label(obj, 'fin')

    along = t * LINKS - 0.5
    table = np.zeros((samples, LINKS + 1))
    for i in range(LINKS):
        table[:, i] = np.clip(1 - np.abs(np.clip(along, 0, LINKS - 1) - i), 0, 1)
    sewn = rig.smoothstep(0.08, -0.02, t)
    table *= (1 - sewn)[:, None]
    table[:, -1] = sewn
    names = [f'tailHips_shark_{i + 1}' for i in range(LINKS)] + ['hips']
    big = np.repeat(table, steps, axis=0)
    big = np.vstack([big, table[:1], table[-1:]])
    rig.assign(stalk, names, big)
    parts.rigid(fin, f'tailHips_shark_{LINKS}')

    obj = parts.join('tailShark', [stalk, fin])

    levels = np.linspace(0, 1, LINKS + 1)
    nodes = np.array([path[int(round(v * (samples - 1)))] for v in levels])
    bones = {}
    for i in range(LINKS):
        name = f'tailHips_shark_{i + 1}'
        parent = 'hips' if i == 0 else f'tailHips_shark_{i}'
        bones[name] = (parent, Vector(nodes[i]), Vector(nodes[i + 1]))
    return obj, bones


def build() -> Clothes:
    outfits.without_jacket_and_shorts()
    body = bpy.data.objects['body']
    hold_waist(SHORTS_TOP)
    top, extras = hoodie()
    shorts = boardshorts()
    sock, *rest = trims.legwear(body)
    outfits.discard(rest)
    borrow_weights(sock, [body], 3)
    head, mouth = hood()
    tail, bones = shark_tail()
    clothes = Clothes([top, *extras, shorts, *shorts_hems(shorts), head, teeth_row(mouth), dorsal_fin(), back_fin(top), tail], [sock, *outfits.handwear(guards=False)], bones)
    remove_skin_under_shorts(SHORTS_TOP, SHORTS_HEM)
    return clothes
