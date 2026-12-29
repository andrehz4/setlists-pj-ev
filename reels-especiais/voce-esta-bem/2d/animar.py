"""Anima o quadro: porta, mae, pergunta, corte seco para o rosto (duas camadas), pensamentos, fita velha.
Uso: uv run --with pillow,numpy,opencv-python-headless python animar.py pasta saida.mp4 "Pergunta|em linhas" segundos [TITULO] [corte em s, 0 = automatico] [duracao da fala]"""
import json, os, sys, subprocess
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
from camadas import frente
from janela import Chuva
from cenas import CENAS, texto
pasta, sai, perg, dur = sys.argv[1], sys.argv[2], sys.argv[3].split('|'), float(sys.argv[4]); FPS, W, H = 30, 1080, 1920
E = {n: cv2.imread(f'{pasta}/{n}.png') for n in ('fechada', 'p2', 'p2_2', 'mae0', 'mae2')}; K = E['fechada'].shape[1] / 1000
Y, X = np.mgrid[0:H, 0:W].astype('float32'); gau = lambda cx, cy, sx, sy, gx, gy: np.exp(-((gx - cx) / sx) ** 2 - ((gy - cy) / sy) ** 2)
def balao():  # texto direto na luz da porta, com risquinho ate a mae (sem balao)
    q = 3; I = (16, 12, 14, 255); im = Image.new('RGBA', (W * q, H * q)); f = ImageFont.truetype(os.path.dirname(os.path.abspath(__file__)) + '/fontes/YanoneKaffeesatz.ttf', 82 * q); f.set_variation_by_axes([700])
    d = ImageDraw.Draw(im); tam = 82
    while 284 * q / max(d.textlength(z, font=f) for z in perg) < .72 and tam > 50: tam -= 2; f = f.font_variant(size=tam * q); f.set_variation_by_axes([700])
    ap = min(.9, 284 * q / max(d.textlength(z, font=f) for z in perg))  # aperta como na referencia e nunca passa do vao
    for n, z in enumerate(perg):
        l = Image.new('RGBA', (1500, 150 * q)); ImageDraw.Draw(l).text((6, 110 * q), z, font=f, fill=I, anchor='ls', stroke_width=2, stroke_fill=I); l = l.resize((round(1500 * ap), 150 * q), Image.LANCZOS); im.alpha_composite(l, (722 * q, (282 + n * 65 - 110) * q))
    p = [((1 - t) ** 2 * 716 + 2 * t * (1 - t) * 714 + t * t * 736, (1 - t) ** 2 * 366 + 2 * t * (1 - t) * 398 + t * t * 416) for t in np.linspace(0, 1, 40)]
    for x, y in p: d.ellipse([(x - 4) * q, (y - 4) * q, (x + 4) * q, (y + 4) * q], fill=I)
    return np.asarray(im.resize((W, H), Image.LANCZOS)).astype('float32')
BAL = balao(); LIN = (1 - .085 * (np.sin(Y / 5 * 2 * np.pi) > 0))[..., None].astype('float32')
CAO = lambda t: 7.5 * (.5 - .5 * np.cos(2 * np.pi * ((t / 3.4) % 1) ** .8)) - 1.5  # barriga enche mais rapido do que esvazia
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
    s = larg / W; gx, gy = x0 + X * s, y0 + Y * s
    dy = CAO(t) * np.clip((1258 - gy) / 125, 0, 1) * gau(842, 1185, 78, 95, gx, gy); dx = 0  # so o cachorro respira
    return cv2.remap(im, ((gx + dx) * K).astype('float32'), ((gy + dy) * K).astype('float32'), cv2.INTER_AREA if s * K > 1 else cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).astype('float32')
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', sai], stdin=subprocess.PIPE)
# P: a mae fica muda, olhando, antes de perguntar (no original, de 1,2 a 2,5 s). Mesmo valor no som.py
DF = float(sys.argv[7]) if len(sys.argv) > 7 else 1.7; P = .65; AUTO = max(3.6, 1.93 + P + DF); CORTE = float(sys.argv[6]) if len(sys.argv) > 6 and float(sys.argv[6]) else AUTO; D = CORTE - AUTO  # corte na mao arrasta porta e fala junto
ABRE = [(1.2 + D, 'mae0')]; FALA = [1.87 + P + D + z for z in np.linspace(0, DF - .08, max(6, round(DF / .175)))]
TIT = sys.argv[5] if len(sys.argv) > 5 else ''; mus = next((m for m in json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/../musicas.json'))['musicas'] if m['titulo'].lower() == TIT.lower()), {})
ide = mus.get('id', ''); LT = os.path.dirname(os.path.abspath(__file__)) + f'/../som/letra/{ide}.json'; LETRA = json.load(open(LT)) if os.path.exists(LT) else []  # a letra responde pelo Bruno
RESPIRO = .35  # cara vazia depois do corte, antes da primeira palavra; igual no som.py
def frase(txt):
    q = 2; l = txt.upper().split('|'); f = ImageFont.truetype(os.path.dirname(os.path.abspath(__file__)) + '/fontes/PermanentMarker-Regular.ttf', 84 * q); im = Image.new('RGBA', (W * q, 360 * q)); d = ImageDraw.Draw(im); lar = max(d.textlength(z, font=f) for z in l); f = f.font_variant(size=round(84 * q * min(1, 640 * q / lar)))
    for i, z in enumerate(l): d.text((392 * q, (180 + (i - (len(l) - 1) / 2) * 98) * q), z, font=f, fill=(246, 246, 240, 255), stroke_width=7 * q, stroke_fill=(12, 12, 20, 255), anchor='mm')
    return np.asarray(im.resize((W, 360), Image.LANCZOS)).astype('float32')
CHU = Chuva(mus.get('clima', 'chuva'), K)
def apaga(im, nome, luz):  # quarto escuro, so a porta aberta brilha; luz 1 = como esta
    if im is None or luz >= 1: return im
    h, w = im.shape[:2]; f = im.astype('float32'); m = np.zeros((h, w), 'float32')
    if nome not in ('fechada',):
        m[round(198 * K):round(1035 * K), round(650 * K):round(958 * K)] = 1
        if nome[0] == 'p': m *= cv2.dilate((f[..., 2] > f[..., 0] + 25).astype('float32'), np.ones((9, 9)))
        m *= 1 - frente(h, w)[..., 0]; m = np.maximum(cv2.GaussianBlur(m, (0, 0), 3), .45 * cv2.GaussianBlur(m, (0, 0), 60 * K))
    pele = ((f[..., 2] > 150) & (f[..., 2] > f[..., 0] + 25) & (f[..., 1] > 95)).astype('float32'); pele[:round(720 * K)] = 0; m = np.maximum(m, .7 * cv2.GaussianBlur(pele, (0, 0), 2))  # a pele do Bruno nao fica cinza
    return np.clip(f * (luz + (1 - luz) * m[..., None]), 0, 255).astype('uint8')
E = {n: apaga(i, n, mus.get('luz', 1)) for n, i in E.items()}
NOME = mus.get('cena', 'porta'); CENA = CENAS[NOME]; TX = texto(CENA) if CENA else BAL; FRESTA = NOME == 'fresta'; VIRA = 1.72 + P + D
if FRESTA: ABRE = [(1.2 + D, 'p2')]  # a porta ja aparece aberta, de um quadro para o outro
PT = [(f['ini'], f['fim'], frase(f['texto'])) for f in LETRA]; MASC = frente(*E['mae0'].shape[:2])
def poe(q, im, y, al):
    a = im[..., 3:] / 255 * al; y = round(y); q[y:y + im.shape[0]] = q[y:y + im.shape[0]] * (1 - a) + im[..., 2::-1] * a
PRONTO = {}
for n in range(round(dur * FPS)):
    t = n / FPS; est = 'fechada'
    for a, nome in ABRE: est = nome if t >= a else est
    if t < CORTE:
        if t >= FALA[0]: est = 'mae2'  # boca aberta e parada
        if FRESTA and t >= ABRE[0][0]: est = 'p2_2' if est == 'mae2' else 'p2'
        g = CHU.poe(E[est], 0); rec = CENA['rec'] if CENA and t >= VIRA else (0, 0, 1000); z = rec[2] * 1; q = vista(E[est], rec[0] + (rec[2] - z) / 2, rec[1] + (rec[2] - z) * .6, z, t); CHU.tira(E[est], g)
        if rec[2] < 1000: q = np.clip(q * 1.7 - cv2.GaussianBlur(q, (0, 0), 2.2) * .7, 0, 255)  # firma o traco ampliado
        if t >= 1.8 + P + D:
            b = TX; al = b[..., 3:] / 255; q = q * (1 - al) + b[..., 2::-1] * al
    else:
        u = t - CORTE; est = 'mae0'
        fase = n % 102  # o cachorro respira num ciclo de 3,4 s: desenha uma vez e repete
        if fase not in PRONTO:
            me, pulo = 'mae0', 0  # ninguem reage: so a letra se move
            im = junta(est, me); c = 0; z = 940 - 20 * c; fu = fundo(est, me); g = CHU.poe(fu, 0); q = vista(fu, 500 - z / 2, 890 - z * 8 / 9, z, t, pulo); CHU.tira(fu, g)
            z = 590 - 28 * c; x, y = 530 - z * .5, 880 - z * .8; fr, m = vista(im, x, y, z, t), vista(MASC, x, y, z, t).clip(0, 1)  # Bruno maior que o fundo
            q *= 1 - .42 * cv2.GaussianBlur(m, (0, 0), 16); q = q * (1 - m) + fr * m
            PRONTO[fase] = (q * LIN).clip(0, 255).astype('uint8')
        q = PRONTO[fase].astype('float32')
        for i, (a, b, pt) in enumerate(PT):
            a += RESPIRO - .08; prox = PT[i + 1][0] + RESPIRO - .08 if i + 1 < len(PT) else dur - CORTE; sai_ = min(max(b + RESPIRO + .5, a + 1.1), prox) if i + 1 < len(PT) else prox  # a ultima fica ate o fim
            some = 1.2 if i + 1 == len(PT) else .22; al = min(1, (u - a) / .22, (sai_ - u) / some)
            if al > 0: poe(q, pt, 262 + 34 * (1 - min(1, (u - a) / .3)) ** 2 - 26 * (1 - min(1, (sai_ - u) / some)), al)
    if t < CORTE: q *= LIN
    ff.stdin.write(q.clip(0, 255).astype('uint8').tobytes())
ff.stdin.close(); sys.exit(ff.wait())
