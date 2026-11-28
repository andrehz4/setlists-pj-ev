# acha.py full.raw clip.mp4 [fps=2] -> melhor deslocamento do clipe dentro do show (mesma transmissão)
import sys, subprocess
fps = 2; N = 144
full = open(sys.argv[1], "rb").read()
clip = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[2], "-vf", f"fps={fps},scale=16:9,format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout
F = [full[i:i + N] for i in range(0, len(full), N)]; C = [clip[i:i + N] for i in range(0, len(clip), N)]
# usa 30 quadros do meio do clipe
k0 = len(C) // 3; S = C[k0:k0 + 30]
best = []
for o in range(len(F) - len(S)):
    d = 0
    for j in range(0, 30, 3):
        a, b = F[o + j], S[j]
        d += sum(abs(x - y) for x, y in zip(a, b))
        if best and d > best[-1][0] * 3: break
    best.append((d, o)); best.sort(); best = best[:3]
for d, o in best:
    t = (o - k0) / fps
    print(f"clipe começa em {int(t//60)}:{t%60:04.1f} do show (dif {d})")
