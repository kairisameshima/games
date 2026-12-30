import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.frills import on_cone
from outfits.shared.headwear import wide_brim
from outfits.shared.jewellery import star_charm
from outfits.shared.suits import strap, sweetheart
from outfits.shared.uniform import covered_briefs, hat_cone, skirt_cone, stockings
from sew import settle_waist

# The tall, bent-tip hat: taller and more swept than the daylight look.
HAT_LINE = [(0, -0.028, 1.582), (0, -0.026, 1.672), (0, -0.004, 1.766), (0.016, 0.056, 1.846), (0.052, 0.126, 1.878), (0.086, 0.172, 1.846)]
HAT_WIDTH = 0.140

# A narrow laced gap up the spine of the bodice, corset-style.
CORSET_GAP, CORSET_BOTTOM, CORSET_TOP = 0.013, 0.992, 1.168

# The hem falls unevenly: a long trailing point behind her left hip, shorter everywhere else.
SKIRT_HEM, SKIRT_FLARE = 0.700, 0.40
PEAK_ANGLE = np.radians(130)


def crescent(name: str, size: float, depth: float) -> bpy.types.Object:
    """A tapering band of gold. Doming a disc would fill in the crescent's hollow."""
    arc = np.linspace(0, 1, 30)
    angle = np.radians(51 + 258 * arc)
    circle = np.c_[np.cos(angle), np.sin(angle), np.zeros_like(angle)]
    middle = size * (0.81 * circle + [0.17, 0, 0])
    broad = 0.04 + 0.96 * np.sin(np.pi * arc) ** 0.8
    across = np.linspace(0, 2 * np.pi, 10, endpoint=False)
    rows = middle[:, None] + broad[:, None, None] * (circle[:, None] * (0.30 * size * np.cos(across))[:, None] + np.outer(depth * np.sin(across), tailor.UP))
    return parts.grid(name, 'clasp', rows, wrap=True, close_ends=True)


def laced_back(co: np.ndarray) -> np.ndarray:
    """`sweetheart` in front; a narrow laced slit up the spine behind."""
    x, _, z = co.T
    strip = CORSET_GAP - np.abs(x)
    cut = np.maximum.reduce([-strip, CORSET_BOTTOM - z, z - CORSET_TOP, 0.004 - co[:, 1]])
    return np.minimum(sweetheart(co), cut)


def corset_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('dressTop', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [tailor.above(0.962)], 0.0054, opening=laced_back, hips=0.010, slack=0.004, bending=11.0, frames=16)
    edges = [tailor.tape('edge', 'collar', loop, np.array([0, -0.2, 0.98]), 0.010, 0.0034, 96) for loop in tailor.loops(top)]
    return top, edges


def corset_lacing(top: bpy.types.Object) -> list[bpy.types.Object]:
    """Crossed gold cords zigzag up the laced gap at her spine."""
    tree = parts.surface_tree(bpy.data.objects['body'])
    levels = np.linspace(CORSET_BOTTOM + 0.012, CORSET_TOP - 0.012, 7)
    points = [((-1) ** i * (CORSET_GAP + 0.020), 0.075 + 0.006 * (i % 2), z) for i, z in enumerate(levels)]
    cord = strap(tree, points, 0.0030)
    return sewn_to(top, [cord], 2)


def bell_cap() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """A short fitted cap, just past the elbow, that carries the sheer bell."""
    cap = tailor.fitted('sleeveCap', 'tights', tailor.ARMS, [], 0.0028,
                        opening=lambda co: np.minimum(tailor.sleeve_end(co, 0.22), -tailor.short_sleeves(co, 0.36)), frames=0)
    bands = [tailor.tape('capEdge', 'collar', loop, tailor.arm_axis(loop), 0.012, 0.0030) for loop in tailor.loops(cap)]
    return cap, sewn_to(cap, bands)


def bell_flare(cap: bpy.types.Object) -> list[bpy.types.Object]:
    """A wide, sheer bell falls from the forearm: translucent cloth bound in gold at both edges."""
    hem = min(tailor.loops(cap), key=lambda loop: loop[:, 2].mean())
    cols = len(hem)
    axis = np.array(rig.joints()['handL'][1]) - np.array(rig.joints()['foreL'][1])
    axis /= np.linalg.norm(axis)
    profile = [(0.000, 0.000), (0.004, 0.026), (0.016, 0.052), (0.030, 0.078), (0.046, 0.100), (0.063, 0.123), (0.068, 0.136)]
    flare = parts.band('sleeveBell', 'cape', hem, axis, profile)
    row = np.arange(len(profile) * cols) // cols
    sheer = ((row > 0) & (row < len(profile) - 1)).astype(np.float32)
    flare.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', sheer)
    attach, edge = sorted(tailor.loops(flare), key=lambda loop: abs((loop.mean(0) - hem.mean(0)) @ axis))
    bands = [tailor.tape('bellCuff', 'collar', attach, axis, 0.014, 0.0028), tailor.tape('bellEdge', 'collar', edge, axis, 0.012, 0.0024)]
    sewn_to(cap, [flare])
    return [flare, *sewn_to(flare, bands)]


def asymmetric_skirt(under: bpy.types.Object) -> tuple[bpy.types.Object, tailor.Bones]:
    """An uneven hem: a long point trails behind one hip, rising to a shorter sweep around the rest."""
    cone = skirt_cone(under, SKIRT_HEM, SKIRT_FLARE)
    cols = 144
    turn = np.linspace(0, 2 * np.pi, cols, endpoint=False)
    share = 0.48 + 0.52 * (0.5 + 0.5 * np.cos(turn - PEAK_ANGLE)) ** 1.8
    rows_n = len(cone.z)
    down = np.linspace(0, 1, rows_n)[:, None] * share[None, :]
    rows = on_cone(cone, turn, down)
    rows[..., :2] += (0.0040 * down[..., None] * np.cos(9 * turn)[None, :, None]) * np.stack([np.cos(turn), np.sin(turn)], 1)[None]
    obj = parts.grid('skirt', 'skirt', rows, wrap=True, flip=True)
    bones = tailor.swing(obj, cone, np.tile(turn, rows_n), down.ravel())
    return obj, bones


def celestial_stars(top: bpy.types.Object) -> list[bpy.types.Object]:
    """Small stars scattered along the neckline, like gems caught in the night."""
    stars = []
    for loop in tailor.loops(top):
        if loop[:, 2].mean() < 1.05:
            continue
        ring = parts.resample(loop, 48, 3)
        centre = ring.mean(0)
        for share, size in ((0.08, 0.009), (0.5, 0.011), (0.92, 0.008)):
            point = ring[round(share * 47)]
            out = (point - centre) * np.array([1, 1, 0])
            out /= np.linalg.norm(out)
            stars.append(tailor.aim(star_charm(size, size * 0.3), point + out * 0.006 - np.array([0, 0, size * 0.6]), out))
    return sewn_to(top, [parts.join('celestialStars', stars)], 1)


def pointed_hat() -> list[bpy.types.Object]:
    """A tall cone over the helmet, bent back near the top, with a wide brim and a crescent-buckled band."""
    cone, rows = hat_cone(HAT_LINE, HAT_WIDTH)
    brim = wide_brim()
    parts.label(brim, 'coat')
    band = [row + (row - row.mean(0)) * out for row, out in ((rows[1], -0.02), (rows[1], 0.045), (rows[3], 0.045), (rows[3], -0.02))]
    ribbon = parts.grid('hatBand', 'ribbon', np.array(band), wrap=True)
    front = min(band[1] * 0.5 + band[2] * 0.5, key=lambda point: point[1])
    buckle = tailor.aim(crescent('hatBuckle', 0.018, 0.006), front, np.array([0, -0.93, 0.36]))
    return [parts.rigid(obj, 'head') for obj in (cone, brim, ribbon, buckle)]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = corset_top()
    skirt, bones = asymmetric_skirt(top)
    sash = tailor.belt(top, width=0.052, ease=0.0035)
    buckle = tailor.aim(crescent('buckle', 0.028, 0.009), *tailor.front_of(sash, 0.0, tailor.WAIST))
    for obj in (sash, buckle):
        sewn_to(top, [obj], 3)
        settle_waist(obj)
    settle_waist(top)
    sewn_to(top, edges)
    lacing = corset_lacing(top)
    cap, cap_bands = bell_cap()
    flare = bell_flare(cap)
    band, pendant = tailor.choker()
    hang = rig.positions(pendant.data).mean(0)
    bpy.data.objects.remove(pendant)
    parts.label(band, 'ribbon')
    moon = tailor.aim(crescent('pendant', 0.017, 0.006), hang + np.array([0, -0.004, -0.013]), np.array([0, -1.0, 0.12]))
    necklace = [parts.rigid(obj, 'neck') for obj in (band, moon)]
    stars = celestial_stars(top)
    return Clothes([top, *edges, skirt, sash, buckle, *lacing, *covered_briefs('trousers'), *necklace, *stars, *pointed_hat()],
                   [*stockings('collar'), cap, *cap_bands, *flare, *handwear(guards=False)], bones, swinging=[skirt, *flare])
