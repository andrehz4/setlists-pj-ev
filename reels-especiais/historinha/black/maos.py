"""Troca a luva das mãos por quatro dedos separados. Lê cor2.npz e grava cor3.npz (corpo usado na história)."""
import cv2, numpy as np
from eddie_pose import D, ss
z = dict(np.load(D + 'cor2.npz')); X = z['X'].astype(float); n0 = len(X); fr, co = cv2.imread(D + 'corpo-cor.jpg') / 255., cv2.imread(D + 'corpoc-cor.jpg') / 255.
pega = lambda im, u: im[np.clip(u[:, 1].astype(int), 0, 2047), np.clip(u[:, 0].astype(int), 0, 2047)][:, ::-1]
c = z['fill'].astype(float)
for w, u, im in (('wl', 'uvs', co), ('wb', 'uvb', co), ('wf', 'uvf', fr)): c = c * (1 - z[w][:, None]) + pega(im, z[u]) * z[w][:, None]
ax = np.abs(X[:, 0]); BASE = .872; pol = (X[:, 2] < .455) & (X[:, 1] < .035) & (ax < .90); m = (ax > BASE) & ~pol
# a luva vira um toco arredondado que fica escondido dentro dos dedos
s = np.minimum((ax[m] - BASE) / .13, 1); X[m, 0] = np.sign(X[m, 0]) * (BASE + .012 * np.sin(s * np.pi / 2)); X[m, 2] = .485 + (X[m, 2] - .485) * (1 - .75 * s); X[m, 1] = .064 + (X[m, 1] - .064) * (1 - .12 * s)
DEDOS = [(.020, .0158, .990, -5.), (.0505, .0164, 1.006, -1.2), (.080, .0156, .994, 2.6), (.1055, .0136, .958, 7.)]   # y, raio, ponta, abertura
V, F, C = [], [], []; L, K = 16, 30
for k in (1, -1):
    pele_ = np.median(c[(X[:, 0] * k > .79) & (ax < .86)], 0)
    for y, r, ponta, ab in DEDOS:
        t = 1 - (1 - np.linspace(0, 1, K)) ** 1.9; comp = ponta - .846; q = t * comp; f = np.arange(L) * 2 * np.pi / L; fim = np.sqrt(np.clip(1 - ((q - (comp - r)) / r).clip(0, 1) ** 2, .0001, 1))
        junta = 1 + .055 * np.exp(-((t - .50) / .05) ** 2) + .045 * np.exp(-((t - .76) / .04) ** 2) - .05 * np.exp(-((t - .63) / .06) ** 2); R = r * (1.06 - .20 * t) * junta * fim
        a = np.radians(ab); P = np.stack([.846 + q * np.cos(a), y + q * np.sin(a), .487 - .010 * t ** 2], 1); lado = np.array([-np.sin(a), np.cos(a), 0])
        v = P[:, None] + (np.cos(f)[None, :, None] * lado * R[:, None, None]) + np.sin(f)[None, :, None] * np.array([0, 0, 1.]) * (R * .96)[:, None, None]; v = v.reshape(-1, 3); v[:, 0] *= k
        j = np.arange((K - 1) * L); g = (j // L) * L + (j + 1) % L; fa = np.r_[np.c_[j, g, g + L], np.c_[j, g + L, j + L]]; fa = fa if k > 0 else fa[:, ::-1]; o = n0 + sum(map(len, V)); F.append(fa + o); V.append(v)
        som = 1 - .16 * np.exp(-((t - .50) / .022) ** 2) - .13 * np.exp(-((t - .76) / .018) ** 2); cc = pele_[None, None] * som[:, None, None] * (1 - .10 * np.abs(np.cos(f)))[None, :, None] * np.array([1, .985, .975]); cc = np.repeat(cc, 1, 0) + 0.
        un = (ss(.80, .83, t) * ss(.985, .955, t))[:, None] * ss(.62, .80, np.sin(f))[None]; cc = cc * (1 - un[..., None]) + np.array([.90, .66, .58]) * un[..., None]; C.append(cc.reshape(-1, 3))
V = np.vstack(V); n = len(V)
for k_ in list(z):
    if k_ in ('X', 'F', 'fill', 'N') or len(z[k_]) != n0: continue
    z[k_] = np.r_[z[k_], np.zeros((n,) + z[k_].shape[1:], z[k_].dtype)]
z.update(X=np.r_[X, V], F=np.r_[z['F'], np.vstack(F).astype(z['F'].dtype)], fill=np.r_[z['fill'], np.clip(np.vstack(C), 0, 1)], N=np.r_[z['N'], np.zeros((n, 3))]); np.savez(D + 'cor3.npz', **z)
a, b = V[z['F'][-10][0] - n0], None; v = z['X'][z['F'][len(z['F']) - n * 2 // 1:]] if False else z['X'][np.vstack(F)]; nm = np.cross(v[:, 1] - v[:, 0], v[:, 2] - v[:, 0]); eixo_ = v.mean(1); print('PRONTO', n, 'faces pra fora', round(float((nm[:, 2] * (eixo_[:, 2] - .483) > 0).mean()), 2))
