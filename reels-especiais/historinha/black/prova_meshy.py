"""Prova das poses do Eddie do Meshy sem Blender. Uso: prova_meshy.py plano,quadro,angulo[,rosto|osso] ... grava saida/meshy/pose.jpg"""
import os, sys
import cv2, numpy as np
from eddie_meshy import *
from onde import SAIDA
E = Lite(); IM = cv2.imread(L + 'tex0.jpg')[..., ::-1] / 255.


def foto(plano, q, ang, modo='', px=560, passes=22):
    g, m, r = atua(plano, q); Q, P = E.pose(g, m); V = E.pele(E.malha(r), E.w, Q, P); F = E.F; O = olhos(r); rng = np.random.default_rng(0); c0, larg = ((0, .78), .30) if modo == 'rosto' else ((0, .38), 1.5)
    n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12; l = .45 + .55 * np.clip(n @ np.array([-.35, -.75, .55]), 0, 1); a = np.radians(ang); buf = np.full((px * px, 3), .3); zb = np.full(px * px, 1e9)
    if modo == 'rosto': k = np.abs(V[F].mean(1)[:, 2] - .78) < .2; F, l, uvl = F[k], l[k], E.uvl[k]; passes *= 5
    else: uvl = E.uvl
    for _ in range(passes):
        b = rng.dirichlet((1, 1, 1), len(F))[..., None]; p = (V[F] * b).sum(1); u = (uvl * b).sum(1); fu = (E.fuv[F] * b).sum(1); ca = (E.cara[F] * b[..., 0]).sum(1)
        c = IM[np.clip((u[:, 1] * 2048).astype(int), 0, 2047), np.clip((u[:, 0] * 2048).astype(int), 0, 2047)]; o = O[np.clip((fu[:, 1] * 1024).astype(int), 0, 1023), np.clip((fu[:, 0] * 1024).astype(int), 0, 1023)]; t = o[:, 3:] * ca[:, None]; c = (c * (1 - t) + o[:, :3] * t) * l[:, None]
        x = p[:, 0] * np.cos(a) + p[:, 1] * np.sin(a); y = -p[:, 0] * np.sin(a) + p[:, 1] * np.cos(a); i = ((x - c0[0]) / larg * px + px / 2).astype(int); j = (px / 2 - (p[:, 2] - c0[1]) / larg * px).astype(int)
        ok = (i >= 0) & (i < px) & (j >= 0) & (j < px); k = j[ok] * px + i[ok]; yy, c = y[ok], c[ok]; s = np.argsort(-yy); k, yy, c = k[s], yy[s], c[s]; me = yy < zb[k] + 1e-4; buf[k[me]] = c[me]; np.minimum.at(zb, k, yy)
    return cv2.medianBlur((buf.clip(0, 1) * 255).reshape(px, px, 3).astype(np.uint8)[..., ::-1], 3)


if __name__ == '__main__':
    fs = []
    for a in sys.argv[1:]: p, q, g, *m = a.split(','); fs.append(foto(p, int(q), float(g), *m))
    os.makedirs(SAIDA + '/meshy', exist_ok=True); n = 4; fs += [np.zeros_like(fs[0])] * (-len(fs) % n); cv2.imwrite(SAIDA + '/meshy/pose.jpg', np.vstack([np.hstack(fs[i:i + n]) for i in range(0, len(fs), n)]))
