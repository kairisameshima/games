"""Skate gear for an outdoor festival. Dimensions are in the unposed rig's metres."""
import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
import trims
from dressing import Clothes, handwear, legwear, sewn_to
from outfits.shared.rave_hair import braids
from outfits.shared.uniform import tuck_laces
from sew import blend, borrow_weights


def sprout() -> list[bpy.types.Object]:
    """A little enamel seedling clipped to the shell above the left temple."""
    root = gear.helmet_point(-0.55, 0.68, -0.001)
    out = trims.unit(root - gear.HELMET)
    button = tailor.aim(tailor.boss('seedPin', 0.014, 0.014, 0.006, steps=18), root, out)
    parts.label(button, 'stud')
    tip = root + [0.024, -0.010, 0.042]
    stem = parts.tube('shoot', 'crest', parts.spline([root, root + [0.014, -0.006, 0.012], tip], 8), 0.0045, 0.0045, np.array([0, -1.0, 0]), 8)
    leaves = []
    for end, lift in (([-0.029, -0.004, 0.047], 0.005), ([0.050, 0.010, 0.019], 0.008)):
        line = parts.spline([tip, tip + np.array(end) * 0.60 + [0, 0, lift], tip + end], 13)
        leaves.append(parts.tube('leaf', 'crest', line, lambda t: 0.002 + 0.013 * np.sin(np.pi * t) ** 0.7,
                                 lambda t: 0.001 + 0.005 * np.sin(np.pi * t), np.array([0.2, -1.0, 0.25]), 10))
    return [button, stem, *leaves]


def shades() -> list[bpy.types.Object]:
    """A close wrap with a dipped bridge. The wings meet the temple arms below the helmet rim."""
    # Half profile in mm: across the face, lower edge, brow. The optical centre is 42 mm from the nose.
    section = parts.spline([[0, 1507, 1519], [7, 1504, 1520], [19, 1492, 1523], [27, 1489, 1525],
                            [43, 1489, 1528], [59, 1492, 1528], [70, 1496, 1525], [78, 1502, 1520],
                            [82, 1507, 1516]], 31) / 1000
    x, low, high = np.concatenate([section[:0:-1] * [-1, 1, 1], section]).T
    side = x / x[-1]
    curve = -0.132 + 0.027 * side ** 2 + 0.010 * side ** 4
    rows = []
    for v in np.linspace(0, 1, 9):
        # The top tips forward just past the lashes. Both rims follow the actual cut edges.
        y = curve - (0.003 * v + 0.0013 * np.sin(np.pi * v)) * (1 - side ** 2)
        rows.append(np.stack([x, y, low + v * (high - low)], 1))
    out = [parts.grid('wrapLens', 'lens', np.array(rows))]
    normal = np.stack([np.gradient(curve, x), -np.ones_like(x), np.zeros_like(x)], 1)
    out.append(parts.tube('browRail', 'bell', rows[-1], 0.0019, 0.0018, normal, 8))
    out.append(parts.tube('lensRim', 'bell', rows[0], 0.00135, 0.0016, normal, 8))
    for sign in (1, -1):
        start = rows[4][-1 if sign > 0 else 0]
        # Thread the arm inside the side lock and the helmet strap, then curve behind the ear.
        path = parts.spline([start, [sign * 0.082, -0.089, 1.510], [sign * 0.085, -0.075, 1.506],
                             [sign * 0.091, -0.055, 1.502], [sign * 0.0925, -0.015, 1.493]], 19)
        arm = parts.tube('temple', 'bell', path, lambda t: 0.0025 + 0.0026 * (1 - t) ** 4,
                         0.0014, np.array([sign, 0, 0]), 8, power=0.48)
        # A polished hinge pin and two nose rests give the frame real contact points in profile.
        pin = tailor.aim(tailor.boss('hinge', 0.0028, 0.0028, 0.0017, steps=12),
                         start + [sign * 0.0015, 0.0008, 0], np.array([sign, -0.9, 0]))
        parts.label(pin, 'stud')
        rest = parts.spline([[sign * 0.012, -0.133, 1.505], [sign * 0.012, -0.128, 1.509],
                             [sign * 0.010, -0.1225, 1.510]], 7)
        out.extend([arm, pin, parts.tube('noseRest', 'bell', rest, 0.0017, 0.0016, tailor.UP, 7)])
    return out


def halter_edge(co: np.ndarray) -> np.ndarray:
    """Rise to a point where each shoulder tie meets the metallic halter."""
    x, y, z = co.T
    front = rig.smoothstep(0.022, -0.043, y)
    height = np.interp(np.abs(x), [0, 0.015, 0.043, 0.064, 0.092, 0.112], [1.150, 1.184, 1.226, 1.255, 1.191, 1.144])
    return np.minimum(1.132 + front * (height - 1.132) - z, z - 1.104)


def necklace() -> list[bpy.types.Object]:
    chain, heart = tailor.choker()
    for obj in (chain, heart):
        parts.label(obj, 'stud')
        parts.rigid(obj, 'neck')
    return [chain, heart]


def kandi() -> list[bpy.types.Object]:
    """Rounded beads on three elastic cords. Each row unwraps as a continuous strip."""
    joints = rig.joints()
    wrist, elbow = np.array(joints['handL'][1]), np.array(joints['foreL'][1])
    axis = trims.unit(elbow - wrist)
    across = trims.unit(np.cross([0, 1, 0], axis))
    skin = parts.surface_tree(bpy.data.objects['body'])
    beads = []
    for index in range(3):
        middle = wrist + axis * (0.009 + index * 0.014)
        ring = trims.around(skin, middle, across, np.cross(axis, across), 48, 0.03)
        ring += 0.006 * (ring - middle) / np.linalg.norm(ring - middle, axis=1, keepdims=True)
        count = 16 + index
        line = parts.resample(ring, 4 * count, 1)
        normal = np.cross(np.roll(line, -1, 0) - np.roll(line, 1, 0), axis)
        normal /= np.linalg.norm(normal, axis=1, keepdims=True)
        turn = np.linspace(0, np.pi * 2, 7, endpoint=False)
        section = normal[:, None] * np.cos(turn)[None, :, None] + np.outer(np.sin(turn), axis)
        radius = np.tile([0.0034, 0.0063, 0.0072, 0.0063], count)
        rows = line[:, None] + radius[:, None, None] * section
        obj = parts.grid('kandi', 'float', np.concatenate([rows, rows[:1]]), wrap=True)
        # Keep the dye changes exactly between beads, including across the seam.
        c = np.empty((len(obj.data.loops), 3), dtype=np.float32)
        obj.data.attributes['coat'].data.foreach_get('vector', c.ravel())
        c[:, 1] = c[:, 1] * count / c[:, 1].max()
        c[:, 2] = index
        obj.data.attributes['coat'].data.foreach_set('vector', c.ravel())
        tailor.weld(obj)
        blend(obj, {'foreTwistL': 0.85, 'handL': 0.15})
        beads.append(obj)
    return beads


def warmer(boot: bpy.types.Object, bloom: bool) -> list[bpy.types.Object]:
    """Fit over both calf and skate shaft. Gather nylon at the ankle, or comb fur out in overlapping tiers."""
    body = bpy.data.objects['body']
    skin, shaft = parts.surface_tree(body), parts.surface_tree(boot)
    joints = rig.joints()
    knee, ankle = np.array(joints['shinL'][1]), np.array(joints['footL'][1])
    top, foot = (0.374, 0.090) if bloom else (0.340, 0.121)
    turn = np.linspace(0, 2 * np.pi, 56 if bloom else 40, endpoint=False)
    out = np.stack([np.cos(turn), np.sin(turn), np.zeros(len(turn))], 1)
    left, ahead = np.array([1.0, 0, 0]), np.array([0, 1.0, 0])
    rows = []
    for t in np.linspace(0, 1, 43):
        z = top + t * (foot - top)
        centre = ankle + (knee - ankle) * (z - ankle[2]) / (knee[2] - ankle[2])
        ring = trims.around(skin, centre, left, ahead, len(turn), 0.04)
        radius = np.linalg.norm(ring - centre, axis=1)
        if z < 0.25:
            # Blend into the radius at the mouth of the skate before reaching the shaft.
            collar = np.array([*centre[:2], min(0.186, z)])
            boot_ring = trims.around(shaft, collar, left, ahead, len(turn), 0.051)
            reach = np.linalg.norm(boot_ring - collar, axis=1) + 0.009
            radius += np.maximum(0, reach - radius) * rig.smoothstep(0.25, 0.198, z)
        if bloom:
            phase = 2 * np.pi * (4.2 * t + 0.08 * np.sin(turn * 3 + 4 * t))
            fringe = 0.004 * np.sin(19 * turn + 2 * np.sin(phase)) + 0.002 * np.sin(11 * turn - phase)
            lift = 0.023 + 0.027 * t + 0.006 * np.cos(phase) + fringe
            fall = 0.007 * np.sin(phase) + fringe
        else:
            phase = 30 * t + 1.7 * np.sin(turn + 4 * t) + 0.4 * np.sin(3 * turn)
            gather = rig.smoothstep(0.06, 0.20, t) * rig.smoothstep(0.94, 0.8, t)
            lift = 0.007 + gather * (0.010 + 0.009 * np.cos(phase) + 0.003 * np.cos(turn * 5))
            fall = gather * 0.006 * np.sin(phase)
        # The bulky part stands out at the side, never through the opposite ankle.
        lift *= 1 - 0.78 * rig.smoothstep(0.50, 1.0, -out[:, 0])
        rows.append(centre + out * (radius + lift)[:, None] - np.outer(fall, tailor.UP))
    rows = np.array(rows)
    caps = []
    for edge, sign in ((rows[0], -1), (rows[-1], 1)):
        caps.append(edge - out * (0.023 if bloom else 0.009) + [0, 0, 0.005 * sign])
    gaiter = parts.grid('fluff' if bloom else 'gaiter', 'fur' if bloom else 'sock', np.concatenate([[caps[0]], rows, [caps[1]]]), wrap=True, flip=True)
    borrow_weights(gaiter, [body, boot], 3)
    if bloom:
        # Pointed tufts break up the silhouette without an alpha-blended fur material.
        tufts = []
        for layer in range(5):
            at = 1 + layer * 8
            comb = out * (1 - 0.77 * rig.smoothstep(0.55, 1, -out[:, :1]))
            tips = np.roll(rows[at + 8], 1, axis=0) + 0.019 * comb - np.outer(0.018 + 0.013 * np.cos(turn * 17 + layer), tailor.UP)
            base = rows[at] - 0.004 * out
            middle = rows[at + 5] + 0.012 * comb
            tufts.append(parts.grid('shag', 'fur', np.array([base, middle, np.where((np.arange(len(turn)) % 2 == layer % 2)[:, None], tips, middle - [0, 0, 0.009])]), wrap=True, flip=True))
        fringe = parts.join('fringe', tufts)
        return [gaiter, *sewn_to(gaiter, [fringe], 1)]
    anchor = rows[2, -3]
    eyelet = tailor.aim(tailor.boss('stopper', 0.009, 0.008, 0.006, steps=12), anchor, out[-3])
    parts.label(eyelet, 'stud')
    loop = parts.spline([anchor, anchor + [0.024, -0.010, -0.039], anchor + [0.032, -0.003, -0.084],
                         anchor + [0.017, 0.012, -0.068], anchor + [0.003, 0.004, 0]], 22)
    cord = parts.tube('drawstring', 'bell', loop, 0.0027, 0.0027, np.array([1.0, 0, 0]), 7)
    return [gaiter, *sewn_to(gaiter, [eyelet, cord])]


def finish(clothes: Clothes, *, bloom: bool) -> Clothes:
    body = bpy.data.objects['body']
    clothes.boots = tuck_laces(clothes.boots, 0.139)
    boot = next(obj for obj in clothes.boots if obj.name == 'boot')
    pads = legwear(body, socks=False)
    # Two straps across an open knee, with fabric only behind the hard cap.
    knee = np.array(rig.joints()['shinL'][1])
    tailor.trim(pads[0], lambda p: np.maximum(knee[1] - p[:, 1] - 0.009, np.abs(p[:, 2] - knee[2]) - 0.043))
    clothes.whole.extend(parts.rigid(obj, 'head') for obj in (sprout() if bloom else shades()))
    clothes.whole.extend(necklace())
    clothes.left.extend([*pads, *warmer(boot, bloom), *handwear(guards=False)])
    (clothes.left if bloom else clothes.whole).extend(kandi())
    clothes.braids, bones = braids(bloom)
    clothes.bones.update(bones)
    return clothes
