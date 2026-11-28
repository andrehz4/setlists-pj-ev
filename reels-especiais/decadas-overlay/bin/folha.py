# folha.py video inicio fim passo saida.jpg [colunas] [largura] [cx,cy,h recorte opcional]
import sys, subprocess, os, tempfile, glob
from PIL import Image, ImageDraw, ImageFont
v, a, b, p, o = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]), sys.argv[5]
c = int(sys.argv[6]) if len(sys.argv) > 6 else 10
w = int(sys.argv[7]) if len(sys.argv) > 7 else 192
crop = sys.argv[8] if len(sys.argv) > 8 else None
d = tempfile.mkdtemp()
vf = f"fps=1/{p}"
if crop:
    cx, cy, h = map(float, crop.split(","))
    vf = f"crop=ih*{h}*9/16:ih*{h}:iw*{cx}-ih*{h}*9/32:ih*{cy}-ih*{h}/2," + vf
vf += f",scale={w}:-2"
subprocess.run(["ffmpeg", "-v", "error", "-ss", str(a), "-t", str(b - a), "-i", v, "-vf", vf, "-q:v", "4", os.path.join(d, "%04d.jpg")], check=True)
fs = sorted(glob.glob(os.path.join(d, "*.jpg")))
im0 = Image.open(fs[0]); W, H = im0.size
r = (len(fs) + c - 1) // c
sh = Image.new("RGB", (W * c, H * r))
dr = ImageDraw.Draw(sh)
try:
    ft = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 16 if W>100 else 10)
except Exception:
    ft = None
for i, f in enumerate(fs):
    x, y = (i % c) * W, (i // c) * H
    sh.paste(Image.open(f), (x, y))
    t = a + i * p
    lab = f"{int(t//60)}:{t%60:04.1f}" if W>100 else f"{t%60:04.1f}"
    dr.rectangle([x, y, x + (62 if W>100 else 34), y + (18 if W>100 else 11)], fill=(0, 0, 0))
    dr.text((x + 2, y), lab, fill=(255, 255, 0), font=ft)
sh.save(o, quality=80)
print(o, sh.size, len(fs))
