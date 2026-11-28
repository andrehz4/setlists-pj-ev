# monta.py <pasta>  : spec.json -> plano.json (mesmo tempo do molde Hail, Hail) e copia o gera.py
import json, sys, os, shutil
D = sys.argv[1]; S = json.load(open(os.path.join(D, "spec.json")))
G, RP, Q = 4.35, 0.95, 0.96
E = S["eras"]
for e in E: e.setdefault("dur", 7.0)
def base(e, **k):
    p = {"src": e["src"], "cx": e["cx"], "cy": e.get("cy", 0.5), "h": e.get("h", 1.0), "deint": e.get("deint", False)}
    p.update(k); return p
def sub(e, o, **k):
    p = base(e); p.update({x: o[x] for x in ("cx", "cy", "h", "src") if x in o}); p.update(k); return p
video, audio, trocas = [], [], []
gd = [1.09, 1.09, 1.09, 1.08]
for e, d in zip(E, gd): video.append(sub(e, e["gancho"], ss=e["gancho"]["ss"], dur=d))
t = G; ats = []
for i, e in enumerate(E):
    ats.append(t); trocas.append({"t": round(t, 2), "ep": i})
    if e.get("pecas"):
        for pc in e["pecas"]: video.append(sub(e, pc, ss=pc["ss"], dur=pc["dur"]))
    else: video.append(base(e, ss=e["ss"], dur=e["dur"]))
    t += e["dur"]
TR = t; total = round(TR + 3 * RP + Q + 2.64 + 2.5, 2)
for i, e in enumerate(E):
    trocas.append({"t": round(TR + i * RP, 2), "ep": i, "rapido": True, **({"tudo": True} if i == 0 else {})})
    r = e.get("rapido") or {}
    if i < 3: video.append(sub(e, r, ss=r.get("ss", e["ss"]), dur=RP))
    else:
        ss = r.get("ss", e["ss"] + (TR + 3 * RP - ats[3]))
        video.append(sub(e, r, ss=ss, dur=round(total - TR - 3 * RP, 2)))
e0 = E[0]
audio.append({"src": e0["src"], "ss": round(e0["ss"] - G, 2), "dur": round(G + e0["dur"], 2), "at": 0.0, "baixo": {"ate": round(G - 0.2, 2), "vol": 0.18}})
for i in (1, 2): audio.append({"src": E[i]["src"], "ss": E[i]["ss"], "dur": E[i]["dur"], "at": round(ats[i], 2)})
audio.append({"src": E[3]["src"], "ss": E[3]["ss"], "dur": round(total - ats[3], 2), "at": round(ats[3], 2), "fade": 2.5})
for a, e in zip(audio, E):
    if e.get("asrc"): a["src"] = e["asrc"]
pq = round(TR + 3 * RP + Q, 2)
P = {"nome": S["nome"], "duracao": total, "xfade": 0.2, "video": video, "audio": audio,
     "voz": {"arq": "/Users/andrehz/Documents/Githubhz/setlists-pj-ev/reels-especiais/better-man-decadas/saida/voz-gancho.mp3", "at": 0.12, "tempo": 1.05, "vol": 1.3},
     "overlay": {"duracao": total, "bpm": 126, "gancho": {"t": 0, "dur": G, "l1": "ATRAVESSOU 4 DÉCADAS.", "l2": "QUAL A SUA PREFERIDA?", "t2": 3.0},
                 "epocas": [{"ano": e["ano"], "data": e["data"], "local": e["local"]} for e in E], "trocas": trocas,
                 "pergunta": {"t": pq, "texto": "QUAL DÉCADA VOCÊ PREFERE?"}, "final": {"t": round(pq + 2.64, 2)}}}
json.dump(P, open(os.path.join(D, "plano.json"), "w"), ensure_ascii=False, indent=2)
shutil.copy("/Users/andrehz/Documents/Githubhz/setlists-pj-ev/reels-especiais/hail-hail-decadas/gera.py", os.path.join(D, "gera.py"))
print("total", total, "eras", [round(x, 2) for x in ats], "rapido", round(TR, 2))
