"""Pinta o quarto na cor da musica: gira so os azuis, deixa pele, porta acesa, poster e vista da janela como estao."""
import numpy as np, cv2
from janela import vidros
def pintar(rgb, alvo):  # rgb float 0..255
    h_, w_ = rgb.shape[:2]; k = w_ / 1000; t = np.uint8([[[int(alvo[i:i + 2], 16) for i in (1, 3, 5)]]]); th, ts, _ = cv2.cvtColor(t, cv2.COLOR_RGB2HSV)[0, 0].astype(float)
    z = cv2.cvtColor((rgb.clip(0, 255) / 255).astype('float32'), cv2.COLOR_RGB2HSV); H, S, V = z[..., 0] / 2, z[..., 1], z[..., 2]; w = np.clip((H - 83) / 8, 0, 1) * np.clip((134 - H) / 8, 0, 1) * np.clip((S - .10) / .14, .25, 1)
    for a, b, c, d in [(42, 108, 415, 640)] + vidros(): w[round(b * k):round(d * k), round(a * k):round(c * k)] = 0
    w = cv2.GaussianBlur(w.astype('float32'), (0, 0), .7)[..., None]; q = np.stack([((th + (H - 100) * .35) % 180) * 2, S * min(1, .25 + ts / 255 * 1.0), V], -1).astype('float32'); n = cv2.cvtColor(q, cv2.COLOR_HSV2RGB) * 255
    y0, y1 = (rgb @ np.array([.3, .59, .11]))[..., None], (n @ np.array([.3, .59, .11]))[..., None]; quente = max(0, 1 - min(th, 180 - th) / 32); n = n * np.clip((y0 + 4) / (y1 + 4), .7, 1.3 - .3 * quente) * (1 - .2 * quente); return (rgb * (1 - w) + n * w).clip(0, 255)
