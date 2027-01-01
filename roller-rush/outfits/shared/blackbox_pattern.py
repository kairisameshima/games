import numpy as np

# The cut and the paint both read these lines, so stitching follows the real edges. All lengths are metres.
WAIST_LOW, WAIST_HIGH = 0.985, 1.083
SKIRT_HEM = 0.752
SHORTS_TOP, SHORTS_HEM = 0.985, 0.790
STOCKING_TOP, LEATHER_TOP = 0.712, 0.606

FRONT_TIP, FRONT_LOW, FRONT_CORNER = 1.318, 1.203, np.array([0.090, 1.243])
BACK_TIP, BACK_WIDE, BACK_V, BACK_HALF = 1.322, 1.215, WAIST_HIGH + 0.004, 0.078

ELBOW, WRIST = np.array([0.2371, 0.0176, 1.1233]), np.array([0.3282, -0.0166, 0.953])
# Shares of the forearm where the lower puff, the gauntlet and the glove end or begin.
PUFF_END, GLOVE_EDGE, GLOVE_POINT = 0.52, 1.00, 0.10

# The waist is laced in front of her right hip, above the bow and the slit.
LACING_X = -0.056
CROSSINGS = (1.018, 1.036, 1.054, 1.072)

# Angles around her where the slit runs, at the waistband and at the hem. She is seen from above, and her front is at 270 degrees.
SLIT_TOP = np.radians(238)
SLIT_HEM = np.radians([226, 247])
SLIT_START = 0.09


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
    half = BACK_HALF * np.where(z > BACK_WIDE, np.sqrt(1 - rise ** 2.1), 1 - fall ** 1.9)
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


def front_edge(x: np.ndarray) -> np.ndarray:
    """Lower edge of the lace in front. Between it and the bodice a small keyhole stays open."""
    return np.maximum(1.233 - 0.016 * (x / 0.046) ** 2, 1.205) + 0.0022 * np.cos(x * 250)


def front_lace(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    """Positive on the thick cords of the lace in front of her chest."""
    ax = np.abs(x)
    cords = [
        stroke(ax, z, [(0.0, 1.300), (0.014, 1.288), (0.031, 1.281), (0.040, 1.268), (0.032, 1.258), (0.022, 1.263)], 0.0042, 0.0026),
        stroke(ax, z, [(0.036, 1.280), (0.055, 1.270), (0.072, 1.258), (0.076, 1.247), (0.066, 1.243), (0.059, 1.250)], 0.0040, 0.0024),
        stroke(ax, z, [(0.040, 1.232), (0.050, 1.241), (0.049, 1.254), (0.040, 1.250)], 0.0040, 0.0020),
        stroke(ax, z, [(0.0, 1.282), (0.008, 1.264), (0.018, 1.250), (0.030, 1.243)], 0.0026, 0.0040),
        stroke(ax, z, [(0.0, 1.246), (0.0, 1.268)], 0.0062, 0.0008),
    ]
    return np.maximum.reduce([*cords, 0.0068 - np.abs(z - front_edge(x) - 0.0058)])


def back_edge(x: np.ndarray) -> np.ndarray:
    """Lower edge of the lace behind: steps that rise toward her spine, with a small point in the middle."""
    ax = np.abs(x)
    return 1.241 - 0.38 * ax - 0.0055 * np.abs(np.sin(ax * 118)) + 0.006 * np.exp(-(ax / 0.006) ** 2)


def back_lace(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    """Positive on the cords of the lace behind: scalloped arches one above the other, and a leaf in the middle."""
    ax, rise = np.abs(x), z - back_edge(x)
    arches = np.maximum.reduce([0.0052 - np.abs(rise - 0.0050), 0.0036 - np.abs(rise - 0.0225 - 0.003 * np.cos(ax * 150)), 0.0030 - np.abs(rise - 0.0560 + 0.10 * ax)])
    leaf = [
        stroke(ax, z, [(0.0, 1.272), (0.0, 1.296)], 0.0058, 0.0008),
        stroke(ax, z, [(0.003, 1.270), (0.012, 1.277), (0.016, 1.288), (0.010, 1.292)], 0.0032, 0.0016),
        stroke(ax, z, [(0.018, 1.262), (0.030, 1.264), (0.037, 1.255), (0.030, 1.248)], 0.0032, 0.0016),
    ]
    return np.maximum.reduce([arches, *leaf])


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
