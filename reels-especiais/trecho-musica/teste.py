"""Musica falsa com resposta conhecida: a melhor frase entra aos 40 s (publico no pico e musica forte)."""
import numpy as np
from analise import SR, croma, frases
t = np.arange(90 * SR) / SR; voz = np.zeros(len(t)); inst = .1 * np.sin(2 * np.pi * 220 * t)
for a, b in ((8, 14), (20, 30), (40, 58), (62, 75)): k = (t >= a) & (t < b); voz[k] = .2 * np.sin(2 * np.pi * 440 * t[k])
inst[(t >= 40) & (t < 58)] *= 4; pub = np.exp(-((np.arange(91) - 44) / 8.) ** 2); C = croma(voz + inst, SR); r = [o['momento'] for o in frases(voz + inst, voz, C, 0, pub)]
assert abs(r[0] - 40) < .3 and len(r) == 4, r; j = [o['momento'] for o in frases(voz + inst, voz[15 * SR:80 * SR], C, 15, pub)]; assert abs(j[0] - 40) < .3, j; print('ok', r, j)
