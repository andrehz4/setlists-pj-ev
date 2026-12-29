#!/bin/bash
# Video completo de um dia: ./quadro.sh "Given to Fly" [corte em s, 0 = automatico] [duracao, padrao 14] -> ../saida/bruno-<id>.mp4
set -e; cd "$(dirname "$0")"; MUS="$1"; CORTE="${2:-0}"; DUR="${3:-14}"; PY="uv run -q --with pillow,numpy,opencv-python-headless python"
C=../saida/camadas/$(echo "$MUS" | tr 'A-Z ' 'a-z-'); mkdir -p "$C/estados"
DADOS=$($PY preparar.py "$MUS" "$C" | sed $'s/\t\t/\t-\t/g'); IFS=$'\t' read -r ID TIT PERG FALA COR CLIMA <<< "$DADOS"; [ "$COR" = "-" ] && COR=""
[ -f "../som/mae-$ID.mp3" ] || node voz-mae.mjs "$ID" mae "[worried] $FALA"
export LARGURA=1536 SEM_LINHAS=1 COR; [ "$ID" = black ] || export POSTER="$C/poster.png"
$PY rosto.py base/2-luz-porta-fechada.jpg $C/r-fechada.png brisa
for j in brisa meio fechado; do $PY rosto.py base/4-mae-na-porta.jpg $C/r-$j.png $j; done
R="$C/r-fechada.png $C/r-brisa.png $C/r-meio.png $C/r-fechado.png"; $PY mesa.py "$TIT" $R; $PY janela.py $C/vista.png $R
$PY estados.py $C/r-fechada.png $C/r-brisa.png $C
for j in meio fechado; do mkdir -p $C/x-$j; $PY estados.py $C/r-fechada.png $C/r-$j.png $C/x-$j; mv $C/x-$j/c-mae0.png $C/c-$j.png; done
for e in fechada p0 p1 p2 p3 mae0 mae1 mae2 meio fechado m_pisca m_olha m_duvida m_revira m_suspira; do $PY acabar.py $C/c-$e.png $C/estados/$e.png "$(echo "$TIT" | tr a-z A-Z)" & done; wait
$PY animar.py $C/estados $C/mudo.mp4 "$PERG" "$DUR" "$TIT" "$CORTE" "$($PY som.py --fala "$ID")"; $PY som.py "$ID" "$CORTE" "$DUR" $C/mudo.mp4 ../saida/bruno-$ID.mp4; echo "pronto: $(cd ../saida; pwd)/bruno-$ID.mp4"
