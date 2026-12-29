"""Bruno, o fã de fone: cabelo castanho bagunçado, flanela aberta, camiseta SMUFDPJ, sentado no tapete encostado na cama."""
import math, random
import bpy
from base import mat, malha, esfera_vf, elipse, tubo, vazio, loft
from cabeca import cabeca, forma, frente, LX, LY, LZ
from cabelo import perfil_mecha
from corpo import braco, texto_peito
from gente import caneca

PELE = (.62, .34, .20); CABELO = ((.055, .026, .012), (.085, .040, .018), (.125, .062, .027)); JEANS = (.045, .085, .19)


def xadrez(base):
    """Flanela por nós: faixas largas escuras e fio claro, pelas coordenadas do objeto."""
    m = mat('flanela', base, .95); nt = m.node_tree; n, l = nt.nodes, nt.links; co = n.new('ShaderNodeTexCoord'); sp = n.new('ShaderNodeSeparateXYZ'); l.new(co.outputs['Object'], sp.inputs[0])

    def conta(op, a, b=None):
        k = n.new('ShaderNodeMath'); k.operation = op
        for i, v in enumerate((a, b)):
            if v is None: continue
            if isinstance(v, (int, float)): k.inputs[i].default_value = v
            else: l.new(v, k.inputs[i])
        return k.outputs[0]

    def faixa(eixo, desloca, larg): return conta('LESS_THAN', conta('FRACT', conta('ADD', conta('MULTIPLY', eixo, 5.2), 10 + desloca)), larg)

    def mistura(fator, a, b):
        k = n.new('ShaderNodeMix'); k.data_type = 'RGBA'; l.new(fator, k.inputs[0])
        for i, v in ((6, a), (7, b)):
            if isinstance(v, tuple): k.inputs[i].default_value = (*v, 1)
            else: l.new(v, k.inputs[i])
        return k.outputs[2]

    x, z = sp.outputs[0], sp.outputs[2]; escuro = conta('MULTIPLY', conta('ADD', faixa(x, 0, .5), faixa(z, 0, .5)), .44)
    fio = conta('MULTIPLY', conta('MAXIMUM', faixa(x, .28, .07), faixa(z, .28, .07)), .55)
    l.new(mistura(fio, mistura(escuro, base, tuple(v * .10 for v in base)), (.80, .66, .42)), n['Principled BSDF'].inputs['Base Color'])
    return m


def aberta(nome, m, pai, aneis, vao, n=56):
    """Camisa sem a frente: anel com um vão (graus para cada lado do meio), com espessura de pano."""
    v = []; f = []; a0 = math.radians(-90 + vao); arco = 2 * math.pi - 2 * math.radians(vao)
    for z, rx, ry, dy in aneis: v += [(rx * math.cos(a0 + arco * i / n), ry * math.sin(a0 + arco * i / n) + dy, z) for i in range(n + 1)]
    for j in range(len(aneis) - 1): f += [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for i in range(n)]
    o = malha(nome, v, f, m, pai, sub=1); s = o.modifiers.new('p', 'SOLIDIFY'); s.thickness = .028; s.offset = 1
    return o


def bagunca(H):
    """Tufos curtos e tortos em volta da cabeça, com franja caindo para um lado."""
    r = random.Random(11); pf = perfil_mecha(.078); ms = [mat('cab', c, .55, .12) for c in CABELO]
    v, f = esfera_vf(lambda x, y, z: forma(x, y, z, 1.055), 64, 40, lambda x, y, z: (y > .05 and z > -.55) or z > .70); malha('touca', v, f, ms[0], H, sub=1)

    def tufo(d, rumo, comp, sobe, grosso):
        b = [c * .98 for c in forma(*d)]; no = d; pts = []
        for i in range(5):
            u = i / 4; pts.append(tuple(b[k] + rumo[k] * comp * u + no[k] * (.075 + sobe * u * (1 - .55 * u)) - (0, 0, .10 * comp * u * u)[k] for k in range(3)))
        tubo('tufo', r.choice(ms), H, pts, [.55 * grosso, 1.0 * grosso, 1.0 * grosso, .72 * grosso, .16], pf, res=5)

    for anel, (graus, q) in enumerate(((4, 4), (17, 9), (31, 14), (46, 18), (62, 20), (79, 20), (96, 17), (112, 12))):
        for i in range(q):
            a = 2 * math.pi * i / q + anel * .5 + r.uniform(-.12, .12); t = math.radians(graus + r.uniform(-5, 5)); d = (math.sin(t) * math.cos(a), math.sin(t) * math.sin(a), math.cos(t))
            if d[1] < -.28 and d[2] < .60 or d[1] < .05 and d[2] < .12: continue   # rosto livre
            ta = (math.cos(t) * math.cos(a), math.cos(t) * math.sin(a), -math.sin(t)); g = r.uniform(-.75, .75); lado = (-math.sin(a), math.cos(a), 0)
            tufo(d, tuple(ta[k] * math.cos(g) + lado[k] * math.sin(g) for k in range(3)), r.uniform(.24, .36), r.uniform(.05, .17), r.uniform(.95, 1.35))
    for i in range(8):   # franja
        x = -.62 + .17 * i; d = (x, -math.sqrt(max(.05, 1 - x * x - .60)), .775); tufo(d, (.42 + .1 * math.sin(i * 2.3), -.42, -.85), .27 + .08 * math.sin(i * 1.9 + 1), .07, 1.15)


def fone(H, cor):
    mp = mat('fone', (.80, .74, .62), .35, .4); ma = mat('espuma', (.05, .045, .045), .9); mc = mat('aro', cor, .35, .6)
    tubo('haste', mp, H, [(.69 * math.cos(a), .04, .03 + .77 * math.sin(a)) for a in [math.pi * i / 16 for i in range(17)]], [1] * 17, prof=.042)
    tubo('forro', ma, H, [(.655 * math.cos(a), .04, .03 + .73 * math.sin(a)) for a in [math.pi * (4 + i) / 16 for i in range(9)]], [.6] + [1.15] * 7 + [.6], prof=.045)
    for s in (-1, 1):
        elipse('espuma', ma, H, (.085, .20, .23), (s * .575, .0, -.03)); elipse('concha', mp, H, (.085, .175, .205), (s * .665, .0, -.03)); elipse('aro', mc, H, (.03, .115, .135), (s * .735, .0, -.03)); elipse('miolo', mp, H, (.03, .075, .09), (s * .75, .0, -.03))


def montar(loc, cor_flanela, estampa):
    """Devolve partes para a cena animar: corpo, tronco (respira), cabeca, olhos, palp, sobr, rosto(t)."""
    R = vazio('bruno', loc=loc); z = 1.60; C = vazio('bruno_corpo', R, (0, 0, z)); C.rotation_euler[0] = -.05; T = vazio('tronco', C)
    H, partes, mp = cabeca('bruno', C, PELE, (.14, .065, .02), (.035, .017, .009), (0, 0, 0), 'triste')
    bagunca(H); fone(H, cor_flanela)
    for s, b in zip((-1, 1), partes['sobr']): b.rotation_euler[1] = -s * .30; b.location.z = .215; b.scale = (1.05, 1, 1.25)
    boca = next(o for o in H.children if o.name.split('.')[0] == 'boca'); boca.scale.z = .35; boca.location.z = -.285 * .65
    loft('pescoco', mp, C, [(-.70, .15, .14, .03), (-.55, .125, .12, .03), (-.35, .13, .12, .03)])
    mc = mat('camiseta', (.045, .043, .048), .9); camisa = loft('camisa', mc, T, [(-.60, .165, .150, .02), (-.625, .24, .17, .01), (-.69, .325, .195, 0), (-.85, .335, .235, 0), (-1.10, .315, .235, 0), (-1.40, .33, .24, 0), (-1.46, .32, .23, 0)])
    if estampa: texto_peito(T, camisa, estampa, (.92, .84, .62), .165, -.845)
    mf = xadrez(cor_flanela); aberta('flanela', mf, T, [(-.585, .19, .17, .03), (-.63, .27, .19, .02), (-.70, .35, .215, .01), (-.86, .362, .255, 0), (-1.10, .355, .26, 0), (-1.38, .385, .28, 0), (-1.50, .395, .285, 0)], 54)
    for s in (-1, 1): tubo('gola', mf, T, [(s * .10, .16, -.545), (s * .19, .04, -.555), (s * .19, -.12, -.64), (s * .235, -.205, -.77)], [1, 1.1, 1.2, .35], prof=.042)
    mj = mat('jeans', JEANS, .9); mm = mat('meia', (.72, .68, .60), .95); loft('quadril', mj, C, [(-1.36, .30, .21, 0), (-1.45, .35, .25, 0), (-1.57, .30, .22, 0)])
    for s in (-1, 1):
        dy = -.08 if s > 0 else 0
        tubo('coxa', mj, C, [(s * .16, -.02, -1.43), (s * .40, -.28, -1.40), (s * .64, -.50, -1.38), (s * .60, -.66, -1.42), (s * .34, -.74 + dy, -1.45), (s * .02, -.76 + dy, -1.47)], [1.05, 1.08, 1.0, .95, .85, .75], prof=.155)
        elipse('pe', mm, C, (.19, .095, .095), (-s * .16, -.80 + dy, -1.49), (0, 0, s * .15))
    braco(C, mp, mf, -1, (-.55, -.12, -1.02), (-.53, -.50, -1.17), 'segura', True); braco(C, mp, mf, 1, (.55, -.12, -1.02), (.53, -.52, -1.10), 'segura', True)
    caneca(C, (.38, -.60, -1.08), (.80, .76, .68), .125, .25)

    def rosto(t):   # sobrancelha sobe quando a porta abre
        k = max(0, min(1, (t - 1.95) / .15)) - max(0, min(1, (t - 3.0) / .3)) if t else 0
        for b in partes['sobr']: b.location.z = .215 + .035 * k
    return dict(raiz=R, corpo=C, tronco=T, cabeca=H, z=z, rosto=rosto, **partes)
