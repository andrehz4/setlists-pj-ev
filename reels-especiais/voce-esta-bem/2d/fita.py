"""Desgaste de fita velha: riscos deitados, poeira e a tarja que falha no alto. Sempre igual para o mesmo instante."""
import numpy as np, cv2
def fita(q, t):
    H, W = q.shape[:2]; r = np.random.default_rng(int(t * 15) + 7)
    if r.random() < .62:
        for _ in range(r.integers(1, 5)):
            y, x, c = int(r.integers(0, H)), int(r.integers(-60, W)), int(r.integers(40, 260)); e = int(r.integers(1, 4)); a = r.uniform(.18, .55); cl = 235 if r.random() < .7 else 10
            l = q[y:y + e, max(0, x):x + c]; g = (r.random((1, l.shape[1], 1)) > .28) * a; q[y:y + e, max(0, x):x + c] = l * (1 - g) + cl * g
    for _ in range(int(r.integers(0, 4))): cv2.circle(q, (int(r.integers(0, W)), int(r.integers(0, H))), int(r.integers(1, 4)), (225,) * 3 if r.random() < .6 else (12,) * 3, -1, cv2.LINE_AA)
    if r.random() < .16:  # faixa que escorrega de lado
        y, h, d = int(r.integers(0, H - 60)), int(r.integers(8, 34)), int(r.integers(-9, 10)); q[y:y + h] = np.roll(q[y:y + h], d, 1)
    if int(t * 15) % 23 < 2: q[:7] = q[:7] * .5 + 110
    return q
