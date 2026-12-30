"""Apaga o S e o J fantasmas da estampa na textura do Eddie do Meshy. grava tex0-limpa.png. Uso: rodar depois do le_glb.py"""
import cv2, numpy as np
from eddie_meshy import L
z = np.load(L + 'cru.npz'); X = z['X'] * 1.055; X[:, 2] += .9987 - X[:, 2].max(); F, uv = z['F'], z['uv'] * 2048; im = cv2.imread(L + 'tex0.jpg'); C = X[F].mean(1)
m = (np.abs(C[:, 0]) > .10) & (np.abs(C[:, 0]) < .19) & (C[:, 2] > .32) & (C[:, 2] < .46) & (C[:, 1] < .03); alvo = np.zeros(im.shape[:2], bool)
for t in F[m]:
    p = uv[t]; a = np.floor(p.min(0)).astype(int) - 1; b = np.ceil(p.max(0)).astype(int) + 1; xs, ys = np.meshgrid(np.arange(a[0], b[0]), np.arange(a[1], b[1])); d = np.linalg.det(np.c_[p, np.ones(3)])
    if abs(d) < 1e-9: continue
    q = np.stack([xs + .5, ys + .5, np.ones_like(xs)], -1) @ np.linalg.inv(np.c_[p, np.ones(3)]); r = q @ X[t]; ok = (q > -.35).all(-1) & ((r[..., 0] < -.1275) | (r[..., 0] > .1235)) & (r[..., 2] > .337) & (r[..., 2] < .445); alvo[ys[ok], xs[ok]] = True
lum = cv2.blur(im, (3, 3)).mean(2) / 255; tec = im[alvo & (lum < .425)]; print('texels', alvo.sum(), 'tecido', len(tec), np.percentile(lum[alvo], (10, 50, 90, 99)))
letra = cv2.dilate((cv2.erode((lum > .60).astype(np.uint8), np.ones((3, 3)))), np.ones((7, 7))).astype(bool); ruim = cv2.dilate((alvo & (lum > .415) & ~letra).astype(np.uint8), np.ones((5, 5))).astype(bool) & alvo & ~letra; im[ruim] = tec[np.random.default_rng(1).integers(0, len(tec), ruim.sum())] * .5 + tec.mean(0) * .5
print('trocados', ruim.sum()); cv2.imwrite(L + 'tex0-limpa.png', im)
