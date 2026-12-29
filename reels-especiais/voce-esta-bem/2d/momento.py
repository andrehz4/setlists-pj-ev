"""Acha o arquivo da musica no SSD e o melhor segundo para cair no corte (frase cantada que abre um trecho forte).
Uso: python momento.py            (todas da fila)  ->  ../som/musicas-locais.json (so no Mac, fora do git). Para trocar na mao: editar "momento"."""
import glob, json, os, re, subprocess, unicodedata
import numpy as np, mlx_whisper
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = '/Volumes/SSD Terra Gentil/setlists-pj-ev/musica-x-letra/audio'; SR = 16000; sai = AQUI + '/../som/musicas-locais.json'
lim = lambda z: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', z.lower())); fila = json.load(open(AQUI + '/../musicas.json'))['musicas']; tudo = sorted(glob.glob(RAIZ + '/**/*.*', recursive=True)); ja = json.load(open(sai)) if os.path.exists(sai) else {}
for m in fila:
    if m['id'] in ja: continue
    c = [p for p in tudo if lim(re.sub(r'^\d+[-_. ]*', '', os.path.splitext(os.path.basename(p))[0])) == lim(m['titulo'])]
    if not c: print(m['id'], 'SEM AUDIO'); continue
    p = next((q for q in c if str(m['ano']) in q), c[0]); x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
    w = [z for s in mlx_whisper.transcribe(x, path_or_hf_repo='mlx-community/whisper-large-v3-turbo', word_timestamps=True, language='en')['segments'] for z in s['words']]; w = [(float(z['start']), float(z['end'])) for z in w]
    db = lambda a, b: 20 * np.log10(np.sqrt(np.mean(x[int(max(0, a) * SR):int(b * SR)].astype(float) ** 2)) + 1e-6); D = len(x) / SR; geral = db(0, D); op = []
    for i in range(1, len(w)):
        t = w[i][0]
        if t - w[i - 1][1] < .35 or t < 8 or t > D - 14: continue   # comeco de frase, com folga antes e depois
        canta = sum(min(b, t + 10) - max(a, t) for a, b in w if b > t and a < t + 10) / 10; op.append((db(t, t + 10) - geral + 5 * canta + .5 * (db(t, t + 1.5) - db(t - 2, t)), round(t, 2)))
    op.sort(reverse=True); ja[m['id']] = {'arquivo': p, 'momento': op[0][1], 'outros': [o[1] for o in op[1:4]]}; print(m['id'], '|', os.path.relpath(p, RAIZ), '| dur', round(D), '| momento', op[0][1], '| outros', ja[m['id']]['outros'])
    json.dump(ja, open(sai, 'w'), ensure_ascii=False, indent=1)
