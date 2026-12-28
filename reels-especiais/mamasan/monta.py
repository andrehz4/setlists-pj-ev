# Monta o reel Mamasan. Uso: python monta.py [saida.mp4] [en]   (precisa de opencv, pillow, numpy e ffmpeg)
import json, random, subprocess, sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
if "en" in sys.argv[2:]: from cenas_en import *
else: from cenas import *
import fecho
AQUI = Path(__file__).parent; W, H, FPS = 1080, 1920, 30
SAIDA = sys.argv[1] if len(sys.argv) > 1 else str(AQUI / "saida/mamasan-teste.mp4")
Path(SAIDA).parent.mkdir(exist_ok=True); TMP = AQUI / "saida"
FONTE = str(Path.home() / "Library/Fonts/Anton-Regular.ttf")

def quadros(nome):  # clipe interpolado a 60 qps, para a câmera lenta não engasgar
    liso = TMP / f"liso-{Path(nome).stem}.mp4"; bruto = AQUI / "clipes" / nome
    if not liso.exists() or liso.stat().st_mtime < bruto.stat().st_mtime:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(bruto), "-an", "-vf",
          "minterpolate=fps=60:mi_mode=mci:mc_mode=aobmc:vsbmc=1", "-crf", "14", str(liso)], check=True)
    c = cv2.VideoCapture(str(liso)); fr = []
    while True:
        ok, q = c.read()
        if not ok: return fr
        fr.append(q)

ACERVO = {}
def fonte(nome):
    if nome not in ACERVO:
        for velho in list(ACERVO)[:-2]: del ACERVO[velho]  # 720p ocupa 1 GB por clipe
        ACERVO[nome] = [cv2.imread(str(AQUI / "clipes" / nome))] if nome.endswith("jpg") else quadros(nome)
    return ACERVO[nome]

def enquadra(img, z, cx, cy):  # zoom em subpixel: não treme
    h, w = img.shape[:2]; e = max(W / w, H / h) * z
    x = min(max(cx * w, W / 2 / e), w - W / 2 / e); y = min(max(cy * h, H / 2 / e), h - H / 2 / e)
    m = np.float32([[e, 0, W / 2 - x * e], [0, e, H / 2 - y * e]])
    return cv2.warpAffine(img, m, (W, H), flags=cv2.INTER_CUBIC if e > 1 else cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE)

def cena(c, t):
    nome, de, ate, ini, fim, z0, z1, cx, cy = c; p = min(max((t - ini) / (fim - ini), 0), 1)
    fr = fonte(nome); s = de + (ate - de) * p; k = min(max(int(round(s * 60)), 0), len(fr) - 1)
    s_ = p * p * (3 - 2 * p)
    img = enquadra(fr[k if len(fr) > 1 else 0], z0 + (z1 - z0) * s_, cx, cy)
    if ini == 6.2: img = cv2.addWeighted(img, .55, cv2.cvtColor(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY), cv2.COLOR_GRAY2BGR), .45, 0)
    if ini == 8.9: img = fita(img, t)
    return img

def fita(img, t):  # chuvisco de rebobinar
    r = np.random.default_rng(int(t * 1000)); b = img.copy()
    b[:, :, 2] = np.roll(b[:, :, 2], 14, 1); b[:, :, 0] = np.roll(b[:, :, 0], -14, 1)
    for _ in range(7):
        y = int(r.integers(0, H - 90)); a = int(r.integers(14, 90)); b[y:y + a] = np.roll(b[y:y + a], int(r.integers(-160, 160)), 1)
    y = int((t * 1900) % H); b[y:y + 46] = np.clip(b[y:y + 46].astype(int) + r.integers(0, 190, b[y:y + 46].shape[:2])[..., None], 0, 255)
    b[::4] = (b[::4] * .72).astype(np.uint8)
    return b

random.seed(7)
CONFETE = [(random.random(), random.uniform(-1, 1), random.uniform(.10, .24), random.uniform(9, 20), random.random() * 6.28,
            random.choice([(70, 190, 245), (120, 220, 255), (60, 160, 230), (235, 240, 245)])) for _ in range(150)]
def confete(img, t):
    for x, y, v, tam, f, cor in CONFETE:
        yy = ((y + v * t) % 1.15 - .08) * H; xx = (x + .03 * np.sin(t * 1.7 + f)) * W; g = np.degrees(t * 2.6 + f)
        cx = cv2.boxPoints(((xx, yy), (tam * 1.7, tam * abs(np.cos(t * 4 + f)) + 1), g)); cv2.fillPoly(img, [(cx * 8).astype(np.int32)], cor, cv2.LINE_AA, 3)
    return img

def texto(txt, corpo, cor, fundo=None):
    f = ImageFont.truetype(FONTE, corpo); x0, y0, x1, y1 = f.getbbox(txt, stroke_width=0 if fundo else 7)
    im = Image.new("RGBA", (x1 - x0 + 56, y1 - y0 + 44), fundo or (0, 0, 0, 0))
    ImageDraw.Draw(im).text((28 - x0, 22 - y0), txt, font=f, fill=cor, stroke_width=0 if fundo else 7, stroke_fill=(12, 14, 20))
    return np.array(im)

def cola(img, rgba, cy, alfa=1.0, escala=1.0):
    if escala != 1: rgba = cv2.resize(rgba, None, fx=escala, fy=escala, interpolation=cv2.INTER_AREA)
    h, w = rgba.shape[:2]; x, y = (W - w) // 2, int(cy - h / 2); a = rgba[..., 3:] / 255 * alfa
    img[y:y + h, x:x + w] = (img[y:y + h, x:x + w] * (1 - a) + rgba[..., 2::-1] * a).astype(np.uint8)

def legendas():
    fala, sai = json.load(open(AQUI / PASTA_VOZ / "palavras.json")), []
    for n, (ini, v) in VOZ.items():
        k = 0
        for q in LINHAS[n]:
            g = fala[str(n)][k:k + abs(q)]; k += abs(q)
            if q > 0: sai.append([ini + g[0][1] / v, ini + g[-1][2] / v + .12, texto(" ".join(w[0] for w in g).upper().strip(",."), 84, (255, 255, 255))])
        assert k == len(fala[str(n)]), f"fala {n}: {k} de {len(fala[str(n)])}"
    for a, b in zip(sai, sai[1:]): a[1] = min(a[1], b[0])
    return sai

def som():
    ent, fl, mix = [], [], []
    def poe(arq, filtro, ini):
        k = len(ent) // 2; ent.extend(["-i", str(arq)]); ms = int(ini * 1000)
        fl.append(f"[{k}:a]aresample=48000,aformat=channel_layouts=stereo,{filtro},adelay={ms}|{ms}[a{k}]"); return f"[a{k}]"
    vol = "0"
    for (t0, g0), (t1, g1) in zip(VOLUME, VOLUME[1:]): vol += f"+between(t,{t0},{t1 - .0001})*({g0}+({g1 - g0})*(t-{t0})/{t1 - t0})"
    mus = [poe(AQUI / "som/alive.m4a", f"atrim={d}:{d + s - e},asetpts=PTS-STARTPTS,afade=t=in:d=0.04,afade=t=out:st={s - e - .08}:d=0.08", e) for d, e, s in MUSICA]
    for n, (ini, v) in VOZ.items(): mix.append(poe(AQUI / PASTA_VOZ / f"0{n}.mp3", f"atempo={v},volume=1.9", ini))
    for nome, de, dura, ini, g in EFEITOS: mix.append(poe(AQUI / f"som/{nome}.mp3", f"atrim={de}:{de + dura},asetpts=PTS-STARTPTS,afade=t=out:st={dura - .25}:d=0.25,volume={g}", ini))
    for nome, ini, fim, g in AMBIENTE: mix.append(poe(AQUI / f"clipes/{nome}", f"atrim=0:{fim - ini},asetpts=PTS-STARTPTS,afade=t=out:st={fim - ini - .5}:d=0.5,volume={g}", ini))
    fc = ";".join(fl) + f";{''.join(mus)}amix={len(mus)}:normalize=0,volume='{vol}':eval=frame[m];[m]{''.join(mix)}amix={len(mix) + 1}:normalize=0,alimiter=limit=0.9:level=0,apad,atrim=0:{TOTAL},loudnorm=I=-14:TP=-1.5:LRA=11[s]"
    subprocess.run(["ffmpeg", "-v", "error", "-y", *ent, "-filter_complex", fc, "-map", "[s]", "-ar", "48000", str(TMP / "som.wav")], check=True)

som(); LEG = legendas(); PL = [(a, b, texto(t, 58, (20, 22, 28), (246, 236, 214, 255))) for a, b, t in PLACAS]
PECAS = [(fecho.selo(), 640, .1), (texto(PERGUNTA[0], 104, (255, 255, 255)), 1075, .35),
         (texto(PERGUNTA[1], 84, (255, 205, 40)), 1215, .5), (texto("@SMUFDPJ", 62, (20, 22, 28), (246, 236, 214, 255)), 1375, .7)]
ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-i", str(TMP / "som.wav"),
  "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k", "-shortest", "-movflags", "+faststart", SAIDA], stdin=subprocess.PIPE)
for q in range(int(TOTAL * FPS)):
    t = q / FPS; i = max(k for k, c in enumerate(CENAS) if c[3] <= t + 1e-6); img = cena(CENAS[i], t)
    dt = t - CENAS[i][3]
    if i and dt < .27 and CENAS[i][3] not in CORTE_SECO: img = cv2.addWeighted(cena(CENAS[i - 1], t), 1 - dt / .27, img, dt / .27, 0)
    if t > 67.5: img = confete(img.copy(), t)
    for a, b, p in PL:
        if a <= t < b: cola(img, p, 300, min((t - a) / .15, (b - t) / .15, 1))
    for a, b, p in LEG:
        if a <= t < b: cola(img, p, 1400, 1, min(1, .86 + (t - a) * 1.6))
    if t >= FECHO: img = fecho.aplica(img, t - FECHO, cola, PECAS)
    if t > TOTAL - .6: img = (img * ((TOTAL - t) / .6)).astype(np.uint8)
    ff.stdin.write(img.astype(np.uint8).tobytes())
ff.stdin.close(); ff.wait(); print("pronto", SAIDA)
