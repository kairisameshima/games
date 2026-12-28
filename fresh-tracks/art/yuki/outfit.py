import math
from dataclasses import dataclass
from functools import partial
from typing import Callable

import numpy as np

from head import SCALE
from shapes import (
    Profile,
    Shape,
    Surface,
    basis,
    capsule,
    cut,
    ellipse,
    ellipsoid,
    into,
    join,
    ring,
    rounded_box,
    settle,
    share_along,
    smoothstep,
    surface,
    tuft,
    unit,
    vector,
)
from skeleton import FOREARM, HEAD, HIPS, LEFT, RIGHT, SHIN, SIDES, SPINE_BASE, THIGH, UPPER_ARM, Skeleton, limb_frame

Weights = dict[str, np.ndarray]
Weigh = Callable[[np.ndarray], Weights]

MINT = "#7fe3cd"
MINT_DEEP = "#3fae9f"
CREAM = "#fff1dc"
CREAM_DEEP = "#e3c3a4"
FLEECE = "#fffaf0"
FLEECE_DEEP = "#eccfb8"
GRAPE = "#7d6fae"
GRAPE_DEEP = "#51447e"
ROSE = "#ff7fa6"
BLOSSOM = "#ffb3c8"
HONEY = "#ffd15c"
CORAL = "#ff6472"
CORAL_DEEP = "#c03a58"
PLUM = "#4a2f5e"
PENGUIN = "#5468ad"
PENGUIN_DEEP = "#3a4a86"
BEAK = "#ff9f45"
INK = "#2b1f3a"
SKIN_TONE = "#f3c3ab"

BODY = Skeleton()
SIDE_NAMES = {RIGHT: "right", LEFT: "left"}


@dataclass
class Piece:
    surface: Surface
    colors: np.ndarray
    weights: Weights
    # The solid it was meshed from. Strands of hair are open sheets and have none.
    solid: Shape | None = None


# The hat was fitted round the base model at 1.22 times its size. This keeps it fitting the head she has now.
HAT_GROWTH = SCALE / 1.22


def grow(point: np.ndarray) -> np.ndarray:
    return HEAD + (point - HEAD) * HAT_GROWTH


def before_growth(solid: Shape, points: np.ndarray) -> np.ndarray:
    return solid(HEAD + (points - HEAD) / HAT_GROWTH)


def grown(part: Piece) -> Piece:
    part.surface.points = grow(part.surface.points)
    part.solid = partial(before_growth, part.solid)
    return part


def linear(code: str) -> np.ndarray:
    value = np.array([int(code[at : at + 2], 16) / 255 for at in (1, 3, 5)])
    return np.where(value <= 0.04045, value / 12.92, ((value + 0.055) / 1.055) ** 2.4)


def shade(light: str, deep: str, share: np.ndarray) -> np.ndarray:
    return linear(light) * (1 - share[:, None]) + linear(deep) * share[:, None]


def rigid(bone: str, points: np.ndarray) -> Weights:
    return {bone: np.ones(len(points))}


def piece(shape: Shape, box: tuple[np.ndarray, np.ndarray], voxel: float, triangles: int, light: str, weigh: Weigh, deep: str | None = None, depth: Shape | None = None) -> Piece:
    """`depth` says how far into the deeper colour each point sits, 0..1."""
    skin = surface(shape, box[0], box[1], voxel, triangles)
    share = np.zeros(len(skin.points)) if depth is None else np.clip(depth(skin.points), 0.0, 1.0)
    return Piece(skin, shade(light, deep or light, share), weigh(skin.points), shape)


def around(centre: np.ndarray, half: tuple[float, float, float]) -> tuple[np.ndarray, np.ndarray]:
    return vector(centre) - vector(half), vector(centre) + vector(half)


# Jacket

TORSO_HEIGHTS = [-0.06, -0.03, 0.03, 0.11, 0.19, 0.255, 0.3, 0.338, 0.372]
TORSO_DEPTH = Profile(TORSO_HEIGHTS, [0.135, 0.147, 0.144, 0.137, 0.135, 0.126, 0.102, 0.074, 0.062], 0.02)
TORSO_WIDTH = Profile(TORSO_HEIGHTS, [0.176, 0.191, 0.182, 0.171, 0.174, 0.17, 0.132, 0.082, 0.066], 0.02)
TORSO_LOW = -0.062
TORSO_HIGH = 0.365
TORSO_BAFFLE = 0.061
SLEEVE_BAFFLE = 0.058
BAFFLE_PUFF = 0.013
HEM_RIBS = 34
# Cloth this far either side of a knee or elbow takes part in the bend.
BEND_REACH = 0.075


def puff(share: np.ndarray) -> np.ndarray:
    """1 at the middle of each quilted channel and 0 on its seams."""
    return np.sqrt(np.abs(np.sin(np.pi * share)))


def torso(points: np.ndarray) -> np.ndarray:
    height = points[:, 1] - SPINE_BASE[1]
    outline = ellipse(points[:, 0] - SPINE_BASE[0] - 0.004, points[:, 2], TORSO_DEPTH(height), TORSO_WIDTH(height))
    middle = (TORSO_LOW + TORSO_HIGH) / 2
    return cut(outline, np.abs(height - middle) - (TORSO_HIGH - middle), 0.03)


def torso_channel(points: np.ndarray) -> np.ndarray:
    return puff((points[:, 1] - SPINE_BASE[1] - TORSO_LOW) / TORSO_BAFFLE)


def sleeve(side: float, points: np.ndarray) -> np.ndarray:
    name = SIDE_NAMES[side]
    shoulder, elbow, wrist = (BODY.origins[f"{name}{part}"] for part in ("UpperArm", "Forearm", "Hand"))
    cuff = elbow + (wrist - elbow) * 0.93
    return join(capsule(points, shoulder, elbow, 0.073, 0.07), capsule(points, elbow, cuff, 0.07, 0.058), 0.02)


def sleeve_channel(side: float, points: np.ndarray) -> np.ndarray:
    name = SIDE_NAMES[side]
    shoulder, elbow, wrist = (BODY.origins[f"{name}{part}"] for part in ("UpperArm", "Forearm", "Hand"))
    upper = share_along(points, shoulder, elbow) * UPPER_ARM
    lower = UPPER_ARM + share_along(points, elbow, wrist) * FOREARM
    bend = smoothstep(-0.03, 0.03, (points - elbow) @ unit(unit(elbow - shoulder) + unit(wrist - elbow)))
    return puff((upper * (1 - bend) + lower * bend) / SLEEVE_BAFFLE)


def on_sleeve(side: float, points: np.ndarray) -> np.ndarray:
    """0 on the torso and 1 on the arm, easing across the armhole."""
    return smoothstep(-0.03, 0.03, torso(points) - sleeve(side, points))


def jacket_channel(points: np.ndarray) -> np.ndarray:
    channel = torso_channel(points)
    for side, _ in SIDES:
        share = on_sleeve(side, points)
        channel = channel * (1 - share) + sleeve_channel(side, points) * share
        # Two sets of seams meeting at the armhole look like dents, so both fade out there.
        meeting = 4 * share * (1 - share)
        channel = channel * (1 - meeting) + 0.72 * meeting
    return channel


def jacket(points: np.ndarray) -> np.ndarray:
    arms = np.minimum(sleeve(RIGHT, points), sleeve(LEFT, points))
    return join(torso(points), arms, 0.03) - BAFFLE_PUFF * (jacket_channel(points) - 0.6)


def jacket_seams(points: np.ndarray) -> np.ndarray:
    return 0.85 * (1 - smoothstep(0.25, 0.75, jacket_channel(points)))


def bend_weights(upper: str, joint: str, lower: str, points: np.ndarray, member: np.ndarray) -> Weights:
    """Shares cloth round a knee or elbow between the limb above, the helper bone in the bend and the limb below."""
    centre = BODY.origins[lower]
    along = (points - centre) @ unit(BODY.frames[upper][:, 1] + BODY.frames[lower][:, 1])
    above = 1 - smoothstep(-BEND_REACH, 0.0, along)
    below = smoothstep(0.0, BEND_REACH, along)
    return {upper: member * above, joint: member * (1 - above - below), lower: member * below}


def torso_weights(points: np.ndarray) -> Weights:
    height = points[:, 1] - SPINE_BASE[1]
    chest = smoothstep(0.02, 0.2, height)
    hips = 1 - smoothstep(-0.12, 0.06, height)
    return {"hips": hips, "chest": chest, "waist": np.maximum(0.0, 1 - hips - chest)}


def jacket_weights(points: np.ndarray) -> Weights:
    weights = torso_weights(points)
    for side, name in SIDES:
        shoulder, down = BODY.origins[f"{name}UpperArm"], BODY.frames[f"{name}UpperArm"][:, 1]
        arm = on_sleeve(side, points) * smoothstep(-0.05, 0.07, (points - shoulder) @ unit(down + vector((0, 0, side * 0.6))))
        for bone in ("hips", "waist", "chest"):
            weights[bone] = weights[bone] * (1 - arm)
        weights.update(bend_weights(f"{name}UpperArm", f"{name}Elbow", f"{name}Forearm", points, arm))
    return weights


def hem(points: np.ndarray) -> np.ndarray:
    height = points[:, 1] - SPINE_BASE[1]
    band = ellipse(points[:, 0] - SPINE_BASE[0] - 0.004, points[:, 2], np.full(len(points), 0.149), np.full(len(points), 0.198))
    ribs = 0.0025 * np.cos(np.arctan2(points[:, 2], points[:, 0] - SPINE_BASE[0]) * HEM_RIBS)
    return cut(band - ribs, np.abs(height + 0.066) - 0.026, 0.024)


def hem_grooves(points: np.ndarray) -> np.ndarray:
    return 0.35 - 0.35 * np.cos(np.arctan2(points[:, 2], points[:, 0] - SPINE_BASE[0]) * HEM_RIBS)


def zip_strip(points: np.ndarray) -> np.ndarray:
    height = points[:, 1] - SPINE_BASE[1]
    strip = np.maximum(np.abs(points[:, 2]) - 0.013, np.abs(height - 0.145) - 0.185)
    return cut(np.maximum(strip, SPINE_BASE[0] - points[:, 0]), jacket(points) - 0.006, 0.006)


def heart(across: np.ndarray, up: np.ndarray) -> np.ndarray:
    """A heart about one unit tall, its point at the origin."""
    across = np.abs(across)
    lobe = np.hypot(across - 0.25, up - 0.75) - math.sqrt(2) / 4
    along = np.maximum(across + up, 0.0) / 2
    side = np.sqrt(np.minimum(across**2 + (up - 1) ** 2, (across - along) ** 2 + (up - along) ** 2)) * np.sign(across - up)
    return np.where(across + up > 1, lobe, side)


def heart_patch(garment: Shape, origin: np.ndarray, normal: np.ndarray, upward: np.ndarray, size: float, height: float, points: np.ndarray) -> np.ndarray:
    """A heart lying on a garment, standing `height` proud of it."""
    local = into(points, origin, basis(normal, upward))
    outline = np.maximum(heart(local[:, 2] / size, local[:, 1] / size + 0.55) * size, -local[:, 0] - 0.05)
    return cut(outline, garment(points) - height, 0.006)


# Snow pants


def leg(side: float, points: np.ndarray) -> np.ndarray:
    name = SIDE_NAMES[side]
    hip, knee = BODY.origins[f"{name}Thigh"], BODY.origins[f"{name}Shin"]
    ankle = BODY.end(f"{name}Shin", SHIN)
    along = share_along(points, knee, ankle)
    around_leg = into(points, knee, BODY.frames[f"{name}Shin"])
    turn = np.arctan2(around_leg[:, 2], around_leg[:, 0])
    # Loose cloth stacks up where it meets the boot.
    folds = 0.0095 * np.sin(2 * np.pi * (along * 5.2 + 0.12 * np.sin(turn * 2 + side))) * smoothstep(0.2, 0.5, along)
    calf = capsule(points, knee, knee + (ankle - knee) * 0.68, 0.085, 0.091) + folds
    return join(capsule(points, hip, knee, 0.1, 0.086), calf, 0.035)


def pelvis(points: np.ndarray) -> np.ndarray:
    return ellipsoid(points, HIPS + vector((-0.012, 0.0, 0)), (0.128, 0.115, 0.168))


def pants(points: np.ndarray) -> np.ndarray:
    legs = join(leg(RIGHT, points), leg(LEFT, points), 0.02)
    return cut(join(pelvis(points), legs, 0.05), points[:, 1] - HIPS[1] - 0.03, 0.02)


def leg_weights(name: str, points: np.ndarray, member: np.ndarray) -> Weights:
    return bend_weights(f"{name}Thigh", f"{name}Knee", f"{name}Shin", points, member)


def seat(points: np.ndarray) -> np.ndarray:
    """1 where the trousers belong to the hips however far the legs fold: between the thighs and behind them."""
    between = 1 - smoothstep(0.02, 0.13, np.abs(points[:, 2]))
    behind = smoothstep(0.01, -0.085, points[:, 0] - HIPS[0])
    height = smoothstep(-0.24, -0.1, points[:, 1] - HIPS[1])
    return np.maximum(between, 0.8 * behind) * height


def pants_weights(points: np.ndarray) -> Weights:
    right = smoothstep(-0.05, 0.05, leg(LEFT, points) - leg(RIGHT, points))
    member = smoothstep(-0.05, 0.05, pelvis(points) - np.minimum(leg(RIGHT, points), leg(LEFT, points))) * (1 - seat(points))
    weights: Weights = {"hips": 1 - member}
    weights.update(leg_weights("right", points, member * right))
    weights.update(leg_weights("left", points, member * (1 - right)))
    return weights


def side_stripe(side: float, points: np.ndarray) -> np.ndarray:
    """A pale band down the outside of the leg."""
    name = SIDE_NAMES[side]
    distance = np.full(len(points), 1.0)
    for bone, start, end in ((f"{name}Thigh", 0.05, THIGH + 0.02), (f"{name}Shin", -0.02, SHIN * 0.7)):
        local = into(points, BODY.origins[bone], BODY.frames[bone])
        # The limb's z axis points to the rider's left on both legs.
        outside = -side * local[:, 2]
        band = np.maximum(np.maximum(np.abs(local[:, 0]) - 0.017, 0.03 - outside), np.abs(local[:, 1] - (start + end) / 2) - (end - start) / 2)
        distance = join(distance, band, 0.03)
    # Cloth bunches up inside a deeply bent knee, so the band stands further out there.
    bend = np.exp(-((np.linalg.norm(points - BODY.origins[f"{name}Shin"], axis=1) / 0.12) ** 2))
    return cut(distance, leg(side, points) - 0.006 - 0.008 * bend, 0.006)


# Boots and bindings, in the boot's own frame: toes toward +x, sole at 0.


def in_boot(side: float, points: np.ndarray) -> np.ndarray:
    name = f"{SIDE_NAMES[side]}Boot"
    return into(points, BODY.origins[name], BODY.frames[name])


def foot(local: np.ndarray) -> np.ndarray:
    toe = ellipsoid(local, (0.08, 0.077, 0), (0.088, 0.058, 0.066))
    body = capsule(local, (-0.05, 0.08, 0), (0.055, 0.075, 0), 0.064, 0.058)
    return join(toe, body, 0.03)


def shaft(local: np.ndarray) -> np.ndarray:
    return cut(capsule(local, (-0.05, 0.085, 0), (-0.046, 0.225, 0), 0.067, 0.075), local[:, 1] - 0.236, 0.01)


def boot(side: float, points: np.ndarray) -> np.ndarray:
    local = in_boot(side, points)
    return cut(join(foot(local), shaft(local), 0.035), 0.036 - local[:, 1], 0.008)


def sole(side: float, points: np.ndarray) -> np.ndarray:
    local = in_boot(side, points)
    outline = capsule(local * vector((1, 0, 1)), (-0.05, 0, 0), (0.095, 0, 0), 0.07, 0.072)
    return cut(outline, np.abs(local[:, 1] - 0.036) - 0.013, 0.008)


def base_plate(side: float, points: np.ndarray) -> np.ndarray:
    local = in_boot(side, points)
    return cut(capsule(local * vector((1, 0, 1)), (-0.075, 0, 0), (0.105, 0, 0), 0.079, 0.079), np.abs(local[:, 1] - 0.012) - 0.012, 0.008)


def high_back(side: float, points: np.ndarray) -> np.ndarray:
    """The curved plate behind the calf that lets an edge be tipped with the shin."""
    local = in_boot(side, points)
    height = local[:, 1] - 0.03
    shell = np.abs(shaft(local) - 0.013) - 0.007
    outline = np.hypot(local[:, 2] / 0.056, np.maximum(height - 0.1, 0) / 0.055) - 1
    return cut(np.maximum(np.maximum(shell, local[:, 0] + 0.075), -height), outline * 0.05, 0.007)


def straps(side: float, points: np.ndarray) -> np.ndarray:
    local = in_boot(side, points)
    upper = join(foot(local), shaft(local), 0.035)
    toe = cut(np.abs(local[:, 0] - 0.112 + (local[:, 1] - 0.08) * 0.25) - 0.011, upper - 0.008, 0.005)
    ankle = cut(np.abs(local[:, 0] - 0.03 + (local[:, 1] - 0.1) * 0.5) - 0.015, upper - 0.009, 0.005)
    return np.maximum(np.minimum(toe, ankle), np.abs(local[:, 1] - 0.106) - 0.08)


def buckles(side: float, points: np.ndarray) -> np.ndarray:
    local = in_boot(side, points)
    outside = side if side == LEFT else RIGHT
    spots = ((0.03, 0.105, 0.064), (0.112, 0.085, 0.058))
    return np.minimum(*[rounded_box(local, (x, y, outside * z), (0.017, 0.013, 0.012), 0.006) for x, y, z in spots])


def fleece_ring(origin: np.ndarray, frame: np.ndarray, radius: float, ball: float, count: int, seed: int) -> tuple[np.ndarray, np.ndarray]:
    """Centres and sizes of the tufts round a cuff whose axis is the frame's y."""
    random = np.random.default_rng(seed)
    turn = np.arange(count) / count * 2 * np.pi
    lift = random.uniform(-0.25, 0.25, count) * ball
    local = np.stack([np.cos(turn) * radius, lift, np.sin(turn) * radius], axis=1)
    return local @ frame.T + origin, ball * random.uniform(0.88, 1.12, count)


def fleece(origin: np.ndarray, frame: np.ndarray, radius: float, ball: float, count: int, seed: int, triangles: int, weigh: Weigh) -> Piece:
    centres, radii = fleece_ring(origin, frame, radius, ball, count, seed)
    shape = partial(tuft, centres=centres, radii=radii, blend=ball * 0.45)
    creases = partial(fleece_creases, centres=centres, radii=radii)
    reach = radius + ball * 1.4
    return piece(shape, around(origin, (reach, reach, reach)), ball / 4, triangles, FLEECE, weigh, FLEECE_DEEP, creases)


def fleece_creases(points: np.ndarray, centres: np.ndarray, radii: np.ndarray) -> np.ndarray:
    nearest = np.min(np.linalg.norm(points[:, None] - centres, axis=2) - radii, axis=1)
    return smoothstep(-0.001, 0.004, nearest) * 0.8


# Paw mittens, in the hand's frame: y toward the fingertips.


def palm_side(side: float) -> float:
    """Which way along the hand's z the palm faces with the arms held out."""
    return -side


def mitten(side: float, points: np.ndarray) -> np.ndarray:
    name = f"{SIDE_NAMES[side]}Hand"
    local = into(points, BODY.origins[name], BODY.frames[name])
    paw = ellipsoid(local, (0, 0.062, 0), (0.05, 0.062, 0.04))
    thumb = capsule(local, (-0.02, 0.032, 0), (-0.056, 0.07, palm_side(side) * 0.008), 0.02, 0.021)
    return join(paw, thumb, 0.018)


def paw_pads(side: float, points: np.ndarray) -> np.ndarray:
    name = f"{SIDE_NAMES[side]}Hand"
    local = into(points, BODY.origins[name], BODY.frames[name])
    palm = palm_side(side)
    middle = ellipsoid(local, (0, 0.05, palm * 0.035), (0.023, 0.018, 0.012))
    toes = [(-0.027, 0.078, 0.03), (-0.009, 0.094, 0.028), (0.011, 0.094, 0.028), (0.028, 0.078, 0.03)]
    for x, y, z in toes:
        middle = np.minimum(middle, ellipsoid(local, (x, y, palm * z), (0.0095, 0.0105, 0.01)))
    return middle


# Hat and goggles, relative to the base of the skull.

HAT_CENTRE = HEAD + vector((-0.004, 0.152, 0))
HAT_RADII = (0.163, 0.152, 0.149)
BRIM_FRONT = HEAD + vector((0.15, 0.176, 0))
BRIM_BACK = HEAD + vector((-0.15, 0.088, 0))
BRIM_UP = unit(np.array([-(BRIM_FRONT - BRIM_BACK)[1], (BRIM_FRONT - BRIM_BACK)[0], 0.0]))
RIBS = 30
RIB_DEPTH = 0.0035
GOGGLE_LIFT = 0.058


def above_brim(points: np.ndarray) -> np.ndarray:
    return (points - BRIM_BACK) @ BRIM_UP


def ribbing(points: np.ndarray) -> np.ndarray:
    turn = np.arctan2(points[:, 2] - HAT_CENTRE[2], points[:, 0] - HAT_CENTRE[0])
    return 0.5 + 0.5 * np.cos(turn * RIBS)


def dome(points: np.ndarray) -> np.ndarray:
    crown = ellipsoid(points, HAT_CENTRE, HAT_RADII)
    slouch = ellipsoid(points, HAT_CENTRE + vector((-0.055, 0.075, 0)), (0.115, 0.1, 0.115))
    return join(crown, slouch, 0.05)


def hat(points: np.ndarray) -> np.ndarray:
    ribbed = dome(points) - RIB_DEPTH * ribbing(points) * (1 - smoothstep(0.1, 0.2, above_brim(points)))
    return cut(ribbed, 0.004 - above_brim(points), 0.01)


def hat_cuff(points: np.ndarray) -> np.ndarray:
    shell = np.abs(dome(points) - 0.004) - 0.015 - RIB_DEPTH * ribbing(points)
    return cut(shell, np.abs(above_brim(points) - 0.02) - 0.029, 0.016)


def hat_grooves(points: np.ndarray) -> np.ndarray:
    return (1 - ribbing(points)) * 0.55 * (1 - smoothstep(0.12, 0.2, above_brim(points)))


EAR_HEIGHTS = [-0.03, 0.0, 0.03, 0.06, 0.085, 0.1]
EAR_WIDTH = Profile(EAR_HEIGHTS, [0.06, 0.056, 0.046, 0.032, 0.018, 0.008], 0.006)
EAR_DEPTH = Profile(EAR_HEIGHTS, [0.04, 0.036, 0.028, 0.021, 0.014, 0.008], 0.006)


def ear_frame(side: float) -> tuple[np.ndarray, np.ndarray]:
    root = HEAD + vector((-0.022, 0.278, side * 0.084))
    upward = unit(vector((-0.12, 1.0, side * 0.42)))
    forward = unit(np.cross(upward, vector((0, 0, 1.0))))
    return root, np.stack([forward, upward, np.cross(forward, upward)], axis=1)


def ear(side: float, points: np.ndarray) -> np.ndarray:
    local = into(points, *ear_frame(side))
    outline = ellipse(local[:, 0], local[:, 2], EAR_DEPTH(local[:, 1]), EAR_WIDTH(local[:, 1]))
    return cut(outline, np.abs(local[:, 1] - 0.033) - 0.067, 0.012)


def ear_lining(side: float, points: np.ndarray) -> np.ndarray:
    local = into(points, *ear_frame(side))
    inset = ellipse(local[:, 0] - 0.004, local[:, 2], EAR_DEPTH(local[:, 1]), EAR_WIDTH(local[:, 1]) * 0.62)
    return np.maximum(cut(inset, np.abs(local[:, 1] - 0.036) - 0.044, 0.01), -local[:, 0])


def goggle_height(points: np.ndarray) -> np.ndarray:
    return above_brim(points) - GOGGLE_LIFT


def goggle_window(points: np.ndarray, half_width: float, half_height: float) -> np.ndarray:
    beyond = np.stack([np.abs(points[:, 2]) - half_width + half_height, np.abs(goggle_height(points)) - half_height + 0.024], axis=1)
    corner = np.linalg.norm(np.maximum(beyond, 0), axis=1) + np.minimum(beyond.max(axis=1), 0) - 0.024
    return np.maximum(corner, HAT_CENTRE[0] - points[:, 0])


def goggle_frame(points: np.ndarray) -> np.ndarray:
    return cut(goggle_window(points, 0.108, 0.041), np.abs(dome(points) - 0.026) - 0.016, 0.012)


def goggle_lens(points: np.ndarray) -> np.ndarray:
    return cut(goggle_window(points, 0.092, 0.03), np.abs(dome(points) - 0.034) - 0.014, 0.01)


def goggle_strap(points: np.ndarray) -> np.ndarray:
    return cut(np.abs(goggle_height(points)) - 0.016, np.abs(dome(points) - 0.012) - 0.012, 0.007)


# Scarf loop

LOOPS = (
    (SPINE_BASE + vector((0.004, 0.326, 0)), vector((0.2, 1, 0)), 0.081, 0.037),
    (SPINE_BASE + vector((0.006, 0.362, 0)), vector((0.3, 1, 0.08)), 0.073, 0.031),
)


def scarf_loop(points: np.ndarray) -> np.ndarray:
    distance = np.full(len(points), 1.0)
    for index, (centre, axis, radius, tube) in enumerate(LOOPS):
        turn = np.arctan2(points[:, 2] - centre[2], points[:, 0] - centre[0])
        gathers = 0.004 * np.sin(turn * 7 + (points[:, 1] - centre[1]) * 70 + index * 2)
        distance = join(distance, ring(points, centre, axis, radius, tube) + gathers, 0.008)
    return distance


# Penguin backpack

PACK = SPINE_BASE + vector((-0.137, 0.17, 0))
PACK_NECK = PACK + vector((-0.076, 0.098, 0))
FLIPPERS = {side: PACK + vector((-0.07, 0.062, side * 0.1)) for side in (RIGHT, LEFT)}


def pack_body(points: np.ndarray) -> np.ndarray:
    return ellipsoid(points, PACK + vector((-0.073, -0.012, 0)), (0.084, 0.128, 0.114))


def badge(ground: Shape, outline: np.ndarray, points: np.ndarray) -> np.ndarray:
    """A pale patch lying on a rounder shape, with a clean stitched edge instead of a ragged line where two surfaces cross."""
    return cut(outline, ground(points) - 0.005, 0.004)


def pack_belly(points: np.ndarray) -> np.ndarray:
    local = points - PACK
    outline = np.hypot(local[:, 2] / 0.074, (local[:, 1] + 0.036) / 0.082) - 1
    return badge(pack_body, np.maximum(outline * 0.07, local[:, 0] + 0.07), points)


def pack_feet(points: np.ndarray) -> np.ndarray:
    feet = [ellipsoid(points, PACK + vector((-0.122, -0.128, side * 0.047)), (0.04, 0.016, 0.03)) for side in (RIGHT, LEFT)]
    return np.minimum(*feet)


def pack_head(points: np.ndarray) -> np.ndarray:
    skull = ellipsoid(points, PACK_NECK + vector((-0.004, 0.06, 0)), (0.089, 0.082, 0.094))
    tuft_top = capsule(points, PACK_NECK + vector((0, 0.13, 0)), PACK_NECK + vector((-0.02, 0.162, 0)), 0.014, 0.004)
    return join(skull, tuft_top, 0.015)


def pack_mask(points: np.ndarray) -> np.ndarray:
    local = points - PACK_NECK
    lobes = [(np.hypot((local[:, 2] - side * 0.032) / 0.043, (local[:, 1] - 0.055) / 0.044) - 1) * 0.04 for side in (RIGHT, LEFT)]
    return badge(pack_head, np.maximum(join(lobes[0], lobes[1], 0.012), local[:, 0] + 0.03), points)


def pack_eyes(points: np.ndarray) -> np.ndarray:
    return np.minimum(*[ellipsoid(points, PACK_NECK + vector((-0.0935, 0.064, side * 0.037)), (0.009, 0.0135, 0.0105)) for side in (RIGHT, LEFT)])


def pack_glints(points: np.ndarray) -> np.ndarray:
    return np.minimum(*[ellipsoid(points, PACK_NECK + vector((-0.1015, 0.0695, side * 0.037 - 0.003)), (0.0035, 0.0042, 0.0038)) for side in (RIGHT, LEFT)])


def pack_beak(points: np.ndarray) -> np.ndarray:
    return ellipsoid(points, PACK_NECK + vector((-0.101, 0.045, 0)), (0.021, 0.0105, 0.017))


def pack_blush(points: np.ndarray) -> np.ndarray:
    return np.minimum(*[ellipsoid(points, PACK_NECK + vector((-0.083, 0.04, side * 0.059)), (0.008, 0.009, 0.0125)) for side in (RIGHT, LEFT)])


def flipper_tip(side: float) -> np.ndarray:
    return FLIPPERS[side] + vector((-0.012, -0.12, side * 0.052))


def flipper(side: float, points: np.ndarray) -> np.ndarray:
    tip = flipper_tip(side)
    frame = basis(vector((1, 0, 0)), tip - FLIPPERS[side])
    return ellipsoid(into(points, (FLIPPERS[side] + tip) / 2, frame), (0, 0, 0), (0.036, 0.072, 0.0165))


def pack_bow(points: np.ndarray) -> np.ndarray:
    return ring(points, PACK_NECK + vector((0, -0.002, 0)), (0, 1, 0), 0.07, 0.0145)


def strap_path(side: float) -> np.ndarray:
    """Over the shoulder, down the chest and back under the arm, lying on the jacket."""
    knots = np.array([
        (-0.15, 0.19, 0.075), (-0.135, 0.27, 0.1), (-0.075, 0.345, 0.108), (0.02, 0.365, 0.1), (0.1, 0.31, 0.09), (0.14, 0.21, 0.088),
        (0.135, 0.12, 0.106), (0.08, 0.07, 0.15), (-0.03, 0.075, 0.18), (-0.11, 0.085, 0.13), (-0.15, 0.1, 0.06),
    ]) * vector((1, 1, side)) + SPINE_BASE
    share = np.linspace(0, len(knots) - 1, 34)
    path = np.stack([Profile(list(range(len(knots))), list(knots[:, axis]), 0.35)(share) for axis in range(3)], axis=1)
    return settle(jacket, path, 0.004)


def pack_strap(path: np.ndarray, points: np.ndarray) -> np.ndarray:
    distance = np.full(len(points), 1.0)
    for start, end in zip(path[:-1], path[1:]):
        distance = np.minimum(distance, capsule(points, start, end, 0.0145, 0.0145))
    return distance


def neck(points: np.ndarray) -> np.ndarray:
    return capsule(points, SPINE_BASE + vector((-0.004, 0.33, 0)), HEAD + vector((-0.012, 0.05, 0)), 0.05, 0.05)


NAPE_CENTRE = HEAD + vector((-0.03, 0.13, 0))
NAPE_LOCKS = 11
NAPE_END = -0.118


def nape_furrow(points: np.ndarray) -> np.ndarray:
    """1 in the middle of each lock at the back of the neck and 0 between them. The locks lean together as they fall."""
    turn = np.arctan2(points[:, 2], NAPE_CENTRE[0] - points[:, 0])
    fall = np.clip((NAPE_CENTRE[1] - points[:, 1]) / 0.13, 0, 1)
    return np.abs(np.cos(turn * NAPE_LOCKS / 2 * (1 + 0.35 * fall)))


def nape(points: np.ndarray) -> np.ndarray:
    skull = ellipsoid(points, NAPE_CENTRE, (0.118, 0.15, 0.12)) - 0.009 * np.sqrt(nape_furrow(points))
    # Each lock ends in its own point.
    ends = (NAPE_END + 0.034 * (1 - nape_furrow(points))) - (points[:, 1] - NAPE_CENTRE[1])
    return cut(np.maximum(skull, points[:, 0] - HEAD[0] - 0.005), ends * 0.7, 0.008)


def nape_shade(points: np.ndarray) -> np.ndarray:
    return 0.85 * (1 - smoothstep(0.1, 0.65, nape_furrow(points)))


def dress() -> list[Piece]:
    """Everything she wears, coloured and bound to the skeleton."""
    pieces = [
        piece(jacket, around(SPINE_BASE + vector((0.02, 0.16, 0)), (0.26, 0.29, 0.56)), 0.007, 4500, MINT, jacket_weights, MINT_DEEP, jacket_seams),
        piece(hem, around(SPINE_BASE + vector((0, -0.066, 0)), (0.17, 0.05, 0.22)), 0.007, 700, CREAM, torso_weights, CREAM_DEEP, hem_grooves),
        piece(zip_strip, around(SPINE_BASE + vector((0.1, 0.13, 0)), (0.09, 0.26, 0.03)), 0.005, 180, CREAM, torso_weights),
        piece(pants, around(vector((0.03, 0.47, 0)), (0.27, 0.36, 0.44)), 0.008, 2800, GRAPE, pants_weights, GRAPE_DEEP, pants_shade),
        piece(scarf_loop, around(SPINE_BASE + vector((0, 0.345, 0)), (0.15, 0.1, 0.15)), 0.006, 850, CORAL, partial(rigid, "chest"), CORAL_DEEP, scarf_shade),
        piece(neck, around(HEAD, (0.09, 0.16, 0.09)), 0.012, 120, SKIN_TONE, partial(rigid, "head")),
        grown(piece(nape, around(HEAD + vector((0, 0.13, 0)), (0.17, 0.17, 0.15)), 0.006, 900, "#ff94b7", partial(rigid, "head"), "#d9527f", nape_shade)),
    ]
    pieces += hat_pieces()
    pieces += pack_pieces()
    for side, name in SIDES:
        pieces += limb_pieces(side, name)
    spot = SPINE_BASE + vector((0.13, 0.225, LEFT * 0.052))
    badge_heart = partial(heart_patch, jacket, spot, vector((1, 0, -0.15)), vector((0, 1, 0)), 0.05, 0.007)
    pieces.append(piece(badge_heart, around(spot, (0.06, 0.045, 0.045)), 0.003, 180, ROSE, torso_weights))
    return pieces


def pants_shade(points: np.ndarray) -> np.ndarray:
    """Deeper toward the crotch and the inside of the knees."""
    inner = 1 - smoothstep(0.02, 0.14, np.abs(points[:, 2]))
    return 0.6 * inner * (1 - smoothstep(HIPS[1] - 0.1, HIPS[1] + 0.02, points[:, 1]))


def scarf_shade(points: np.ndarray) -> np.ndarray:
    first, second = (np.abs(ring(points, *loop)) for loop in LOOPS)
    return 0.9 * (1 - smoothstep(0.0, 0.012, np.abs(first - second)))


def hat_pieces() -> list[Piece]:
    on_head = partial(rigid, "head")
    box = around(HAT_CENTRE + vector((-0.02, 0.03, 0)), (0.21, 0.2, 0.19))
    pieces = [
        piece(hat, box, 0.007, 1200, CREAM, on_head, CREAM_DEEP, hat_grooves),
        piece(hat_cuff, box, 0.006, 1300, BLOSSOM, on_head, ROSE, hat_grooves),
        piece(goggle_strap, box, 0.006, 420, PLUM, on_head),
        piece(goggle_frame, box, 0.006, 420, FLEECE, on_head),
    ]
    for side, name in SIDES:
        root, frame = ear_frame(side)
        BODY.add(f"{name}Ear", grow(root), frame, "head")
        spot = around(root + frame[:, 1] * 0.035, (0.08, 0.09, 0.08))
        pieces.append(piece(partial(ear, side), spot, 0.006, 300, CREAM, partial(rigid, f"{name}Ear")))
        pieces.append(piece(partial(ear_lining, side), spot, 0.005, 140, ROSE, partial(rigid, f"{name}Ear")))
    return [grown(part) for part in pieces]


def pack_pieces() -> list[Piece]:
    BODY.add("pack", PACK, None, "chest")
    BODY.add("packHead", PACK_NECK, None, "pack")
    on_pack, on_neck = partial(rigid, "pack"), partial(rigid, "packHead")
    body_box = around(PACK + vector((-0.07, -0.01, 0)), (0.12, 0.17, 0.14))
    head_box = around(PACK_NECK + vector((-0.02, 0.06, 0)), (0.12, 0.13, 0.12))
    pieces = [
        piece(pack_body, body_box, 0.009, 420, PENGUIN, on_pack),
        piece(pack_belly, body_box, 0.008, 260, CREAM, on_pack),
        piece(pack_feet, body_box, 0.006, 160, BEAK, on_pack),
        piece(pack_bow, body_box, 0.007, 260, ROSE, on_pack),
        piece(pack_head, head_box, 0.008, 440, PENGUIN, on_neck),
        piece(pack_mask, head_box, 0.007, 320, CREAM, on_neck),
        piece(pack_eyes, head_box, 0.0035, 140, INK, on_neck),
        piece(pack_glints, head_box, 0.0015, 40, FLEECE, on_neck),
        piece(pack_beak, head_box, 0.004, 100, BEAK, on_neck),
        piece(pack_blush, head_box, 0.0035, 90, BLOSSOM, on_neck),
    ]
    for side, name in SIDES:
        BODY.add(f"{name}Flipper", FLIPPERS[side], limb_frame(FLIPPERS[side], flipper_tip(side), vector((1, 0, 0))), "pack")
        box = around(FLIPPERS[side] + vector((0, -0.06, side * 0.026)), (0.06, 0.1, 0.07))
        pieces.append(piece(partial(flipper, side), box, 0.006, 140, PENGUIN_DEEP, partial(rigid, f"{name}Flipper")))
        path = strap_path(side)
        box = path.min(axis=0) - 0.03, path.max(axis=0) + 0.03
        pieces.append(piece(partial(pack_strap, path), box, 0.006, 360, ROSE, torso_weights))
    return pieces


def limb_pieces(side: float, name: str) -> list[Piece]:
    boot_origin, boot_frame = BODY.origins[f"{name}Boot"], BODY.frames[f"{name}Boot"]
    on_boot, on_hand = partial(rigid, f"{name}Boot"), partial(rigid, f"{name}Hand")
    boot_box = around(boot_origin + vector((0, 0.14, 0)), (0.23, 0.17, 0.17))
    hand_origin, hand_frame = BODY.origins[f"{name}Hand"], BODY.frames[f"{name}Hand"]
    hand_box = around(hand_origin + hand_frame[:, 1] * 0.06, (0.11, 0.11, 0.11))
    knee = BODY.origins[f"{name}Shin"]
    return [
        piece(partial(side_stripe, side), around(knee + vector((-0.05, -0.05, 0)), (0.27, 0.4, 0.27)), 0.007, 420, CREAM, pants_weights),
        piece(partial(boot, side), boot_box, 0.007, 560, ROSE, on_boot),
        piece(partial(sole, side), boot_box, 0.007, 180, FLEECE, on_boot),
        piece(partial(base_plate, side), boot_box, 0.006, 160, PLUM, on_boot),
        piece(partial(high_back, side), boot_box, 0.005, 200, MINT, on_boot),
        piece(partial(straps, side), boot_box, 0.0045, 320, PLUM, on_boot),
        piece(partial(buckles, side), boot_box, 0.0045, 80, HONEY, on_boot),
        fleece(boot_origin + boot_frame @ vector((-0.046, 0.246, 0)), boot_frame, 0.075, 0.033, 13, 3, 480, on_boot),
        piece(partial(mitten, side), hand_box, 0.006, 320, CREAM, on_hand),
        piece(partial(paw_pads, side), hand_box, 0.003, 200, ROSE, on_hand),
        fleece(hand_origin + hand_frame[:, 1] * 0.004, hand_frame, 0.047, 0.023, 11, 5, 360, on_hand),
    ]


def goggles() -> Surface:
    """The lens mirrors the sky, so it is a part of its own with the game's lens material."""
    lens = surface(goggle_lens, *around(HAT_CENTRE + vector((0.08, 0.06, 0)), (0.16, 0.14, 0.14)), 0.006, 360)
    lens.points = grow(lens.points)
    return lens
