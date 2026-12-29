"""Gestos da mae e do cachorro, sorteados por musica (campos "mae" e "cachorro" da ficha "vida"). Nada aqui toca no Bruno.
cachorro: assustado (acorda de olho arregalado, junto com o raio), curioso (espia com um olho), sonhador (orelha e focinho tremem), dorminhoco (suspira fundo)
mae: alem das expressoes, balanca a cabeca, inclina, assente ou se estica para espiar o Bruno"""
import cv2, numpy as np
CAES = {'assustado': ['susto', 'orelha', 'espia'], 'curioso': ['espia', 'dois', 'orelha'], 'sonhador': ['sonha', 'espia', 'orelha', 'sonha'], 'dorminhoco': ['suspiro', 'espia', 'sonha']}
MAES = {'aflita': ['balanca', 'espia', 'inclina'], 'desconfiada': ['inclina', 'espia', 'balanca'], 'cansada': ['assente', 'inclina', 'balanca'], 'carinhosa': ['inclina', 'assente', 'espia']}
DURA = {'susto': 2.4, 'espia': 2.8, 'dois': 2.6, 'sonha': 1.9, 'orelha': .8, 'suspiro': 3.2}; OLHOS = ((898.6, 1215.5), (939.5, 1228)); CAIXA = (878, 1192, 964, 1252)
sobe = lambda t, a, b: float(np.clip((t - a) / (b - a), 0, 1)) ** 2 * (3 - 2 * float(np.clip((t - a) / (b - a), 0, 1)))
class Gestos:
    def __init__(s, vida, semente, sustos=()):
        r = np.random.default_rng(semente + 7); s.v = vida; c, m = CAES[vida.get('cachorro', 'curioso')], MAES[vida.get('mae', 'aflita')]; s.cao, s.mae_ = [], []; t = 5.4 + r.random() * .8
        s.cao.append((1.3 + r.random() * .5, 'orelha'))
        for k in range(20): s.cao.append((t, c[k % len(c)])); t += DURA[c[k % len(c)]] + 1.2 + 1.6 * r.random()
        if vida.get('cachorro') == 'assustado' and vida.get('janela') == 'raio':  # o trovao acorda o cachorro
            q = [z + .25 for z in sustos if z > 4.6]; s.cao = [(a, 'susto') for a in q] + [(a, g if g != 'susto' else 'orelha') for a, g in s.cao if all(a + DURA[g] < z or a > z + 2.6 for z in q)]; s.cao.sort()
        t = 5 + r.random()
        for k in range(20): s.mae_.append((t, m[k % len(m)], 1 if r.random() < .5 else -1)); t += 3 + 2 * r.random()
    def agora(s, t):
        for a, g in s.cao:
            if 0 <= t - a < DURA[g]: return g, t - a
        return '', 0
    def olhos(s, t):  # abertura de cada olho e para onde olha (-1 a 1)
        g, u = s.agora(t)
        if g == 'susto': a = 1.15 * sobe(u, 0, .09) * (1 - sobe(u, 1.6, 2.3)) * (1 - .9 * (1.05 < u < 1.15)); return a, a, float(np.sin(max(0, u - .35) * 7)) * .9
        if g == 'espia': return .75 * sobe(u, 0, .45) * (1 - sobe(u, 2.1, 2.7)), 0, float(np.interp(u, [.5, .8, 1.3, 1.6], [0, .9, .9, -.8]))
        if g == 'dois': a = .8 * sobe(u, 0, .5) * (1 - sobe(u, 2, 2.5)) * (1 - .9 * (1.2 < u < 1.32)); return a, a, float(np.interp(u, [.5, .8, 1.4, 1.7], [0, -.9, -.9, .8]))
        return 0, 0, 0
    def cabeca(s, t, ar):  # sobe e desce da cabeca do cachorro (ar = respiracao)
        g, u = s.agora(t); y = .62 * ar
        if g == 'susto': y += 9 * sobe(u, 0, .1) * (1 - sobe(u, 1.3, 2.3)) + 2 * np.exp(-5 * u) * np.sin(u * 40)
        if g == 'sonha': y += 1.3 * np.sin(u * 34) * np.sin(np.pi * u / 1.9)
        if g == 'suspiro': y += 8 * sobe(u, 0, 1.3) * (1 - sobe(u, 1.5, 2.6))
        return float(y)
    def orelha(s, t):
        g, u = s.agora(t); return float({'orelha': 7 * np.sin(u * 30) * np.exp(-3 * u), 'susto': 6 * np.sin(u * 26) * np.exp(-3 * u), 'sonha': 3 * np.sin(u * 27) * np.sin(np.pi * min(1, u / 1.9))}.get(g, 0))
    def mae(s, t):  # (dx, dy, giro) da cabeca da mae
        for a, g, lado in s.mae_:
            u = t - a
            if not 0 <= u < 2.6: continue
            v = sobe(u, 0, .4) * (1 - sobe(u, 2, 2.6))
            return {'balanca': (4.5 * np.sin(u * 9) * np.sin(np.pi * min(1, u / 1.5)) * (u < 1.5), 0, 0), 'inclina': (0, 0, 9 * lado * v), 'assente': (0, 4 * np.sin(u * 8) * np.sin(np.pi * min(1, u / 1.4)) * (u < 1.4), 0), 'espia': (9 * v, -3 * v, 4 * v)}[g]
        return 0, 0, 0
    def poe(s, im, t):  # abre os olhos do cachorro na propria imagem; devolve o que tapou
        e, d, olha = s.olhos(t)
        if max(e, d) < .06: return None
        k = im.shape[1] / 1000; x0, y0, x1, y1 = [round(z * k) for z in CAIXA]; antes = im[y0:y1, x0:x1].copy(); q = 4; p = cv2.resize(antes, None, fx=q, fy=q, interpolation=cv2.INTER_CUBIC); luz = min(1, float(antes[..., 2].max()) / 215)
        for (cx, cy), a in zip(OLHOS, (e, d)):
            if a < .06: continue
            P = lambda x, y: (round((x * k - x0) * q), round((y * k - y0) * q)); R = lambda *z: tuple(round(v * k * q) for v in z); f = im[round((cy - 16) * k) - 2:round((cy - 16) * k) + 3, round(cx * k) - 2:round(cx * k) + 3].reshape(-1, 3).mean(0)
            m = np.zeros(p.shape[:2], 'float32'); cv2.ellipse(m, P(cx, cy + 1), R(11.5, 8.5), 14, 0, 360, 1, -1); m = cv2.GaussianBlur(m, (0, 0), 1.2 * k * q)[..., None]; p = (p * (1 - m) + f * m).astype('uint8')
            ry = 9.5 * a; olho = np.zeros(p.shape[:2], 'uint8'); cv2.ellipse(olho, P(cx, cy), R(9, ry), 0, 0, 360, 255, -1, cv2.LINE_AA); g = p.copy(); g[:] = (np.float32([225, 243, 250]) * luz).astype('uint8')
            cv2.circle(g, P(cx + 3.6 * olha, cy + .5), R(4.6 if a < 1 else 3.6)[0], (14, 12, 16), -1, cv2.LINE_AA); cv2.circle(g, P(cx + 3.6 * olha - 1.4, cy - 1.4), R(1.3)[0], (240, 245, 250), -1, cv2.LINE_AA); w = olho[..., None] / 255; p = (p * (1 - w) + g * w).astype('uint8')
            cv2.ellipse(p, P(cx, cy), R(9, ry), 0, 0, 360, (12, 10, 14), R(2)[0], cv2.LINE_AA)
        im[y0:y1, x0:x1] = cv2.resize(p, (x1 - x0, y1 - y0), interpolation=cv2.INTER_AREA); return y0, y1, x0, x1, antes
    def tira(s, im, g):
        if g: im[g[0]:g[1], g[2]:g[3]] = g[4]
