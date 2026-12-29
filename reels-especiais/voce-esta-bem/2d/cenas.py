"""Como a mae aparece ao perguntar. Campo "cena" da fila: porta (geral), perto (rosto), ombro (por cima do Bruno), fresta (espiando).
Cada cena: recorte (x, y, largura na grade de 1000), linhas do texto, onde ele fica na tela (x, y da 1a linha, corpo) e o risquinho. Texto sempre na luz da porta."""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFont
W, H = 1080, 1920
CENAS = {'porta': None,
         'perto': dict(rec=(642, 196, 318), linhas=['Bruno,', 'você tá bem?'], pos=(74, 190, 190), risco=[(66, 395), (58, 470), (112, 520)]),
         'ombro': dict(rec=(488, 130, 474), linhas=['Bruno,', 'você tá bem?'], pos=(396, 283, 142), risco=[(388, 465), (382, 527), (432, 575)]),
         'fresta': dict(rec=(560, 176, 400), linhas=['Bruno,', 'você', 'tá bem?'], pos=(262, 150, 128), risco=[(258, 452), (252, 505), (296, 548)])}
def texto(c):
    q = 2; I = (16, 12, 14, 255); im = Image.new('RGBA', (W * q, H * q)); x, y, tam = c['pos']; f = ImageFont.truetype(os.path.dirname(os.path.abspath(__file__)) + '/fontes/YanoneKaffeesatz.ttf', tam * q); f.set_variation_by_axes([700])
    for i, z in enumerate(c['linhas']):
        l = Image.new('RGBA', (3000, tam * 2 * q)); ImageDraw.Draw(l).text((8, round(tam * 1.4) * q), z, font=f, fill=I, anchor='ls', stroke_width=2, stroke_fill=I); l = l.resize((round(3000 * .86), l.height), Image.LANCZOS)
        im.alpha_composite(l, (x * q, max(0, round((y + i * tam * .79 - tam * 1.4) * q))), (0, max(0, -round((y + i * tam * .79 - tam * 1.4) * q))))
    a, b, c_ = c['risco']; d = ImageDraw.Draw(im); r = tam * .05
    for t in np.linspace(0, 1, 60): px, py = [((1 - t) ** 2 * a[k] + 2 * t * (1 - t) * b[k] + t * t * c_[k]) for k in (0, 1)]; d.ellipse([(px - r) * q, (py - r) * q, (px + r) * q, (py + r) * q], fill=I)
    return np.asarray(im.resize((W, H), Image.LANCZOS)).astype('float32')
