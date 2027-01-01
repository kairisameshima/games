import numpy as np

# The cut and the paint both read these lines, so stitching follows the real edges. All lengths are metres.
WAIST_LOW, WAIST_HIGH = 0.985, 1.083
SKIRT_HEM = 0.752
STOCKING_TOP, LEATHER_TOP = 0.704, 0.606

FRONT_TIP, FRONT_LOW, FRONT_CORNER = 1.318, 1.203, np.array([0.090, 1.243])
BACK_TIP, BACK_WIDE, BACK_V, BACK_HALF = 1.322, 1.175, WAIST_HIGH + 0.004, 0.078

ELBOW, WRIST = np.array([0.2371, 0.0176, 1.1233]), np.array([0.3282, -0.0166, 0.953])
# Shares of the forearm where the lower puff, the gauntlet and the glove end or begin.
PUFF_END, GLOVE_EDGE, GLOVE_POINT = 0.54, 1.00, 0.10

# The waist is laced in front of her right hip, above the bow and the slit.
LACING_X = -0.056
CROSSINGS = (1.018, 1.036, 1.054, 1.072)

# Angles around her where the slit runs, at the waistband and at the hem. She is seen from above, and her front is at 270 degrees.
SLIT_TOP = np.radians(238)
SLIT_HEM = np.radians([216, 249])
SLIT_START = 0.065


def front_opening(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    """Positive inside the window in front of her chest: a pointed arch above, a shallow dip below."""
    share = np.abs(x) / FRONT_CORNER[0]
    upper = FRONT_TIP - (FRONT_TIP - FRONT_CORNER[1]) * share ** 1.2
    lower = FRONT_LOW + (FRONT_CORNER[1] - FRONT_LOW) * share ** 1.7
    return np.minimum(upper - z, z - lower)


def back_opening(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    """Positive inside the open back, which ends in a point at the waistband."""
    rise = np.clip((z - BACK_WIDE) / (BACK_TIP - BACK_WIDE), 0, 1)
    fall = np.clip((BACK_WIDE - z) / (BACK_WIDE - BACK_V), 0, 1)
    half = BACK_HALF * np.where(z > BACK_WIDE, 1 - rise ** 2.7, 1 - np.clip((fall - 0.33) / 0.67, 0, 1) ** 1.08)
    return np.minimum.reduce([half - np.abs(x), BACK_TIP - z, z - BACK_V])


def stroke(x: np.ndarray, z: np.ndarray, points: list[tuple[float, float]], foot: float, tip: float) -> np.ndarray:
    """Positive inside a curved stroke that goes from half the width `foot` to half the width `tip`."""
    line = curve(points, 26)
    best = np.full(np.shape(x), -1.0)
    for i, (a, b) in enumerate(zip(line[:-1], line[1:])):
        way = b - a
        t = np.clip(((x - a[0]) * way[0] + (z - a[1]) * way[1]) / (way @ way), 0, 1)
        half = foot + (tip - foot) * (i + t) / (len(line) - 1)
        best = np.maximum(best, half - np.hypot(x - a[0] - t * way[0], z - a[1] - t * way[1]))
    return best


def curve(points: list[tuple[float, float]], count: int) -> np.ndarray:
    """Catmull-Rom through the points."""
    p = np.asarray(points, dtype=float)
    p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]])
    at = np.linspace(0, len(points) - 1, count)
    i = np.minimum(at.astype(int), len(points) - 2)
    t = (at - i)[:, None]
    a, b, c, d = p[i], p[i + 1], p[i + 2], p[i + 3]
    return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3)


# Holes in the lace, for one half, as distances from the middle and from the tip of each opening. The other half is its mirror image.
FRONT_HOLES = (
    ((0, 8), (30, 48), (55, 70), (50, 90), (35, 82), (22, 92), (0, 70)),
    ((53, 98), (140, 125), (230, 170), (222, 195), (185, 178), (165, 182), (150, 200), (152, 220), (130, 223), (105, 210), (98, 188), (112, 170), (90, 160), (75, 148), (60, 135), (45, 115)),
    ((288, 210), (258, 188), (231, 180), (230, 204), (270, 212)),
    ((308, 260), (283, 238), (245, 223), (222, 248), (195, 242), (158, 252), (148, 278), (172, 305), (205, 312), (214, 300), (202, 284), (216, 275), (238, 286), (248, 312), (300, 282)),
    ((0, 205), (26, 245), (14, 243), (0, 222)),
    ((0, 284), (62, 285), (100, 292), (62, 276), (0, 274)),
)
# The frame around the emblem in the middle: a hole with an island in it.
FRONT_FRAME = ((0, 118), (22, 160), (58, 170), (52, 205), (70, 235), (113, 250), (100, 272), (122, 305), (60, 296), (0, 292))
FRONT_EMBLEM = ((0, 144), (12, 172), (38, 183), (33, 205), (48, 234), (88, 256), (78, 270), (92, 288), (50, 282), (0, 280))
FRONT_SCALE = np.array([0.000261, 0.000261])
BACK_HOLES = (
    ((0, 7), (25, 30), (15, 40), (0, 25)),
    ((80, 63), (160, 130), (130, 125), (115, 95), (85, 83)),
    ((190, 170), (228, 228), (210, 225), (195, 200)),
    ((6, 43), (38, 53), (48, 77), (88, 90), (105, 125), (140, 137), (150, 170), (185, 187), (200, 225), (222, 245), (240, 282),
     (238, 320), (215, 300), (205, 270), (170, 255), (155, 215), (130, 200), (108, 187), (105, 160), (85, 133), (50, 130), (34, 115), (12, 75)),
    ((0, 272), (60, 243), (130, 215), (152, 225), (165, 270), (205, 285), (222, 327), (247, 340), (246, 378), (205, 362), (192, 325), (150, 303), (135, 260), (108, 247), (50, 283), (0, 311)),
    ((0, 85), (18, 110), (0, 137)),
    ((38, 147), (62, 165), (28, 175)),
    ((78, 190), (40, 190), (16, 227), (50, 210)),
)
BACK_SCALE = np.array([0.000306, 0.00034])
# Lower edge of the lace behind, which meets in a point over her spine.
BACK_EDGE = np.array([(0, 343), (50, 318), (100, 291), (116, 297), (128, 330), (170, 343), (193, 387), (233, 403), (262, 445)]) * BACK_SCALE


def outline_distance(x: np.ndarray, z: np.ndarray, corners: np.ndarray) -> np.ndarray:
    """Distance from a closed outline, positive inside."""
    best, inside = np.full(np.shape(x), np.inf), np.zeros(np.shape(x), dtype=bool)
    for a, b in zip(corners, np.roll(corners, -1, 0)):
        way = b - a
        t = np.clip(((x - a[0]) * way[0] + (z - a[1]) * way[1]) / (way @ way), 0, 1)
        best = np.minimum(best, np.hypot(x - a[0] - t * way[0], z - a[1] - t * way[1]))
        crossed = (a[1] > z) != (b[1] > z)
        inside ^= crossed & (x < a[0] + (z - a[1]) * way[0] / (way[1] if way[1] else 1e-9))
    return np.where(inside, best, -best)


def hole(x: np.ndarray, z: np.ndarray, corners: tuple[tuple[float, float], ...], scale: np.ndarray, tip: float) -> np.ndarray:
    points = np.array(corners, dtype=float) * scale
    points[:, 1] = tip - points[:, 1]
    # A hole that touches the middle goes on into its mirror image.
    points[points[:, 0] == 0, 0] = -0.002
    return outline_distance(np.abs(x), z, points)


def front_edge(x: np.ndarray) -> np.ndarray:
    """Lower edge of the lace in front. Between it and the bodice a small keyhole stays open."""
    return np.maximum(1.2325 - 0.0115 * (x / 0.042) ** 2, 1.205)


def front_lace(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    """Positive on the lace in front of her chest, negative in its holes."""
    frame = np.minimum(hole(x, z, FRONT_FRAME, FRONT_SCALE, FRONT_TIP), -hole(x, z, FRONT_EMBLEM, FRONT_SCALE, FRONT_TIP))
    return -np.maximum.reduce([frame, *(hole(x, z, corners, FRONT_SCALE, FRONT_TIP) for corners in FRONT_HOLES)])


def back_edge(x: np.ndarray) -> np.ndarray:
    """Lower edge of the lace behind: steps that rise toward a point over her spine."""
    return BACK_TIP - np.interp(np.abs(x), *BACK_EDGE.T)


def back_lace(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    """Positive on the lace behind: stepped arches one above the other, and a leaf in the middle."""
    return -np.maximum.reduce([hole(x, z, corners, BACK_SCALE, BACK_TIP) for corners in BACK_HOLES])


KNEE_UNIT = 0.033
KNEE_LINES = (
    ((0.0, 1.0), (0.13, 0.66), (0.30, 0.44), (0.15, 0.24), (0.10, 0.02), (0.27, -0.24), (0.19, -0.52), (0.0, -1.0)),
    ((0.10, 0.02), (0.34, 0.10), (0.52, 0.42), (0.70, 0.44), (0.75, 0.24), (0.60, 0.18)),
    ((0.34, 0.10), (0.60, -0.04), (0.84, 0.06), (1.04, 0.20), (1.26, 0.10), (1.22, -0.08), (1.08, -0.05)),
    ((0.27, -0.12), (0.48, -0.38), (0.70, -0.40), (0.72, -0.20), (0.58, -0.19)),
    ((0.82, 0.05), (0.88, -0.24), (1.04, -0.26), (1.05, -0.10)),
    ((0.0, 0.50), (0.0, -0.46)),
)


def knee_motif(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    """Positive on the threads of the knee pads: a long leaf with a curling branch to each side."""
    return np.maximum.reduce([stroke(np.abs(x), z, [(a * KNEE_UNIT, b * KNEE_UNIT) for a, b in line], 0.00155, 0.00120) for line in KNEE_LINES])


def smooth(low: float, high: float, x: np.ndarray) -> np.ndarray:
    t = np.clip((x - low) / (high - low), 0, 1)
    return t * t * (3 - 2 * t)


def fold_places(z: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """1 where the tall leather gathers: above the ankle, and below the knee."""
    return smooth(0.204, 0.226, z) * smooth(0.375, 0.285, z), smooth(0.395, 0.455, z) * smooth(0.502, 0.478, z)


def leather_folds(z: np.ndarray, turn: np.ndarray) -> np.ndarray:
    """Folds of the tall leather, in metres: they cross each other where it gathers, and the calf stays smooth."""
    ankle, knee = fold_places(z)
    one, two = np.sin(z * 158 + 2.0 * np.sin(turn + 0.5)), np.sin(z * 149 - 2.1 * np.sin(turn - 0.3) + 1.9)
    # Pulled cloth folds in sharp ridges with wide valleys between them.
    return (0.0100 * ankle + 0.0074 * knee) * (np.maximum.reduce([one, two, one * 0]) ** 2.6 * 0.80 + 0.07 * (1 + one))


def forearm(p: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Share of the way from the elbow to the wrist, and the angle around the arm from its outside."""
    q = np.column_stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]]) - ELBOW
    axis = WRIST - ELBOW
    length = np.linalg.norm(axis)
    share = q @ axis / length ** 2
    out = np.cross(axis / length, [0, 1.0, 0])
    out *= np.sign(out[0]) / np.linalg.norm(out)
    return share, np.arctan2(q[:, 1] - share * axis[1], (q - np.outer(share, axis)) @ out)


def glove_opening(p: np.ndarray) -> np.ndarray:
    """Positive on the glove, in metres from its edge. The edge rises to a point on both sides of the wrist."""
    share, turn = forearm(p)
    wave = np.abs(np.cos(turn)) ** 3.5 + 0.28 * np.abs(np.sin(turn)) ** 9
    return (share - GLOVE_EDGE + GLOVE_POINT * wave) * np.linalg.norm(WRIST - ELBOW)
