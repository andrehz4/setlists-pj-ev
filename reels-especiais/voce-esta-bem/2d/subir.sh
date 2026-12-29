#!/bin/bash
# Sobe para o R2 os videos e capas aprovados no lote e confere tamanho no ar. Nao posta nada. Uso: ./subir.sh [ids]
cd "$(dirname "$0")"; IDS="$*"; [ -n "$IDS" ] || IDS=$(grep '^ok ' ../saida/lote.txt | awk '{print $2}' | sort -u); RUIM=0
for i in $IDS; do for par in "videoUrl bruno-$i.mp4 video/mp4" "capaUrl bruno-$i-capa.jpg image/jpeg"; do set -- $par
  U=$(python3 -c "import json,sys;print(json.load(open(f'../posts/{sys.argv[1]}/publicar.json'))[sys.argv[2]])" "$i" "$1"); T=$(stat -f %z "../saida/$2")
  no_ar() { curl -sI "$U?$RANDOM" | tr -d '\r' | awk 'tolower($1)=="content-length:"{print $2}'; }
  [ "$(no_ar)" = "$T" ] && continue
  npx wrangler r2 object put "smufdpj-midia/especiais/$(basename "$U")" --file "../saida/$2" --content-type "$3" --remote > /dev/null 2>&1
  [ "$(no_ar)" = "$T" ] || { echo "NAO SUBIU $i $1"; RUIM=1; }
done; done; echo "conferidos: $(echo $IDS | wc -w) videos e capas"; exit $RUIM
