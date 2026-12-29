"""What each outfit is made of. The helmet and the hair are the same for all of them."""
import importlib
import sys
from dataclasses import dataclass, field
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent))
import garments as tailor
import gear
import parts
import rig
import trims
from sew import blend, borrow_weights, hold_waist, join_thighs, remove_skin, settle_waist, slim_under_skirt


@dataclass
class Clothes:
    """`whole` parts span both sides. `left` parts still need their mirror image."""
    whole: list[bpy.types.Object] = field(default_factory=list)
    left: list[bpy.types.Object] = field(default_factory=list)
    bones: dict[str, tuple[str, Vector, Vector]] = field(default_factory=dict)
    boots: list[bpy.types.Object] = field(default_factory=gear.skate)
    # Cloth that swings aside, so what lies under it has to be complete.
    swinging: list[bpy.types.Object] = field(default_factory=list)
    # Regions of the body that nobody can see in these clothes.
    sealed: tuple[int, ...] = ()


SUITED = (rig.BELLY, rig.THIGH, rig.UPPER_ARM)


def discard(objects: list[bpy.types.Object]) -> None:
    for obj in objects:
        bpy.data.objects.remove(obj)


def sewn_to(cloth: bpy.types.Object, objects: list[bpy.types.Object], rounds: int = 2) -> list[bpy.types.Object]:
    for obj in objects:
        borrow_weights(obj, [cloth], rounds)
    return objects


def legwear(under: bpy.types.Object, socks: bool = True) -> list[bpy.types.Object]:
    out = trims.legwear(under)
    if not socks:
        discard([o for o in out if o.name.startswith('sock')])
        out = [o for o in out[1:]]
    for obj in out:
        if obj.name.startswith(('sock', 'kneeL')):
            borrow_weights(obj, [bpy.data.objects['body']], 3)
        else:
            blend(obj, {'thighTwistL': 0.38, 'shinL': 0.62})
    return out


def handwear(guards: bool = True) -> list[bpy.types.Object]:
    body = bpy.data.objects['body']
    glove, *rest = trims.handwear(body)
    borrow_weights(glove, [body], 1)
    if not guards:
        discard(rest)
        rest = []
    for obj in rest:
        blend(obj, {'foreTwistL': 0.35, 'handL': 0.65})
    return [glove, *rest]


def jacket_and_shorts() -> tuple[bpy.types.Object, bpy.types.Object]:
    jacket, shorts = bpy.data.objects['jacket'], bpy.data.objects['shorts']
    parts.label(jacket, 'jacket')
    parts.label(shorts, 'denim')
    return jacket, shorts


def without_jacket_and_shorts() -> None:
    discard([bpy.data.objects['jacket'], bpy.data.objects['shorts']])


def jacket_details(jacket: bpy.types.Object, shorts: bpy.types.Object) -> list[bpy.types.Object]:
    out = []
    for obj in trims.jacket_trims(jacket, shorts):
        borrow_weights(obj, [jacket], 2)
        settle_waist(obj)
        out.append(obj)
    settle_waist(jacket)
    return out


def classic() -> Clothes:
    jacket, shorts = jacket_and_shorts()
    return Clothes([jacket, shorts, *jacket_details(jacket, shorts), *sewn_to(shorts, trims.shorts_trims(shorts), 1)],
                   [*legwear(bpy.data.objects['body']), *handwear()])


def sea() -> Clothes:
    """Bathing suit from another century, arm floats and a duck."""
    without_jacket_and_shorts()

    def cut_out(co: np.ndarray) -> np.ndarray:
        # A scoop that is deeper in front, leaving a strap over each shoulder.
        front = rig.smoothstep(0.02, -0.04, co[:, 1])
        depth = 1.262 - 0.052 * front
        scoop = np.maximum(depth + 0.55 * np.clip(np.abs(co[:, 0]) - 0.03, 0, 1) ** 1.2 - co[:, 2], np.abs(co[:, 0]) - 0.060)
        return np.minimum(scoop, tailor.armhole(co, 0.110, 0.094))

    suit = tailor.fitted('swimsuit', 'suit', (*tailor.TORSO, rig.THIGH), [tailor.above(0.742)], 0.0045, opening=cut_out, hips=0.007, legs=0.008, slack=0.015, frames=18)
    edges = []
    for loop in tailor.loops(suit):
        middle = loop.mean(0)
        if middle[2] < 0.85:
            edges.append(tailor.tape('hem', 'collar', loop, tailor.UP, 0.012))
        elif abs(middle[0]) > 0.05:
            edges.append(tailor.tape('armhole', 'collar', loop, np.array([np.sign(middle[0]) * 0.93, 0, 0.36])))
        else:
            edges.append(tailor.tape('neck', 'collar', loop, np.array([0, -0.35, 0.94])))
    floats = tailor.arm_floats()
    for obj in floats:
        blend(obj, {'armL': 0.55, 'armTwistL': 0.45})
    duck = [parts.rigid(o, 'head') for o in tailor.duck()]
    return Clothes([suit, *sewn_to(suit, edges), *duck], [*legwear(bpy.data.objects['body']), *handwear(), *floats])


def disco() -> Clothes:
    """Bell-bottomed jumpsuit with a collar you could land a plane on."""
    without_jacket_and_shorts()

    def low_neck(co: np.ndarray) -> np.ndarray:
        return np.where((co[:, 1] < 0) & (np.abs(co[:, 0]) < 0.1), np.abs(co[:, 0]) - (co[:, 2] - 1.236) * 0.62, 0.02)

    suit = tailor.fitted('jumpsuit', 'suit', (*tailor.TORSO, *tailor.ARMS, *tailor.LEGS), [], 0.006,
                         opening=lambda co: np.minimum(low_neck(co), tailor.sleeve_end(co, 0.95)),
                         reshape=lambda co: tailor.bell_sleeves(tailor.bell_bottoms(co)), hips=0.010, legs=0.008, hem=0.3, slack=0.02, bending=8.0, frames=22)
    boots = tailor.under_flares(gear.skate(), 0.100)
    tailor.drape_over_boots(suit, boots)
    sash = tailor.belt(suit, width=0.044)
    buckle = tailor.aim(tailor.boss('buckle', 0.030, 0.027, 0.0085), *tailor.front_of(sash, 0.0, tailor.WAIST))
    for obj in (sash, buckle):
        sewn_to(suit, [obj], 3)
        settle_waist(obj)
    lapel = tailor.lapel(suit)
    sewn_to(suit, [lapel], 4)
    return Clothes([suit, sash, buckle], [lapel, *handwear(guards=False)], boots=boots, sealed=SUITED)


def stunt() -> Clothes:
    """Stunt rider's leathers with a cape."""
    without_jacket_and_shorts()
    suit = tailor.fitted('leathers', 'suit', (*tailor.TORSO, *tailor.ARMS, *tailor.LEGS), [tailor.above(tailor.BOOT_TOP)], 0.0065,
                         opening=lambda co: tailor.sleeve_end(co, 0.985), hips=0.014, legs=0.013, slack=0.04, bending=6.0)
    collar = trims.stand_collar(tailor.neckline(suit), 'collar', [(a, b * 1.12) for a, b in trims.COLLAR])
    sash = tailor.belt(suit, width=0.05)
    buckle = tailor.aim(tailor.boss('buckle', 0.040, 0.029, 0.008, 0.62), *tailor.front_of(sash, 0.0, tailor.WAIST))
    clasps = [tailor.aim(tailor.boss('clasp', 0.0145, 0.0145, 0.006, steps=28), *tailor.front_of(suit, x, 1.302)) for x in (0.062, -0.062)]
    for obj in (sash, buckle):
        sewn_to(suit, [obj], 3)
        settle_waist(obj)
    cape, bones = tailor.cape(suit)
    gauntlet = tailor.gauntlet(suit)
    sewn_to(suit, [gauntlet], 3)
    visor = parts.rigid(tailor.peak(), 'head')
    return Clothes([suit, *sewn_to(suit, [collar, *clasps]), sash, buckle, cape, visor], [*handwear(guards=False), gauntlet], bones, sealed=SUITED)


# Middle of the ribbed hem of the jacket.
WAISTBAND = 0.975
# Where the tartan shorts lie over her hips in every pose.
UNDER_TARTAN = (0.680, 0.985)


def punk() -> Clothes:
    """Leather vest, tartan shorts, torn tights and a mohawk."""
    hold_waist(WAISTBAND)
    jacket, shorts = jacket_and_shorts()
    # Cut to fit instead of from the bomber jacket, whose armholes would gape.
    discard([jacket])
    vest = tailor.fitted('vest', 'jacket', tailor.TORSO, [tailor.above(WAISTBAND + 0.027)], 0.0085, opening=lambda co: tailor.armhole(co, 0.113, 0.101), hips=0.015, slack=0.05, bending=9.0, frames=24)
    holes = [tailor.tape('armhole', 'collar', loop, np.array([np.sign(loop[:, 0].mean()) * 0.93, 0, 0.36]), 0.012) for loop in tailor.loops(vest) if abs(loop[:, 0].mean()) > 0.03]
    details = jacket_details(vest, shorts)
    tights = tailor.fitted('tights', 'tights', (rig.BELLY, *tailor.LEGS), [tailor.below(0.86), tailor.above(tailor.BOOT_TOP)], 0.0018, frames=0)
    studs = []
    surface = parts.surface_tree(vest)
    for x in np.linspace(0.056, 0.094, 3):
        for y in (-0.045, -0.018, 0.009, 0.036):
            hit, normal, _, _ = surface.ray_cast(Vector((x, y, 1.6)), Vector((0, 0, -1)))
            if hit is not None and hit.z > 1.2:
                studs.append(tailor.spike(np.array(hit), np.array(normal), 0.0062, 0.0175))
    waistband = parts.surface_tree(next(o for o in details if o.name == 'hem'))
    for angle in np.linspace(0.14, np.pi - 0.1, 14):
        way = Vector((np.sin(angle), -np.cos(angle), 0))
        hit, normal, _, _ = waistband.ray_cast(Vector((0, -0.03, WAISTBAND)) + way * 0.4, -way)
        if hit is not None:
            studs.append(tailor.spike(np.array(hit), np.array(normal), 0.0072, 0.0085))
    studs = parts.join('studs', studs)
    sewn_to(vest, [studs], 0)
    settle_waist(studs)
    crest = [parts.rigid(o, 'head') for o in tailor.crest()]
    clothes = Clothes([vest, shorts, *details, *sewn_to(shorts, trims.shorts_trims(shorts), 1), *sewn_to(vest, holes), tights, *crest],
                      [studs, *legwear(tights), *handwear()])
    remove_skin(lambda co: np.minimum(co[:, 2] - UNDER_TARTAN[0], UNDER_TARTAN[1] - co[:, 2]))
    return clothes


def neon() -> Clothes:
    """Night suit with lines of light and a headset."""
    without_jacket_and_shorts()
    suit = tailor.fitted('nightsuit', 'suit', (*tailor.TORSO, *tailor.ARMS, *tailor.LEGS), [tailor.above(tailor.BOOT_TOP)], 0.005,
                         opening=lambda co: tailor.sleeve_end(co, 0.985), hips=0.009, legs=0.009, slack=0.02, bending=8.0, frames=24)
    collar = trims.stand_collar(tailor.neckline(suit), 'collar', [(a * 0.7, b * 0.72) for a, b in trims.COLLAR])
    band, cup = tailor.headset()
    for obj in (*band, *cup):
        parts.rigid(obj, 'head')
    return Clothes([suit, *sewn_to(suit, [collar]), *band], [*legwear(suit, socks=False), *handwear(), *cup], sealed=SUITED)


# Top edge of the thigh-high socks.
SOCK_TOP = 0.668


def egirl() -> Clothes:
    """Pleated skirt over briefs, thigh-high socks, a tee over striped sleeves, and a headset with cat ears."""
    without_jacket_and_shorts()
    tee = tailor.fitted('tee', 'suit', (*tailor.TORSO, rig.UPPER_ARM), [tailor.above(0.982)], 0.0075, opening=tailor.short_sleeves, reshape=tailor.wide_sleeves,
                        hips=0.012, slack=0.05, bending=4.0, frames=22)
    seams = [tailor.tape('neck', 'collar', tailor.neckline(tee), np.array([0, -0.35, 0.94]), 0.013)]
    for loop in tailor.loops(tee):
        if abs(loop[:, 0].mean()) > 0.1:
            seams.append(tailor.tape('sleeveHem', 'collar', loop, tailor.arm_axis(loop), 0.016))
    # Pieces without a middle come out for her left side only.
    sleeves = tailor.fitted('sleeves', 'tights', tailor.ARMS, [], 0.0030, opening=lambda co: np.minimum(tailor.sleeve_end(co, 0.985), -tailor.short_sleeves(co, 0.26)), frames=0)
    join_thighs(bpy.data.objects['body'])
    briefs, *hems = tailor.briefs('tights')
    socks = tailor.fitted('thighHighs', 'tights', tailor.LEGS, [tailor.below(SOCK_TOP), tailor.above(tailor.BOOT_TOP - 0.045)], 0.0022, frames=0)
    cuffs = [tailor.tape('sockCuff', 'collar', loop, tailor.UP, 0.026, 0.0030) for loop in tailor.loops(socks) if loop[:, 2].mean() > 0.5]
    skirt, bones = tailor.skirt(tee)
    sash = tailor.belt(tee, width=0.040, ease=0.0028)
    buckle = tailor.aim(tailor.heart('buckle', 0.0235, 0.0085), *tailor.front_of(sash, 0.0, tailor.WAIST))
    chain = tailor.hip_chain(sash, skirt)
    for obj in (sash, buckle):
        sewn_to(tee, [obj], 3)
        settle_waist(obj)
    settle_waist(tee)
    sewn_to(skirt, [chain], 0)
    band, cup = tailor.headset()
    ears = [tailor.cat_ear()]
    mic = tailor.microphone()
    hoop = tailor.nose_ring()
    for obj in (*band, *cup, *ears, *mic, hoop):
        parts.rigid(obj, 'head')
    necklace = [parts.rigid(obj, 'neck') for obj in tailor.choker()]
    clothes = Clothes([tee, *sewn_to(tee, seams), briefs, *sewn_to(briefs, hems), skirt, sash, buckle, chain, *band, *mic, *necklace, hoop],
                      [sleeves, socks, *sewn_to(socks, cuffs), *handwear(guards=False), *cup, *ears], bones, swinging=[skirt, chain], sealed=(rig.UPPER_ARM,))
    slim_under_skirt(tailor.SKIRT_HEM)
    return clothes


BUILD = {'classic': classic, 'sea': sea, 'disco': disco, 'stunt': stunt, 'punk': punk, 'neon': neon, 'egirl': egirl}


def build(name: str) -> Clothes:
    """The first outfits are made above. Every later one has a file of its own in `closet`."""
    return BUILD[name]() if name in BUILD else importlib.import_module(f'closet.{name}_cut').build()
