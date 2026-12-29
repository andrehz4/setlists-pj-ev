"""Escreve as referencias da musica nos objetos da mesa, na perspectiva de cada um.
Uso: python mesa.py "BLACK" imagem.png [outras.png]   (altera no lugar; textos em ../musicas.json, campo "mesa", ou automaticos)"""
import json, os, sys
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
AQUI = os.path.dirname(os.path.abspath(__file__)); titulo, imagens = sys.argv[1], sys.argv[2:]
m = next((x for x in json.load(open(AQUI + '/../musicas.json'))['musicas'] if x['titulo'].lower() == titulo.lower()), {'titulo': titulo, 'disco': titulo, 'ano': ''})
txt = {'caderno': [f"{m['disco']}, {m['ano']}", m['titulo'], '(de novo)'], 'caneca': ['só mais', 'uma'], 'notebook': [m['disco'].upper().rstrip('.')], 'papel': ['PEARL', 'JAM'], **m.get('mesa', {})}
MAO, LET = 'PatrickHand-Regular.ttf', 'YanoneKaffeesatz.ttf'; E = 1536 / 1080
# objeto: cantos no quadro de 1080 (alto esq, alto dir, baixo dir, baixo esq), fonte, cor, forca
OBJ = {'caderno': ([(303, 1622), (462, 1643), (383, 1786), (212, 1760)], MAO, (28, 32, 58), .92), 'caneca': ([(603, 1507), (682, 1507), (682, 1588), (603, 1588)], LET, (24, 34, 66), .92),
       'notebook': ([(235, 1398), (468, 1428), (480, 1545), (258, 1518)], LET, (196, 216, 236), .85), 'papel': ([(131, 1786), (184, 1811), (137, 1856), (76, 1833)], LET, (28, 32, 58), .85)}
def folha(linhas, fonte, cor, prop):  # texto centrado que ocupa a folha toda
    h = 600; w = round(h * prop); f = lambda t: ImageFont.truetype(f'{AQUI}/fontes/{fonte}', t); t = 500
    def g(t):
        z = f(t)
        if fonte == LET: z.set_variation_by_axes([700])
        return z
    d = ImageDraw.Draw(Image.new('L', (1, 1)))
    while t > 20 and (max(d.textlength(l, font=g(t)) for l in linhas) > w * .94 or t * .92 * len(linhas) > h): t -= 6
    im = Image.new('RGBA', (w, h), cor + (0,)); d = ImageDraw.Draw(im); passo = t * .92
    for i, l in enumerate(linhas): d.text((w / 2, h / 2 + (i - (len(linhas) - 1) / 2) * passo), l, font=g(t), fill=cor + (255,), anchor='mm')
    return np.asarray(im).astype('float32')
for p in imagens:
    a = cv2.imread(p).astype('float32')
    for k, (q, fonte, cor, forca) in OBJ.items():
        q = np.float32(q) * E; prop = np.linalg.norm(q[1] - q[0]) / np.linalg.norm(q[3] - q[0]); f = folha(txt[k], fonte, cor, prop); h, w = f.shape[:2]
        n = max(1, round(h / np.linalg.norm(q[3] - q[0]) / 2)); f[..., 3] = cv2.GaussianBlur(f[..., 3], (0, 0), n * .8)
        w_ = cv2.warpPerspective(f[..., 3], cv2.getPerspectiveTransform(np.float32([(0, 0), (w, 0), (w, h), (0, h)]), q), (a.shape[1], a.shape[0]), flags=cv2.INTER_LINEAR) / 255 * forca
        a = a * (1 - w_[..., None]) + np.float32(cor[::-1]) * w_[..., None]
    cv2.imwrite(p, a.clip(0, 255).astype('uint8'))
