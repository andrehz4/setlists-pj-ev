"""Janela do quarto (entre o poster e a porta) com a vista da cidade, e a chuva que cai no vidro a cada quadro.
Uso: python janela.py vista.png imagem.png [outras.png]   (desenha no lugar, antes do acabamento)"""
import sys
import numpy as np, cv2
X0, Y0, X1, Y1 = 434, 196, 598, 588; B, M = 13, 7   # moldura por fora, na largura 1000; B = batente, M = travessa
def vidros():
    xm, ys = (X0 + X1) / 2, (Y0 + (Y1 - Y0) * .4); return [(X0 + B, Y0 + B, xm - M / 2, ys - M / 2), (xm + M / 2, Y0 + B, X1 - B, ys - M / 2), (X0 + B, ys + M / 2, xm - M / 2, Y1 - B), (xm + M / 2, ys + M / 2, X1 - B, Y1 - B)]
def desenha(im, vista):
    k = im.shape[1] / 1000; R = lambda *v: [round(z * k) for z in v]; I = (14, 9, 8); ma, mc, me = (150, 92, 34), (190, 128, 58), (112, 64, 22); o = im.copy()
    a, b, c, d = R(X0, Y0, X1, Y1); cv2.rectangle(o, (a, b), (c, d), ma, -1); cv2.rectangle(o, (a, b), (c, b + round(5 * k)), mc, -1); cv2.rectangle(o, (a, b), (a + round(5 * k), d), mc, -1)
    h, w = round((Y1 - Y0 - 2 * B) * k), round((X1 - X0 - 2 * B) * k); e = max(h / vista.shape[0], w / vista.shape[1]); v = cv2.resize(vista, None, fx=e, fy=e, interpolation=cv2.INTER_AREA); x = (v.shape[1] - w) // 2; v = v[:h, x:x + w]
    ox, oy = R(X0 + B, Y0 + B)
    for q in vidros():
        a, b, c, d = R(*q); o[b:d, a:c] = v[b - oy:d - oy, a - ox:c - ox][:d - b, :c - a]; g = o[b:d, a:c].astype('float32'); yy, xx = np.mgrid[0:d - b, 0:c - a]; f = (np.abs((xx + yy * .55) - (c - a) * .55) < 9 * k) * 22; o[b:d, a:c] = (g + f[..., None]).clip(0, 255).astype('uint8')
        cv2.rectangle(o, (a, b), (c, b + round(3 * k)), I, -1); cv2.rectangle(o, (a, b), (c, d), I, 7, cv2.LINE_AA)
    a, b, c, d = R(X0, Y0, X1, Y1); cv2.rectangle(o, (a, b), (c, d), I, 9, cv2.LINE_AA)
    a, b, c, d = R(X0 - 9, Y1 - 3, X1 + 9, Y1 + 15); cv2.rectangle(o, (a, b), (c, d), mc, -1); cv2.rectangle(o, (a, b + round(9 * k)), (c, d), me, -1); cv2.rectangle(o, (a, b), (c, d), I, 9, cv2.LINE_AA)
    x, y = R((X0 + X1) / 2, Y0 + (Y1 - Y0) * .4); cv2.ellipse(o, (x, y), (10, 7), 0, 0, 360, (70, 170, 225), -1, cv2.LINE_AA); cv2.ellipse(o, (x, y), (10, 7), 0, 0, 360, I, 4, cv2.LINE_AA); return o
class Chuva:
    """Riscos caindo la fora e gotas escorrendo no vidro. Mexe so nos vidros e devolve a imagem ao normal depois."""
    def __init__(s, clima, k):
        r = np.random.default_rng(4); s.k, s.on = k, clima != 'limpo'; n, g = (46, 20) if clima == 'chuva' else (16, 11); s.risco = r.random((n, 4)); s.gota = r.random((g, 4)); s.q = [[round(v * k) + d for v, d in zip(q, (5, 6, -4, -4))] for q in vidros()]
    def poe(s, im, t):
        if not s.on: return None
        x0, y0, x1, y1 = s.q[0][0], s.q[0][1], s.q[3][2], s.q[3][3]; velho = im[y0:y1, x0:x1].copy(); h, w = velho.shape[:2]; c = velho.copy()
        for a, b, v, f in s.risco:
            y = (b * 1.4 + t * (1.5 + v)) % 1.4 * h - .2 * h; l = (22 + 40 * f) * s.k; x = a * w * 1.15 - y * .1; cv2.line(c, (round(x), round(y)), (round(x - l * .1), round(y + l)), (236, 214, 190), 2 if f < .6 else 3, cv2.LINE_AA)
        c = cv2.addWeighted(c, .55, velho, .45, 0)
        for a, b, v, f in s.gota:
            p = (b + t * (.02 + .16 * v ** 3) + .02 * np.sin(t * 2 + b * 9)) % 1.1; x, y, r_ = round(a * w + 2.5 * np.sin(p * 40 + a * 7)), round(p * h), 2.2 + 2.6 * f; cv2.line(c, (x, round(y - (10 + 60 * v) * s.k * .6)), (x, y), (190, 150, 112), 1, cv2.LINE_AA)
            cv2.ellipse(c, (x, y), (round(r_), round(r_ * 1.4)), 0, 0, 360, (176, 134, 96), -1, cv2.LINE_AA); cv2.circle(c, (x - 1, y - 1), 1, (255, 250, 240), -1, cv2.LINE_AA)
        for q in s.q: a, b, c_, d = q; im[b:d, a:c_] = c[b - y0:d - y0, a - x0:c_ - x0]
        return (y0, y1, x0, x1, velho)
    @staticmethod
    def tira(im, g):
        if g: im[g[0]:g[1], g[2]:g[3]] = g[4]
if __name__ == '__main__':
    v = cv2.imread(sys.argv[1])
    for p in sys.argv[2:]: cv2.imwrite(p, desenha(cv2.imread(p), v))
