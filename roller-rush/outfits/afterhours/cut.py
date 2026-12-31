import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
import trims
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.maid.cut import headpiece
from outfits.shared.bow import back_bow, knot, loop_outline, puffed
from outfits.shared.frills import shoulder_ruffle
from outfits.shared.uniform import covered_briefs, skirt_cone, stockings
from outfits.shared.velvet import FRONT, cuffs, drape
from sew import settle_waist


BAND_LOW, BAND_HIGH = 1.171, 1.239
APRON_HEM = 0.787


def openings(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    # Leave one continuous bridge from sleeve to sleeve. Separate cups would
    # pull the two sides apart at the centre when the shoulders roll forward.
    upper = np.maximum.reduce([BAND_HIGH - z, z - 1.297 + 1.85 * x ** 2, np.abs(x) - 0.091])
    lower = np.maximum.reduce([z - BAND_LOW, 1.086 + 3.5 * x ** 2 - z, np.abs(x) - 0.098])
    front = np.maximum(np.minimum(upper, lower), y + 0.034)
    keyhole = np.hypot(x / 0.043, (z - 1.183) / 0.092) - 1
    return np.minimum(front, np.maximum(0.04 * keyhole, 0.012 - y))


def satin(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    out = co.copy()
    # Tension across the short span between the two high points of the band.
    across = rig.smoothstep(0.049, 0.0, np.abs(x)) * rig.smoothstep(-0.060, -0.105, y)
    out[:, 1] -= 0.011 * across * np.exp(-((z - 1.206) / 0.039) ** 2)
    shoulder = rig.smoothstep(0.125, 0.19, np.abs(x))
    out[:, 1] += 0.008 * shoulder * np.tanh(35 * (y + 0.026))
    return out


def gathered_strap(top: bpy.types.Object) -> bpy.types.Object:
    strap = shoulder_ruffle(top)
    rows = rig.positions(strap.data).reshape(9, -1, 3)
    along = np.linspace(0, 1, rows.shape[1])
    free = rig.smoothstep(0.38, 1.0, np.linspace(0, 1, len(rows)))[:, None]
    # Fan out the free edge over the shoulder. Leave the seam and tucked ends fixed.
    shoulder = rig.smoothstep(1.157, 1.337, rows[2, :, 2])
    out = np.cross(rows[-1] - rows[0], np.gradient(rows[2], axis=0))
    out /= np.linalg.norm(out, axis=1, keepdims=True)
    pleat = 0.5 + 0.5 * np.cos(118 * along)
    rows += (free * shoulder * (0.010 + 0.024 * pleat))[..., None] * out
    rows[..., 0] += free * shoulder * (0.012 + 0.007 * pleat)
    rig.place(strap.data, rows)
    return strap


def uniform() -> tuple[bpy.types.Object, list[bpy.types.Object], bpy.types.Object]:
    top = tailor.fitted('blouse', 'coat', (*tailor.TORSO, *tailor.ARMS), [], 0.006,
                        opening=lambda co: np.minimum(np.maximum(co[:, 2] - 0.967, np.abs(co[:, 0]) - 0.2),
                                                      tailor.sleeve_end(co, 0.94)), reshape=satin, frames=0)
    settle_waist(top)
    # Fit the straps before cutting the openings so they span the gaps rather
    # than jumping to whichever border happens to be nearest.
    shoulder = gathered_strap(top)
    collar = trims.stand_collar(tailor.neckline(top), 'ribbon', [(x, z * 0.80) for x, z in trims.COLLAR])
    # Follow the neck itself above the yoke, not the sleeve weights of the neckline.
    details = sewn_to(bpy.data.objects['body'], [collar]) + cuffs(top, 'collar', 0.042)
    tailor.trim(top, openings)
    face = parts.surface_tree(top, collar)
    for z in (1.306, 1.324, 1.342):
        point, normal, _, _ = face.ray_cast((0, -0.4, z), -FRONT)
        stud = tailor.aim(tailor.boss('pearl', 0.0055, 0.0055, 0.004, steps=16), np.array(point), np.array(normal))
        details.extend(sewn_to(collar if z > 1.32 else top, [stud]))
    return top, details, shoulder


def apron(top: bpy.types.Object) -> tuple[bpy.types.Object, tailor.Bones]:
    cone = skirt_cone(top, APRON_HEM, 0.165)
    across = np.linspace(-1, 1, 121)
    down = np.linspace(0, 1, 31)[:, None]
    angle = -np.pi / 2 + across * 0.865
    rim = rig.smoothstep(0.72, 0.90, np.maximum(np.abs(across), down))
    gathers = 0.5 + 0.5 * np.cos(21 * np.pi * across + 8 * np.pi * down * across ** 5)
    bottom = 0.959 - 0.31 * across ** 6 + 0.050 * np.cos(21 * np.pi * across)
    lift = 0.004 + down * (0.010 + 0.006 * np.cos(13 * across))
    lift += rig.smoothstep(0.06, 0.29, down) * rim * (0.003 + 0.031 * gathers)
    return drape(cone, angle, down * bottom, lift, closed=False)


def satin_bow(point: np.ndarray, out: np.ndarray, scale: float) -> list[bpy.types.Object]:
    across = np.cross(tailor.UP, out)
    across /= np.linalg.norm(across)
    up = np.cross(out, across)
    centre = point + 0.011 * scale * out
    pieces = [knot('ribbon', centre + 0.003 * scale * out, out, 0.009 * scale, 0.006 * scale)]
    for sign in (-1, 1):
        pieces.append(puffed('loop', 'ribbon', centre, sign * across + 0.22 * up, up,
                             0.037 * scale, 0.016 * scale, 0.007 * scale, loop_outline))
        pieces.append(puffed('tie', 'ribbon', centre, sign * 0.51 * across - up, across,
                             0.044 * scale, 0.009 * scale, 0.003 * scale, lambda t: 0.6 + 0.4 * t))
    return pieces


def bonnet() -> list[bpy.types.Object]:
    point = gear.helmet_point(np.array(np.pi), np.array(0.37), -0.021) + 0.029 * FRONT
    return [*headpiece(), *(parts.rigid(piece, 'head') for piece in satin_bow(point, FRONT, 0.71))]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, details, shoulder = uniform()
    sash = tailor.belt(top, width=0.074, ease=0.0035)
    sewn_to(top, [sash])
    settle_waist(sash)
    bow, ties = back_bow(sash)
    panel, bones = apron(top)
    pin = satin_bow(*tailor.front_of(panel, -0.074, 0.920), 0.89)
    swinging = [panel, *sewn_to(panel, pin), *bow]
    return Clothes([top, *details, sash, *swinging, *bonnet(), *covered_briefs('trousers')],
                   [shoulder, *stockings('rib')], {**bones, **ties}, swinging=swinging, sealed=(rig.UPPER_ARM,))
