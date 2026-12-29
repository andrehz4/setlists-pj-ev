"""Separa voz e instrumental (demucs, no processador) so na janela pedida e guarda em cache/. 80 s de musica levam 1 a 2 min."""
import hashlib, os, shutil, subprocess, tempfile
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); SR = 16000
PACOTES = ['torch==2.5.1', 'torchaudio==2.5.1', 'soundfile', 'numpy<2']
def ler(p, sr=SR, ini=0, dur=None):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ini), *(['-t', str(dur)] if dur else []), '-i', p, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(float)
def janela(arq, ini, dur):  # (wav so com a voz, wav so instrumental), 44,1 kHz estereo
    os.makedirs(AQUI + '/cache', exist_ok=True); nome = os.path.splitext(os.path.basename(arq))[0].replace(' ', '-').lower(); base = f"{AQUI}/cache/{nome}-{hashlib.md5(os.path.abspath(arq).encode()).hexdigest()[:6]}-{ini:.0f}-{dur:.0f}"
    v, i = base + '-voz.wav', base + '-instrumental.wav'
    if os.path.exists(v) and os.path.exists(i): return v, i
    t = tempfile.mkdtemp()
    try:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(ini), '-t', str(dur), '-i', arq, '-ac', '2', '-ar', '44100', t + '/m.wav'], check=True)
        r = subprocess.run(['uvx', '-q', '--python', '3.11', *[z for p in PACOTES for z in ('--with', p)], 'demucs', '--two-stems', 'vocals', '-d', 'cpu', '-o', t, t + '/m.wav'], capture_output=True, text=True)
        if r.returncode: raise RuntimeError('separador de voz falhou: ' + r.stderr[-400:])
        shutil.move(t + '/htdemucs/m/vocals.wav', v); shutil.move(t + '/htdemucs/m/no_vocals.wav', i)
    finally: shutil.rmtree(t, ignore_errors=True)
    return v, i
