"""Anima o quadro: porta, mae, pergunta, corte seco para o rosto (duas camadas), pensamentos, fita velha.
Uso: uv run --with pillow,numpy,opencv-python-headless python animar.py pasta saida.mp4 "Pergunta|em linhas" segundos [TITULO] [corte em s]"""
import json, os, sys, subprocess
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
from camadas import frente
from fita import fita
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
# reacao da mae depois do corte: poucas, para nao roubar a brisa do Bruno (segundos desde o corte, expressao); repete a cada 21 s
MAE = [(0, 'mae0'), (1.5, 'm_pisca'), (1.65, 'm_olha'), (5.0, 'm_pisca'), (5.15, 'm_duvida'), (8.2, 'm_suspira'), (9.6, 'mae0'), (13, 'm_pisca'), (13.15, 'm_olha')]
JUNTO = {}
def junta(bru, mae):  # rosto da mae por cima do estado do Bruno
    if (bru, mae) not in JUNTO: z = E[bru].copy(); z[560:860, 1110:1372] = E[mae][560:860, 1110:1372]; JUNTO[bru, mae] = z
    return JUNTO[bru, mae]
FUNDO = {}
def fundo(bru, mae):  # sem a quina da mesa antiga, que apareceria atras da cadeira
    if (bru, mae) not in FUNDO:
        z = junta(bru, mae); m = np.zeros(z.shape[:2], 'uint8'); cv2.line(m, (round(846 * K), round(1338 * K)), (round(915 * K), round(1516 * K)), 255, round(22 * K)); FUNDO[bru, mae] = cv2.inpaint(z, m, 5, cv2.INPAINT_TELEA)
    return FUNDO[bru, mae]
def vista(im, x0, y0, larg, t, pulo=0):  # recorte em sub-pixel com respiracao e cabeca no ritmo
    s = larg / W; gx, gy = x0 + X * s, y0 + Y * s; r, b = np.sin(t * 2 * np.pi / 3.6), np.sin(t * 2 * np.pi / 1.9)
    dy = 2.2 * r * gau(530, 1130, 120, 90, gx, gy) + 1.7 * b * gau(550, 860, 130, 120, gx, gy) + CAO(t) * np.clip((1258 - gy) / 125, 0, 1) * gau(842, 1185, 78, 95, gx, gy) + pulo * gau(805, 455, 85, 95, gx, gy) + 1.6 * np.sin(t * 2 * np.pi / 3.1) * gau(800, 520, 90, 170, gx, gy); dx = 1.1 * b * gau(550, 860, 130, 120, gx, gy)
    return cv2.remap(im, ((gx + dx) * K).astype('float32'), ((gy + dy) * K).astype('float32'), cv2.INTER_AREA if s * K > 1 else cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).astype('float32')
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', sai], stdin=subprocess.PIPE)
CORTE = float(sys.argv[6]) if len(sys.argv) > 6 else 3.6; D = CORTE - 3.6  # mudar o corte arrasta a porta e a fala junto
ABRE = [(1.2 + D, 'p0'), (1.27 + D, 'p1'), (1.35 + D, 'p2'), (1.44 + D, 'p3'), (1.54 + D, 'mae0')]; FALA = [z + D for z in (1.87, 2.05, 2.2, 2.42, 2.58, 2.76, 2.92, 3.08, 3.26, 3.46)]; PISCA = [z + D for z in (6.3, 10.9, 11.4, 17.8, 22.1, 27)]
TIT = sys.argv[5] if len(sys.argv) > 5 else ''; mus = next((m for m in json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/../musicas.json'))['musicas'] if m['titulo'].lower() == TIT.lower()), {})
PENSA = mus.get('pensamentos') or ['tô bem, mãe.', f"só tô ouvindo|{mus.get('titulo', TIT)}.", 'de novo.', 'pela nona vez|hoje.']
def pensamento(txt):  # escrito por nos, nunca letra de musica
    q = 2; l = txt.upper().split('|'); f = ImageFont.truetype(os.path.dirname(os.path.abspath(__file__)) + '/fontes/PermanentMarker-Regular.ttf', 84 * q); im = Image.new('RGBA', (W * q, 360 * q)); d = ImageDraw.Draw(im); lar = max(d.textlength(z, font=f) for z in l); f = f.font_variant(size=round(84 * q * min(1, 610 * q / lar)))
    for i, z in enumerate(l): d.text((338 * q, (180 + (i - (len(l) - 1) / 2) * 98) * q), z, font=f, fill=(246, 246, 240, 255), stroke_width=7 * q, stroke_fill=(12, 12, 20, 255), anchor='mm')
    return np.asarray(im.resize((W, 360), Image.LANCZOS)).astype('float32')
PT = [pensamento(z) for z in PENSA]; vaga = (dur - CORTE - .7) / len(PT); MASC = frente(*E['mae0'].shape[:2])
def poe(q, im, y, al):
    a = im[..., 3:] / 255 * al; y = round(y); q[y:y + im.shape[0]] = q[y:y + im.shape[0]] * (1 - a) + im[..., 2::-1] * a
for n in range(round(dur * FPS)):
    t = n / FPS; est = 'fechada'
    for a, nome in ABRE: est = nome if t >= a else est
    if t < CORTE:
        if FALA[0] <= t < FALA[-1]: est = ('mae1', 'mae2', 'mae0', 'mae2', 'mae1', 'mae0', 'mae1', 'mae2', 'mae1', 'mae0')[sum(t >= z for z in FALA) - 1]
        q = vista(E[est], 0, 0, 1000, t)
        if t >= 1.8 + D:
            b = BAL; al = b[..., 3:] / 255; q = q * (1 - al) + b[..., 2::-1] * al
    else:
        u = t - CORTE; est = 'mae0'
        for p in PISCA:
            v = t - p; est = 'meio' if 0 <= v < .07 or .24 <= v < .34 else 'fechado' if .07 <= v < .24 else est
        ti, me = [m for m in MAE if u % 21 >= m[0]][-1]; dt = u % 21 - ti; pulo = 0 if me == 'm_pisca' else 3.2 * np.exp(-dt * 6) * np.sin(dt * 19)
        im = junta(est, me); c = 1 - np.exp(-u / 9); z = 640 - 18 * c; q = vista(fundo(est, me), 632 - z / 2, 884 - z * 8 / 9, z, t, pulo)
        z = 482 - 24 * c; x, y = 527 - z * .392, 905 - z * .932; fr, m = vista(im, x, y, z, t), vista(MASC, x, y, z, t).clip(0, 1)  # Bruno maior que o fundo
        q *= 1 - .42 * cv2.GaussianBlur(m, (0, 0), 16); q = q * (1 - m) + fr * m
        for i, pt in enumerate(PT):
            v = u - .7 - i * vaga; al = min(1, v / .22, (vaga - .06 - v) / .2)
            if v > 0 and al > 0: poe(q, pt, 250 + 26 * (1 - min(1, v / .3)) ** 2, al)
    q *= LIN * (1 + .012 * np.sin(t * 23) * np.sin(t * 7.3)); q = fita(q.clip(0, 255).astype('float32').copy(), t); ff.stdin.write(q.clip(0, 255).astype('uint8').tobytes())
ff.stdin.close(); sys.exit(ff.wait())
