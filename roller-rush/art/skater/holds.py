"""Bake the skater's pose-space fit: art/.work/py/bin/python art/skater/holds.py."""
import json
from pathlib import Path
import subprocess

import numpy as np
from scipy import sparse
from scipy.spatial import cKDTree

from hold_shapes import HOLDS


ROOT = Path(__file__).resolve().parents[2]


def smooth(low, high, x):
    u = np.clip((x - low) / (high - low), 0, 1)
    return u * u * (3 - 2 * u)


def length(a):
    return np.sqrt(np.einsum('...i,...i->...', a, a))


def unit(a):
    return a / np.maximum(1e-10, length(a)[..., None])


def keys(frames):
    """Weld identical lower-body poses, not neighbouring grabs or opposite legs."""
    seen, used = set(), set()
    for frame in frames:
        matrix = np.array(frame['matrices']).reshape(-1, 4, 4).transpose(0, 2, 1)[:, :3]
        key = tuple(matrix[3:7, :, :3].ravel().round(6))
        if key in seen:
            continue
        seen.add(key)
        name = frame['name']
        used.add(name)
        shape = HOLDS[name]
        pair = np.array([shape[0], shape[-1]], dtype=float) / 1000
        yield name, matrix, pair[::-1] if frame['mirrored'] else pair
    assert used == HOLDS.keys(), HOLDS.keys() - used


class Surface:
    def __init__(self, data):
        rows = np.array(data['points'])
        # UV islands and hard normals must not make cracks in a sculpted surface.
        self.p, ids, weld = np.unique(rows[:, :3], axis=0, return_index=True, return_inverse=True)
        self.faces = weld[np.array(data['faces'])]
        self.weights = np.zeros((len(ids), 11))
        np.add.at(self.weights, (np.arange(len(ids))[:, None], rows[ids, 3:7].astype(int)), rows[ids, 7:11])
        self.points = np.column_stack([self.p, np.ones(len(ids))])
        edges = np.vstack([self.faces[:, [i, (i + 1) % 3]] for i in range(3)])
        adj = sparse.coo_matrix((np.ones(len(edges)), edges.T), shape=(len(ids), len(ids))).tocsr()
        adj = adj + adj.T
        adj.data.fill(1)
        self.adjacent = sparse.diags(1 / adj.sum(1).A1) @ adj
        x, y, z = self.p.T
        self.left = smooth(0.102, -0.102, x)
        self.turn = smooth(1.116, 0.876, y)
        self.weight = smooth(0.892, 0.948, y)
        self.inset_weight = self.weight * smooth(1.104, 1.072, y)
        back = smooth(-0.060, 0.039, z)
        self.upper = back * np.exp(-((np.abs(x) - 0.071) / 0.077) ** 2 - ((y - 1.017) / 0.061) ** 2)
        self.lower = back * np.exp(-((np.abs(x) - 0.077) / 0.074) ** 2 - ((y - 0.961) / 0.033) ** 2)
        front = smooth(0.019, 0.084, np.abs(x)) * smooth(-0.012, -0.105, z)
        self.front = np.column_stack([front * smooth(1.086, 0.988, y), -0.32 * front * smooth(1.052, 1.013, y)])
        edge = 0.938 + 0.115 * smooth(0.019, 0.131, np.abs(x))
        self.binding = np.exp(-((y - edge) / 0.019) ** 2)
        self.ease = back * np.exp(-((y - 1.014) / 0.072) ** 2)

    def normals(self, points):
        a, b, c = points[self.faces].transpose(1, 0, 2)
        area = np.cross(b - a, c - a)
        n = np.zeros_like(points)
        for i in range(3):
            np.add.at(n, self.faces[:, i], area)
        for _ in range(3):
            n = 0.5 * (n + self.adjacent @ n)
        return unit(n)

    def pose(self, matrix, shapes, cloth):
        """The same handle cage as the vertex pass. Solve the fit in pelvis space."""
        t = self.turn
        result = np.zeros_like(self.p)
        for i, (width, height, depth, fold, binding, ease, lift) in enumerate(shapes):
            side = self.left if i == 0 else 1 - self.left
            thigh, half = matrix[3 + i], matrix[5 + i]
            a = self.points @ thigh.T
            b = self.points @ half.T
            mid = 2.6 * t * (1 - t)
            p = self.p + (t - mid * 0.5)[:, None] * (a - self.p) + mid[:, None] * (b - self.p)
            p += self.upper[:, None] * np.array([-width if i == 0 else width, height, depth])
            p += self.lower[:, None] * fold * half[:, 2]
            if lift:
                p[:, 1:] += self.front * lift
            if cloth:
                p += self.binding[:, None] * binding * half[:, 1]
                p += self.ease[:, None] * ease * (half[:, 2] + matrix[0, :, 2]) * 0.5
            result += side[:, None] * p
        base = np.einsum('vb,bij,vj->vi', self.weights, matrix, self.points, optimize=True)
        weight = self.weight if cloth else self.inset_weight
        return base + (result - base) * weight[:, None]


class Return:
    """Fit the narrow return with a 2 by 3 Bezier patch. Don't inflate the whole
    garment to clear one thigh, or chase a distant fold pressed against the hip."""
    def __init__(self, cloth):
        x, _, z = cloth.p.T
        reach = smooth(0.064, 0.018, abs(x)) * smooth(-0.099, -0.054, z) * smooth(0.080, 0.044, z)
        self.active = reach > 0.01
        t = np.clip((z + 0.066) / 0.126, 0, 1)
        along = np.column_stack([(1 - t) ** 2, 2 * t * (1 - t), t ** 2]) * reach[:, None]
        right = smooth(-0.014, 0.014, x)[:, None]
        self.patch = np.column_stack([along * (1 - right), along * right])[self.active]
        self.project = np.linalg.solve(self.patch.T @ self.patch + np.eye(6) * 3, self.patch.T)

    def fit(self, body, cloth, skin, panel, hinges):
        # As one leg turns back above the waist the cut turns across the skin.
        # Follow the thigh normal there, rather than pushing along the binding.
        cloth_normal = cloth.normals(panel)[self.active]
        skin_normal = body.normals(skin)
        lift = -hinges[:, 2, 1]
        follow = 0.27 + 0.53 * smooth(0.16, 0.60, max(lift))
        rest = cloth.p[self.active]
        start = panel[self.active]
        tree = cKDTree(skin)
        handles = np.zeros((6, 3))
        for _ in range(5):
            q = start + self.patch @ handles
            distance, ix = tree.query(q, k=8)
            normal = unit((1 - follow) * cloth_normal + follow * skin_normal[ix[:, 0]])
            separation = np.einsum('nkj,nj->nk', q[:, None] - skin[ix], normal)
            lateral = np.sqrt(np.maximum(0, distance ** 2 - separation ** 2))
            local = smooth(0.055, 0.024, length(body.p[ix] - rest[:, None]))
            gap = (0.004 - separation) * smooth(0.018, 0.004, lateral) * local
            handles += self.project @ (normal * np.clip(gap.max(1), 0, 0.005)[:, None])
            np.clip(handles, -0.022, 0.022, out=handles)
            np.clip(handles[:, 0], -0.006, 0.006, out=handles[:, 0])
        # The rear edge slips inwards and up under tension from a lifted skate.
        # Keep the front anchored; carry part of the pull through the middle.
        for i, tension in enumerate(smooth(0.40, 0.75, lift)):
            pull = tension * np.array([0.006 if i == 0 else -0.006, 0.002, 0.002])
            handles[3 * i + 1] += 0.85 * pull
            handles[3 * i + 2] += pull
        return handles


def main():
    raw = subprocess.check_output(['node', '--experimental-strip-types', 'art/holds.ts'], cwd=ROOT)
    source = json.loads(raw)
    body, cloth = map(Surface, source['surfaces'])
    bridge = Return(cloth)
    rows = []
    for _, matrix, pair in keys(source['frames']):
        pose = matrix[3:5, :, :3].transpose(0, 2, 1).ravel()
        skin = body.pose(matrix, pair, False)
        panel = cloth.pose(matrix, pair, True)
        offsets = bridge.fit(body, cloth, skin, panel, matrix[5:7])
        rows.append(np.concatenate([pose, pair[:, :6].ravel(), offsets.ravel(), pair[:, 6]]))
    np.array(rows, dtype='<f4').tofile(ROOT / 'src/assets/holds.bin')
    print(f'{len(HOLDS)} sculpts, {len(rows)} support keys including opposite legs and moving rail balances')


if __name__ == '__main__':
    main()
