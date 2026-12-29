"""Quadro da parede com moldura, sem as fitas adesivas. A arte fica parada (paralaxe testado e reprovado pelo Andre em 29/12/2026).
A arte vem de estados/arte.png, gravada pelo acabar.py: a mesma do poster de cada musica."""
import cv2, numpy as np
CAIXA, MOLD = (41, 107, 416, 641), 9
FITAS = (((81, 98), (31, 156)), ((374, 98), (427, 146)), ((28, 602), (77, 655)), ((427, 606), (382, 655)))  # por onde cada fita passa: apagada da parede
def emoldura(estados, arte, mus, k):
    if arte is None: return
    luz = max(.5, mus.get('luz', 1)); x0, y0, x1, y1 = [round(v * k) for v in CAIXA]; m = round(MOLD * k); h, w = y1 - y0 - 2 * m, x1 - x0 - 2 * m; yy, xx = np.mgrid[0:h, 0:w] / k
    g = np.minimum.reduce([np.arange(w)[None] + np.zeros((h, 1)), (w - np.arange(w))[None] + np.zeros((h, 1)), 1.0 * np.arange(h)[:, None] + np.zeros((1, w)), (h - np.arange(h))[:, None] + np.zeros((1, w))]); caixa = (1 - .55 * np.exp(-g / (9 * k)))[..., None].astype('float32')  # sombra da moldura: a arte fica no fundo da caixa
    abajur = np.exp(-((xx + 4) ** 2 + (yy - 575) ** 2) / 190 ** 2)[..., None] * np.float32([46, 48, 44]); dentro = ((cv2.resize(arte, (w, h), interpolation=cv2.INTER_AREA) * luz + abajur) * caixa).clip(0, 255).astype('uint8')
    det = np.float32([int(mus['paleta']['fundo'][i:i + 2], 16) for i in (5, 3, 1)]) * .5 + 14
    for im in {id(i): i for i in estados.values() if i is not None}.values():
        f = np.zeros(im.shape[:2], 'uint8')
        for a, b in FITAS: cv2.line(f, tuple(round(z * k) for z in a), tuple(round(z * k) for z in b), 255, round(27 * k))
        f[y0:y1, x0:x1] = 0; f[y0 - 9:y1 + 9, x0 - 9:x1 + 9] = 255; f[y0 + 12:y1 - 12, x0 + 12:x1 - 12] = 0; peq = cv2.resize(im[:round(700 * k), :round(440 * k)], None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA); fp = cv2.resize(f[:round(700 * k), :round(440 * k)], (peq.shape[1], peq.shape[0]), interpolation=cv2.INTER_NEAREST)
        rem = cv2.resize(cv2.inpaint(peq, fp, 6, cv2.INPAINT_TELEA), (round(440 * k), round(700 * k)), interpolation=cv2.INTER_CUBIC); v = f[:round(700 * k), :round(440 * k)] > 0
        im[:round(700 * k), :round(440 * k)][v] = rem[v]
        sb = im[y0:y1 + round(12 * k), x0:x1 + round(8 * k)].astype('float32'); im[y0:y1 + round(12 * k), x0:x1 + round(8 * k)] = (sb * .55).astype('uint8')  # sombra do quadro na parede
        for e, cor in ((0, (10, 8, 8)), (3, det * 1.5), (7.2, (10, 8, 8))): u = round(e * k); im[y0 + u:y1 - u, x0 + u:x1 - u] = np.float32(cor).astype('uint8')
        im[y0 + m:y1 - m, x0 + m:x1 - m] = dentro
