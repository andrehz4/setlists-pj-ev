"""Trava do padrao: reprova o video que fugir das regras medidas no original. Uso: python conferir.py <id> <video.mp4>"""
import json, os, sys
import cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
AQUI = os.path.dirname(os.path.abspath(__file__)); ide, vid = sys.argv[1:3]; m = next(z for z in json.load(open(AQUI + '/../musicas.json'))['musicas'] if z['id'] == ide)
loc = json.load(open(AQUI + '/../som/musicas-locais.json')).get(ide, {}); lt = f'{AQUI}/../som/letra/{ide}.json'; letra = json.load(open(lt)) if os.path.exists(lt) else []
c = cv2.VideoCapture(vid); fps = c.get(5); q = []
while True:
    ok, f = c.read()
    if not ok: break
    q.append(cv2.cvtColor(cv2.resize(f, (270, 480), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY).astype('float32'))
dif = np.array([np.abs(q[i][205:330, 60:190] - q[i - 1][205:330, 60:190]).mean() for i in range(1, len(q))]); grandes = np.where(dif > 9)[0] + 1; corte = grandes[(grandes > 3.4 * fps) & (grandes < 5.2 * fps)]; k = int(corte[-1]) if len(corte) else 0  # antes dele a camera pode ir ate a mae (cena)
rosto = float(np.percentile([np.abs(q[i][210:272, 100:170] - q[k + 2][210:272, 100:170]).mean() for i in range(k + 2, len(q) - 8)], 90)) if k else 99  # a fita pode riscar por cima
def mexe(y0, y1, x0, x1, p=50):  # quanto um pedaco da tela muda em meio segundo, depois do corte; p alto = efeito que so aparece as vezes
    return float(np.percentile([np.abs(q[i][y0:y1, x0:x1] - q[i - 15][y0:y1, x0:x1]).mean() for i in range(k + 20, len(q) - 8, 3)], p)) if k else 0
sys.path.insert(0, AQUI); from ambiente import OPCOES; from legenda import ENTRADAS
v = m.get('vida', {}); fila = json.load(open(AQUI + '/../musicas.json'))['musicas']; pos = [z['id'] for z in fila].index(ide); combo = lambda z: tuple(z.get('vida', {}).get(c) for c in OPCOES) + (z.get('legenda'),)
VIDA = {'mae viva': (mexe(95, 140, 200, 245), .5), 'cachorro respirando': (mexe(290, 335, 238, 268), .15), 'cachorro abre o olho': (mexe(326, 346, 242, 266, 97), 3), 'vapor do cafe': (mexe(392, 430, 158, 188), .3), 'abajur': (mexe(160, 200, 0, 30, 90), .3)}
if m.get('clima') != 'limpo': VIDA['chuva na janela'] = (mexe(40, 64, 120, 158), .4)
if v.get('janela', 'nada') != 'nada': VIDA['janela: ' + v['janela']] = (mexe(26, 62, 118, 160, 98), .4)
if v.get('parede', 'nada') != 'nada': VIDA['parede: ' + v['parede']] = (mexe(160, 200, 0, 30, 90) if v['parede'] == 'brasa' else mexe(4, 20, 62, 108, 95), .25)
R = [('frase fixa', m['pergunta'] == 'Bruno, você tá bem?'), ('abertura sem voz, so instrumental', os.path.exists(loc.get('instrumental', ''))), ('trecho perto do mais ouvido', abs(loc.get('momento', 0) - loc.get('pico', 999)) <= 25 or bool(loc.get('motivo'))), ('voz logo depois do corte', bool(letra) and letra[0]['ini'] < .8),
     ('letra na tela, 3 frases ou mais', len(letra) >= 3), ('letra em ritmo de canto', all(b['ini'] - a['ini'] > .45 for a, b in zip(letra, letra[1:]))), ('traducao em todas as frases', bool(letra) and all(f.get('pt') for f in letra)), ('entrada da legenda definida', m.get('legenda') in ENTRADAS), ('corte para o Bruno entre 3,6 e 5 s, e nenhum depois', bool(k) and 3.6 <= k / fps <= 5 and not (grandes > k + 2).any()), ('Bruno imovel depois do corte', rosto < 2.5), ('ficha de vida completa', all(v.get(c) in o for c, o in OPCOES.items()) and len(v.get('cao', [])) == 2 and 'luz' in m), ('combinacao diferente das vizinhas', all(combo(fila[z]) != combo(m) for z in (pos - 1, (pos + 1) % len(fila)))),
     *[(n, x > lim) for n, (x, lim) in VIDA.items()]]
for n, ok in R: print('ok   ' if ok else 'FALHA', n)
print(f'corte {k / fps:.2f} s, movimento: Bruno {rosto:.2f}'); print('em volta:', ', '.join(f'{n} {x:.2f} (minimo {lim})' for n, (x, lim) in VIDA.items())); sys.exit(0 if all(o for _, o in R) else 1)
