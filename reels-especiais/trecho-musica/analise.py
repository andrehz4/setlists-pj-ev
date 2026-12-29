"""Acha os comecos de frase cantada numa janela e da nota: parte mais ouvida, forca, canto continuo, silencio antes, trecho que se repete."""
import numpy as np
SR = 16000; P = SR // 10  # passos de 0,1 s
def nivel(x): return np.array([20 * np.log10(np.sqrt((x[i:i + P] ** 2).mean()) + 1e-6) for i in range(0, len(x) - P + 1, P)])
def cantando(v):  # onde ha voz; estalo de menos de 0,3 s nao conta
    c = v > np.percentile(v, 90) - 16; ini = None
    for i, z in enumerate(list(c) + [False]):
        if z and ini is None: ini = i
        if not z and ini is not None:
            if i - ini < 3: c[ini:i] = False
            ini = None
    return c
def croma(x, sr=11025):  # notas tocadas a cada 0,5 s
    N, H = 8192, sr // 2; f = np.fft.rfftfreq(N, 1 / sr); ok = (f > 80) & (f < 2000); nota = np.round(12 * np.log2(f[ok] / 440)).astype(int) % 12; w = np.hanning(N)
    C = np.array([np.bincount(nota, np.abs(np.fft.rfft(x[i:i + N] * w))[ok], 12) for i in range(0, len(x) - N, H)]); C -= C.mean(1, keepdims=True); return C / (np.linalg.norm(C, axis=1, keepdims=True) + 1e-9)
def repete(C, i, L=20):  # 0 a 1: quanto os 10 s seguintes voltam em outro ponto da musica (refrao)
    a = C[i:i + L]; v = [(a * C[k:k + L]).sum(1).mean() for k in range(len(C) - L) if abs(k - i) > L] if len(a) == L else []; return max(v, default=0)
def frases(musica, so_voz, C, ini=0, publico=None, pausa=.5):  # musica inteira; voz so da janela que comeca em ini
    m, c = nivel(musica), cantando(nivel(so_voz)); geral = 10 * np.log10((10 ** (m / 10)).mean()); o0 = round(ini * 10); op = []; quieto = 99 if ini == 0 else 0
    med = lambda a, b: 10 * np.log10((10 ** (m[max(0, a):b] / 10)).mean()) - geral
    for i, z in enumerate(c):
        if not z: quieto += 1; continue
        k = o0 + i
        if quieto >= pausa * 10 and k >= 50 and k + 140 < len(m) and i + 100 < len(c) and c[i:i + 20].mean() > .6:
            o = {'momento': k / 10, 'silencio_antes': min(9.9, quieto / 10), 'forca': med(k, k + 150), 'cresce': med(k, k + 150) - med(k - 45, k), 'refrao': repete(C, k // 5), 'canta_10s': c[i:i + 100].mean(), 'publico': float(publico[k // 10:k // 10 + 12].mean()) if publico is not None else 0}
            o['nota'] = 14 * o['publico'] + o['forca'] + .5 * min(6, max(0, o['cresce'])) + 3 * o['refrao'] + 8 * o['canta_10s'] + 1.5 * min(1.5, o['silencio_antes']); op.append({a: round(float(b), 2) for a, b in o.items()})
        quieto = 0
    return sorted(op, key=lambda o: -o['nota'])
