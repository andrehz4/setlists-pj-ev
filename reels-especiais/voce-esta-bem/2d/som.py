"""Som do quadro: ar do quarto (chuva ou noite), trinco e rangido da porta, voz da mae e, se houver audio no Mac, a musica.
Regra: antes da fala a musica e so instrumental e alta; abaixa so enquanto a mae fala; a voz cantada entra logo depois do corte.
Sai em dois arquivos: <saida>.mp4 (com musica) e <saida>-sem-musica.mp4 (para ligar a faixa no Instagram).
Uso: python som.py --fala <id>   (imprime a duracao da fala ja aparada e apressada)
     python som.py <id> <corte s, 0 = automatico> <duracao> <mudo.mp4> <saida.mp4>"""
import json, os, subprocess, sys, tempfile, wave
import numpy as np
sys.path.insert(0, '/Users/andrehz/Documents/Githubhz/estudio-animacao/reels-3d/formatos/esta-bem')
from som import SR, ambiente, ler, norma, porta
aqui = os.path.dirname(os.path.abspath(__file__))
VOZES = {'aflita': 'aflita', 'carinhosa': 'carinhosa', 'desconfiada': 'preocupada', 'cansada': 'preocupada'}  # humor da mae na ficha -> interpretacao (a mesma Dani; as tres aprovadas em 29/12/2026)
def voz_da_mae(ide): m = next(z for z in json.load(open(aqui + '/../musicas.json'))['musicas'] if z['id'] == ide); return f"{aqui}/../som/mae-v-{VOZES[m.get('vida', {}).get('mae', 'aflita')]}.mp3"
def fala(ide):  # apara o silencio; frase comprida anda ate 15% mais rapido, sem mudar o tom
    p = os.environ.get('MAE') or voz_da_mae(ide); v = ler(p); a = np.abs(v) > np.abs(v).max() * .04; v = v[np.argmax(a):len(v) - np.argmax(a[::-1])]; tp = min(1.15, max(1, len(v) / SR / 1.8))
    if tp > 1.01: v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={tp}', '-f', 'f32le', '-'], input=v.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32).astype(float)
    return np.pad(v, (0, max(0, int(float(os.environ.get('FALA_MIN', 0)) * SR) - len(v))))  # FALA_MIN: comparar vozes no mesmo video
if sys.argv[1] == '--fala': print(f'{len(fala(sys.argv[2])) / SR:.2f}'); sys.exit()
ide, corte, dur, mudo, sai = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4], sys.argv[5]; v = fala(ide); P = .65; RESPIRO = .35; auto = max(3.6, 1.93 + P + len(v) / SR); D = (corte or auto) - auto
clima = next(m['clima'] for m in json.load(open(aqui + '/../musicas.json'))['musicas'] if m['id'] == ide); n = int(dur * SR); r = np.random.default_rng(3); x = ambiente(n, clima, r) + porta(n, r, 1.14 + D)
i = int((1.85 + P + D) * SR); k = int(.02 * SR); v[:k] *= np.linspace(0, 1, k); v[-k:] *= np.linspace(1, 0, k); v = norma(v, .98)[:n - i]; x[i:i + len(v)] += v
def musica(corte):  # trecho em que a frase cantada cai no corte, com a curva de volume
    p = aqui + '/../som/musicas-locais.json'; m = json.load(open(p)).get(ide) if os.path.exists(p) else None
    if not m or not os.path.exists(m['arquivo']): return None
    ini = max(0, m['momento'] - RESPIRO - corte); b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{ini}', '-t', f'{dur + .5}', '-i', m['arquivo'], '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    y = np.frombuffer(b, np.float32).astype(float).reshape(-1, 2)[:n]; y = np.pad(y, ((0, n - len(y)), (0, 0))); c = int(corte * SR)
    k = m['momento'] - .12 - ini  # ate aqui, so o instrumental (voz retirada); depois, a faixa inteira
    b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f"{max(0, ini - m['inicio'])}", '-t', f'{k + .1}', '-i', m['instrumental'], '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    z = np.frombuffer(b, np.float32).astype(float).reshape(-1, 2); L = min(len(z), n); peso = np.interp(np.arange(L), [L - int(.06 * SR), L], [1, 0])[:, None]; y[:L] = z[:L] * peso + y[:L] * (1 - peso)
    y *= 10 ** (-13 / 20) / (np.sqrt((y[c:] ** 2).mean()) + 1e-9); tt = np.arange(n) / SR; fl = 1.85 + P + D; db = np.interp(tt, [0, .3, .8, fl - .12, fl, corte - .06, corte], [-24, -8, 0, 0, -16, -16, 0]); return y * 10 ** (db / 20)[:, None]
def grava(z, destino):
    z = z.copy(); f = int(.25 * SR); z[-f:] *= np.linspace(1, 0, f)[:, None]; z = np.tanh(z * .98) * .86; t = tempfile.mktemp('.wav')
    with wave.open(t, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(z, -.98, .98) * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mudo, '-i', t, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', destino], check=True); os.remove(t)
x = np.stack([x, x], 1); cc = corte or auto; mu = musica(cc); base = sai[:-4]
grava(x, base + ('-sem-musica.mp4' if mu is not None else '.mp4'))
if mu is not None: q = np.interp(np.arange(n) / SR, [cc - .05, cc + .1], [1, .1])[:, None]; grava(x * q + mu, sai)
print(f'corte {cc:.2f} s', 'com musica' if mu is not None else 'SEM AUDIO da musica')
