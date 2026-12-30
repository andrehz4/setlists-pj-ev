"""Eddie do Meshy 6 Lite (GLB grátis, CC BY 4.0) no mesmo esqueleto do eddie_pose. Só numpy: solda, pesos, rosto e olhos desenhados."""
import numpy as np
from eddie_pose import Eddie, ss, atua, D
L = D + 'meshy/lite/'
OLHOS = ((-.0505, .7995), (.0475, .7995)); RX, RZ = .0232, .0212
CX, CZ, CL = .0, .80, .20   # janela da pintura do rosto: centro x, centro z e largura


class Lite(Eddie):
    def __init__(self):
        z = np.load(L + 'cru.npz'); X = z['X'] * 1.055; X[:, 2] += .9987 - X[:, 2].max(); _, ia, inv = np.unique(np.round(X, 5), axis=0, return_index=True, return_inverse=True); inv = inv.ravel()
        self.X = X[ia]; F = inv[z['F']]; bom = (F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2]); self.F = F[bom]; self.uvl = z['uv'][z['F'][bom]]   # uv por canto
        c = z['cor'][ia]; x, y, h = self.X.T; perto = (np.abs(x) < .24) & (h > .46); r, g, b = c.T
        self.cab = perto & (r > 1.28 * g) & (r < .56); pele = perto & (r >= .56) & (r > 1.2 * g) & (h > .53); self.T = np.where(self.cab | pele | (h > .60), 0, 1)
        self.J, self.pai = self._ossos(self.X); self.ordem = list(self.J); w = self._pesos(self.X, self.T); hw = self._pesos_cabelo(self.X)
        for k in w: w[k] = np.where(self.cab & (h < .72), hw.get(k, 0), w[k])
        self.w = self._alisa(w, perto & (h < .74)); self._rosto()

    def _ossos(self, X):
        J, pai = super()._ossos(X); f = lambda x: float(np.median(X[np.abs(X[:, 0] - x) < .01][:, 1]))
        for S, k in (('Left', 1), ('Right', -1)):
            for n, a, h in (('Arm', .205, .497), ('ForeArm', .455, .477), ('Hand', .732, .458), ('Dedo1', .848, .458), ('Dedo2', .905, .447)): J[S + n] = np.array([k * a, f(k * a), h])
            J[S + 'Arm'][1] = J[S + 'Shoulder'][1] = .10; J[S + 'Polegar'] = np.array([k * .778, .06, .435])
        return J, pai

    def _dedao(self, X, ax, z): return ss(.062, .034, X[:, 1]) * ss(.765, .80, ax) * ss(.885, .862, ax)

    def _alisa(self, w, onde, vezes=8):
        E = np.concatenate([self.F[:, [0, 1]], self.F[:, [1, 2]], self.F[:, [2, 0]]]); E = np.concatenate([E, E[:, ::-1]]); n = np.bincount(E[:, 0], minlength=len(self.X)); ks = [k for k in w if w[k][onde].any()]; W = np.stack([w[k] for k in ks], 1)
        for _ in range(vezes):
            m = np.stack([np.bincount(E[:, 0], W[E[:, 1], j], len(self.X)) for j in range(len(ks))], 1) / np.maximum(n, 1)[:, None]; W[onde] = .5 * W[onde] + .5 * m[onde]
        return {**w, **{k: W[:, j] for j, k in enumerate(ks)}}

    def _rosto(self):
        x, y, h = self.X.T; fr = (~self.cab | (np.abs(x) < .088) & (h > .82) & (h < .87)) * (y < .02) * (np.abs(x) < .10); g = lambda cx, cz, sx, sz: np.exp(-((np.abs(x) - cx) / sx) ** 2 - ((h - cz) / sz) ** 2) * fr
        o = np.zeros_like(x); v = lambda a, dx=0, dz=0, dy=0: np.stack([a * dx * np.sign(x), a * dy, a * dz], 1); boca = g(.036, .708, .014, .012); br = g(.020, .846, .020, .013); fo = g(.075, .848, .022, .014)
        self.K = {'triste': v(br, dz=.012, dx=-.003) + v(fo, dz=-.006), 'boca': v(boca, dz=-.009, dx=.001), 'riso': v(boca, dz=.011, dx=.006) + v(g(.050, .745, .022, .018), dz=.003, dy=-.004), 'alto': v(br, dz=.004) + v(fo, dz=.005)}
        self.fuv = np.stack([(x - CX) / CL + .5, (h - CZ) / CL + .5], 1); self.cara = fr * (np.abs(h - .80) < .045) * (np.abs(x) < .085) * 1.

    def malha(self, r):
        """vértices em repouso com a expressão do rosto."""
        return self.X + r.get('browInnerUp', 0) * self.K['triste'] + r.get('mouthFrownLeft', 0) * self.K['boca'] + r.get('mouthSmileLeft', 0) * self.K['riso'] + r.get('browOuterUpLeft', 0) * self.K['alto']


def olhos(r, lado=1024):
    """pintura RGBA dos dois olhos (linha 0 = embaixo). pisca 0..1, olho = graus (vertical, horizontal)."""
    t = (np.arange(lado) + .5) / lado; x, z = np.meshgrid((t - .5) * CL + CX, (t - .5) * CL + CZ); out = np.zeros((lado, lado, 4)); px = CL / lado * 1.3; cob = lambda d: np.clip(.5 - d / px, 0, 1)[..., None]
    p = r['pisca']; gz = np.sin(np.radians(r['olho'][0])) * .021; gx = np.sin(np.radians(r['olho'][1])) * .021; pele = np.array([.835, .600, .475])
    for cx, cz in OLHOS:
        dx, dz = x - cx, z - cz; e = np.sqrt((dx / RX) ** 2 + (dz / RZ) ** 2); den = (e - 1) * RZ; s = np.sqrt(np.clip(1 - (dx / RX) ** 2, 0, 1)); topo = cz + RZ * s * (1 - 1.93 * p); topo = topo + p * .004 * (1 - s)
        c = np.array([.90, .91, .90]) * (1 - .30 * np.clip(e, 0, 1)[..., None] ** 5); ix, iz = dx - gx, dz - gz - .0002; ri = np.hypot(ix, iz); a = np.arctan2(iz, ix)
        iris = np.array([.30, .47, .56]) * (.80 + .45 * np.clip(-iz / .013, -.6, 1) + .10 * np.sin(a * 23) * np.sin(a * 9 + 1))[..., None]; iris = iris * (1 - .62 * np.clip((ri - .0098) / .0032, 0, 1))[..., None]
        for m, k in ((cob(ri - .0132), iris), (cob(ri - .0058), np.array([.03, .035, .04])), (cob(np.hypot(ix + .0048, iz - .0056) - .0026), np.array([1., 1, 1]))): c = c * (1 - m) + k * m
        c = c * (1 - .42 * np.clip(1 - (topo - z) / .0065, 0, 1))[..., None]   # sombra da pálpebra
        palp = cob(topo - z); tom = pele * (1 - .16 * np.clip(1 - (z - topo) / .005, 0, 1) * min(1, p * 3))[..., None]; c = c * (1 - palp) + tom * palp
        cil = cob(np.abs(z - topo) - (.0010 + .0004 * p)) * np.clip((s - .05) * 6, 0, 1)[..., None]; c = c * (1 - cil) + np.array([.20, .11, .08]) * cil
        A = cob(den); out[..., :3] = out[..., :3] * (1 - A) + np.clip(c, 0, 1) * A; out[..., 3:] = np.maximum(out[..., 3:], A)
    return out
