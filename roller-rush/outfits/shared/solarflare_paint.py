import numpy as np

from atlas import Atlas, blend, fractal, step


def sun_rays_mask(u: np.ndarray, v: np.ndarray, rays: int = 10, inner: float = 0.0016, outer: float = 0.016, soften: float = 0.0012) -> np.ndarray:
    """1 on a ring of pointed rays radiating from the origin."""
    r = np.hypot(u, v)
    a = np.arctan2(u, v)
    spoke = 0.5 + 0.5 * np.cos(rays * a)
    ring = step(inner - soften, inner + soften, r) * step(outer + soften, outer - soften, r)
    return ring * step(0.30, 0.55, spoke)


def sun_knee_caps(gear: Atlas, cap: np.ndarray, ray: np.ndarray) -> None:
    """Knee caps and wrist splints, with a sunburst on the cap instead of a star."""
    for name, tint in (('cap', cap), ('plate', cap)):
        at, p, _, c = gear.select(name)
        if not len(p):
            continue
        u, v, around = c.T
        radial = np.hypot((u - around / 2) / (around / 2), (v - v.max() / 2) / (v.max() / 2))
        scuff = np.clip(fractal(p * [1, 1, 2.4], 85, 4, 6) - 0.52, 0, 1) * (radial < 0.9)
        color = np.broadcast_to(tint, p.shape) * (0.95 + 0.08 * fractal(p, 25, 2))[:, None]
        mark = np.zeros(len(p))
        if name == 'cap':
            mark = sun_rays_mask(u - around / 2, -(v - v.max() / 2), rays=10, inner=0.0016, outer=0.042)
            mark = np.maximum(mark, step(0.39, 0.31, radial))
            color = blend(color, ray, mark)
        gear.fill(at, color, 0.0008 * mark - 0.0003 * scuff, 0.18 + 0.3 * (1 - mark), mark, extra=0.3)


def plumes(wear: Atlas, foot: np.ndarray, tip: np.ndarray) -> None:
    at, p, _, c = wear.select('fur')
    along, across = c[:, 0] / c[:, 2], c[:, 1] / c[:, 1].max() - 0.5
    color = blend(np.broadcast_to(foot, p.shape), tip, step(0.40, 0.85, along))
    shaft = step(0.065, 0.03, np.abs(across))
    barbs = np.sin(35 * np.pi * (along - np.abs(across) * 0.22))**2
    color = blend(color * (0.82 + 0.18 * barbs)[:, None], np.ones(3), 0.48 * shaft)
    wear.fill(at, color, 0.0005 * barbs + 0.0006 * shaft, 0.55, extra=0.8)
