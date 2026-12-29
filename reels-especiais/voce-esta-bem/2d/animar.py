"""Anima o quadro: porta, mae, balao, corte seco para o rosto, piscada e respiracao.
Uso: uv run --with pillow,numpy,opencv-python-headless python animar.py pasta_estados saida.mp4 "Pergunta|em linhas" segundos"""
import os, sys, subprocess
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
pasta, sai, perg, dur = sys.argv[1], sys.argv[2], sys.argv[3].split('|'), float(sys.argv[4]); FPS, W, H = 30, 1080, 1920
E = {n: cv2.imread(f'{pasta}/{n}.png') for n in ('fechada', 'p0', 'p1', 'p2', 'p3', 'mae0', 'mae1', 'mae2', 'meio', 'fechado', 'm_pisca', 'm_olha', 'm_duvida', 'm_revira', 'm_suspira')}; K = E['fechada'].shape[1] / 1000
Y, X = np.mgrid[0:H, 0:W].astype('float32'); gau = lambda cx, cy, sx, sy, gx, gy: np.exp(-((gx - cx) / sx) ** 2 - ((gy - cy) / sy) ** 2)
def balao():  # texto direto na luz da porta, com risquinho ate a mae (sem balao)
    q = 3; I = (16, 12, 14, 255); im = Image.new('RGBA', (W * q, H * q)); f = ImageFont.truetype(os.path.dirname(os.path.abspath(__file__)) + '/fontes/YanoneKaffeesatz.ttf', 82 * q); f.set_variation_by_axes([700])
    d = ImageDraw.Draw(im); ap = min(.9, 268 * q / max(d.textlength(z, font=f) for z in perg))  # aperta como na referencia e nunca passa do vao
    for n, z in enumerate(perg):
        l = Image.new('RGBA', (1500, 150 * q)); ImageDraw.Draw(l).text((6, 110 * q), z, font=f, fill=I, anchor='ls', stroke_width=2, stroke_fill=I); l = l.resize((round(1500 * ap), 150 * q), Image.LANCZOS); im.alpha_composite(l, (722 * q, (282 + n * 65 - 110) * q))
    p = [((1 - t) ** 2 * 716 + 2 * t * (1 - t) * 714 + t * t * 736, (1 - t) ** 2 * 366 + 2 * t * (1 - t) * 398 + t * t * 416) for t in np.linspace(0, 1, 40)]
    for x, y in p: d.ellipse([(x - 4) * q, (y - 4) * q, (x + 4) * q, (y + 4) * q], fill=I)
    return np.asarray(im.resize((W, H), Image.LANCZOS)).astype('float32')
BAL = balao(); LIN = (1 - .085 * (np.sin(Y / 5 * 2 * np.pi) > 0))[..., None].astype('float32')
CAO = lambda t: 7.5 * (.5 - .5 * np.cos(2 * np.pi * ((t / 3.4) % 1) ** .8)) - 1.5  # barriga enche mais rapido do que esvazia
# reacao da mae depois do corte: (segundos desde o corte, expressao); repete a cada 16 s
MAE = [(0, 'mae0'), (.9, 'm_pisca'), (1.05, 'm_olha'), (2.5, 'm_pisca'), (2.65, 'm_duvida'), (4.5, 'm_pisca'), (4.65, 'm_revira'), (5.7, 'm_suspira'), (6.9, 'm_olha'), (9.2, 'm_pisca'), (9.35, 'mae0'), (11.6, 'm_pisca'), (11.75, 'm_olha'), (13.4, 'm_duvida')]
JUNTO = {}
def junta(bru, mae):  # rosto da mae por cima do estado do Bruno
    if (bru, mae) not in JUNTO: z = E[bru].copy(); z[560:860, 1110:1372] = E[mae][560:860, 1110:1372]; JUNTO[bru, mae] = z
    return JUNTO[bru, mae]
def vista(im, x0, y0, larg, t, pulo=0):  # recorte em sub-pixel com respiracao e cabeca no ritmo
    s = larg / W; gx, gy = x0 + X * s, y0 + Y * s; r, b = np.sin(t * 2 * np.pi / 3.6), np.sin(t * 2 * np.pi / 1.9)
    dy = 2.2 * r * gau(530, 1130, 120, 90, gx, gy) + 1.7 * b * gau(550, 860, 130, 120, gx, gy) + CAO(t) * np.clip((1258 - gy) / 125, 0, 1) * gau(842, 1185, 78, 95, gx, gy) + pulo * gau(805, 455, 85, 95, gx, gy) + 1.6 * np.sin(t * 2 * np.pi / 3.1) * gau(800, 520, 90, 170, gx, gy); dx = 1.1 * b * gau(550, 860, 130, 120, gx, gy)
    return cv2.remap(im, ((gx + dx) * K).astype('float32'), ((gy + dy) * K).astype('float32'), cv2.INTER_AREA if s * K > 1 else cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).astype('float32')
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', sai], stdin=subprocess.PIPE)
ABRE = [(1.5, 'p0'), (1.57, 'p1'), (1.65, 'p2'), (1.74, 'p3'), (1.84, 'mae0')]; FALA = [2.15, 2.3, 2.42, 2.56, 2.7, 2.84, 2.98, 3.14, 3.28, 3.44]; CORTE = 4.0; PISCA = [5.6, 9.2, 9.75, 13.4, 17.8, 22.1, 22.6, 27]
for n in range(round(dur * FPS)):
    t = n / FPS; est = 'fechada'
    for a, nome in ABRE: est = nome if t >= a else est
    if t < CORTE:
        if FALA[0] <= t < FALA[-1]: est = ('mae1', 'mae2', 'mae0', 'mae2', 'mae1', 'mae0', 'mae1', 'mae2', 'mae1', 'mae0')[sum(t >= z for z in FALA) - 1]
        q = vista(E[est], 0, 0, 1000, t)
        if t >= 2.1:
            b = BAL; al = b[..., 3:] / 255; q = q * (1 - al) + b[..., 2::-1] * al
    else:
        u = t - CORTE; est = 'mae0'
        for p in PISCA:
            v = t - p; est = 'meio' if 0 <= v < .07 or .24 <= v < .34 else 'fechado' if .07 <= v < .24 else est
        ti, me = [m for m in MAE if u % 16 >= m[0]][-1]; dt = u % 16 - ti; pulo = 0 if me == 'm_pisca' else 3.2 * np.exp(-dt * 6) * np.sin(dt * 19)
        z = 640 - 36 * (1 - np.exp(-u / 9)); q = vista(junta(est, me), 632 - z / 2, 884 - z * 8 / 9, z, t, pulo)
    q *= LIN * (1 + .012 * np.sin(t * 23) * np.sin(t * 7.3)); ff.stdin.write(q.clip(0, 255).astype('uint8').tobytes())
ff.stdin.close(); sys.exit(ff.wait())
