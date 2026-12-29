"""Trava do padrao: reprova o video que fugir das regras medidas no original. Uso: python conferir.py <id> <video.mp4>"""
import json, os, sys
import cv2, numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); ide, vid = sys.argv[1:3]; m = next(z for z in json.load(open(AQUI + '/../musicas.json'))['musicas'] if z['id'] == ide)
loc = json.load(open(AQUI + '/../som/musicas-locais.json')).get(ide, {}); lt = f'{AQUI}/../som/letra/{ide}.json'; letra = json.load(open(lt)) if os.path.exists(lt) else []
c = cv2.VideoCapture(vid); fps = c.get(5); q = []
while True:
    ok, f = c.read()
    if not ok: break
    q.append(cv2.cvtColor(cv2.resize(f, (270, 480), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY).astype('float32'))
dif = np.array([np.abs(q[i] - q[i - 1]).mean() for i in range(1, len(q))]); grandes = np.where(dif > 6)[0] + 1; corte = grandes[grandes > 2 * fps]; k = int(corte[0]) if len(corte) else 0
rosto = max((np.abs(q[i][215:330] - q[k + 2][215:330]).mean() for i in range(k + 2, len(q) - 8)), default=99) if k else 99
R = [('frase fixa', m['pergunta'] == 'Bruno, você tá bem?'), ('abertura sem voz, so instrumental', os.path.exists(loc.get('instrumental', ''))), ('trecho perto do mais ouvido', abs(loc.get('momento', 0) - loc.get('pico', 999)) <= 25), ('voz logo depois do corte', bool(letra) and letra[0]['ini'] < .8),
     ('letra na tela, 3 frases ou mais', len(letra) >= 3), ('corte unico entre 3,6 e 5 s', bool(k) and 3.6 <= k / fps <= 5 and (corte < k + 2).sum() == len(corte)), ('rosto parado depois do corte', rosto < 2.5)]
for n, ok in R: print('ok   ' if ok else 'FALHA', n)
print(f'corte {k / fps:.2f} s, movimento do rosto {rosto:.2f}'); sys.exit(0 if all(o for _, o in R) else 1)
