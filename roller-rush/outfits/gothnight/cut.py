"""Dead Serious After Dark: the goth pannier remade as club armour. The sweetheart corset and
choker stay from Dead Serious, but it is cut short in layered lace tiers over briefs, crossed in
silver chain hardware instead of the shoulder harness, and the boots carry a built-up platform
wedge well clear of the plate, trucks and wheels, which keep their exact rest geometry."""
import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.arms import long_gloves
from outfits.shared.bodice import bodice, close_waist
from outfits.shared.frills import tier
from outfits.shared.uniform import covered_briefs, skirt_cone, smooth_skirt, stockings

# Thigh-length and more flared than the floor-length pannier: a short layered minidress skirt.
SKIRT_HEM, SKIRT_FLARE = 0.800, 0.34


def chain_harness(top: bpy.types.Object) -> list[bpy.types.Object]:
    """Drape chains from either side of the corset to its centre lacing."""
    tree = parts.surface_tree(top)
    out = []
    for sign in (1.0, -1.0):
        points = []
        for t in np.linspace(0, 1, 13):
            x, z = sign * (0.085 - 0.076 * t), 1.156 - 0.122 * t + 0.04 * t ** 2
            hit, normal, _, _ = tree.ray_cast((x, -0.5, z), (0, 1, 0))
            points.append(np.array(hit) + np.array(normal) * 0.005)
        path = np.array(points)
        along = np.gradient(path, axis=0)
        along /= np.linalg.norm(along, axis=1, keepdims=True)
        side = np.array([0.0, 1.0, 0.0])
        links = [tailor.chain_link(point, way, side if i % 2 else np.cross(way, side), 0.0070, 0.0042, 0.0014) for i, (point, way) in enumerate(zip(path, along))]
        out.append(parts.join('chainHarness', links))
    return sewn_to(top, out, 2)


def studs(band: bpy.types.Object, count: int, radius: float, height: float) -> bpy.types.Object:
    """Spikes all around a band."""
    points = rig.positions(band.data)
    middle = points.mean(0)
    way = points - middle
    _, _, axes = np.linalg.svd(way, full_matrices=False)
    turn, reach = np.arctan2(way @ axes[1], way @ axes[0]), np.linalg.norm(way @ axes[:2].T, axis=1)
    spikes = []
    for angle in np.linspace(-np.pi, np.pi, count, endpoint=False):
        near = np.abs((turn - angle + np.pi) % (2 * np.pi) - np.pi) < np.pi / count
        out = axes[0] * np.cos(angle) + axes[1] * np.sin(angle)
        spikes.append(tailor.spike(middle + out * (reach[near].max() - 0.0012), out, radius, height))
    return parts.join('spikes', spikes)


def diadem() -> list[bpy.types.Object]:
    """A graduated row of silver thorns running over the helmet."""
    spikes = []
    for i in range(-5, 6):
        angle = np.radians(-90 + 14 * i)
        point = gear.helmet_point(angle, np.array(0.62))
        axis = point - gear.HELMET
        axis /= np.linalg.norm(axis)
        length = (0.050 if i % 2 == 0 else 0.030) - 0.003 * abs(i)
        spikes.append(tailor.spike(point, axis, 0.011, length))
    return [parts.rigid(parts.join('thornCrown', spikes), 'head')]


def platform_boots() -> list[bpy.types.Object]:
    """A chunky wedge built up under the sole and heel for a platform look. The plate, trucks,
    axles and wheels below are the unmodified shared chassis: only this decorative wrap is new,
    and it stays well clear of them, so the wheel contacts are exactly as cast."""
    boots = gear.skate()
    base = gear.outline(gear.BOOT[0], 0.0)
    rows = [
        base * [0.97, 0.98, 1] + [0, 0, -0.0005],
        gear.outline(gear.BOOT[0], 0.0026) + [0, 0, -0.0105],
        gear.outline(gear.BOOT[0], 0.0058) + [0, 0, -0.0185],
        gear.outline(gear.BOOT[0], 0.0062) + [0, 0, -0.0245],
        gear.outline(gear.BOOT[0], 0.0034) + [0, 0, -0.0295],
        base * [0.95, 0.97, 1] + [0, 0, -0.0320],
    ]
    # The outline is in boot space. Take the same heading as the skate, about her left ankle.
    _, ankle, _ = rig.joints()['footL']
    _, across = gear.axles()['wheelF']
    axes = np.array([across, np.cross(tailor.UP, across), tailor.UP])
    points = np.array(rows) @ axes + [ankle[0], ankle[1], 0]
    wedge = parts.grid('solePlatform', 'heel', points, wrap=True, close_ends=True, flip=True)
    return [*boots, parts.rigid(wedge, 'footL')]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = bodice(0.009)
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE, 0.004)
    cone = skirt_cone(top, SKIRT_HEM, SKIRT_FLARE, 0.004)
    turn = np.linspace(0, 2 * np.pi, 160, endpoint=False)
    length = np.ones_like(turn)
    tiers = [*tier(cone, length, turn, 0.0, 0.40, 0.032, 18, 0.0),
             *tier(cone, length, turn, 0.34, 0.36, 0.028, 16, 1.6),
             *tier(cone, length, turn, 0.64, 0.30, 0.022, 14, 3.1)]
    # See-through lace over the solid skirt; each second piece is the opaque edging.
    for lace in tiers[::2]:
        lace.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', np.ones(len(lace.data.vertices), dtype=np.float32))
    sash = tailor.belt(top, width=0.034, ease=0.0032)
    buckle = tailor.aim(tailor.boss('buckle', 0.022, 0.018, 0.007, 0.45), *tailor.front_of(sash, 0.0, tailor.WAIST))
    chain = tailor.hip_chain(sash, skirt)
    harness = chain_harness(top)
    close_waist(top, [sash, buckle], edges)
    sewn_to(skirt, [chain], 0)
    band, pendant = tailor.choker()
    parts.label(band, 'belt')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant, studs(band, 14, 0.0042, 0.0135))]
    sleeves, bands = long_gloves()
    sewn_to(sleeves, bands)
    legs = stockings('belt')
    boots = platform_boots()
    return Clothes(
        [top, *edges, *harness, skirt, *tiers, sash, buckle, chain, *necklace, *diadem(), *covered_briefs('trousers')],
        [*legs, sleeves, *bands, *handwear(guards=False)],
        bones,
        swinging=[skirt, *tiers, chain],
        boots=boots,
    )
