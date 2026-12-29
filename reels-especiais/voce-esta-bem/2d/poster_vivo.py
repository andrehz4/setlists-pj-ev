"""TESTE (ligado so com POSTER_VIVO=1): o quadro da parede sem fitas, com moldura, e a arte dentro dele em paralaxe.
Quatro planos em ritmos diferentes: ceu parado, disco (lua ou sol) para um lado, paisagem para o outro, letras na frente com sombra."""
import random, sys
import cv2, numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, '/Users/andrehz/Documents/Githubhz/estudio-animacao/reels-3d/formatos/esta-bem')
import artes, motivos
CAIXA, FITAS = (41, 107, 416, 641), ((24, 92, 92, 158), (366, 92, 433, 160), (22, 588, 92, 662), (366, 590, 433, 664)); MOLD = 9
def planos(mus):  # ceu, disco, paisagem e letras, cada um em RGBA de 900 x 1260
    W, H = 900, 1260; c = {k: artes.rgb(v) for k, v in mus['paleta'].items()}; ceu = Image.new('RGB', (W, H)); d = ImageDraw.Draw(ceu)
    for y in range(H): d.line([(0, y), (W, y)], fill=artes.mistura(c['fundo'], c['fundo2'], y / H))
    area = (-60, 430, W + 60, H + 60); velho = motivos._disco; so_disco = ceu.copy(); motivos._disco = lambda im, *a, **k: velho(so_disco, *a, **k); perto = ceu.copy()
    try: motivos.MOTIVOS[mus['arte']](perto, c, area, random.Random(mus['titulo']))
    finally: motivos._disco = velho
    def solta(im):  # o que mudou em relacao ao ceu vira camada
        a = np.asarray(im).astype('float32'); dif = np.abs(a - np.asarray(ceu).astype('float32')).max(-1); return np.dstack([a[..., ::-1], np.clip((dif - 3) / 9, 0, 1)])
    tx = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(tx); y = artes.texto_largo(d, 'PEARL JAM', 100, W - 170, 250, c['texto'], W) + 34
    for l in artes.quebrar(mus['titulo'].upper()): y = artes.texto_largo(d, l, y, W - 260, 84, c['tinta'], W) + 16
    t = np.asarray(tx).astype('float32'); return np.asarray(ceu).astype('float32')[..., ::-1], solta(so_disco), solta(perto), np.dstack([t[..., 2::-1], t[..., 3] / 255])
class Poster:
    def __init__(s, mus, k, estados, luz):
        s.k = k; x0, y0, x1, y1 = [round(v * k) for v in CAIXA]; m = round(MOLD * k); s.r = (slice(y0 + m, y1 - m), slice(x0 + m, x1 - m)); h, w = y1 - y0 - 2 * m, x1 - x0 - 2 * m
        z = [cv2.resize(p, (w, h), interpolation=cv2.INTER_AREA) for p in planos(mus)]; s.p = z; s.h, s.w = h, w; s.luz = max(.5, luz)
        g = np.minimum.reduce([np.arange(w)[None] + np.zeros((h, 1)), (w - np.arange(w))[None] + np.zeros((h, 1)), 1.0 * np.arange(h)[:, None] + np.zeros((1, w)), (h - np.arange(h))[:, None] + np.zeros((1, w))]); s.caixa = (1 - .55 * np.exp(-g / (9 * k)))[..., None].astype('float32')  # sombra da moldura: a arte fica no fundo da caixa
        det = np.float32([int(mus['paleta']['fundo'][i:i + 2], 16) for i in (5, 3, 1)]) * .5 + 14
        for n, im in estados.items():
            f = np.zeros(im.shape[:2], 'uint8')
            for a, b, c, d in FITAS: f[round(b * k):round(d * k), round(a * k):round(c * k)] = 255
            f[y0:y1, x0:x1] = 0; f[y0 - 9:y1 + 9, x0 - 9:x1 + 9] = 255; f[y0 + 12:y1 - 12, x0 + 12:x1 - 12] = 0; peq = cv2.resize(im[:round(700 * k), :round(440 * k)], None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA); fp = cv2.resize(f[:round(700 * k), :round(440 * k)], (peq.shape[1], peq.shape[0]), interpolation=cv2.INTER_NEAREST)
            rem = cv2.resize(cv2.inpaint(peq, fp, 6, cv2.INPAINT_TELEA), (round(440 * k), round(700 * k)), interpolation=cv2.INTER_CUBIC); v = f[:round(700 * k), :round(440 * k)] > 0
            im[:round(700 * k), :round(440 * k)][v] = rem[v]
            sb = im[y0:y1 + round(12 * k), x0:x1 + round(8 * k)].astype('float32'); im[y0:y1 + round(12 * k), x0:x1 + round(8 * k)] = (sb * .55).astype('uint8')  # sombra do quadro na parede
            for e, cor in ((0, (10, 8, 8)), (3, det * 1.5), (7.2, (10, 8, 8))): u = round(e * k); im[y0 + u:y1 - u, x0 + u:x1 - u] = np.float32(cor).astype('uint8')
        yy, xx = np.mgrid[0:h, 0:w] / k; s.abajur = np.exp(-((xx + 4) ** 2 + (yy - 575) ** 2) / 190 ** 2)[..., None].astype('float32') * np.float32([46, 48, 44])
    def arte(s, t):
        o = np.sin(t * 2 * np.pi / 5.2); v = np.sin(t * 2 * np.pi / 7.4 + 1); q = s.p[0].copy()
        def poe(c, dx, dy, e, sombra=0):
            m = np.float32([[e, 0, s.w / 2 * (1 - e) + dx * s.k], [0, e, s.h / 2 * (1 - e) + dy * s.k]]); a = cv2.warpAffine(c, m, (s.w, s.h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
            if sombra: sb = cv2.GaussianBlur(np.roll(a[..., 3], (round(5 * s.k), round((4 + dx * .5) * s.k)), (0, 1)), (0, 0), 3.2 * s.k); q[:] = q * (1 - sombra * sb[..., None])
            q[:] = q * (1 - a[..., 3:]) + a[..., :3] * a[..., 3:]
        poe(s.p[1], -7 * o, -2.5 * v, 1); poe(s.p[2], 6 * o, 2 * v, 1.07, .25); poe(s.p[3], 13 * o, 3.5 * v, 1, .55); return ((q * s.luz + s.abajur) * s.caixa).clip(0, 255).astype('uint8')
    def poe(s, im, t): im[s.r] = s.arte(t)
