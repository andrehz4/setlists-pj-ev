# Separa as capas do inventário do IG (assets/ig/<id>.jpg) por quadro: assets/ig/categorias.json
import json, re, os
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R = os.path.abspath(os.path.join(H, '../../..'))
P = json.load(open(f'{H}/assets/ig/inventario.json'))['posts']
cap = {x.get('igPostId') for x in json.load(open(f'{R}/media/news/youtube-acervo/_capsula-queue.json'))}
pats = {'show': r'Show #\d', 'som': r'(?i)uma ia ouviu|som x letra|som e letra', 'quiz': r'(?i)quiz de quarta',
        'top5': r'(?i)top 5', 'decadas': r'(?i)4 décadas|quatro décadas', 'resumao': r'(?i)resum[ãa]o',
        'agenda': r'(?i)agenda', 'hti': r'(?i)hard to imagine', 'destaques': r'(?i)destaques da edi'}
cat = {k: [] for k in ['capsula', *pats]}
for p in sorted(P, key=lambda p: p['quando']):
    if p['id'] in cap: cat['capsula'].append(p['id']); continue
    for k, v in pats.items():
        if re.search(v, p['legenda']): cat[k].append(p['id']); break
json.dump(cat, open(f'{H}/assets/ig/categorias.json', 'w'), indent=1)
for k, v in cat.items(): print(k, len(v))
