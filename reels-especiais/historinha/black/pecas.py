"""Peças da história de Black: porta-retratos, tinta preta que escorre, atuação e janela."""
import sys, os, math, random
NUCLEO = os.environ.get('R3D_NUCLEO', '/Users/andrehz/Documents/Githubhz/estudio-animacao/reels-3d/nucleo')
sys.path.insert(0, NUCLEO)
import bpy
from base import *
from corpo import personagem

AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI)
from onde import SAIDA


def foto_mat(img):
    m = mat('foto', (1, 1, 1), .5); nt = m.node_tree
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.join(SAIDA, img), check_existing=True)
    nt.links.new(t.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color'])
    return m


def retrato(pai, loc, rot, w, h, img, madeira=(.30, .13, .05)):
    R = vazio('retrato', pai, loc); R.rotation_euler = rot; b = .05; mm = mat('madeira', madeira, .5, .2)
    for x, z, l, a in ((0, h / 2, w + 2 * b, b), (0, -h / 2, w + 2 * b, b), (-w / 2 - b / 2, 0, b, h), (w / 2 + b / 2, 0, b, h)):
        caixa('mold', mm, R, (l, .06, a), (x, 0, z), chanfro=.012)
    o = malha('foto', [(-w / 2, -.005, -h / 2), (w / 2, -.005, -h / 2), (w / 2, -.005, h / 2), (-w / 2, -.005, h / 2)], [(0, 1, 2, 3)], foto_mat(img), R, liso=False)
    uv = o.data.uv_layers.new()
    for i, c in enumerate(((0, 0), (1, 0), (1, 1), (0, 1))): uv.data[i].uv = c
    return R


def tinta(pai, w, topo, y, ini, dur, comp, semente, passo=.055, tudo=True):
    """Gotas grossas lado a lado; cada uma estica para baixo com chave de forma."""
    rnd = random.Random(semente); n = max(3, round(w / passo)); r = w / n * .78
    m = bpy.data.materials.get('tinta_preta') or mat('tinta_preta', (.002, .002, .003), .22, .7)
    for i in range(n):
        x = -w / 2 + w * (i + .5) / n; L = comp * (rnd.uniform(.92, 1.0) if tudo else rnd.uniform(.25, 1))
        rr = r * rnd.uniform(.9, 1.15)
        v, f = esfera_vf(lambda a, b, c: (a * rr, b * rr * .55, c * rr), 20, 14)
        o = malha('gota', v, f, m, pai); o.location = (x, y, topo)
        o.shape_key_add(name='base'); k = o.shape_key_add(name='desce')
        for p, q in zip(k.data, v): p.co = (q[0] * (.8 if q[2] < 0 else 1), q[1], q[2] - (L if q[2] < .001 else 0))
        t0 = ini + rnd.uniform(0, dur * .45)
        for q, val in ((t0, 0), (t0 + dur * rnd.uniform(.5, .9), 1)): k.value = val; k.keyframe_insert('value', frame=q)
        for q, e in ((t0 - 4, .01), (t0, 1)): o.scale = (e,) * 3; o.keyframe_insert('scale', frame=q)


def piscar(p, quadros):
    for o in p['palp']:
        a = o.rotation_euler.x
        for q in quadros:
            for d, v in ((-2, a), (0, math.radians(36)), (1, math.radians(36)), (4, a)):
                o.rotation_euler.x = v; o.keyframe_insert('rotation_euler', index=0, frame=q + d)


def girar(o, chaves):
    """chaves: (quadro, x, y, z) em graus."""
    for q, x, y, z in chaves:
        o.rotation_euler = (math.radians(x), math.radians(y), math.radians(z)); o.keyframe_insert('rotation_euler', frame=q)


def respirar(p, fim, forca=.012, periodo=60):
    c = p['corpo']; z = c.location.z
    for q in range(0, fim + periodo, periodo // 2):
        c.location.z = z + (forca if (q // (periodo // 2)) % 2 else 0); c.keyframe_insert('location', index=2, frame=q)


def parede(cor, y, larg=9, alt=7, passo=.62, janela=None):
    """Ripas verticais. janela = (x0, x1, z0, z1) abre o vão e põe o caixilho."""
    m = mat('parede', cor, .8); n = 2 * int(larg / passo / 2); larg = n * passo
    for i in range(n):
        x = -larg / 2 + passo * (i + .5); a = x - passo / 2 + .008; b = x + passo / 2 - .008
        if janela and b > janela[0] and a < janela[1]:
            caixa('r', m, None, (b - a, .12, janela[2]), (x, y, janela[2] / 2), chanfro=.015)
            caixa('r', m, None, (b - a, .12, alt - janela[3]), (x, y, (alt + janela[3]) / 2), chanfro=.015)
        else: caixa('r', m, None, (b - a, .12, alt), (x, y, alt / 2), chanfro=.015)
    if janela:
        x0, x1, z0, z1 = janela; mc = mat('caixilho', (.55, .24, .08), .5, .2); xm, zm = (x0 + x1) / 2, (z0 + z1) / 2
        for t, l in (((x1 - x0 + .3, .24, .15), (xm, z0)), ((x1 - x0 + .3, .24, .15), (xm, z1)), ((.15, .24, z1 - z0), (x0, zm)), ((.15, .24, z1 - z0), (x1, zm))):
            caixa('cx', mc, None, t, (l[0], y - .04, l[1]))


def neve(area, n, fim, semente=1, queda=.9):
    """area = (x0, x1, y0, y1, z0, z1); queda em unidades por segundo."""
    rnd = random.Random(semente); m = mat('neve', (.9, .95, 1), .6, emite=.6)
    for i in range(n):
        x, y, z = rnd.uniform(*area[:2]), rnd.uniform(*area[2:4]), rnd.uniform(*area[4:]); d = queda * fim / 24 * rnd.uniform(.7, 1.3)
        o = elipse('floco', m, None, (rnd.uniform(.012, .028),) * 3, (x, y, z + d / 2), n=10)
        o.keyframe_insert('location', frame=0); o.location = (x + rnd.uniform(-.2, .2), y, z - d / 2); o.keyframe_insert('location', frame=fim)
        for c in curvas(o):
            for k in c.keyframe_points: k.interpolation = 'LINEAR'


def curvas(o):
    a = o.animation_data.action
    return a.fcurves if hasattr(a, 'fcurves') else [c for l in a.layers for s in l.strips for b in s.channelbags for c in b.fcurves]
