"""Redesenha so o rosto do Bruno sobre a base. Uso: python rosto.py base.jpg saida.png brisa|chapado|longe
Coordenadas na largura 1000 da base."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
ent, sai, jeito = sys.argv[1:4]
im = Image.open(ent).convert('RGB'); k = im.width / 1000
def apagar(im, caixas):  # preenche com a pele em volta
    m = Image.new('L', im.size, 0); d = ImageDraw.Draw(m)
    for c in caixas: d.ellipse([v * k for v in c], fill=255)
    x0, y0, x1, y1 = [round(v * k) for v in (430, 820, 625, 1020)]
    a = np.asarray(im.crop((x0, y0, x1, y1))).astype(float); mm = np.asarray(m.crop((x0, y0, x1, y1))) > 0
    pele = (a[..., 0] > 185) & (a[..., 1] > 130) & (a[..., 0] - a[..., 2] > 25) & ~mm
    def b(z, r=26):  # media movel nos dois eixos
        n = np.ones(2 * r + 1) / (2 * r + 1)
        for e in (0, 1): z = np.apply_along_axis(lambda v: np.convolve(v, n, 'same'), e, z)
        return z
    p = b(pele * 1.) + 1e-6; f = np.stack([b(a[..., i] * pele) / p for i in range(3)], -1)
    s = np.asarray(m.crop((x0, y0, x1, y1)).filter(ImageFilter.GaussianBlur(2))) / 255.
    s = np.where(mm, np.maximum(s, 1), s)[..., None]
    im.paste(Image.fromarray((a * (1 - s) + f * s).clip(0, 255).astype('uint8')), (x0, y0)); return im
im = apagar(im, [(464, 862, 520, 892), (536, 868, 596, 900), (466, 884, 497, 920), (543, 891, 576, 928), (488, 945, 534, 968)])
q = 4; cam = Image.new('RGBA', (im.width * 1, im.height), (0, 0, 0, 0)); x0, y0 = 430, 820
L = Image.new('RGBA', (round(195 * k * q), round(200 * k * q)), (0, 0, 0, 0)); d = ImageDraw.Draw(L); P = lambda x, y: ((x - x0) * k * q, (y - y0) * k * q); T = (12, 10, 18, 255)
def olho(x, y, rx, ry): d.ellipse([*P(x - rx, y - ry), *P(x + rx, y + ry)], fill=T)
def risco(pts, w):
    d.line([P(*p) for p in pts], fill=T, width=round(w * k * q), joint='curve')
    for p in (pts[0], pts[-1]): x, y = P(*p); r = w * k * q / 2; d.ellipse([x - r, y - r, x + r, y + r], fill=T)
if jeito == 'brisa':      # como na referencia: pontinhos separados, boca torta, sem sobrancelha
    olho(490, 899, 7, 7.6); olho(564, 908, 7, 7.6); risco([(499, 949), (543, 958)], 4.6)
if jeito in ('meio', 'fechado'):  # piscada lenta do rosto brisa
    for x, y in ((490, 901), (564, 910)):
        if jeito == 'meio': d.pieslice([*P(x - 8, y - 7), *P(x + 8, y + 8)], 8, 188, fill=T)
        risco([(x - 11, y - 1), (x + 11, y + 2)] if jeito == 'meio' else [(x - 10, y + 2), (x, y + 5), (x + 10, y + 4)], 4)
    risco([(499, 949), (543, 958)], 4.6)
if jeito == 'chapado':    # palpebra pesada
    for x, y in ((490, 902), (564, 911)): d.pieslice([*P(x - 9, y - 9), *P(x + 9, y + 9)], 8, 188, fill=T); risco([(x - 14, y - 2), (x + 14, y + 2)], 4)
    risco([(503, 951), (541, 958)], 4.6)
if jeito == 'longe':      # olhando para o teto, boca pequena
    olho(494, 888, 6.6, 7.4); olho(570, 897, 6.6, 7.4); risco([(512, 946), (540, 952)], 4.6)
L = L.resize((round(195 * k), round(200 * k)), Image.LANCZOS); im.paste(L, (round(x0 * k), round(y0 * k)), L); im.save(sai)
