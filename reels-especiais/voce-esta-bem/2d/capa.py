"""Capa do Reel em planos separados (efeito de profundidade): quarto desfocado, letras gigantes, Bruno de perto cobrindo um pedaco delas e o nome da musica na frente.
E uma IMAGEM a parte, enviada como capa ao Instagram. O video NAO abre com ela: comeca direto na cena (Andre, 29/12: quebra a surpresa). Tudo dentro do recorte 3:4 da grade (y 240 a 1680). Ideia do instagram-terragentil/reel-colecao (capa.py e paralaxe.py), refeita para o desenho."""
import colorsys, os
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
from legenda import tom
W, H = 1080, 1920; F = os.path.dirname(os.path.abspath(__file__)) + '/fontes/'
def letras(linhas, cor):  # cada linha enche a largura; devolve cor com alfa ja multiplicado
    q = 2; im = Image.new('RGBA', (W * q, H * q)); d = ImageDraw.Draw(im); y = 256
    for txt, alt in linhas:
        f = ImageFont.truetype(F + 'YanoneKaffeesatz.ttf', 400 * q); f.set_variation_by_axes([700]); x0, y0, x1, y1 = d.textbbox((0, 0), txt, font=f); l = Image.new('RGBA', (x1 - x0, y1 - y0)); ImageDraw.Draw(l).text((-x0, -y0), txt, font=f, fill=cor + (255,)); l = l.resize((960 * q, alt * q), Image.LANCZOS); im.alpha_composite(l, (60 * q, y * q)); y += alt + 30
    return pronta(im)
def nome(txt, cor):  # faixa com o nome da musica, a frente de tudo
    q = 2; im = Image.new('RGBA', (W * q, H * q)); d = ImageDraw.Draw(im); t = 168
    while d.textlength(txt, font=ImageFont.truetype(F + 'PermanentMarker-Regular.ttf', t * q)) > 900 * q: t -= 4
    d.text((540 * q, 1592 * q), txt, font=ImageFont.truetype(F + 'PermanentMarker-Regular.ttf', t * q), fill=cor + (255,), stroke_width=9 * q, stroke_fill=(12, 12, 20, 255), anchor='mm'); return pronta(im)
def vibrante(mus):  # cor viva, oposta a do quarto: sempre salta do fundo
    p = mus.get('paleta', {}).get('parede', '#253052'); h = colorsys.rgb_to_hsv(*[int(p[i:i + 2], 16) / 255 for i in (1, 3, 5)])[0] * 360; op = (h + 180) % 360
    alvo = min((48, 24, 335, 185, 90), key=lambda z: abs((z - op + 180) % 360 - 180))  # amarelo, laranja, rosa, ciano, limao: claras o bastante para ler
    return tuple(round(255 * v) for v in colorsys.hsv_to_rgb(alvo / 360, .82 if alvo in (335, 185) else .95, 1))
def pronta(im):
    a = np.asarray(im.resize((W, H), Image.LANCZOS)).astype('float32'); return np.dstack([a[..., 2::-1] * a[..., 3:] / 255, a[..., 3:] / 255])
def capa(vista, im, masc, mus, _=None):
    c = tom(mus); fundo = cv2.GaussianBlur(vista(im, 40, 40, 900, 0, parado=1), (0, 0), 9) * .62; fundo *= (1.12 - .5 * np.clip(np.linspace(1, -1.2, H), 0, 1))[:, None, None]
    tx = letras([('BRUNO,', 262), ('VOCÊ TÁ BEM?', 206)], c); sb = np.roll(cv2.GaussianBlur(tx[..., 3], (0, 0), 22), (24, 12), (0, 1))[..., None]; q = fundo * (1 - .7 * sb); q = q * (1 - tx[..., 3:]) + tx[..., :3]
    z = 560; x, y = 528 - z / 2, 906 - z * .97; fr, m = vista(im, x, y, z, 0, parado=1), vista(masc, x, y, z, 0, parado=1).clip(0, 1); luz = np.roll(cv2.GaussianBlur(m, (0, 0), 26), 10, 0); q = q * (1 - .6 * luz * (1 - m)) * (1 - m) + fr * 1.1 * m  # Bruno na frente das letras, com sombra nelas
    n = nome(mus.get('titulo', ''), vibrante(mus)); return (q * (1 - n[..., 3:]) + n[..., :3]).clip(0, 255).astype('uint8')
