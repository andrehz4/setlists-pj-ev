"""Eddie de 29/12 articulado, só com numpy: pesos, poses, mãos por alvo e cabelo duro. Eixos: x = esquerda dele na tela à direita, -y = frente."""
import os
import numpy as np
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'saida', 'eddie-tpose', '')


def ss(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)


def eixo(v, g):
    """rotação de g graus em torno do eixo v."""
    v = np.asarray(v, float); v = v / np.linalg.norm(v); a = np.radians(g); K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]])
    return np.eye(3) + np.sin(a) * K + (1 - np.cos(a)) * K @ K


def leva(a, b):
    """menor rotação que leva a direção a até b."""
    a = a / np.linalg.norm(a); b = b / np.linalg.norm(b); c = np.cross(a, b); s = np.linalg.norm(c)
    return np.eye(3) if s < 1e-8 else eixo(c, np.degrees(np.arctan2(s, a @ b)))


def rot(x=0, y=0, z=0): return eixo((0, 0, 1), z) @ eixo((0, 1, 0), y) @ eixo((1, 0, 0), x)


class Eddie:
    def __init__(self, mechas=440):
        z = np.load(D + 'cor3.npz'); self.X = X = z['X'].astype(float); self.F = z['F']; self.z = z; self.J, self.pai = self._ossos(X)
        self.w = self._pesos(X, z['T']); self.ordem = list(self.J)
        self.HX, self.HF, self.HC = self._cabelo(mechas); self.hw = self._pesos_cabelo(self.HX)

    def _ossos(self, X):
        def yc(x, z): m = (np.abs(X[:, 0] - x) < .03) & (np.abs(X[:, 2] - z) < .06); return float((X[m, 1].max() + X[m, 1].min()) / 2)
        J = {'Hips': (0, yc(0, -.06), -.06), 'Spine': (0, yc(0, .05), .05), 'Spine1': (0, yc(0, .18), .18), 'Spine2': (0, yc(0, .32), .32), 'Neck': (0, .03, .555), 'Head': (0, .02, .69)}
        pai = {'Hips': None, 'Spine': 'Hips', 'Spine1': 'Spine', 'Spine2': 'Spine1', 'Neck': 'Spine2', 'Head': 'Neck'}
        for S, k in (('Left', 1), ('Right', -1)):
            q = [(k * x, yc(k * x, z), z) for x, z in ((.205, .522), (.459, .497), (.735, .490), (.855, .485))]
            J.update({S + 'Shoulder': (k * .05, q[0][1], .565), S + 'Arm': q[0], S + 'ForeArm': q[1], S + 'Hand': q[2], S + 'Dedo1': q[3], S + 'Dedo2': (k * .92, q[3][1], .485), S + 'Polegar': (k * .80, q[3][1] - .03, .475)})
            pai.update({S + 'Shoulder': 'Spine2', S + 'Arm': S + 'Shoulder', S + 'ForeArm': S + 'Arm', S + 'Hand': S + 'ForeArm', S + 'Dedo1': S + 'Hand', S + 'Dedo2': S + 'Dedo1', S + 'Polegar': S + 'Hand'})
        return {k: np.array(v, float) for k, v in J.items()}, pai

    def _pesos(self, X, T):
        n = len(X); w = {b: np.zeros(n) for b in self.J}; ax = np.abs(X[:, 0]); z = X[:, 2]; resto = np.ones(n); tor = {}
        for nome, c in (('Neck', .585), ('Spine2', .32), ('Spine1', .18), ('Spine', .05)):
            g = ss(c - .055, c + .055, z) if nome != 'Neck' else ss(.560, .61, z) * (ax < .17) * (T == 0); tor[nome] = resto * g; resto = resto * (1 - g)
        tor['Hips'] = resto; arm = ss(.150, .275, ax + (z - .50) * .6) * ss(.30, .36, z) * (1 - (T == 0) * (ax < .2) * (z > .45))
        for k, v in tor.items(): w[k] += v * (1 - arm)
        hd = ss(.63, .70, z) * (ax < .2) * (1 - arm); w['Head'] += w['Neck'] * hd; w['Neck'] *= 1 - hd; clav = ss(.05, .17, ax) * ss(.40, .52, z) * (1 - arm) * .45
        for S, k in (('Left', 1), ('Right', -1)):
            l = X[:, 0] * k > 0; c = clav * l; w[S + 'Shoulder'] += c * w['Spine2']; w['Spine2'] -= c * w['Spine2']
            e = ss(.414, .504, ax); p = ss(.705, .765, ax); m1 = ss(.845, .875, ax); m2 = ss(.905, .935, ax); A = arm * l; m = A * e * p
            th = self._dedao(X, ax, z)
            w[S + 'Arm'] += A * (1 - e); w[S + 'ForeArm'] += A * e * (1 - p); w[S + 'Polegar'] += m * th; m = m * (1 - th)
            w[S + 'Hand'] += m * (1 - m1); w[S + 'Dedo1'] += m * m1 * (1 - m2); w[S + 'Dedo2'] += m * m1 * m2
        s = sum(w.values()); return {k: v / s for k, v in w.items()}

    def _dedao(self, X, ax, z): return ss(.468, .452, z) * ss(.80, .83, ax) * ss(.945, .925, ax) * ss(.045, .015, X[:, 1])

    def _cabelo(self, quantas, lados=12, aneis=30):
        """mechas grossas e fechadas, com sulcos, em cima das guias do cabelo em fios."""
        z = np.load(D + 'fios.npz'); G = z['G'].astype(float); cor = z['cor'].astype(float); me = z['mecha']; rng = np.random.default_rng(5)
        a = np.concatenate([G[:, 6] * 1.6, G[:, 24], G[:, 40]], 1); esc = [int(np.argmax(G[:, 6, 2]))]; d = np.full(len(G), 9.)
        while len(esc) < quantas: d = np.minimum(d, np.linalg.norm(a - a[esc[-1]], axis=1)); esc.append(int(np.argmax(d)))
        tom = np.median(cor.reshape(-1, 3), 0) * .95   # topo num tom só: mechas cruzadas não mancham
        viz = np.array([np.argsort(np.linalg.norm(a - a[e], axis=1))[:14] for e in esc]); Gs = {e: G[v].mean(0) for e, v in zip(esc, viz)}   # guia alisada pelas vizinhas: mechas não se cruzam
        t = np.linspace(0, 1, aneis); k = t * (G.shape[1] - 1); i = np.minimum(k.astype(int), G.shape[1] - 2); f = (k - i)[:, None]; V, Fs, C = [], [], []; fi = np.arange(lados) * 2 * np.pi / lados; cen = np.array([0, .05, .86])
        for n, e in enumerate(esc):
            g_ = .25 * G[e] + .75 * Gs[e]; g_[0] = G[e][0]; P = g_[i] * (1 - f) + g_[i + 1] * f; T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; N = P - cen; N -= (N * T).sum(1, keepdims=True) * T; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9; B = np.cross(T, N)
            fase = rng.uniform(0, 6.28); onda = .008 * np.clip((t - .30) * 2, 0, 1); w = fase + 2 * np.pi * 3.4 * t; P = P + B * (onda * np.sin(w))[:, None] + N * (onda * .6 * np.cos(w))[:, None]
            g = rng.uniform(.023, .031) * (.45 + .55 * np.clip(t * 6, 0, 1)) * np.clip((1 - t) / .30, 0, 1) ** .6 + 1e-4; sulco = 1 + .10 * np.cos(4 * fi + fase)
            V.append((P[:, None] + B[:, None] * (np.cos(fi) * sulco)[None, :, None] * g[:, None, None] + N[:, None] * (np.sin(fi) * sulco)[None, :, None] * (g * .42)[:, None, None]).reshape(-1, 3))
            o = n * aneis * lados; j = np.arange((aneis - 1) * lados); q = (j // lados) * lados + (j + 1) % lados; Fs.append(np.stack([j, q, q + lados, j + lados], 1) + o)
            c = cor[me == e].mean(0); c = c[np.minimum((t * (len(c) - 1)).round().astype(int), len(c) - 1)] * rng.uniform(.88, 1.16); solta = ss(.22, .60, t)[:, None]; c = tom * (1 - solta) + c * solta; C.append((c[:, None] * (1 - .14 * solta * (1 - np.cos(4 * fi + fase)[None]))[..., None]).reshape(-1, 3))
        return np.vstack(V), np.vstack(Fs), np.clip(np.vstack(C), 0, 1)

    def _pesos_cabelo(self, V):
        c = ss(.72, .50, V[:, 2]) * .75; return {'Head': 1 - c, 'Spine2': c}

    def pose(self, giros=None, maos=None):
        """giros: osso -> matriz no mundo, relativa ao pai. maos: Left/Right -> dict(punho, polo, mao=3x3 absoluta, dedo, dedo2, polegar, torce)."""
        giros = giros or {}; maos = maos or {}; Q, P = {}, {}
        for b in self.ordem:
            p = self.pai[b]
            if p is None: P[b] = self.J[b].copy(); Q[b] = giros.get(b, np.eye(3)); continue
            P[b] = P[p] + Q[p] @ (self.J[b] - self.J[p]); Q[b] = Q[p] @ giros.get(b, np.eye(3)); S = 'Left' if b.startswith('Left') else 'Right' if b.startswith('Right') else None
            m = maos.get(S); k = 1 if S == 'Left' else -1
            if not m: continue
            if b.endswith('Arm') and not b.endswith('ForeArm'):
                l1 = np.linalg.norm(self.J[S + 'ForeArm'] - self.J[S + 'Arm']); l2 = np.linalg.norm(self.J[S + 'Hand'] - self.J[S + 'ForeArm']); v = np.array(m['punho'], float) - P[b]; d = min(np.linalg.norm(v), (l1 + l2) * .995); u = v / np.linalg.norm(v)
                x = (l1 * l1 - l2 * l2 + d * d) / (2 * d); h = np.sqrt(max(0, l1 * l1 - x * x)); o = np.array(m['polo'], float); o -= (o @ u) * u; o /= np.linalg.norm(o); cot = P[b] + u * x + o * h; pun = P[b] + u * d
                Q[b] = leva(Q[p] @ (self.J[S + 'ForeArm'] - self.J[b]), cot - P[b]) @ Q[p]; m['_alvo'] = pun
            elif b.endswith('ForeArm'):
                q = leva(Q[p] @ (self.J[S + 'Hand'] - self.J[b]), m['_alvo'] - P[b]) @ Q[p]; ei = m['_alvo'] - P[b]; Q[b] = eixo(ei, m.get('torce', 0)) @ q
            elif b.endswith('Hand'): Q[b] = np.array(m['mao'], float) if 'mao' in m else Q[p]
            elif b.endswith('Dedo1') or b.endswith('Dedo2') or b.endswith('Polegar'):
                g = m.get('dedo' if b.endswith('1') else 'dedo2' if b.endswith('2') else 'polegar', 0); Q[b] = Q[p] @ (eixo((0, k, 0), g) if not b.endswith('Polegar') else eixo((0, 0, k), g))
        return Q, P

    def pele(self, X, w, Q, P):
        V = np.zeros_like(X)
        for b, v in w.items():
            i = np.where(v > 1e-4)[0]
            if len(i): V[i] += v[i, None] * ((X[i] - self.J[b]) @ Q[b].T + P[b])
        return V


def mao_de(k, dedos, palma):
    """matriz da mão: na pose T os dedos apontam pra k*x e a palma pra -z."""
    d = np.array(dedos, float); d /= np.linalg.norm(d); p = np.array(palma, float); p -= (p @ d) * d; p /= np.linalg.norm(p); a = np.stack([np.array([k, 0, 0.]), np.array([0, 0, -1.]), np.cross([k, 0, 0.], [0, 0, -1.])], 1); b = np.stack([d, p, np.cross(d, p)], 1); return b @ a.T


def cv(q, *p):
    if q <= p[0][0]: return p[0][1]
    for (a, x), (b, y) in zip(p, p[1:]):
        if q <= b: return x + (y - x) * float(ss(a, b, q))
    return p[-1][1]


def pisca(q, *qs): return max([0] + [cv(q, (a - 2, 0), (a, 1), (a + 1, 1), (a + 4, 0)) for a in qs])


def segura(resp=0):
    return {S: dict(punho=(k * .262, -.185, .055 + resp), polo=(k * .75, .55, -.45), mao=mao_de(k, (-k * .12, -1, .02), (-k, -.12, 0)), dedo=62, dedo2=55, polegar=-10) for S, k in (('Left', 1), ('Right', -1))}


SOLTO = {S: dict(punho=(k * .335, -.03, .015), polo=(k * .3, 1, 0), dedo=16, dedo2=20) for S, k in (('Left', 1), ('Right', -1))}


def atua(plano, q):
    """devolve giros, mãos e rosto do quadro q em cada plano da abertura."""
    r = .5 - .5 * np.cos(2 * np.pi * q / 62); ch = {'Spine2': rot(-1.4 * r)}; rosto = dict(browInnerUp=1., mouthFrownLeft=.75, mouthFrownRight=.75, olho=(0, 0)); base = .22
    if plano == 'A':
        rx = cv(q, (14, 19), (33, 0)); rz = cv(q, (14, 0), (33, -4), (78, 3)); ry = cv(q, (30, 0), (78, 5)); m = segura(.004 * r); rosto['olho'] = (cv(q, (12, -20), (28, 0)), 0); p = pisca(q, 22, 64); base = cv(q, (12, .40), (28, .22))
    elif plano == 'B':
        rx = cv(q, (0, 5), (50, 1)); rz = cv(q, (0, 4), (54, -5)); ry = -5; a = 9 * np.sin(q / 24 * 2 * np.pi * 1.1); p = pisca(q, 30); m = {k: dict(v) for k, v in SOLTO.items()}
        m['Left'] = dict(punho=(.395 + .0016 * a, -.21, .56), polo=(.75, .2, -.8), torce=45, mao=mao_de(1, (.10 + .018 * a, -.12, 1), (0, -1, -.12)), dedo=7, dedo2=9, polegar=0)
    elif plano == 'C': rx = cv(q, (0, 9), (69, 4)); rz = cv(q, (0, -5), (69, 5)); ry = 3; p = pisca(q, 18, 52); m = {k: dict(v) for k, v in SOLTO.items()}; rosto['olho'] = (-9, cv(q, (22, -7), (30, 8)))
    else: rx, ry, rz = 0, -5, 0; p = 0; m = {k: dict(v) for k, v in SOLTO.items()}; rosto = dict(mouthSmileLeft=.95, mouthSmileRight=.95, browOuterUpLeft=.4, browOuterUpRight=.4, olho=(0, 0))
    p = max(p, base if plano != 'F' else 0); ch['Neck'] = rot(rx * .4, ry * .4, rz * .35); ch['Head'] = rot(rx * .6, ry * .6, rz * .65); rosto['pisca'] = p; return ch, m, rosto
