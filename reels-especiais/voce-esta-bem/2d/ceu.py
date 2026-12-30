"""Ceu dos dias especiais, pintado so dentro dos vidros da janela: lua cheia amarela e eclipse anular (anel de fogo). Quem chama e o ambiente.py."""
import numpy as np
from janela import vidros
CENTRO, RAIO = (516, 284), 46
suave = lambda u: (lambda c: c * c * (3 - 2 * c))(np.clip(u, 0, 1))
def desvio(t):  # quanto a lua esta longe do centro do sol, em raios: chega, fica no anel e segue
    return 1.45 * (1 - suave((t - 2) / 9)) - 1.25 * suave((t - 17) / 12)
def pinta_ceu(q, t, px, py, k, livre, tipo):
    H, W = q.shape[:2]; cx, cy = CENTRO
    for a, b, c, d in vidros():
        x0, x1 = (int(np.clip((v - px) * k, 0, W)) for v in (a + 3, c - 2)); y0, y1 = (int(np.clip((v - py) * k, 0, H)) for v in (b + 4, d - 2))
        if x1 <= x0 or y1 <= y0: continue
        j = slice(y0, y1), slice(x0, x1); gy, gx = np.mgrid[y0:y1, x0:x1].astype('float32'); gx, gy = gx / k + px, gy / k + py; f = livre[j]; v = q[j]
        disco = lambda x, y, r: np.clip((r - np.hypot(gx - x, gy - y)) * k + .5, 0, 1)[..., None]
        mistura = lambda v, m, cor: v * (1 - m * f) + np.float32(cor) * m * f
        r = np.hypot(gx - cx, gy - cy)[..., None]
        if tipo == 'lua':
            v = v + np.exp(-(r / 95) ** 2) * np.float32([40, 105, 135]) * (.75 + .1 * np.sin(t * 1.1)) * f
            v = mistura(mistura(v, disco(cx, cy, RAIO + 2.5), [16, 22, 30]), disco(cx, cy, RAIO), [112, 214, 252])
            for x, y, s in ((-17, -14, 9), (13, -22, 6), (19, 9, 11), (-12, 19, 7), (-28, 6, 4), (2, 33, 5)): v = mistura(v, disco(cx + x, cy + y, s) * .55, [78, 172, 220])
            nuvem = sum(np.exp(-((gx - ((t * 9 + n * 130) % 330 + 360)) / 48) ** 2 - ((gy - y) / 8) ** 2) for n, y in ((0, 300), (1, 268), (2, 318)))[..., None]
            v = mistura(v, np.clip(nuvem, 0, 1) * .72, [92, 62, 48])
        else:
            u = desvio(t); perto = 1 - min(1, abs(u) / 1.2); pulsa = 1 + .1 * np.sin(t * 2.3) + .05 * np.sin(t * 5.7)
            v = v * (1 - .45 * perto * f) + np.exp(-(np.clip(r - RAIO, 0, 999) / (16 + 16 * perto)) ** 2) * np.float32([30, 110, 190]) * (.55 + .35 * perto) * pulsa * f
            v = mistura(v, disco(cx, cy, RAIO), [120, 222, 255]); v = mistura(v, disco(cx + u * RAIO, cy - u * RAIO * .45, RAIO * .87), [34, 17, 12])
        q[j] = v.astype('float32')
