#!/bin/bash
# Tira a letra de varias musicas ANTES de desenhar, para ler e corrigir a traducao. Uso: ./letras.sh [ids]  ->  ../som/letra/<id>.json e ../saida/letras.txt
# Correcao a mao: copiar para ../som/letra-fixa/<id>.json e editar (o quadro.sh usa a copia fixa). Nao rodar junto com o lote.sh.
cd "$(dirname "$0")"; L=../saida/letras.txt; : > $L; PY="uv run -q --with pillow,numpy,opencv-python-headless python"
IDS="$*"; [ -n "$IDS" ] || IDS=$(ls ../posts)
for i in $IDS; do BOM=""; [ ! -f ../som/letra-fixa/$i.json ] || { echo "fixa $i" >> $L; continue; }
  D=$(python3 -c "import json,sys;print(next(m.get('duracao',24) for m in json.load(open('../musicas.json'))['musicas'] if m['id']==sys.argv[1]))" $i); F=$($PY som.py --fala $i); R=$(python3 -c "print(round($D-max(3.6,2.58+$F)-.35,2))")
  for n in "" 2 3 4 5 6; do
    $PY trecho.py $i $n > ../saida/folhas/$i-letra.log 2>&1 && uv run -q --with mlx-whisper,numpy python letra.py $i $R >> ../saida/folhas/$i-letra.log 2>&1 && python3 -c "import json,sys;l=json.load(open('../som/letra/$i.json'));sys.exit(not(len(l)>=3 and l[0]['ini']<.8 and all(f['pt'] for f in l) and all(b['ini']-a['ini']>.45 for a,b in zip(l,l[1:]))))" && BOM=1 && break
    echo "reprovou $i trecho ${n:-1}: $(tail -1 ../saida/folhas/$i-letra.log | cut -c1-140)" >> $L
  done; [ -n "$BOM" ] && echo "ok $i" >> $L || echo "FALHOU $i" >> $L
done; echo "fim das letras" >> $L
