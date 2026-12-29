#!/bin/bash
# Fluxo completo de um dia, um comando: ./quadro.sh "Given to Fly" [corte em s, 0 = automatico] [duracao em s]
# 1 trecho mais ouvido + voz separada  2 letra no tempo  3 imagens da cena  4 video  5 som  6 trava das regras  -> ../saida/bruno-<id>.mp4
# Reaproveita o que ja esta pronto. REFAZ=1 desenha as imagens de novo. Rodar UMA musica por vez (tres juntas travaram o Mac).
set -e; cd "$(dirname "$0")"; MUS="$1"; CORTE="${2:-0}"; PY="uv run -q --with pillow,numpy,opencv-python-headless python"; INI=$SECONDS
TRAVA=/tmp/bruno-quadro.trava; mkdir $TRAVA 2>/dev/null || { echo "ja ha um video sendo gerado (se nao houver, apague a pasta vazia $TRAVA)"; exit 1; }; trap 'rmdir $TRAVA' EXIT
passo() { echo "[$((SECONDS - INI)) s] $1"; }
C=../saida/camadas/$(echo "$MUS" | tr 'A-Z ' 'a-z-'); mkdir -p "$C/estados"
DADOS=$($PY preparar.py "$MUS" "$C" | sed $'s/\t\t/\t-\t/g'); IFS=$'\t' read -r ID TIT PERG FALA COR CLIMA PADRAO <<< "$DADOS"; [ "$COR" = "-" ] && COR=""
DUR="${3:-$PADRAO}"; export LARGURA=1536 SEM_LINHAS=1 COR; [ "$ID" = black ] || export POSTER="$C/poster.png"
passo "trecho da musica"; $PY trecho.py "$ID"; FALA_S=$($PY som.py --fala "$ID"); RESTO=$(python3 -c "print(round($DUR - ($CORTE or max(3.6, 2.58 + $FALA_S)) - .35, 2))")
passo "letra"; uv run -q --with mlx-whisper,numpy python letra.py "$ID" "$RESTO" 2>/dev/null
MARCA=$(cat ../musicas.json acabar.py estados.py rosto.py mesa.py janela.py cor.py | md5 -q)
if [ -n "$REFAZ" ] || [ "$(cat "$C/marca" 2>/dev/null)" != "$MARCA" ]; then
  passo "imagens da cena"; $PY rosto.py base/2-luz-porta-fechada.jpg $C/r-fechada.png brisa; $PY rosto.py base/4-mae-na-porta.jpg $C/r-brisa.png brisa
  R="$C/r-fechada.png $C/r-brisa.png"; $PY mesa.py "$TIT" $R; $PY janela.py $C/vista.png $R; $PY estados.py $C/r-fechada.png $C/r-brisa.png $C
  for e in fechada p2 p2_2 mae0 mae2 m_pisca m_olha m_duvida m_suspira m_revira; do $PY acabar.py $C/c-$e.png $C/estados/$e.png "$(echo "$TIT" | tr a-z A-Z)" & done; wait; echo "$MARCA" > "$C/marca"
fi
passo "video"; $PY animar.py $C/estados $C/mudo.mp4 "$PERG" "$DUR" "$TIT" "$CORTE" "$FALA_S"
passo "som"; $PY som.py "$ID" "$CORTE" "$DUR" $C/mudo.mp4 ../saida/bruno-$ID.mp4
cp $C/mudo-capa.jpg ../saida/bruno-$ID-capa.jpg; passo "conferencia"; $PY conferir.py "$ID" ../saida/bruno-$ID.mp4; passo "pronto: $(cd ../saida; pwd)/bruno-$ID.mp4"
