"""Confere um GLB do Meshy antes de ir para o Blender. Uso: python3 -I conferir_glb.py arquivo.glb [--boneco]
Com --boneco cobra o que a cena precisa: até 300 mil faces, esqueleto, cinco dedos com três juntas em cada mão e movimento."""
import json, os, re, struct, sys

LIMITE_FACES = 300_000
DEDOS = ('Thumb', 'Index', 'Middle', 'Ring', 'Pinky')


def ler(caminho):
    with open(caminho, 'rb') as f:
        marca, _, total = struct.unpack('<4sII', f.read(12))
        if marca != b'glTF': raise ValueError('não é GLB')
        if total != os.path.getsize(caminho): raise ValueError('arquivo cortado: baixar de novo')
        tam, _ = struct.unpack('<II', f.read(8))
        return json.loads(f.read(tam))


def lado_da_imagem(caminho, g, img):
    """Largura e altura lidas do cabeçalho da textura embutida (PNG ou JPEG)."""
    v = g['bufferViews'][img['bufferView']]
    with open(caminho, 'rb') as f:
        f.seek(12); tam = struct.unpack('<I', f.read(4))[0]
        f.seek(12 + 8 + tam + 8 + v.get('byteOffset', 0)); b = f.read(v['byteLength'])
    if b[:4] == b'\x89PNG': return struct.unpack('>II', b[16:24])
    i = 2
    while i + 9 < len(b):
        if 0xC0 <= b[i + 1] <= 0xCF and b[i + 1] not in (0xC4, 0xC8, 0xCC):
            a, l = struct.unpack('>HH', b[i + 5:i + 9]); return l, a
        i += 2 + struct.unpack('>H', b[i + 2:i + 4])[0]
    return None


def medir(caminho):
    g = ler(caminho)
    faces = 0
    for m in g.get('meshes', []):
        for p in m['primitives']:
            ac = p['indices'] if 'indices' in p else p['attributes']['POSITION']
            faces += g['accessors'][ac]['count'] // 3
    ossos = {g['nodes'][j].get('name', '') for s in g.get('skins', []) for j in s['joints']}
    dedos = {}
    for lado in ('Left', 'Right'):
        dedos[lado] = {d: sum(bool(re.search(f'{lado}Hand{d}[123]$', o)) for o in ossos) for d in DEDOS}
    return dict(faces=faces, ossos=len(ossos), dedos=dedos,
                movimentos=[a.get('name', '?') for a in g.get('animations', [])],
                texturas=[lado_da_imagem(caminho, g, i) for i in g.get('images', []) if 'bufferView' in i])


def problemas(m):
    p = []
    if m['faces'] > LIMITE_FACES: p.append(f"{m['faces']} faces, o teto é {LIMITE_FACES}: reduzir no site")
    if not m['ossos']: p.append('sem esqueleto: fazer o Rig no site')
    else:
        for lado, ds in m['dedos'].items():
            falta = [d for d, n in ds.items() if n < 3]
            if falta: p.append(f'mão {lado}: dedo incompleto em {", ".join(falta)}')
    if not m['movimentos']: p.append('sem movimento no arquivo')
    if not m['texturas']: p.append('sem textura embutida')
    return p


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if a != '--boneco']
    if len(args) != 1: sys.exit(__doc__)
    m = medir(args[0])
    print(f"faces {m['faces']} | ossos {m['ossos']} | movimentos {len(m['movimentos'])} | texturas {m['texturas']}")
    ruins = problemas(m) if '--boneco' in sys.argv else []
    for r in ruins: print('PROBLEMA:', r)
    if '--boneco' in sys.argv and not ruins: print('OK: pode ir para o rosto')
    sys.exit(1 if ruins else 0)
