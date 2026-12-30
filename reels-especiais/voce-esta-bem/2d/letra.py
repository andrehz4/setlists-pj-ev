"""A letra e a resposta do Bruno: frase por frase, no tempo do canto. O texto vem de media/letras/en.json; o tempo, da voz isolada.
Uso: python letra.py <id> <segundos depois da entrada da voz>  ->  ../som/letra/<id>.json (fora do git: letra tem direito autoral)."""
import difflib, json, os, re, subprocess, sys
import numpy as np, mlx_whisper
AQUI = os.path.dirname(os.path.abspath(__file__)); SOM = AQUI + '/../som'; SR = 16000; ide, dur = sys.argv[1], float(sys.argv[2])
fixa = f'{SOM}/letra-fixa/{ide}.json'  # letra e traducao revisadas a mao (todas desde 29/12/2026)
if os.path.exists(fixa): os.makedirs(SOM + '/letra', exist_ok=True); json.dump(json.load(open(fixa)), open(f'{SOM}/letra/{ide}.json', 'w'), ensure_ascii=False, indent=1); print(ide, 'letra com tempos marcados a mao'); sys.exit()
mus = next(m for m in json.load(open(AQUI + '/../musicas.json'))['musicas'] if m['id'] == ide); loc = json.load(open(SOM + '/musicas-locais.json'))[ide]; mom = loc['momento']
site = {k.lower(): v for k, v in json.load(open(AQUI + '/../../../media/letras/en.json')).items()}[mus.get('chave', mus['titulo']).lower()]; site = '\n'.join(site) if isinstance(site, list) else site
tr = {k.lower(): v for k, v in json.load(open(AQUI + '/../../../media/letras/pt.json')).items()}.get(mus.get('chave', mus['titulo']).lower(), ''); tr = tr if isinstance(tr, list) else tr.split('\n')  # mesma ordem de versos do ingles
lim = lambda z: re.sub(r"[^a-z0-9]", '', z.lower()); pal = [(p, n) for n, l in enumerate(site.split('\n')) for p in l.split() if lim(p)]
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(max(0, mom - loc['inicio'] - .3)), '-t', str(dur + .3), '-i', loc['voz'], '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
def ouve(dica):  # palavras ouvidas e o par de cada uma no site
    r = mlx_whisper.transcribe(x, path_or_hf_repo='mlx-community/whisper-large-v3-turbo', word_timestamps=True, language='en', condition_on_previous_text=False, temperature=0, initial_prompt=dica)
    w = [(z['word'].strip(), float(z['start']) - .3, float(z['end']) - .3) for s in r['segments'] for z in s['words'] if lim(z['word'])]; par = {}
    w = [z for z in w if sum(abs(o[1] - z[1]) < .5 for o in w) <= 7]  # mais de 7 palavras por segundo nao e canto: e o Whisper recitando
    for a, b, n in difflib.SequenceMatcher(None, [lim(p[0]) for p in w], [lim(p[0]) for p in pal], autojunk=False).get_matching_blocks(): par.update({a + k: b + k for k in range(n)})
    return w, par
w, par = ouve(None)
if len(par) < 6: w, par = max((w, par), ouve(site[:600]), key=lambda o: len(o[1]))  # a letra como dica faz o Whisper emudecer ou recitar: so em ultimo caso
if len(par) < 4: sys.exit(f'{ide}: a voz do trecho nao bate com a letra do site; escolha outro trecho (trecho.py {ide} 2)')
corta = lambda k: k < 0 or k + 1 >= len(pal) or pal[k][1] != pal[k + 1][1] or pal[k][0][-1] in ',.;:?!'  # fim de verso ou virgula
j0, j1 = min(par.values()), max(par.values())
while not corta(j0 - 1) and min(par.values()) - j0 < 3: j0 -= 1
while not corta(j1) and j1 - max(par.values()) < 4: j1 += 1
sabe = sorted((b, w[a][1], w[a][2]) for a, b in par.items()); T = lambda q, c: float(np.interp(q, [z[0] for z in sabe], [z[c] for z in sabe])); FRACA = set('a an the i im to of in and or but be is my your youll ill on at for with that it cant'.split())
def parte(a, b):  # frase comprida: corta na maior pausa do canto, sem deixar palavra fraca no fim
    if len(' '.join(p[0] for p in pal[a:b + 1])) <= 30 or b - a < 3: return [(a, b)]
    k = max(range(a + 1, b - 1), key=lambda k: T(k + 1, 1) - T(k, 1) - (1.5 if lim(pal[k][0]) in FRACA else 0) - .12 * abs(k - (a + b) / 2)); return parte(a, k) + parte(k + 1, b)
oracao = lambda z: [p.strip() for p in re.split(r'(?<=[,.;:?!])\s+', z.strip()) if p.strip()]
def verte(x):  # traducao so do pedaco cantado: se ingles e portugues tem as mesmas virgulas, usa a parte certa; senao, o verso inteiro
    v = pal[x][1]; pt = tr[v] if v < len(tr) else ''; a, b = oracao(site.split('\n')[v]), oracao(pt); ini = min(k for k in range(len(pal)) if pal[k][1] == v)
    return b[min(len(b) - 1, sum(corta(k) for k in range(ini, x)))] if len(a) == len(b) and b else pt
fr, a = [], j0
for k in range(j0, j1 + 1):
    if corta(k) or k == j1: fr += [{'ini': T(x0, 1), 'fim': T(x1, 2), 'p': [p[0] for p in pal[x0:x1 + 1]], 'v': [verte(x0)]} for x0, x1 in parte(a, k)]; a = k + 1
jun = []  # pedaco de uma palavra curta que passa rapido se junta ao anterior
for f in fr:
    if jun and f['ini'] - jun[-1]['ini'] < 1.3 and len(' '.join(jun[-1]['p'] + f['p'])) <= 30: jun[-1]['p'] += f['p']; jun[-1]['v'] += [v for v in f['v'] if v not in jun[-1]['v']]; jun[-1]['fim'] = f['fim']
    else: jun.append(f)
fr = jun
def quebra(p):  # uma ou duas linhas equilibradas
    t = ' '.join(p).strip(' ,.;:-')
    if len(t) <= 15 or len(p) < 2: return t
    k = min(range(1, len(p)), key=lambda k: abs(len(' '.join(p[:k])) - len(' '.join(p[k:])))); return (' '.join(p[:k]) + '|' + ' '.join(p[k:])).strip(' ,.;:-')
niv = np.array([np.sqrt((x[k:k + 800] ** 2).mean()) for k in range(0, len(x) - 800, 800)]); lig = niv > niv.max() * .08  # o Whisper adianta o comeco: vale onde a voz soa
def soa(t):
    k = max(0, int((t + .3) * 20)); s = np.where(lig[k:k + 50])[0]; return t if not len(s) else max(t, (k + s[0]) / 20 - .3)
for f in fr: f['ini'] = float(min(soa(f['ini']), f['fim']))
fr = [{'ini': round(max(0, f['ini']), 2), 'fim': round(f['fim'], 2), 'texto': quebra(f['p']), 'pt': ', '.join(v.strip(' ,.;') for v in f['v'])} for f in fr]; os.makedirs(SOM + '/letra', exist_ok=True); json.dump(fr, open(f'{SOM}/letra/{ide}.json', 'w'), ensure_ascii=False, indent=1)
print(ide, len(fr), 'frases;', f'{100 * len(par) / max(1, len(w)):.0f}% das palavras batem com o site; inicios', [f['ini'] for f in fr])
