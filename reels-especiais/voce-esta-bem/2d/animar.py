"""Anima o quadro: porta, mae, pergunta, corte seco para o rosto (duas camadas), pensamentos, fita velha.
Uso: uv run --with pillow,numpy,opencv-python-headless python animar.py pasta saida.mp4 "Pergunta|em linhas" segundos [TITULO] [corte em s, 0 = automatico] [duracao da fala]"""
import json, os, sys, subprocess
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
from camadas import frente
from fita import fita
from legenda import frase, mostra, tom
from janela import Chuva
from cenas import CENAS, texto
from ambiente import BRUNO as CANECA, Ambiente
from gestos import Gestos
pasta, sai, perg, dur = sys.argv[1], sys.argv[2], sys.argv[3].split('|'), float(sys.argv[4]); FPS, W, H = 30, 1080, 1920
E = {n: cv2.imread(f'{pasta}/{n}.png') for n in ('fechada', 'p2', 'p2_2', 'mae0', 'mae2', 'm_pisca', 'm_olha', 'm_duvida', 'm_suspira', 'm_revira')}; K = E['fechada'].shape[1] / 1000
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
JUNTO = {}
def junta(bru, mae):  # rosto da mae por cima do estado do Bruno
    if (bru, mae) not in JUNTO: z = E[bru].copy(); z[560:860, 1110:1372] = E[mae][560:860, 1110:1372]; JUNTO[bru, mae] = z
    return JUNTO[bru, mae]
FUNDO = {}
def fundo(bru, mae):  # sem a quina da mesa antiga, que apareceria atras da cadeira
    if (bru, mae) not in FUNDO:
        z = junta(bru, mae); m = np.zeros(z.shape[:2], 'uint8'); cv2.line(m, (round(846 * K), round(1338 * K)), (round(915 * K), round(1516 * K)), 255, round(22 * K)); FUNDO[bru, mae] = cv2.inpaint(z, m, 5, cv2.INPAINT_TELEA)
    return FUNDO[bru, mae]
def vista(im, x0, y0, larg, t, pulo=0, r=(slice(None), slice(None)), parado=None):  # recorte em sub-pixel; r = so um pedaco da tela
    s = larg / W; gx, gy = x0 + X[r] * s, y0 + Y[r] * s
    dy = CAO(t) * np.clip((1258 - gy) / 125, 0, 1) * gau(842, 1185, 78, 95, gx, gy) + pulo * gau(805, 455, 85, 95, gx, gy) + 1.8 * np.sin(t * 2 * np.pi / 3.1) * gau(805, 520, 80, 150, gx, gy) * (gx > 700)  # cachorro e mae respiram
    mx, my, giro = GES.mae(t) if parado is None else (0, 0, 0); gm, gc = gau(805, 455, 80, 85, gx, gy), gau(918, 1206, 60, 46, gx, gy); dy = dy + my * gm + GES.cabeca(t, CAO(t)) * gc - giro * gm * (gx - 805) / 85; dx = mx * gm + giro * gm * (gy - 540) / 85 + GES.orelha(t) * gau(984, 1216, 20, 34, gx, gy)
    return cv2.remap(im, ((gx + dx) * K).astype('float32'), ((gy + dy) * K).astype('float32'), cv2.INTER_AREA if s * K > 1 else cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).astype('float32')
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', sai], stdin=subprocess.PIPE)
# P: a mae fica muda, olhando, antes de perguntar (no original, de 1,2 a 2,5 s). Mesmo valor no som.py
DF = float(sys.argv[7]) if len(sys.argv) > 7 else 1.7; P = .65; AUTO = max(3.6, 1.93 + P + DF); CORTE = float(sys.argv[6]) if len(sys.argv) > 6 and float(sys.argv[6]) else AUTO; D = CORTE - AUTO  # corte na mao arrasta porta e fala junto
ABRE = [(1.2 + D, 'mae0')]; FALA = [1.87 + P + D + z for z in np.linspace(0, DF - .08, max(6, round(DF / .175)))]
TIT = sys.argv[5] if len(sys.argv) > 5 else ''; mus = next((m for m in json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/../musicas.json'))['musicas'] if m['titulo'].lower() == TIT.lower()), {})
ide = mus.get('id', ''); LT = os.path.dirname(os.path.abspath(__file__)) + f'/../som/letra/{ide}.json'; LETRA = json.load(open(LT)) if os.path.exists(LT) else []  # a letra responde pelo Bruno
RESPIRO = .35  # cara vazia depois do corte, antes da primeira palavra; igual no som.py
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
QUA = None
if os.environ.get('POSTER_VIVO'): from poster_vivo import CAIXA as CP, Poster; QUA = Poster(mus, K, E, mus.get('luz', 1))
NOME = mus.get('cena', 'porta'); CENA = CENAS[NOME]; TX = texto(CENA) if CENA else BAL; FRESTA = NOME == 'fresta'; VIRA = 1.72 + P + D
if FRESTA: ABRE = [(1.2 + D, 'p2')]  # a porta ja aparece aberta, de um quadro para o outro
PT = [(f['ini'], f['fim'], frase(f['texto'], tom(mus), f.get('pt', ''))) for f in LETRA]; MASC = frente(*E['mae0'].shape[:2])
AMB = Ambiente(mus); CAO = AMB.cao; GES = Gestos(AMB.v, AMB.sem, AMB.quando); FRENTE = {}
def so_bruno(px, py, z):  # mascara do Bruno e da mesa no plano aberto
    if (px, py, z) not in FRENTE: FRENTE[px, py, z] = vista(MASC, px, py, z, 0, parado=1).clip(0, 1)
    return FRENTE[px, py, z]
PRONTO = {}
for n in range(round(dur * FPS)):
    t = n / FPS; est = 'fechada'
    for a, nome in ABRE: est = nome if t >= a else est
    if t < CORTE:
        if t >= FALA[0]: est = 'mae2'  # boca aberta e parada
        if FRESTA and t >= ABRE[0][0]: est = 'p2_2' if est == 'mae2' else 'p2'
        if QUA: QUA.poe(E[est], t)
        g = CHU.poe(E[est], t); o = GES.poe(E[est], t); rec = CENA['rec'] if CENA and t >= VIRA else (0, 0, 1000); z = rec[2] * 1; q = vista(E[est], rec[0] + (rec[2] - z) / 2, rec[1] + (rec[2] - z) * .6, z, t); GES.tira(E[est], o); CHU.tira(E[est], g)
        if rec[2] < 1000: q = np.clip(q * 1.7 - cv2.GaussianBlur(q, (0, 0), 2.2) * .7, 0, 255)  # firma o traco ampliado
        px, py = rec[0] + (rec[2] - z) / 2, rec[1] + (rec[2] - z) * .6; AMB.pinta(q, t, px, py, z, so_bruno(px, py, z), t >= ABRE[0][0] and not FRESTA)
        if t >= 1.8 + P + D:
            b = TX; al = b[..., 3:] / 255; q = q * (1 - al) + b[..., 2::-1] * al
    else:
        u = t - CORTE; est = 'mae0'
        ti, me = AMB.mae(u); dt = u - ti; pulo = 0 if me == 'm_pisca' else 3.2 * np.exp(-dt * 6) * np.sin(dt * 19)
        z = 940; x0, y0 = 500 - z / 2, 890 - z * 8 / 9; fu = fundo(est, me); QUA and QUA.poe(fu, t); g = CHU.poe(fu, t); o = GES.poe(fu, t)
        if not PRONTO:  # Bruno e quarto: desenha uma vez
            im = junta(est, est); zb = 590; x, y = 530 - zb * .5, 880 - zb * .8; fr, m = vista(im, x, y, zb, 0, parado=1), vista(MASC, x, y, zb, 0, parado=1).clip(0, 1)  # Bruno maior que o fundo
            tela = lambda a, b, c, d: (slice(max(0, int((b - y0) * W / z)), int((d - y0) * W / z)), slice(max(0, int((a - x0) * W / z)), min(W, int((c - x0) * W / z)))); v = CHU.q
            PRONTO.update(luz=(1 - .42 * cv2.GaussianBlur(m, (0, 0), 16)) * (1 - m), bru=fr * m, m=m, vivos=[tela(700, 240, 970, 1262)] + ([tela(*CP)] if QUA else []) + ([tela(v[0][0] / K - 4, v[0][1] / K - 4, v[3][2] / K + 4, v[3][3] / K + 4)] if CHU.on else [])); PRONTO['q'] = vista(fu, x0, y0, z, t) * PRONTO['luz'] + PRONTO['bru']
        q = PRONTO['q'].copy()
        for r in PRONTO['vivos']: q[r] = vista(fu, x0, y0, z, t, pulo, r) * PRONTO['luz'][r] + PRONTO['bru'][r]  # mae, cachorro e chuva
        GES.tira(fu, o); CHU.tira(fu, g); AMB.pinta(q, t, x0, y0, z, PRONTO['m'], True, ((CANECA[0] - 235) * W / 590, (CANECA[1] - 408) * W / 590, W / 590 * .85)); q *= LIN
        for i, (a, b, pt) in enumerate(PT):
            a += RESPIRO - .08; prox = PT[i + 1][0] + RESPIRO - .08 if i + 1 < len(PT) else dur - CORTE; sai_ = min(max(b + RESPIRO + .5, a + 1.1), prox) if i + 1 < len(PT) else prox  # a ultima fica ate o fim
            mostra(q, pt, mus.get('legenda', 'sobe'), u - a, sai_ - u, 1.2 if i + 1 == len(PT) else .22, t)
    if t < CORTE: q *= LIN
    if np.random.default_rng(int(t * 2) + 3).random() < .4: q = fita(q.astype('float32'), t)  # fita velha: falha de vez em quando
    ff.stdin.write(q.clip(0, 255).astype('uint8').tobytes())
from capa import capa; cv2.imwrite(os.path.splitext(sai)[0] + '-capa.jpg', capa(vista, E['mae0'], MASC, mus, BAL), [cv2.IMWRITE_JPEG_QUALITY, 93])
ff.stdin.close(); sys.exit(ff.wait())
