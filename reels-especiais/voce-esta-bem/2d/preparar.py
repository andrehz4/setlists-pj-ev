"""Le a musica na fila e prepara poster, vista da janela e um resumo para o quadro.sh. Uso: python preparar.py "Black" pasta"""
import json, os, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, '/Users/andrehz/Documents/Githubhz/estudio-animacao/reels-3d/formatos/esta-bem'); import artes
m = next(x for x in json.load(open(AQUI + '/../musicas.json'))['musicas'] if sys.argv[1].lower() in (x['titulo'].lower(), x['id'])); P = sys.argv[2]; p = {'artista': 'Pearl Jam', **m}
artes.poster(p, P + '/poster.png'); artes.janela(p, P + '/vista.png'); pal = m['pergunta'].split(); cortes = [(' '.join(pal[:i]), ' '.join(pal[i:])) for i in range(1, len(pal))]
a, b = min(cortes, key=lambda c: max(len(c[0]), len(c[1])) + (0 if c[0].endswith(',') else .5)) if len(m['pergunta']) > 22 else (pal[0], ' '.join(pal[1:]))
print('\t'.join([m['id'], m['titulo'], f'{a}|{b}', m['pergunta'], '' if m['id'] == 'black' else m['paleta']['parede'], m['clima']]))
