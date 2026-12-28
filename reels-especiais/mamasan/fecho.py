# Fecho do reel: cena final desfocada, selo do SMUFDPJ e pergunta para puxar comentário.
from pathlib import Path
import cv2, numpy as np
SELO = Path(__file__).parent / "../../media/marca/perfil-quadrado-1000.jpg"

def selo(tam=560):
    im = cv2.resize(cv2.imread(str(SELO))[40:972, 34:966], (tam * 2, tam * 2), interpolation=cv2.INTER_AREA)
    m = np.zeros(im.shape[:2], np.uint8); cv2.circle(m, (tam, tam), tam - 4, 255, -1, cv2.LINE_AA)
    return cv2.resize(np.dstack([im[..., ::-1], m]), (tam, tam), interpolation=cv2.INTER_AREA)

def mola(p):  # entra passando um pouco do ponto e assenta
    return 1 if p >= 1 else max(.05, 1 - np.exp(-6 * p) * np.cos(9 * p))

def aplica(img, dt, cola, pecas):
    f = min(dt / .3, 1); peq = cv2.GaussianBlur(cv2.resize(img, (270, 480), interpolation=cv2.INTER_AREA), (0, 0), 9)
    fundo = cv2.resize(peq, (img.shape[1], img.shape[0]), interpolation=cv2.INTER_CUBIC) * .42
    img = (img * (1 - f) + fundo * f).astype(np.uint8)
    for rgba, cy, atraso in pecas:
        p = (dt - atraso) / .55
        if p > 0: cola(img, rgba, cy, min(p * 4, 1), float(mola(p)) * .93)
    return img
