"""Junta os quadros da abertura com título, legenda, voz e música. Uso: python monta_abertura.py saida/abertura.mp4"""
import os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
from onde import SAIDA

AQUI = os.path.dirname(os.path.abspath(__file__)); W, H, FPS = 1080, 1920, 24
PLANOS = [('A', 77), ('C', 68), ('B', 55)]
FONTES = '/Users/andrehz/Library/Fonts/'
LEGENDA = [  # inicio, fim, texto com *destaque*
    (.08, .75, '*Black*'), (.78, 1.9, 'do *Pearl Jam*'), (2.0, 3.16, 'é sobre *amar alguém*'), (3.2, 3.88, 'a ponto de'),
    (3.92, 5.33, '*torcer pela felicidade*'), (5.38, 6.03, 'dela,'), (6.08, 7.9, 'mesmo *longe de você*')]
MUSICA = os.environ.get('BLACK_WAV', '/Volumes/SSD Terra Gentil/setlists-pj-ev/musica-x-letra/audio/ten-1991/05-Black.wav')
AMARELO, CREME = (255, 200, 50), (255, 246, 224)


def avenir(t):
    return ImageFont.truetype('/System/Library/Fonts/Avenir Next.ttc', t, index=8)


def com_sombra(im, desenha):
    s = Image.new('RGBA', im.size); desenha(ImageDraw.Draw(s), (0, 0, 0, 200), 6)
    im.alpha_composite(s); desenha(ImageDraw.Draw(im), None, 0)


def titulo(im, t):
    if t > 3.2: return
    e = min(1, t / .18); e = e * (1 + .12 * (1 - e)); c = Image.new('RGBA', (900, 460)); d = ImageDraw.Draw(c)
    g = ImageFont.truetype(FONTES + 'Anton-Regular.ttf', 215); p = ImageFont.truetype(FONTES + 'Anton-Regular.ttf', 52)
    d.rounded_rectangle((325, 8, 575, 88), 6, fill=CREME); d.text((450, 47), 'PEARL JAM', font=p, fill=(20, 16, 14), anchor='mm')
    for dx, cor in ((7, (0, 0, 0, 220)), (0, CREME)): d.text((450 + dx, 205 + dx), 'BLACK', font=g, fill=cor, anchor='mm', stroke_width=5, stroke_fill=(0, 0, 0, 230))
    m = ImageFont.truetype(FONTES + 'PermanentMarker-Regular.ttf', 74); k = 'a história'[:max(0, int((t - .5) * 16))]
    x = 690 - m.getlength('a história') / 2; d.text((x, 345), k, font=m, fill=AMARELO, anchor='lm', stroke_width=5, stroke_fill=(0, 0, 0, 230))
    c = c.resize((max(1, int(900 * e)), max(1, int(460 * e)))); im.alpha_composite(c, ((W - c.width) // 2, 225 + (460 - c.height) // 2))


def legenda(im, t):
    for a, b, txt in LEGENDA:
        if not a <= t < b: continue
        f = avenir(74); partes = [(p, i % 2 == 1) for i, p in enumerate(txt.split('*')) if p]
        larg = sum(f.getlength(p) for p, _ in partes); x0 = (W - larg) / 2; y = 1400 + 14 * max(0, 1 - (t - a) / .1)

        def escreve(d, cor, desl):
            x = x0
            for p, forte in partes:
                d.text((x, y + desl), p, font=f, fill=cor or (AMARELO if forte else (255, 255, 255)), anchor='ls', stroke_width=5, stroke_fill=cor or (0, 0, 0, 235)); x += f.getlength(p)
        com_sombra(im, escreve)


def main(saida):
    total = sum(n for _, n in PLANOS); dur = total / FPS
    som = (f"[1:a]volume=1.0,apad,atrim=0:{dur},asplit=2[v][k];[2:a]atrim=0:{dur},asetpts=N/SR/TB,volume=0.55,afade=t=out:st={dur - .6}:d=0.6[m];"
           f"[m][k]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=350[mm];[v][mm]amix=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9[a]")
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-i', os.path.join(AQUI, 'som/voz-01.mp3'), '-i', MUSICA, '-filter_complex', som, '-map', '0:v', '-map', '[a]',
                           '-c:v', 'libx264', '-crf', '17', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', saida], stdin=subprocess.PIPE)
    i = 0
    for p, n in PLANOS:
        for q in range(n):
            im = Image.open(os.path.join(AQUI, os.environ.get('QUADROS') or SAIDA, f'q{p}', f'{q:04d}.png')).convert('RGBA').resize((W, H), Image.LANCZOS)
            titulo(im, i / FPS); legenda(im, i / FPS); ff.stdin.write(im.convert('RGB').tobytes()); i += 1
    ff.stdin.close(); sys.exit(ff.wait())


main(sys.argv[1])
