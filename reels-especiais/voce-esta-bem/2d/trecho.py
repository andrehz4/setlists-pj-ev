"""Escolhe o trecho com o modulo reels-especiais/trecho-musica e grava em ../som/musicas-locais.json.
Uso: python trecho.py <id> [numero da lista]. Escolher um numero fixa o trecho; sem numero, usa o fixo ou o primeiro."""
import json, os, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI + '/../../trecho-musica')
from achar import achar, hora, lista
p = AQUI + '/../som/musicas-locais.json'; d = json.load(open(p)); ide = sys.argv[1]; m = d[ide]; n = int(sys.argv[2]) if len(sys.argv) > 2 else 0
if m.get('fixo') and not n and os.path.exists(m.get('voz', '')): print(ide, 'trecho fixo em', hora(m['momento'])); sys.exit()
tit = next(z['titulo'] for z in json.load(open(AQUI + '/../musicas.json'))['musicas'] if z['id'] == ide); a = achar(m['arquivo'], 'Pearl Jam ' + tit); lista(a)
if not a['frases']: sys.exit(ide + ': nenhum comeco de frase na janela')
o = a['frases'][max(1, n) - 1]; d[ide] = {'arquivo': m['arquivo'], 'momento': o['momento'], 'frase': o, 'pico': a['pico'], 'inicio': a['inicio'], 'voz': a['voz'], 'instrumental': a['instrumental'], 'fixo': bool(n)}
json.dump(d, open(p, 'w'), ensure_ascii=False, indent=1); print('escolhido', hora(o['momento']))
