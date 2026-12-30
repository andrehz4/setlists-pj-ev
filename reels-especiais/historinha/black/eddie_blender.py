"""Põe o Eddie de 29/12 na cena do Blender: corpo, cabeça nova e cabelo duro. quadro(q) atualiza tudo."""
import bpy, math, numpy as np
from mathutils import Matrix
from eddie_pose import Eddie, atua, ss, D

_E = None


def _pecas():
    ns = {}; exec(open(D + 'ver3d.py').read().split('if __name__')[0].replace("W='/private/tmp/claude-501/s/777613550293/scratchpad/eddie/tpose/'", 'W=%r' % D), ns); return ns


class Novo:
    def __init__(self, plano, loc, escala, giro=0):
        global _E
        _E = _E or Eddie(); self.E, self.plano = _E, plano; cena = bpy.context.scene.collection.objects
        r = self.raiz = bpy.data.objects.new('EddieNovo', None); cena.link(r); r.location = loc; r.scale = (escala,) * 3; r.rotation_euler[2] = giro
        ns = _pecas(); self.corpo = ns['malha']('cor3', ns['material']('cor', 'corpo-cor.jpg', 'corpoc-cor.jpg')); self.corpo.parent = r
        with bpy.data.libraries.load(D + 'cabeca-nova/cabeca-nova.blend') as (de, para): para.objects = [n for n in de.objects if n in ('Cabeca', 'Cilios', 'ControleRosto') or n.startswith(('olho', 'brilho', 'dente', 'gengiva', 'lingua', 'orelha'))]
        self.p = {o.name.split('.')[0]: o for o in para.objects}
        for o in para.objects: cena.link(o)
        self.cab, self.osso = self.p['Cabeca'], self.p['ControleRosto']; self.osso.parent = r
        b = bpy.data.materials[self.cab.data.materials[0].name].node_tree.nodes['Principled BSDF']; b.inputs['Subsurface Weight'].default_value = .2; b.inputs['Subsurface Radius'].default_value = (1, .35, .2); b.inputs['Subsurface Scale'].default_value = .004 * escala
        me = bpy.data.meshes.new('cabelo'); me.from_pydata(self.E.HX.tolist(), [], self.E.HF.tolist()); me.shade_smooth(); c = self.E.HC; c = np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
        me.attributes.new('cor', 'FLOAT_COLOR', 'POINT').data.foreach_set('color', np.c_[c, np.ones(len(c))].ravel().astype(np.float32)); self.cabelo = bpy.data.objects.new('cabelo', me); cena.link(self.cabelo); self.cabelo.parent = r
        m = bpy.data.materials.new('cabelo'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = .5; b.inputs['Coat Weight'].default_value = .08; b.inputs['Coat Roughness'].default_value = .3
        x = nt.nodes.new('ShaderNodeAttribute'); x.attribute_name = 'cor'; nt.links.new(x.outputs['Color'], b.inputs['Base Color']); me.materials.append(m)

    def quadro(self, q):
        g, m, r = atua(self.plano, q); Q, P = self.E.pose(g, m)
        for o, X, w in ((self.corpo, self.E.X, self.E.w), (self.cabelo, self.E.HX, self.E.hw)): o.data.vertices.foreach_set('co', self.E.pele(X, w, Q, P).ravel().astype(np.float32)); o.data.update()
        h = Matrix(Q['Head'].tolist()).to_4x4(); h.translation = (P['Head'] - Q['Head'] @ self.E.J['Head']).tolist(); self.osso.matrix_basis = h
        kb = self.cab.data.shape_keys.key_blocks; v = {k: x for k, x in r.items() if k in kb}; w = r['pisca']
        for l in ('Left', 'Right'): v['eyeBlink' + l] = max(0, 2 * w - 1); v['eyeBlink' + l + 'Meio'] = 2 * w if w < .5 else 2 - 2 * w
        for k in kb:
            if k.name != 'Basis': k.value = v.get(k.name, 0)
        f = float(ss(.05, .8, w) * (1 - ss(.05, .8, v['eyeBlinkLeft']))); self.cab.data.attributes['fecha'].data.foreach_set('value', np.full(len(self.cab.data.vertices), f, np.float32)); self.cab.data.update()
        for k in ('OlhoE', 'OlhoD'): self.osso.pose.bones[k].rotation_euler = (math.radians(r['olho'][0]), 0, math.radians(r['olho'][1]))
        bpy.context.view_layer.update()
