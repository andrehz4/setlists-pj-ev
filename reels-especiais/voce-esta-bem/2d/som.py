"""Som do quadro: ar do quarto, trinco e rangido da porta, voz da mae. Sem musica: ela e ligada no Instagram.
Uso: python som.py <id-musica> <corte s> <duracao> <mudo.mp4> <saida.mp4> [sufixo da voz]"""
import os, subprocess, sys, tempfile, wave
import numpy as np
sys.path.insert(0, '/Users/andrehz/Documents/Githubhz/estudio-animacao/reels-3d/formatos/esta-bem')
from som import SR, ambiente, ler, norma, porta
ide, corte, dur, mudo, sai = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4], sys.argv[5]; suf = sys.argv[6] if len(sys.argv) > 6 else ''
n = int(dur * SR); r = np.random.default_rng(3); D = corte - 3.6; x = ambiente(n, 'limpo', r) + porta(n, r, 1.14 + D); aqui = os.path.dirname(os.path.abspath(__file__)); voz = f'{aqui}/../som/mae-{ide}{suf}.mp3'
if os.path.exists(voz):
    v = ler(voz); a = np.abs(v) > np.abs(v).max() * .04; v = v[np.argmax(a):len(v) - np.argmax(a[::-1])]; d = len(v) / SR; print(f'voz {d:.2f} s'); i = int((1.85 + D) * SR)
    k = int(.02 * SR); v[:k] *= np.linspace(0, 1, k); v[-k:] *= np.linspace(1, 0, k); v = norma(v, .72)[:n - i]; x[i:i + len(v)] += v
f = int(.25 * SR); x[-f:] *= np.linspace(1, 0, f); t = tempfile.mktemp('.wav')
with wave.open(t, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -.98, .98) * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mudo, '-i', t, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', sai], check=True); os.remove(t)
