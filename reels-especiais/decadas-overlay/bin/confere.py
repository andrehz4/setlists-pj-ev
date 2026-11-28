# confere.py <pasta> : folha do reel final (1 quadro a cada 0,5 s) + loudness por época
import json, sys, os, subprocess, re
D = sys.argv[1]; P = json.load(open(os.path.join(D, "plano.json")))
v = os.path.join(D, "saida", f"{P['nome']}-decadas-AO-VIVO.mp4")
subprocess.run(["python3", os.path.join(os.path.dirname(__file__), "folha.py"), v, "0", str(P["duracao"]), "0.5", os.path.join(D, "saida", "conferencia.jpg"), "21", "90"], check=True)
tr = [x["t"] for x in P["overlay"]["trocas"][:5]]
for i in range(4):
    a, b = tr[i], tr[i + 1]
    r = subprocess.run(["ffmpeg", "-nostats", "-ss", str(a), "-t", str(b - a), "-i", v, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    m = re.findall(r"I:\s+(-?[\d.]+) LUFS", r)
    print(f"época {i+1} {a}-{b}s ({b-a:.2f}s): {m[-1] if m else '?'} LUFS")
d = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", v], capture_output=True, text=True).stdout
print("duração", d.strip())
