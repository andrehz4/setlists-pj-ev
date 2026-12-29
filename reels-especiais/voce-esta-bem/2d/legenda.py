"""Letra na tela: pincel atomico, contorno preto, ate duas linhas, sem tapar a mae. Muda por musica: tom (campo paleta.tinta) e entrada (campo "legenda").
sobe: surge subindo (padrao, como no original)   escreve: aparece da esquerda para a direita, como escrita a mao   chuva: desce de leve   respira: surge no lugar, crescendo   treme: balanco nervoso, bem curto"""
import os
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
ENTRADAS = ('sobe', 'escreve', 'chuva', 'respira', 'treme'); W, ALT, CX, LARG, TOPO = 1080, 400, 392, 640, 210
FONTE = os.path.dirname(os.path.abspath(__file__)) + '/fontes/PermanentMarker-Regular.ttf'
def tom(mus):  # branco com um pouco da cor da musica, sempre claro o bastante para ler
    h = mus.get('paleta', {}).get('tinta', '#ffffff'); c = np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float); c = np.array([248, 247, 240]) * .68 + c * .32; brilho = c @ [.299, .587, .114]
    if brilho < 205: c = c + (255 - c) * (205 - brilho) / (255 - brilho)
    return tuple(int(v) for v in c)
PEQUENA = os.path.dirname(os.path.abspath(__file__)) + '/fontes/YanoneKaffeesatz.ttf'
def frase(txt, cor, pt=''):  # imagem RGBA da frase, com a traducao pequena embaixo, entre parenteses
    q = 2; l = txt.upper().split('|'); f = ImageFont.truetype(FONTE, 84 * q); im = Image.new('RGBA', (W * q, ALT * q)); d = ImageDraw.Draw(im); f = f.font_variant(size=round(84 * q * min(1, LARG * q / max(d.textlength(z, font=f) for z in l))))
    for i, z in enumerate(l): d.text((CX * q, (180 + (i - (len(l) - 1) / 2) * 98) * q), z, font=f, fill=cor + (255,), stroke_width=7 * q, stroke_fill=(12, 12, 20, 255), anchor='mm')
    if pt:
        g = ImageFont.truetype(PEQUENA, 42 * q); g.set_variation_by_axes([500]); p, li = f'({pt})'.split(), ['']
        for w in p: li = li[:-1] + [(li[-1] + ' ' + w).strip()] if d.textlength(li[-1] + ' ' + w, font=g) <= LARG * q else li + [w]
        if len(li) == 2: k = min(range(1, len(p)), key=lambda k: abs(d.textlength(' '.join(p[:k]), font=g) - d.textlength(' '.join(p[k:]), font=g))); li = [' '.join(p[:k]), ' '.join(p[k:])]
        base = 180 + (len(l) - 1) * 49 + 72
        for i, z in enumerate(li[:3]): d.text((CX * q, (base + i * 41) * q), z, font=g, fill=(232, 232, 226, 255), stroke_width=4 * q, stroke_fill=(12, 12, 20, 255), anchor='mm')
    return np.asarray(im.resize((W, ALT), Image.LANCZOS)).astype('float32')
def poe(q, im, y, al):  # al: numero ou coluna de opacidades
    f = y - np.floor(y); y = int(np.floor(y)); im = cv2.warpAffine(im, np.float32([[1, 0, 0], [0, 1, f]]), (W, ALT)) if f > .01 else im  # fracao de pixel: sobe sem tremer
    a = im[..., 3:] / 255 * al; q[y:y + ALT] = q[y:y + ALT] * (1 - a) + im[..., 2::-1] * a
def mostra(q, im, jeito, passou, falta, some, t):  # passou/falta: segundos desde a entrada e ate a saida
    if passou <= 0 or falta <= 0: return
    e = min(1, passou / .3); sai = 26 * (1 - min(1, falta / some)); al = min(1, passou / .22, falta / some); y = TOPO - sai
    if jeito != 'chuva': y += 25 - 90 * (1 - np.exp(-passou / 8))  # a frase nunca para: sobe devagar, como fumaca saindo da cabeca
    if jeito == 'sobe': y += 34 * (1 - e) ** 2
    elif jeito == 'chuva': y -= 30 * (1 - e) ** 2; y += sai * 1.8
    elif jeito == 'escreve': xs = np.where(im[..., 3].max(0) > 0)[0]; a, b = xs[0], xs[-1]; frente = a + (b - a + 90) * min(1, passou / .55); al = (np.clip((frente - np.arange(W)) / 90, 0, 1)[None, :, None] * min(1, falta / some)).astype('float32')
    elif jeito == 'respira' and e < 1: z = .9 + .1 * (1 - (1 - e) ** 2); im = cv2.warpAffine(im, np.float32([[z, 0, CX * (1 - z)], [0, z, 180 * (1 - z)]]), (W, ALT))
    elif jeito == 'treme': g = max(0, 1 - passou / .9); y += 5 * g * np.sin(t * 47); im = np.roll(im, round(5 * g * np.sin(t * 61)), 1)
    poe(q, im, y, al)
