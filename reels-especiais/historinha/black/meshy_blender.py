"""Põe o Eddie do Meshy na cena do Blender, com a mesma interface do eddie_blender.Novo: raiz e quadro(q)."""
import bpy, numpy as np
from eddie_meshy import Lite, olhos, atua, L

_E = None


class Novo:
    def __init__(self, plano, loc, escala, giro=0):
        global _E
        E = _E = _E or Lite(); self.E, self.plano = E, plano; cena = bpy.context.scene.collection.objects
        r = self.raiz = bpy.data.objects.new('EddieMeshy', None); cena.link(r); r.location = loc; r.scale = (escala,) * 3; r.rotation_euler[2] = giro
        me = bpy.data.meshes.new('eddie'); me.from_pydata(E.X.tolist(), [], E.F.tolist()); me.shade_smooth(); assert len(me.loops) == E.F.size
        u = E.uvl.reshape(-1, 2).copy(); u[:, 1] = 1 - u[:, 1]
        for n, v in (('pele', u), ('rosto', E.fuv[E.F].reshape(-1, 2))): me.uv_layers.new(name=n).data.foreach_set('uv', v.ravel().astype(np.float32))
        me.attributes.new('cara', 'FLOAT', 'POINT').data.foreach_set('value', E.cara.astype(np.float32)); self.o = bpy.data.objects.new('eddie', me); cena.link(self.o); self.o.parent = r
        self.img = bpy.data.images.new('olhos', 1024, 1024, alpha=True); self.img.alpha_mode = 'CHANNEL_PACKED'; me.materials.append(self._material(escala))

    def _material(self, escala):
        m = bpy.data.materials.new('eddie'); m.use_nodes = True; nt = m.node_tree; N, K = nt.nodes, nt.links; b = N['Principled BSDF']
        def tex(img, uv, dado=False):
            t = N.new('ShaderNodeTexImage'); t.image = img if not isinstance(img, str) else bpy.data.images.load(L + img, check_existing=True); t.interpolation = 'Cubic'
            if dado: t.image.colorspace_settings.name = 'Non-Color'
            x = N.new('ShaderNodeUVMap'); x.uv_map = uv; K.new(x.outputs[0], t.inputs[0]); return t
        ol = tex(self.img, 'rosto'); a = N.new('ShaderNodeAttribute'); a.attribute_name = 'cara'; f = N.new('ShaderNodeMath'); f.operation = 'MULTIPLY'; K.new(ol.outputs['Alpha'], f.inputs[0]); K.new(a.outputs['Fac'], f.inputs[1])
        x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; K.new(f.outputs[0], x.inputs[0]); K.new(tex('tex0-limpa.png', 'pele').outputs[0], x.inputs[6]); K.new(ol.outputs['Color'], x.inputs[7]); K.new(x.outputs[2], b.inputs['Base Color'])
        n = N.new('ShaderNodeNormalMap'); n.uv_map = 'pele'; n.inputs['Strength'].default_value = .8; K.new(tex('tex2.png', 'pele', True).outputs[0], n.inputs['Color']); K.new(n.outputs[0], b.inputs['Normal'])
        b.inputs['Roughness'].default_value = .58; b.inputs['Specular IOR Level'].default_value = .3; return m

    def quadro(self, q):
        g, m, r = atua(self.plano, q); Q, P = self.E.pose(g, m); self.o.data.vertices.foreach_set('co', self.E.pele(self.E.malha(r), self.E.w, Q, P).ravel().astype(np.float32)); self.o.data.update()
        self.img.pixels.foreach_set(olhos(r).ravel().astype(np.float32)); self.img.update(); bpy.context.view_layer.update()
