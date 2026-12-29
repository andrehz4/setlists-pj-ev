#!/bin/bash
# Gera varios dias seguidos, UM por vez, sem ninguem olhando: ./lote.sh id1 id2 ...  (sem ids = todos da fila que ainda nao passaram)
# Reprovou na conferencia? Tenta o 2o e o 3o trecho. Resultado em ../saida/lote.txt e folha de quadros em ../saida/folhas/<id>.jpg
cd "$(dirname "$0")"; mkdir -p ../saida/folhas; L=../saida/lote.txt; touch $L; PY="uv run -q --with pillow,numpy,opencv-python-headless python"
IDS="$*"; [ -n "$IDS" ] || IDS=$(python3 -c "import json;print(*[m['id'] for m in json.load(open('../musicas.json'))['musicas']])")
for i in $IDS; do
  [ -d "../posts/$i" ] || continue; [ $# -gt 0 ] || ! grep -q "^ok $i$" $L || continue
  T=$(python3 -c "import json,sys;print(next(m['titulo'] for m in json.load(open('../musicas.json'))['musicas'] if m['id']==sys.argv[1]))" "$i"); BOM=""
  for n in 1 2 3; do [ $n = 1 ] || [ ! -f ../som/letra-fixa/$i.json ] || break  # letra revisada a mao vale so para o trecho dela
    [ $n = 1 ] || $PY trecho.py "$i" $n > /dev/null 2>&1 || break
    if ./quadro.sh "$T" > ../saida/folhas/$i.log 2>&1; then BOM=1; break; fi; echo "reprovou $i trecho $n: $(grep -h FALHA ../saida/folhas/$i.log | tr '\n' ';')$(tail -1 ../saida/folhas/$i.log | cut -c1-120)" >> $L
  done
  [ -n "$BOM" ] && echo "ok $i" >> $L || echo "FALHOU $i" >> $L
  ffmpeg -v error -y -i ../saida/bruno-$i.mp4 -vf "select='eq(n,50)+eq(n,85)+eq(n,165)+eq(n,260)+eq(n,400)+eq(n,600)',scale=300:-2,tile=6x1" -fps_mode vfr -frames:v 1 ../saida/folhas/$i.jpg
done; echo "fim do lote" >> $L
