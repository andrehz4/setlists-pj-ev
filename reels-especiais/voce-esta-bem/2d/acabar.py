"""Acabamento da cena: azul do quarto, poster da musica, clarao, vinheta e linhas de TV.
Uso: uv run --with pillow --with numpy python acabar.py entrada.jpg saida.png "BLACK" """
import sys, glob, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
W = int(os.environ.get('LARGURA', 1080)); H = round(W * 16 / 9); e = W / 1080
ent, sai, musica = sys.argv[1:4]
im = Image.open(ent).convert('RGB').resize((W, round(W * 2752 / 1536)), Image.LANCZOS)
im = im.crop((0, 0, W, H)); k = W / 1000

def fonte(t):
    a = glob.glob('/Users/andrehz/Library/Fonts/*Anton*') or glob.glob('/System/Library/Fonts/Supplemental/Impact.ttf')
    return ImageFont.truetype(a[0], t)

def poster(w, h):  # arte nossa: eclipse sobre o mar, com uma arvore sozinha
    s = 2; p = Image.new('RGB', (w * s, h * s)); y = np.linspace(0, 1, h * s)[:, None]; x = np.linspace(0, 1, w * s)[None]
    r = np.hypot((x - .5) * w, (y - .56) * h) / w
    luz = np.exp(-np.maximum(r - .2, 0) * 7) * (r > .2) * .95 + np.exp(-r * 3) * .3
    a = np.stack([6 + 120 * luz, 12 + 190 * luz, 34 + 215 * luz], -1); a[(r < .2)] = (5, 8, 20)
    mar = (y > .8) * np.ones_like(x) > 0; brilho = np.exp(-((x - .5) / .13) ** 2) * (np.sin(y * h * .42) > .1) * .75 + .06
    a[mar] = np.stack([6 + 110 * brilho, 14 + 170 * brilho, 36 + 190 * brilho], -1)[mar]
    p = Image.fromarray(np.clip(a, 0, 255).astype('uint8')); d = ImageDraw.Draw(p); c = (4, 6, 14); q = lambda *v: [z * s for z in v]
    d.polygon([(0, h * s * .83), (w * s * .1, h * s * .80), (w * s * .42, h * s * .79), (w * s * .6, h * s * .825), (w * s * .6, h * s * .86), (0, h * s * .9)], fill=c)
    def galho(x, y, ang, n, g):
        if n < 7: return
        x2, y2 = x + np.cos(ang) * n, y - np.sin(ang) * n; d.line([x, y, x2, y2], fill=c, width=max(2, round(g)))
        for da, f in ((.5, .74), (-.42, .7), (.06, .62)): galho(x2, y2, ang + da, n * f, g * .66)
    galho(w * s * .27, h * s * .8, 1.5, w * s * .15, 15)
    t1, t2 = fonte(round(w * s * .2)), fonte(round(w * s * .1))
    d.text((w * s / 2, h * s * .155), 'PEARL JAM', font=t1, fill=(226, 238, 246), anchor='mm')
    esp = w * s * .062; tot = sum(d.textlength(z, font=t2) + esp for z in musica) - esp; px = w * s / 2 - tot / 2
    for z in musica: d.text((px, h * s * .265), z, font=t2, fill=(150, 200, 226), anchor='lm'); px += d.textlength(z, font=t2) + esp
    return np.asarray(p.resize((w, h), Image.LANCZOS)).astype(float)

a = np.asarray(im).astype(float)
x0, y0, x1, y1 = [round(v * k) for v in (41, 107, 416, 641)]
rec = a[y0:y1, x0:x1].copy(); arte = np.asarray(Image.open(os.environ['POSTER']).convert('RGB').resize((x1 - x0, y1 - y0), Image.LANCZOS)).astype(float) if os.environ.get('POSTER') else poster(x1 - x0, y1 - y0); base = np.median(rec[120:300, 60:300].reshape(-1, 3), 0)
if os.path.basename(sys.argv[2]) == 'fechada.png': Image.fromarray(arte.clip(0, 255).astype('uint8')).save(os.path.dirname(sys.argv[2]) + '/arte.png')  # para a moldura.py
R, G, B = rec[..., 0], rec[..., 1], rec[..., 2]
fita = (np.minimum(np.minimum(R, G), B) > 135) & (np.abs(R - B) < 45) & (np.abs(R - G) < 40)
yy, xx = np.mgrid[0:rec.shape[0], 0:rec.shape[1]]; canto = (np.minimum(xx, rec.shape[1] - xx) < 48 * e) & (np.minimum(yy, rec.shape[0] - yy) < 52 * e)
traco = rec.max(-1) < 45
fora = np.zeros_like(traco)
m = np.where((fita & canto) | traco | fora, 0., 1.); m = np.asarray(Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))) / 255.
clarao = np.clip(rec - base, 0, 255) * .4
a[y0:y1, x0:x1] = rec * (1 - m[..., None]) + np.clip(arte + clarao, 0, 255) * m[..., None]

# traco mais grosso: engorda so o que ja e contorno preto
fino = np.asarray(Image.fromarray(np.clip(a, 0, 255).astype('uint8')).filter(ImageFilter.MinFilter(3))).astype(float)
g = np.clip((44 - fino.max(-1)) / 22, 0, 1) * float(os.environ.get('TRACO', 0)); g = np.asarray(Image.fromarray((g * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.9))) / 255.
prot = np.ones((H, W)); prot[round(1080 * k):round(1160 * k), round(440 * k):round(565 * k)] = 0; prot[y0 + 8:y1 - 8, x0 + 8:x1 - 8] = 0
prot[round(1490 * k):, :] *= .55; a = a * (1 - (g * prot)[..., None]) + np.array([5, 7, 14.]) * (g * prot)[..., None]
# sombra macia de aerografo em volta do contorno
sm = np.asarray(Image.fromarray((np.clip((50 - a.max(-1)) / 25, 0, 1) * prot * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(9 * e))) / 255.
pele = (a[..., 0] > 150) & (a[..., 0] > a[..., 2]); a = a * (1 - np.clip(sm * .5, 0, .26) * np.where(pele, .45, 1))[..., None]
mx, mn = a.max(-1), a.min(-1); ciano = np.clip((np.minimum(a[..., 1], a[..., 2]) - a[..., 0] - 30) / 80, 0, 1) * np.clip((mx - mn) / 90 - .2, 0, 1)
novo = np.stack([a[..., 0] * .85 + a[..., 1] * .17, a[..., 1] * .87, a[..., 2] * .98], -1)
a = a * (1 - ciano[..., None]) + novo * ciano[..., None]
Y, X = np.mgrid[0:H, 0:W]
ab = np.hypot(X - 46 * k, (Y - 688 * k) * 1.0) / W
a += np.array([70, 120, 130.]) * (np.exp(-ab * 8.5))[..., None]
v = 1 - .5 * np.clip((np.hypot((X - W * .47) / W, (Y - H * .5) / H * 1.15) - .42) / .42, 0, 1) ** 1.4
v *= 1 - .42 * np.clip((170 * e - Y) / (170 * e), 0, 1); a *= v[..., None]
a = 255 * np.clip(a / 255, 0, 1) ** .92; a = np.clip((a - 12) * 1.09, 0, 255)
i = Image.fromarray(a.astype('uint8')); br = np.asarray(i.point(lambda z: max(0, z - 150) * 2).filter(ImageFilter.GaussianBlur(22 * e))).astype(float)
a = 255 - (255 - a) * (255 - br * .22) / 255
a = np.asarray(Image.fromarray(a.astype('uint8')).filter(ImageFilter.GaussianBlur(.6))).astype(float)
if os.environ.get('COR'): from cor import pintar; a = pintar(a, os.environ['COR'])
if not os.environ.get('SEM_LINHAS'): a *= (1 - .085 * (np.sin(Y / 5 * 2 * np.pi) > 0))[..., None]
Image.fromarray(np.clip(a, 0, 255).astype('uint8')).save(sai)
