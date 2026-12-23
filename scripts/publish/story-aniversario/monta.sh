#!/bin/bash
# Junta o vídeo renderizado no Chrome (render.mjs) com a voz Ana Alice e a trilha (abaixa sob a voz).
# Uso: bash monta.sh <pasta>  (antes: salvar-voz.mjs, cta.mjs e render.mjs). Sai em reels-especiais/<pasta>/story/story-<pasta>.mp4
set -e
AQUI=$(cd "$(dirname "$0")" && pwd); RAIZ=$(cd "$AQUI/../../.." && pwd)
P=${1:?pasta}; cd "$RAIZ/reels-especiais/$P/story"
OFF=0.4
VOZFIM=$(node -e 'const c=require("./cenas.json");console.log(c[c.length-1].ate)')
TOTAL=$(echo "$VOZFIM + $OFF + 2.0" | bc)
MS=$(echo "$OFF * 1000" | bc | cut -d. -f1)
F="[1:a]adelay=$MS|$MS,apad[n];[n]asplit[n1][n2];"
F+="[2:a]volume=0.22,afade=t=out:st=$(echo "$TOTAL - 2" | bc):d=2[m];[m][n1]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=400[md];[md][n2]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[au]"
ffmpeg -v error -y -i video.mp4 -i voz.mp3 -stream_loop -1 -i "$RAIZ/reels-especiais/tutorial-gerador/assets/trilha.mp3" \
  -filter_complex "$F" -map 0:v -map "[au]" -t $TOTAL -c:v copy -c:a aac -b:a 192k -movflags +faststart story-$P.mp4
echo "ok $TOTAL s"
