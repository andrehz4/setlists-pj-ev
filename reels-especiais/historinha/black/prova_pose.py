"""Prova das poses sem Blender (nuvem de pontos com cor). grava saida/novo/pose.jpg"""
import cv2, numpy as np, sys
from eddie_pose import *
E = Eddie(); z = E.z; fr, co = cv2.imread(D + 'corpo-cor.jpg') / 255., cv2.imread(D + 'corpoc-cor.jpg') / 255.
pega = lambda im, u: im[np.clip(u[:, 1].astype(int), 0, 2047), np.clip(u[:, 0].astype(int), 0, 2047)][:, ::-1]
c = z['fill'].astype(float)
for w, u, im in (('wl', 'uvs', co), ('wb', 'uvb', co), ('wf', 'uvf', fr)): c = c * (1 - z[w][:, None]) + pega(im, z[u]) * z[w][:, None]
H = np.load(D + 'cabeca-nova/export.npz'); hc = np.tile([.8, .5, .36], (len(H['P']), 1)); olh = np.char.startswith(H['nome'], 'olho')
def normal(V, F): n = np.zeros_like(V); f = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); [np.add.at(n, F[:, k], f) for k in range(3)]; return n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-12)
def foto(plano, q, ang=0, px=520, z0=-.35, z1=1.12, s=1.):
    g, m, r = atua(plano, q); Q, P = E.pose(g, m); B = E.pele(E.X, E.w, Q, P); hp = H['P'].copy()
    for k in ('browInnerUp', 'mouthFrownLeft', 'mouthFrownRight', 'mouthSmileLeft', 'mouthSmileRight'): hp += r.get(k, 0) * H['k_' + k]
    lv = lambda V: (V - E.J['Head']) @ Q['Head'].T + P['Head']; C_ = E.pele(E.HX, E.hw, Q, P)
    ob = [(B, E.F, c), (lv(hp), H['F'], hc), (lv(H['PV']), H['PF'], np.where(olh[:, None], [.9, .9, .95], H['cor'])), (C_, np.r_[E.HF[:, :3], E.HF[:, [0, 2, 3]]], E.HC)]
    a = np.radians(ang); im = np.full((px, px, 3), 60, np.uint8); zb = np.full(px * px, 1e9); buf = np.full((px * px, 3), .25); esc = px / (z1 - z0)
    for V, F, cc in ob:
        N = normal(V, F); l = .45 + .55 * np.clip(N @ np.array([-.35, -.75, .55]), 0, 1); T = [(1, 0, 0), (0, 1, 0), (0, 0, 1), (.33, .33, .34), (.5, .5, 0), (0, .5, .5), (.5, 0, .5)]
        for b in T:
            p = sum(V[F[:, k]] * b[k] for k in range(3)); k_ = sum(cc[F[:, k]] * b[k] for k in range(3)) * sum(l[F[:, k]] * b[k] for k in range(3))[:, None]
            x = p[:, 0] * np.cos(a) + p[:, 1] * np.sin(a); y = -p[:, 0] * np.sin(a) + p[:, 1] * np.cos(a); u = (px / 2 + x * esc).astype(int); v = ((z1 - p[:, 2]) * esc).astype(int); ok = (u >= 0) & (u < px) & (v >= 0) & (v < px); i = v[ok] * px + u[ok]; o = np.argsort(-y[ok]); i = i[o]; yy = y[ok][o]; kk = k_[ok][o]; me = yy < zb[i]; buf[i[me]] = kk[me]; np.minimum.at(zb, i, yy)
    return (np.clip(buf, 0, 1) * 255).reshape(px, px, 3).astype(np.uint8)[..., ::-1]
if __name__ == '__main__':
    os.makedirs(SAIDA + '/novo', exist_ok=True)
    L = [('A', 0, 0), ('A', 60, 0), ('A', 60, 50), ('A', 60, 90)], [('B', 10, 0), ('B', 40, 40), ('C', 40, 0), ('F', 0, 180)]
    cv2.imwrite(SAIDA + '/novo/pose.jpg', np.vstack([np.hstack([foto(*x) for x in l]) for l in L]))
