"""Abertura de Black com o Eddie de 29/12. Uso: blender.sh abertura_nova.py fotos | A|B|C quadro,quadro|inicio-fim [pasta]"""
import os, sys
AQUI_ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI_)
MESHY = os.environ.get('BONECO') == 'meshy'; PASTA = 'meshy' if MESHY else 'novo'   # BONECO=meshy usa o Eddie do Meshy
import pecas
pecas.SAIDA = os.path.join(AQUI_, 'saida', PASTA); os.makedirs(pecas.SAIDA, exist_ok=True)
exec(open(os.path.join(AQUI_, 'abertura.py')).read().split("\nif plano == 'fotos'")[0])
SAIDA = pecas.SAIDA
if MESHY: from meshy_blender import Novo
else: from eddie_blender import Novo
antigo, novos = personagem, []


def novo(plano, *a, **k): e = Novo(plano, *a, **k); novos.append(e); return e


def personagem(tipo, loc=(0, 0, 0), giro=0, humor='triste', maos=None, estampa=None):
    if tipo != 'eddie': return antigo(tipo, loc, giro, humor, maos, estampa)
    if humor == 'rindo': e = novo('F', (loc[0], loc[1], .72), 1.95, giro)
    else: e = novo('C', (loc[0], loc[1], 1.25), 1.95)
    return dict(raiz=e.raiz, corpo=e.raiz, cabeca=vazio('nada'), olhos=[], palp=[], sobr=[])


def plano_a():
    s = render(fundo=(.02, .03, .09)); parede((.022, .05, .17), 1.1)
    M = [('casal', -1.02, 3.02, .05), ('ela', 1.0, 3.05, -.06), ('praia', -1.12, 2.18, -.05), ('casal', 1.12, 2.2, .07), ('praia', .02, 3.42, .03), ('ela', -1.0, 1.4, .06), ('praia', 1.02, 1.38, -.04)]
    for i, (f, x, z, g) in enumerate(M):
        r = retrato(None, (x, 1.0, z), (0, g, 0), .66, .53, f'foto-{f}.png'); tinta(r, .74, .30, -.05, 14 + 5 * i, 44, .56, i)
    t = vazio('teto', loc=(0, .93, 4.02)); tinta(t, 5, 0, 0, 0, 50, .72, 99, passo=.13, tudo=False)
    e = novo('A', (0, 0, .94), 1.7); q = retrato(e.raiz, (0, -.292, .055), (-.10, 0, 0), .42, .33, 'foto-casal.png'); q.scale = (.85,) * 3
    tinta(q, .48, .20, -.05, 46, 46, .36, 7, passo=.04)
    luz('k', (-2.6, -4, 4.6), (0, 0, 2.1), 330, (.80, .88, 1), 2); luz('q', (2.6, -3, 2.2), (0, 0, 1.8), 110, (1, .62, .36), 1.6)
    luz('r', (1.8, .85, 4.6), (0, 0, 2.2), 150, (.5, .68, 1), .8); luz('pd', (0, -2.6, 5.2), (0, 1, 2.6), 150, (.55, .7, 1), 2.5)
    c, m = camera((0, -5.6, 2.15), (0, 0, 2.12), 50); chave(c, 'location', 0, (0, -5.6, 2.15)); chave(c, 'location', 100, (.12, -4.75, 2.12)); return s


def plano_b():
    s = render(fundo=(.02, .04, .12)); noite(); parede((.50, .15, .035), 0, passo=.49, janela=(-.98, .98, 1.12, 3.62))
    novo('B', (-.20, .85, .85), 2.2); neve((-1.6, -.72, .22, .40, 1.3, 4.6), 10, 60); neve((-1.8, 1.8, 1.6, 4, 1, 4.4), 90, 60, 2)
    luz('quente', (.4, -2.4, 2.6), (0, .8, 2.3), 210, (1, .56, .22), 1.6); luz('lua', (-2.6, 3.4, 4.6), (0, .85, 2.5), 420, (.40, .60, 1), 1)
    luz('int', (-1.5, -3, 4.5), (0, 0, 2.5), 120, (1, .7, .4), 2)
    c, m = camera((0, -4.9, 2.35), (0, .6, 2.28), 50); chave(c, 'location', 0, (0, -5.0, 2.35)); chave(c, 'location', 60, (0, -4.3, 2.35)); return s


def fotografa(s, q, arq):
    s.frame_set(q); [e.quadro(q) for e in novos]; s.render.filepath = arq; r0(write_still=True); print('QUADRO', plano, q, flush=True)


r0 = bpy.ops.render.render
if plano == 'fotos':
    class Ops:   # a foto antiga chama render direto: antes dela, põe o Eddie na pose
        def __call__(self, **k): [e.quadro(0) for e in novos]; r0(**k); novos.clear()
    src = open(os.path.join(AQUI_, 'abertura.py')).read(); src = src[src.index('def fotos'):src.index('def plano_a')].replace('bpy.ops.render.render(', 'FOTO(').replace("('eddie', -.40, .25)", "('eddie', -.58, .12)").replace("('eddie', .42, -.1)", "('eddie', .58, -.12)"); FOTO = Ops(); exec(src); fotos()
else:
    limpar(); s = {'A': plano_a, 'B': plano_b, 'C': plano_c}[plano](); prova = '-' not in args[1]
    s.render.use_persistent_data = False; pasta = os.path.join(SAIDA, 'prova' if prova else f'q{plano}'); os.makedirs(pasta, exist_ok=True)
    ini, _, fim = args[1].partition('-'); qs = map(int, args[1].split(',')) if prova else range(int(ini), int(fim) + 1)
    for q in qs:
        arq = os.path.join(pasta, f'{plano}{q:03d}.png' if prova else f'{q:04d}.png')
        if prova or not os.path.exists(arq): fotografa(s, q, arq)
