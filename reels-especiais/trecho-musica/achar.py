"""Acha a parte mais marcante de uma musica e o comeco de frase certo para o canto entrar.
Uso: ./achar.sh "/caminho/da musica.mp3" ["Pearl Jam Black": nome para buscar o mais repetido no YouTube]
Sai a lista em ordem de nota, saida/<musica>.json e os tres melhores em saida/<musica>-N.mp3 (4,3 s so de instrumental, sem a voz, e 12 s de canto)."""
import json, os, subprocess, sys
import numpy as np
from analise import croma, frases, nivel
from marcante import mapa
from separar import AQUI, SR, janela, ler
JAN = 80
def achar(arq, busca=None):  # {'pico','fonte','inicio','voz','instrumental','frases'}
    x = ler(arq); D = len(x) / SR; pub = mapa(busca, D) if busca else None
    if pub: pico = int(pub['curva'].argmax()); fonte = f"youtu.be/{pub['video']}, {pub['vistas']:,} visualizacoes"
    else: m = 10 ** (nivel(x) / 10); pico = int(np.convolve(m, np.ones(200) / 200, 'valid')[:max(1, len(m) - 350)].argmax() / 10); fonte = 'sem dado do publico: usei os 20 s mais fortes'
    ini = float(max(0, min(pico - 35, D - JAN))); voz, inst = janela(arq, ini, JAN); r = frases(x, ler(voz), croma(ler(arq, 11025)), ini, pub['curva'] if pub else None)
    return {'arquivo': os.path.abspath(arq), 'pico': pico, 'fonte': fonte, 'inicio': ini, 'voz': voz, 'instrumental': inst, 'frases': r}
hora = lambda s: f'{int(s // 60)}:{s % 60:04.1f}'
def lista(a):
    print('parte mais marcante:', hora(a['pico']), f"({a['fonte']})")
    for n, o in enumerate(a['frases'][:6], 1): print(f"{n}. {hora(o['momento'])}  publico {o['publico']:.2f}  forca {o['forca']:+.1f} dB  cresce {o['cresce']:+.1f} dB  refrao {o['refrao']:.2f}  canto {o['canta_10s']:.2f}  nota {o['nota']:.1f}")
if __name__ == '__main__':
    a = achar(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None); os.makedirs(AQUI + '/saida', exist_ok=True); base = f"{AQUI}/saida/{os.path.splitext(os.path.basename(sys.argv[1]))[0]}"; json.dump(a, open(base + '.json', 'w'), ensure_ascii=False, indent=1); lista(a)
    for n, o in enumerate(a['frases'][:3], 1):
        t = o['momento'] - .1; f = f"[0]atrim=start={max(0, t - 4.3 - a['inicio'])}:end={t - a['inicio']},asetpts=N/SR/TB[a];[1]atrim=start={t}:end={t + 12},asetpts=N/SR/TB,aformat=sample_rates=44100:channel_layouts=stereo[b];[a][b]concat=n=2:v=0:a=1"
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a['instrumental'], '-i', a['arquivo'], '-filter_complex', f, '-b:a', '192k', f'{base}-{n}.mp3'], check=True)
