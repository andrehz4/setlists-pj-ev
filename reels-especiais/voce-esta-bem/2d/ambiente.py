"""Vida em volta do Bruno, diferente em cada musica (campo "vida" da fila). O Bruno nunca se mexe: tudo aqui e pintado so no fundo.
janela: raio, estrelas, cadente, aviao, fogos (ano novo), lua (cheia), eclipse (os dois no ceu.py), nada (chuva e garoa vem do "clima")   parede: farol, agua, nuvem, sirene, brasa, nada
abajur: respira, falha, vela   ar: poeira, plumas, fagulhas, confete, nada   cafe: fervendo, fino   mae: aflita, desconfiada, cansada, carinhosa   cachorro: ver gestos.py   cao: [segundos por respiracao, forca]"""
import cv2, numpy as np
from janela import vidros
from ceu import pinta_ceu
OPCOES = {'janela': ('raio', 'estrelas', 'cadente', 'aviao', 'fogos', 'lua', 'eclipse', 'nada'), 'parede': ('farol', 'agua', 'nuvem', 'sirene', 'brasa', 'nada'), 'abajur': ('respira', 'falha', 'vela'), 'ar': ('poeira', 'plumas', 'fagulhas', 'confete', 'nada'), 'cafe': ('fervendo', 'fino'), 'mae': ('aflita', 'desconfiada', 'cansada', 'carinhosa'), 'cachorro': ('assustado', 'curioso', 'sonhador', 'dorminhoco')}
MAES = {'aflita': ['mae0', 'm_olha', 'm_duvida', 'm_suspira', 'mae0', 'm_olha'], 'desconfiada': ['m_duvida', 'm_olha', 'm_revira', 'mae0', 'm_olha', 'm_duvida'], 'cansada': ['mae0', 'm_suspira', 'm_olha', 'm_suspira', 'mae0', 'm_duvida'], 'carinhosa': ['m_olha', 'mae0', 'm_olha', 'm_suspira', 'm_olha', 'mae0']}
BRUNO, MAE, ABAJUR = (598, 1362), (800, 640), (46, 688)
cor = lambda h: np.float32([int(h[i:i + 2], 16) for i in (5, 3, 1)])
class Ambiente:
    def __init__(s, mus):
        s.v = {'janela': 'nada', 'parede': 'nada', 'abajur': 'respira', 'ar': 'nada', 'cafe': 'fino', 'mae': 'aflita', 'cachorro': 'curioso', 'cao': [3.4, 1], **mus.get('vida', {})}; s.sem = sum(map(ord, mus.get('id', 'x'))); r = np.random.default_rng(s.sem); s.r = r.random((40, 5)); p = mus.get('paleta', {}); s.tinta, s.det = cor(p.get('tinta', '#cfe6f2')), cor(p.get('detalhe', '#7a3a22'))
        s.quando = [1.1 + r.random()]  # instantes dos sustos: raio, farol, estrela cadente
        while s.quando[-1] < 60: s.quando.append(s.quando[-1] + 4.5 + 3.5 * r.random())
        s.rosto = [(0, 'mae0')]; t = 1.2 + r.random()
        for k in range(24): s.rosto += [(t, 'm_pisca'), (t + .15, MAES[s.v['mae']][k % 6])]; t += 2.6 + 2.2 * r.random()
    def mae(s, u): i = max(k for k, z in enumerate(s.rosto) if u >= z[0]); return s.rosto[i]
    def cao(s, t): T, f = s.v['cao']; return (7.5 * (.5 - .5 * np.cos(2 * np.pi * ((t / T) % 1) ** .8)) - 1.5) * f
    def susto(s, t): d = [t - q for q in s.quando if t >= q]; return min(d, default=99)
    def pinta(s, q, t, px, py, z, bruno, mae=True, k_cafe=1):  # q e a tela; (px, py, z) o recorte; bruno = mascara 0 a 1 da frente
        H, W = q.shape[:2]; k = W / z; T = lambda p: ((p[0] - px) * k, (p[1] - py) * k); livre = 1 - bruno; d = s.susto(t); v = s.v
        def caixa(a, b, c, e): x0, y0 = T((a, b)); x1, y1 = T((c, e)); return slice(int(np.clip(y0, 0, H)), int(np.clip(y1, 0, H))), slice(int(np.clip(x0, 0, W)), int(np.clip(x1, 0, W)))
        def brilho(p, raio, c, f):  # mancha de luz somada ao fundo
            x, y = T(p); r = raio * k; b = slice(int(np.clip(y - 2.2 * r, 0, H)), int(np.clip(y + 2.2 * r, 0, H))), slice(int(np.clip(x - 2.2 * r, 0, W)), int(np.clip(x + 2.2 * r, 0, W)))
            if q[b].size and f > 0: gy, gx = np.ogrid[b[0], b[1]]; q[b] += (np.exp(-((gx - x) ** 2 + (gy - y) ** 2) / r ** 2)[..., None] * c * f).astype('float32') * livre[b]
        w = caixa(0, 0, 648, 1000); gy, gx = np.ogrid[w[0], w[1]]; gx, gy = gx / k + px, gy / k + py
        if q[w].size and v['parede'] != 'nada':
            borda = np.clip((648 - gx) / 130, 0, 1) * np.clip((1000 - gy) / 330, 0, 1); borda = borda * borda * (3 - 2 * borda)  # some antes da porta e do chao
            if v['parede'] == 'agua': a = (np.sin(gx / 23 + 2.2 * np.sin(gy / 41 + t * .8) + t * 1.1) * np.sin(gy / 19 + 1.8 * np.sin(gx / 37 - t * .7) - t * .9)).clip(.35, 1) - .35; c = np.float32([150, 140, 95]) * .75
            elif v['parede'] == 'nuvem': a = -(.5 + .5 * np.sin(gx / 170 + gy / 260 - t * .75)); c = np.float32([22, 19, 18])
            elif v['parede'] == 'farol': u = d / 1.7; a = np.exp(-((gx - 720 * u + gy * .25 + 60) / 70) ** 2) * (u < 1.4); c = np.float32([95, 125, 135])
            elif v['parede'] == 'sirene': f = t * 2 * np.pi / 1.15; a = max(0, np.sin(f)) ** 2 * np.exp(-((gx - 420) / 330) ** 2 + 0 * gy); c = np.float32([36, 30, 135]); q[w] += (max(0, -np.sin(f)) ** 2 * np.exp(-((gx - 420) / 330) ** 2 + 0 * gy) * borda)[..., None].astype('float32') * np.float32([135, 50, 30]) * livre[w]
            else: a = (.5 + .28 * np.sin(t * 5.1) + .22 * np.sin(t * 8.3 + 1)) * np.exp(-((gx - 60) ** 2 + (gy - 690) ** 2) / 330 ** 2); c = np.float32([20, 62, 120])
            q[w] += ((a * borda)[..., None] * c).astype('float32') * livre[w]
        for a, b, c, e in vidros():
            j = caixa(a, b, c, e)
            if not q[j].size: continue
            if v['janela'] == 'raio': q[j] += np.float32([150, 135, 125]) * float(d < .07 or .16 < d < .26 or .26 <= d < .7 and .5 * (1 - (d - .26) / .44)) * livre[j]
            for n, (x, y, f, g, h) in enumerate(s.r[:9] if v['janela'] in ('estrelas', 'cadente', 'aviao', 'lua', 'eclipse') else []):
                brilho((a + x * (c - a), b + y * (e - b) * .7), 1.6 + 1.4 * f, np.float32([235, 235, 225]), max(0, .35 + .65 * np.sin(t * (1.2 + 2.2 * g) + h * 6)))
        if v['janela'] in ('lua', 'eclipse'): pinta_ceu(q, t, px, py, k, livre, v['janela'])
        x0, y0, x1, y1 = vidros()[0][0], vidros()[0][1], vidros()[3][2], vidros()[3][3]
        if v['janela'] == 'raio' and d < .3: q += np.float32([26, 22, 18]) * float(d < .07 or d > .16) * livre
        if v['janela'] == 'cadente' and d < .7:
            for i in range(9): brilho((x1 - (d - i * .02) / .7 * (x1 - x0), y0 + 12 + (d - i * .02) / .7 * 70), 3.2 - .28 * i, np.float32([255, 250, 235]), (1 - i / 9) * (d > i * .02))
        if v['janela'] == 'aviao': u = (t * .045 + .2) % 1; brilho((x0 + u * (x1 - x0), y0 + 40 - 18 * u), 3, np.float32([60, 60, 255]), float((t * 1.1) % 1 < .25)); brilho((x0 + u * (x1 - x0) - 5, y0 + 41 - 18 * u), 1.8, np.float32([255, 255, 255]), .8)
        if v['janela'] == 'fogos':  # um estouro a cada 0,9 s, com a cor batendo na parede
            for n in range(int(t / .9) - 1, int(t / .9) + 1):
                u = t - n * .9
                if n < 0 or not 0 <= u < 1.5: continue
                g = s.r[n % 40]; c = np.float32([(90, 200, 255), (120, 255, 150), (255, 170, 110), (190, 120, 255)][n % 4]); x, y = x0 + 14 + g[0] * (x1 - x0 - 28), y0 + 25 + g[1] * 105; raio = 62 * (1 - np.exp(-4 * u)); vivo = max(0, 1 - u / 1.5)
                for m in range(14): w = m * np.pi / 7 + g[2]; [brilho((x + raio * a * np.cos(w), y + raio * a * np.sin(w) + 14 * u * u), 3.4 * a, c * 1.3, vivo * a * (x0 + 4 < x + raio * a * np.cos(w) < x1 - 4)) for a in (.6, .8, 1)]
                brilho((x, y), 170, c, .3 * max(0, 1 - u / .6))
        f = {'respira': .5 + .35 * np.sin(t * 1.3) + .15 * np.sin(t * 4.7), 'vela': .5 + .3 * np.sin(t * 9.1) * np.sin(t * 3.7) + .2 * np.sin(t * 14), 'falha': -1.2 if d < .06 or .13 < d < .2 or .3 < d < .5 else .45 + .1 * np.sin(t * 2)}[v['abajur']]
        c = np.float32([20, 60, 95]) if v['abajur'] == 'vela' else np.float32([34, 34, 28]) + .1 * s.det; x, y = T(ABAJUR); b = caixa(-200, 440, 300, 940)
        if q[b].size: gy, gx = np.ogrid[b[0], b[1]]; q[b] += (np.exp(-((gx - x) ** 2 + (gy - y) ** 2) / (95 * k) ** 2)[..., None] * c * f).astype('float32') * livre[b]
        if v['ar'] != 'nada':
            sobe, tam, c = {'poeira': (.012, 1.5, np.float32([205, 235, 245])), 'plumas': (-.03, 3.2, np.float32([235, 240, 240])), 'fagulhas': (.07, 2, np.float32([50, 140, 255])), 'confete': (-.09, 3, np.float32([120, 210, 255]))}[v['ar']]
            for x, y, f, g, h in s.r[9:33]: yy = (y - t * sobe * (.5 + g)) % 1; brilho((20 + 930 * x + 22 * np.sin(t * (.3 + .5 * g) + h * 6), 130 + 800 * yy), tam * (.7 + .8 * f), c, (.25 + .5 * f) * np.sin(np.pi * yy) * (.6 + .4 * np.sin(t * 1.7 + h * 9)))
        fumo = .72 if v['cafe'] == 'fervendo' else .4; s.vapor(q, *T(BRUNO) if k_cafe == 1 else k_cafe[:2], k if k_cafe == 1 else k_cafe[2], t, 0, fumo)
        if mae: s.vapor(q, *T(MAE), .62 * k, t, 4, fumo + .1)
    def vapor(s, q, x, y, esc, t, sem, forca):  # tres fios que sobem, ondulam e somem
        H, W = q.shape[:2]; h, w = round(190 * esc), round(110 * esc); x0, y0 = round(x - w / 2), round(y - h)
        if x0 < 0 or y0 < 0 or x0 + w > W or y0 + h > H: return
        c = np.zeros((h, w), 'float32'); u = np.linspace(0, 1, 40); vel = 1.5 if forca > .55 else 1
        for n in range(3):
            f = s.sem + sem + n * 2.1; px = w / 2 + (n - 1) * 20 * esc + (4 + 16 * u) * esc * np.sin(u * 5.5 - t * vel * (1 + .17 * n) + f); py = h * (1 - u); vivo = np.sin(np.pi * u) ** .8 * (.55 + .45 * np.sin(t * .9 + f - u * 3))
            for i in range(39): cv2.line(c, (round(px[i]), round(py[i])), (round(px[i + 1]), round(py[i + 1])), float(max(0, vivo[i])), max(2, round((5 + 7 * u[i]) * esc)), cv2.LINE_AA)
        a = np.clip(cv2.GaussianBlur(c, (0, 0), 4.5 * esc) * forca, 0, .6)[..., None]; q[y0:y0 + h, x0:x0 + w] = q[y0:y0 + h, x0:x0 + w] * (1 - a) + np.float32([238, 234, 228]) * a
