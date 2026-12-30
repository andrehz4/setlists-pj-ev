"""Lê o Eddie do Meshy (GLB) sem Blender: malha, UV e texturas em saida/eddie-tpose/meshy/lite/. Eixos do glTF (y pra cima) viram os nossos (z pra cima, -y = frente)."""
import json, os, struct
import cv2
import numpy as np
L = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'saida', 'eddie-tpose', 'meshy', 'lite', '')


def le(arq):
    b = open(arq, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; g = json.loads(b[20:20 + n]); bin_ = b[28 + n:]
    def acc(i):
        a = g['accessors'][i]; v = g['bufferViews'][a['bufferView']]; t = {5126: '<f4', 5125: '<u4', 5123: '<u2'}[a['componentType']]; k = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]
        return np.frombuffer(bin_, t, a['count'] * k, v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, k)
    return g, bin_, acc


if __name__ == '__main__':
    g, bin_, acc = le(L + 'eddie-lite.glb'); print({k: len(v) if isinstance(v, list) else v for k, v in g.items()}); print(g['nodes'], g['materials'])
    p = g['meshes'][0]['primitives'][0]; X = acc(p['attributes']['POSITION']).astype(float); uv = acc(p['attributes']['TEXCOORD_0']).astype(float); F = acc(p['indices']).reshape(-1, 3).astype(int)
    for i, im in enumerate(g['images']):
        v = g['bufferViews'][im['bufferView']]; o = v.get('byteOffset', 0); open(L + f'tex{i}.' + im['mimeType'].split('/')[1].replace('jpeg', 'jpg'), 'wb').write(bin_[o:o + v['byteLength']]); print(i, im.get('name'), im['mimeType'], v['byteLength'])
    X = np.stack([X[:, 0], -X[:, 2], X[:, 1]], 1); im = cv2.imread(L + 'tex0.jpg')[..., ::-1] / 255.; q = np.clip((uv * len(im)).astype(int), 0, len(im) - 1); np.savez(L + 'cru.npz', X=X, F=F, uv=uv, cor=im[q[:, 1], q[:, 0]]); print(X.shape, F.shape, X.min(0), X.max(0))
