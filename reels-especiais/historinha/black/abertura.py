"""Abertura de Black em 3 planos. Uso: blender.sh abertura.py fotos | A|B|C quadro|inicio-fim"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pecas import *

args = sys.argv[sys.argv.index('--') + 1:]; plano = args[0]
MAO_ALTO = lambda s: ((s * .55, -.14, -.95), (s * .50, -.40, -.66), 'aberta')


def fotos():
    casos = [('casal', [('eddie', -.40, .25), ('ela', .42, -.25)], (.95, .42, .14)), ('ela', [('ela', 0, 0)], (.90, .62, .25)), ('praia', [('ela', -.40, .2), ('eddie', .42, -.1)], (.10, .45, .75))]
    for nome, gente, cor in casos:
        limpar(); s = render(620, 500, 32, fundo=tuple(c * .5 for c in cor))
        for t, x, g in gente: personagem(t, (x, 0, 0), g, 'rindo')
        caixa('f', mat('f', cor, .9), None, (12, .1, 12), (0, 2, 2), chanfro=0)
        luz('k', (-2, -4, 4), (0, 0, 2), 330, (1, .9, .75), 2); luz('f', (3, -4, 2), (0, 0, 2), 130, (1, .8, .6), 3)
        camera((0, -6, 2.25), (0, 0, 2.02), 62 if len(gente) > 1 else 74)
        s.render.filepath = os.path.join(SAIDA, f'foto-{nome}.png'); bpy.ops.render.render(write_still=True)


def plano_a():
    s = render(fundo=(.02, .03, .09)); parede((.022, .05, .17), 1.1)
    caixa('chao', mat('chao', (.02, .03, .09), .6), None, (12, 8, .1), (0, 0, -.05), chanfro=0)
    M = [(('casal', -1.02, 3.02, .05)), ('ela', 1.0, 3.05, -.06), ('praia', -1.12, 2.18, -.05), ('casal', 1.12, 2.2, .07), ('praia', .02, 3.42, .03), ('ela', -1.0, 1.4, .06), ('praia', 1.02, 1.38, -.04)]
    for i, (f, x, z, g) in enumerate(M):
        r = retrato(None, (x, 1.0, z), (0, g, 0), .66, .53, f'foto-{f}.png'); tinta(r, .74, .30, -.05, 14 + 5 * i, 44, .56, i)
    t = vazio('teto', loc=(0, .93, 4.02)); tinta(t, 5, 0, 0, 0, 50, .72, 99, passo=.13, tudo=False)
    mao = {k: ((k * .52, -.03, -1.05), (k * .345, -.375, -1.20), 'segura') for k in (-1, 1)}
    p = personagem('eddie', maos=mao, estampa='SMUFDPJ'); q = retrato(p['corpo'], (0, -.375, -1.22), (-.12, 0, 0), .60, .49, 'foto-casal.png')
    tinta(q, .68, .28, -.05, 46, 46, .50, 7, passo=.05)
    girar(p['cabeca'], [(0, 17, 0, 0), (16, 17, 0, 0), (32, 1, -4, 0), (90, 4, -5, 3)]); respirar(p, 100); piscar(p, [22, 66])
    for o in p['olhos']: girar(o, [(0, 14, 0, 0), (16, 14, 0, 0), (30, 0, 0, 0)])
    luz('k', (-2.6, -4, 4.6), (0, 0, 1.9), 330, (.80, .88, 1), 2); luz('q', (2.6, -3, 2.2), (0, 0, 1.6), 110, (1, .62, .36), 1.6)
    luz('r', (1.8, .85, 4.6), (0, 0, 2.2), 150, (.5, .68, 1), .8); luz('pd', (0, -2.6, 5.2), (0, 1, 2.6), 150, (.55, .7, 1), 2.5)
    c, m = camera((0, -5.6, 2.15), (0, 0, 2.12), 50); chave(c, 'location', 0, (0, -5.6, 2.15)); chave(c, 'location', 100, (.12, -4.75, 2.12))
    return s


def noite():
    caixa('ceu', mat('ceu', (.012, .035, .15), 1, emite=.55), None, (24, .1, 14), (0, 9, 4), chanfro=0)
    rnd = random.Random(3); m = mat('estrela', (1, 1, 1), emite=4)
    for i in range(90): elipse('e', m, None, (rnd.choice((.014, .02, .032)),) * 3, (rnd.uniform(-6, 6), 8.8, rnd.uniform(1.5, 9)), n=8)
    caixa('neve', mat('nv', (.25, .40, .75), .9), None, (24, 8.6, .1), (0, 5.4, .72), chanfro=0)


def plano_b():
    s = render(fundo=(.02, .04, .12)); noite(); parede((.50, .15, .035), 0, passo=.49, janela=(-.98, .98, 1.12, 3.62))
    p = personagem('eddie', (0, .85, 0), maos={1: MAO_ALTO(1)}, estampa='SMUFDPJ'); neve((-1.6, 1.6, .25, 4, 1, 4.4), 90, 60)
    girar(p['cabeca'], [(0, 4, 0, -7), (50, 7, -6, -3)]); respirar(p, 60); piscar(p, [24])
    luz('quente', (.4, -2.4, 2.6), (0, .8, 2.1), 210, (1, .56, .22), 1.6); luz('lua', (-2.6, 3.4, 4.6), (0, .85, 2.3), 420, (.40, .60, 1), 1)
    luz('int', (-1.5, -3, 4.5), (0, 0, 2.5), 120, (1, .7, .4), 2)
    c, m = camera((0, -4.9, 2.35), (0, .6, 2.28), 50); chave(c, 'location', 0, (0, -5.0, 2.35)); chave(c, 'location', 60, (0, -4.3, 2.35))
    return s


def plano_c():
    s = render(fundo=(.12, .05, .02)); noite(); parede((.62, .20, .05), 1.3, janela=(-.62, .62, 2.05, 3.85))
    e = personagem('eddie', (0, 2.35, .62)); neve((-1.5, 1.5, 1.6, 4, 1.5, 4.5), 50, 96); girar(e['cabeca'], [(0, 6, 0, 0), (90, 10, 6, 0)])
    conf = {'ela': (-.66, .42, {1: ((.52, -.20, -1.05), (.34, -.52, -1.12), 'solta')}), 'outro': (.68, -.42, {-1: ((-.52, -.20, -1.05), (-.34, -.52, -1.12), 'solta')})}
    for k, (t, (x, g, mm)) in enumerate(conf.items()):
        p = personagem(t, (x, .1, -.12), g, 'rindo', maos=mm)
        for q in range(0, 100, 7): girar(p['cabeca'], [(q + 3 * k, -6 if q // 7 % 2 else 3, 5 - 10 * k, 0)])
        respirar(p, 96, .03, 14)
    mt = mat('toalha', (.80, .68, .50), .8); caixa('mesa', mt, None, (2.5, .95, .10), (0, -.72, .98), chanfro=.04); caixa('saia', mt, None, (2.4, .85, .9), (0, -.72, .5))
    for x, c in ((-.62, (.75, .10, .07)), (.62, (.06, .32, .36))): loft('xic', mat('x', c, .3, .6), None, [(1.03, .075, .075, 0), (1.10, .10, .10, 0), (1.24, .105, .105, 0)]).location = (x, -.88, 0)
    loft('vela', mat('vela', (.95, .90, .78), .5, sss=.3), None, [(1.03, .06, .06, 0), (1.32, .055, .055, 0)]).location = (0, -.85, 0)
    ch = elipse('chama', mat('chama', (1, .55, .12), emite=14), None, (.028, .028, .065), (0, -.85, 1.40))
    for q in range(0, 100, 4): chave(ch, 'scale', q, (1, 1, 1 + .22 * math.sin(q * 1.7)))
    luz('vela', (0, -1.0, 1.62), (0, 0, 1), 32, (1, .55, .2), .1, 'POINT'); luz('k', (-2.4, -3.8, 4.4), (0, 0, 1.9), 300, (1, .74, .46), 2)
    luz('f', (2.6, -3.6, 2.6), (0, 0, 1.8), 130, (1, .66, .42), 2); luz('lua', (-1.6, 4.2, 4.6), (0, 2.3, 2.9), 330, (.42, .62, 1), 1); luz('ej', (0, 1.55, 3.6), (0, 2.35, 2.85), 26, (1, .6, .3), .5)
    c, m = camera((0, -5.4, 2.35), (0, 0, 2.12), 46); chave(c, 'location', 0, (0, -5.3, 2.35)); chave(c, 'location', 96, (0, -5.9, 2.45))
    return s


if plano == 'fotos': fotos()
else:
    limpar(); s = {'A': plano_a, 'B': plano_b, 'C': plano_c}[plano]()
    ini, _, fim = args[1].partition('-')
    if fim:
        s.frame_start, s.frame_end = int(ini), int(fim); s.render.use_overwrite = False
        s.render.filepath = os.path.join(SAIDA, f'q{plano}', ''); bpy.ops.render.render(animation=True)
    else: s.frame_set(int(ini)); s.render.filepath = os.path.join(SAIDA, f'prova-{plano}{ini}.png'); bpy.ops.render.render(write_still=True)
