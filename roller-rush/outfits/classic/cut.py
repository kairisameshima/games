import bpy
import numpy as np

import garments as tailor
import gear
import hair
import parts
import rig
import trims
from dressing import Clothes, handwear, jacket_and_shorts, jacket_details, legwear, sewn_to
from outfits.shared.jewellery import star_charm
from outfits.shared.uniform import remove_skin_under_shorts
from sew import hang_hair


def helmet_wing() -> list[bpy.types.Object]:
    """Three swept enamel blades behind a stepped pin, below the temple vent."""
    mount = gear.helmet_point(-0.17, 0.80)
    profile = [(0.021, -0.010), (0.030, -0.001), (0.031, 0.008), (0.029, 0.014),
               (0.025, 0.015), (0.023, 0.013), (0.019, 0.013)]
    pin = gear.revolve('flightPin', 'brass', profile, tuple(mount), 'X', 32)
    pieces = [pin]
    # Fan out as well as up, so the wing has a silhouette even from the chase camera.
    for i, (reach, lift, spread) in enumerate(((0.115, 0.084, 0.052), (0.100, 0.042, 0.040), (0.076, 0.010, 0.029))):
        t = np.linspace(0, 1, 11)
        path = mount + np.stack([0.003 + spread * t ** 1.35, t * reach,
                                 (1 - i) * 0.011 + lift * t - 0.009 * np.sin(t * np.pi)], 1)
        pieces.append(parts.tube('speedWing', 'peak', path, lambda s: 0.002 + 0.011 * (1 - s ** 2) ** 0.68,
                                 lambda s: 0.005 - 0.003 * s, np.array([1.0, -0.32, -0.24]), 10, power=0.55))
    return [parts.rigid(obj, 'head') for obj in pieces]


def high_pony() -> list[bpy.types.Object]:
    """Kick the ends up off the back patch, keeping the original tie and motion chains."""
    locks = hair.ponytail()
    for lock in locks:
        points = rig.positions(lock.data)
        ends = rig.smoothstep(1.410, 1.106, points[:, 2])
        points[:, 2] += 0.082 * ends
        points[:, 1] += 0.027 * ends ** 3
        rig.place(lock.data, points)
    hang_hair(locks)
    return [*locks, parts.rigid(hair.scrunchie(), 'tail')]


def build() -> Clothes:
    jacket, shorts = jacket_and_shorts()
    details = jacket_details(jacket, shorts)
    zip_tape = next(obj for obj in details if obj.name == 'zip')
    point, normal = tailor.front_of(zip_tape, 0, 1.284)
    charm = tailor.aim(star_charm(0.016, 0.003), point + [0, -0.005, 0], normal)
    clothes = Clothes([jacket, shorts, *details, *sewn_to(zip_tape, [charm]), *sewn_to(shorts, trims.shorts_trims(shorts), 1)],
                      [*legwear(bpy.data.objects['body']), *handwear(), *helmet_wing()], bones=hair.bones(ponytail=True), braids=high_pony())
    # Keep the overlap inside the turned cuffs and the jacket's ribbed band.
    remove_skin_under_shorts(0.995, 0.700)
    return clothes
