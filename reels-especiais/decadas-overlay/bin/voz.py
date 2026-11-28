# voz.py video inicio fim -> segmentos de voz (só tempos, sem texto) no tempo do original
import sys, subprocess, json, os, tempfile
v, a, b = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
d = tempfile.mkdtemp(); w = os.path.join(d, "a.wav")
subprocess.run(["ffmpeg", "-v", "error", "-ss", str(a), "-t", str(b - a), "-i", v, "-ac", "1", "-ar", "16000", w], check=True)
subprocess.run(["whisper-cli", "-m", "/Users/andrehz/.cache/hyperframes/whisper/models/ggml-small.bin", "-f", w, "-l", "en", "-oj", "-ml", "1", "-sow", "-of", os.path.join(d, "o"), "-np"], capture_output=True)
j = json.load(open(os.path.join(d, "o.json")))
ws = [(s["offsets"]["from"] / 1000 + a, s["offsets"]["to"] / 1000 + a) for s in j["transcription"] if s["text"].strip()]
# agrupa palavras em frases (pausa > 0.6 s)
fr = []
for s, e in ws:
    if fr and s - fr[-1][1] < 0.6: fr[-1][1] = e; fr[-1][2] += 1
    else: fr.append([s, e, 1])
f = lambda t: f"{int(t//60)}:{t%60:05.2f}"
print(" ".join(f"[{f(s)}-{f(e)} n{n}]" for s, e, n in fr))
