"""Monta o áudio do Decifra de I Am Mine: música em pedaços colados no compasso + narração frase a frase.
Uso: python monta.py <voz>   (ana1, ana2, lucas ou adam) -> saida/<voz>.m4a. Precisa de numpy, scipy e ffmpeg."""
import subprocess, sys
import numpy as np
from scipy.io import wavfile
from scipy.ndimage import gaussian_filter1d

SR = 44100
# Trechos da música (início, fim, ganho dB): violão da introdução com duas voltas, verso, violão de novo, "safe tonight".
MUSICA = [(0.0, 14.86, 0), (10.31, 14.86, 0), (10.31, 20.60, 0), (48.32, 62.86, 0), (3.0, 20.60, 0), (80.85, 90.6, 0)]
CRUZA = 0.05
# Cortes das frases em cada gravação (s), tirados do tempo por palavra do ElevenLabs.
FRASES = {
    "ana1": [(0.10, 8.25), (8.40, 14.90), (15.20, 19.45), (19.72, 24.30), (25.08, 29.70), (30.08, 32.85), (32.90, 39.84)],
    "ana2": [(0.10, 8.15), (8.36, 15.35), (15.48, 19.90), (20.05, 24.40), (25.26, 29.85), (30.26, 33.10), (33.24, 40.32)],
    "lucas": [(0.10, 7.80), (7.95, 14.10), (14.52, 18.70), (18.85, 23.05), (24.04, 28.15), (28.58, 30.95), (31.40, 37.76)],
    "adam": [(0.10, 7.90), (8.04, 14.30), (14.65, 19.00), (19.08, 23.50), (24.18, 28.45), (28.82, 31.35), (31.64, 38.24)],
}


def ler(arq):
    cru = subprocess.run(["ffmpeg", "-v", "error", "-i", arq, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(cru, np.float32).reshape(-1, 2).copy()


def rampa(x, entra, sai):
    e, s = int(entra * SR), int(sai * SR)
    if e: x[:e] *= np.sin(np.linspace(0, np.pi / 2, e))[:, None]
    if s: x[-s:] *= np.cos(np.linspace(0, np.pi / 2, s))[:, None]
    return x


def trilha(m):
    marcos, t, partes = [], 0.0, []
    for a, b, g in MUSICA:
        ini = max(0, a - CRUZA)
        partes.append((t - (a - ini), rampa(m[int(ini * SR):int(b * SR)].copy(), a - ini, CRUZA) * 10 ** (g / 20)))
        marcos.append(t)
        t += b - a
    out = np.zeros((int(t * SR) + SR, 2), np.float32)
    for ini, p in partes:
        i = int(round(ini * SR)); out[i:i + len(p)] += p
    return out[:int(t * SR)], marcos, t


def main(voz):
    mus, marcos, total = trilha(ler("brutos/musica.wav"))
    narr = ler(f"brutos/{voz}.mp3")
    dur = [b - a for a, b in FRASES[voz]]
    verso, violao, fim = marcos[3], marcos[4], marcos[5]
    # Cena: última frase acaba 1,1 s antes do verso; o resto se distribui com respiro igual.
    fim_cena, ini_cena = verso - 1.1, 1.3
    ar = (fim_cena - ini_cena - sum(dur[:4])) / 3
    pos, t = [], ini_cena
    for d in dur[:4]: pos.append(t); t += d + ar
    ini_l, fim_l = violao + 1.2, fim - 0.35
    ar2 = (fim_l - ini_l - sum(dur[4:])) / 2
    t = ini_l
    for d in dur[4:]: pos.append(t); t += d + ar2
    v = np.zeros_like(mus)
    for (a, b), p in zip(FRASES[voz], pos):
        s = rampa(narr[int(a * SR):int(b * SR)].copy(), 0.02, 0.06); i = int(p * SR); v[i:i + len(s)] += s
    ativo = np.abs(v).max(1) > 0.01
    v *= 10 ** (-17 / 20) / np.sqrt((v[ativo] ** 2).mean())
    # Música: 11 dB mais baixa enquanto há fala, sobe devagar nos respiros.
    fala = np.zeros(len(mus), np.float32)
    for d, p in zip(dur, pos): fala[int((p - 0.25) * SR):int((p + d + 0.15) * SR)] = 1
    p10 = gaussian_filter1d(fala[::441], 14)
    g = np.interp(np.arange(len(mus)), np.arange(len(p10)) * 441, -11.0 * p10)
    mus *= (10 ** (g / 20))[:, None].astype(np.float32)
    mus = rampa(mus, 0.4, 2.8)
    mix = mus * 0.95 + v
    wavfile.write("saida/cru.wav", SR, mix.astype(np.float32))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "saida/cru.wav", "-af",
                    "volume=1.5dB,alimiter=limit=0.84:attack=4:release=120:level=false", "-c:a", "aac", "-b:a", "256k", f"saida/{voz}.m4a"], check=True)
    print(voz, f"total {total:.1f}s | verso {verso:.1f} | violao {violao:.1f} | final {fim:.1f} | respiros {ar:.2f} e {ar2:.2f}",
          "| frases", [round(p, 1) for p in pos])


for v in sys.argv[1:] or FRASES: main(v)
