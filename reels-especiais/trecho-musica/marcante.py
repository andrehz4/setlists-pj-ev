"""Parte mais marcante segundo o publico: o grafico de "mais repetidos" do YouTube, no audio oficial de mesma duracao."""
import json, os, re, subprocess
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__))
def mapa(busca, dur):  # curva de 0 a 1 por segundo, ou None
    os.makedirs(AQUI + '/cache', exist_ok=True); p = AQUI + '/cache/publico-' + re.sub(r'[^a-z0-9]+', '-', busca.lower()) + '.json'
    if not os.path.exists(p):
        r = subprocess.run(['yt-dlp', '--skip-download', '--no-playlist', '--ignore-errors', '-J', f'ytsearch4:{busca} official audio'], capture_output=True, text=True, timeout=120); e = [x for x in json.loads(r.stdout or '{}').get('entries', []) if x]
        json.dump([{k: x.get(k) for k in ('id', 'title', 'duration', 'view_count', 'heatmap')} for x in e], open(p, 'w'))
    v = [x for x in json.load(open(p)) if x['heatmap'] and abs((x['duration'] or 0) - dur) <= 6]  # duracao diferente = outra versao, o tempo nao bate
    if not v: return None
    b = max(v, key=lambda x: x['view_count'] or 0); h = b['heatmap']; c = np.interp(np.arange(int(dur) + 1), [(z['start_time'] + z['end_time']) / 2 for z in h], [z['value'] for z in h])
    c[:15] = np.minimum(c[:15], np.median(c)); lo, hi = np.percentile(c, 5), c.max(); return {'video': b['id'], 'vistas': b['view_count'], 'curva': np.clip((c - lo) / (hi - lo + 1e-9), 0, 1)}  # o comeco sempre aparece alto: nao conta
