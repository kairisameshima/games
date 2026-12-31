import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bodice import bodice, close_waist
from outfits.shared.bow import bow_wing, knot, puffed
from outfits.shared.frills import BOUND, on_cone, pieces_of, tier
from outfits.shared.uniform import covered_briefs, skirt_cone, smooth_skirt, stockings

# The satin slip underneath: short, and barely flared, so the chiffon above it does the floating.
SKIRT_HEM, SKIRT_FLARE = 0.815, 0.44
# The chiffon layers: longer, roomier, and fuller, so they swing clear of the slip.
OVER_HEM, OVER_FLARE = 0.780, 0.58
TURN = np.linspace(0, 2 * np.pi, 200, endpoint=False)
# Where the ribbon ties under the bust.
EMPIRE_Z = 1.082
# Where each garter sits above the stocking.
GARTER_Z = 0.700
# How many rounded lace scallops the hero hem dips into.
SCALLOPS = 16
# Where the moth sits on the helmet: degrees around it, and the share from crown to rim.
MOTH_AZIMUTH, MOTH_T = -53.0, 0.58


def empire_ribbon(top: bpy.types.Object) -> bpy.types.Object:
    """A satin band tied high under the bust, where the babydoll begins to float loose from her."""
    half = 0.016
    profile = [(-0.0028, -half), (0.0024, -half * 0.96), (0.0036, -half * 0.3), (0.0040, 0.0), (0.0036, half * 0.3), (0.0024, half * 0.96), (-0.0028, half)]
    return tailor.wrap('empireRibbon', 'belt', top, np.array([0, -0.028, EMPIRE_Z]), tailor.UP, profile, 88, 0.09)


def empire_bow(ribbon: bpy.types.Object) -> bpy.types.Object:
    """A small flat bow where the ribbon ties at the front."""
    point, out = tailor.front_of(ribbon, 0.0, EMPIRE_Z)
    side = np.array([1.0, 0, 0])
    up = np.cross(out, side)
    up /= np.linalg.norm(up)
    wings = [bow_wing(f'empireBow{tag}', point + out * 0.005, side * sign, up, out, 0.056, 0.042, 0.010) for tag, sign in (('L', 1), ('R', -1))]
    tie = knot('belt', point + out * 0.014, out, 0.012, 0.009)
    return parts.join('empireBow', [*wings, tie])


def scalloped_overskirt(cone: tailor.Cone) -> list[bpy.types.Object]:
    """The hero hem: lets the longest chiffon layer dip into rounded scallops of eyelash lace all the way around."""
    share = np.array([0.0, 0.12, 0.3, 0.5, 0.7, BOUND, 1.0])
    lobe = 0.5 - 0.5 * np.cos(SCALLOPS * TURN)
    down = share[:, None] * (0.83 + 0.17 * lobe ** 1.6)
    rows = on_cone(cone, TURN, down)
    # Both layers start under the same binding and only separate below the waist.
    out = 0.001 + 0.020 * share[:, None] + 0.030 * share[:, None] ** 0.8 * (0.6 + 0.4 * lobe)
    rows[..., :2] += out[..., None] * np.stack([np.cos(TURN), np.sin(TURN)], 1)
    cloth = pieces_of(rows, share, True)
    for obj, part in zip(cloth, (down[:-1], down[-2:])):
        tailor.swing(obj, cone, np.tile(TURN, len(part)), part.ravel())
    return cloth


def mark_sheer(obj: bpy.types.Object) -> bpy.types.Object:
    """Light, floating chiffon: the shader draws it half see-through."""
    n = len(obj.data.vertices)
    obj.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', np.ones(n, dtype=np.float32))
    return obj


def garters() -> list[bpy.types.Object]:
    """A ribbon garter above each stocking, tied in a small bow at the front of her thigh."""
    body = bpy.data.objects['body']
    middle = np.array([0.084, -0.010, GARTER_Z])
    profile = [(0.0004, -0.013), (0.0050, -0.010), (0.0032, -0.004), (0.0058, 0.0), (0.0032, 0.004), (0.0050, 0.010), (0.0004, 0.013)]
    band = tailor.wrap('garterL', 'sock', body, middle, tailor.UP, profile, 64, 0.080, 0.14)
    front = rig.positions(band.data)
    point = front[np.argmin(front[:, 1])]
    side = np.array([1.0, 0, 0])
    wings = [bow_wing(f'garterBowL{i}', point + np.array([0, -0.002, 0.001]), side * sign, tailor.UP, np.array([0, -1.0, 0]), 0.018, 0.012, 0.0040)
             for i, sign in enumerate((1, -1))]
    return sewn_to(body, [band, *wings])


def forewing_outline(share: np.ndarray) -> np.ndarray:
    """A broad, rounded lobe curving to a falcate point."""
    return np.sin(np.pi * np.clip(0.03 + 0.94 * share, 0, 1)) ** 0.60


def hindwing_outline(share: np.ndarray) -> np.ndarray:
    """A rounded lobe through the hip of the wing, drawn out into one long trailing tail."""
    lobe = np.sin(np.pi * np.clip(share, 0, 0.60) / 0.60) ** 0.6
    tail = 0.16 * np.exp(-np.clip(share - 0.60, 0, None) * 2.6)
    return np.maximum(lobe, tail)


def wing_lobe(name: str, root: np.ndarray, along: np.ndarray, across: np.ndarray, length: float, half: float, outline) -> bpy.types.Object:
    """Bake the eyespot in wing coordinates so it stays centred when the ornament is moved."""
    along = along / np.linalg.norm(along)
    across = across - along * (across @ along)
    across /= np.linalg.norm(across)
    wing = puffed(name, 'mask', root, along, across, length, half, 0.004, outline)
    local = rig.positions(wing.data) - root
    uv = np.stack([local @ along / length, local @ across / half, np.full(len(local), length)], axis=1)
    indices = np.empty(len(wing.data.loops), dtype=np.int32)
    wing.data.loops.foreach_get('vertex_index', indices)
    wing.data.attributes['coat'].data.foreach_set('vector', uv[indices].astype(np.float32).ravel())
    return wing


def antenna(root: np.ndarray, ahead: np.ndarray, out: np.ndarray, side: np.ndarray, sign: float, tag: str) -> bpy.types.Object:
    """One short, tapering, feathered antenna curling up and out from her brow."""
    path = parts.spline([root, root + ahead * 0.008 + out * 0.004 + side * sign * 0.004, root + ahead * 0.016 + out * 0.011 + side * sign * 0.012,
                         root + ahead * 0.019 + out * 0.019 + side * sign * 0.022], 20)
    thick = lambda t: 0.0014 * (1 - t) ** 0.6 + 0.0003
    return parts.tube(f'mothAntenna{tag}', 'clasp', path, thick, lambda t: thick(t) * 0.6, side, 7)


def luna_moth() -> list[bpy.types.Object]:
    """A dimensional luna moth perched above her temple: two pairs of wings, a furred body, and curling antennae."""
    az = np.radians(MOTH_AZIMUTH)
    root = gear.helmet_point(np.array(az), np.array(MOTH_T), -0.0025)
    out = root - gear.HELMET
    out /= np.linalg.norm(out)
    ahead = tailor.UP - out * out[2]
    ahead /= np.linalg.norm(ahead)
    side = np.cross(out, ahead)
    side /= np.linalg.norm(side)

    wings = []
    for tag, sign in (('L', 1.0), ('R', -1.0)):
        wings.append(wing_lobe(f'mothFore{tag}', root, sign * side + ahead * 0.54 + out * 0.26, ahead, 0.078, 0.028, forewing_outline))
        wings.append(wing_lobe(f'mothHind{tag}', root - ahead * 0.006, sign * side * 0.68 - ahead + out * 0.15, ahead, 0.088, 0.022, hindwing_outline))

    body_path = parts.spline([root - ahead * 0.006, root, root + ahead * 0.014, root + ahead * 0.022], 16)
    body = parts.tube('mothBody', 'clasp', body_path, lambda t: 0.0052 * (1 - 0.6 * t) + 0.0012, lambda t: 0.0034 * (1 - 0.5 * t) + 0.0010, side, 12)
    feelers = [antenna(root + ahead * 0.020 + out * 0.004, ahead, out, side, sign, tag) for tag, sign in (('L', 1.0), ('R', -1.0))]
    return [parts.rigid(obj, 'head') for obj in (*wings, body, *feelers)]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = bodice()
    ribbon = empire_ribbon(top)
    sash = tailor.belt(top, width=0.044, ease=0.0032)
    close_waist(top, [sash, ribbon], edges)
    bow = empire_bow(ribbon)
    sewn_to(ribbon, [bow], 1)

    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE)
    over_cone = skirt_cone(top, OVER_HEM, OVER_FLARE)
    veil = tier(over_cone, np.ones(len(TURN)), TURN, 0.55, 0.355, 0.016, 14, 0.0)
    hem = scalloped_overskirt(over_cone)
    for obj in (veil[0], hem[0]):
        mark_sheer(obj)

    return Clothes(
        [top, *edges, sash, ribbon, bow, skirt, *veil, *hem, *luna_moth(), *covered_briefs('trousers')],
        [*stockings('collar'), *garters(), *handwear(guards=False)],
        bones,
        swinging=[skirt, *veil, *hem],
    )
