#!/bin/bash
# Monta o story-convite de aniversário: slides do carrossel com fundo desfocado + zoom lento, voz Ana Alice e tela final.
# Uso: bash monta.sh <pasta>  (antes: salvar-voz.mjs e cta.mjs). Sai em reels-especiais/<pasta>/story/story-<pasta>.mp4
set -e
AQUI=$(cd "$(dirname "$0")" && pwd); RAIZ=$(cd "$AQUI/../../.." && pwd)
P=${1:?pasta}; cd "$RAIZ/reels-especiais/$P/story"
OFF=0.4
SL=($(node -e 'require("./cenas.json").forEach(c=>console.log(c.slide))'))
DE=($(node -e 'require("./cenas.json").forEach(c=>console.log(c.de))'))
VOZFIM=$(node -e 'const c=require("./cenas.json");console.log(c[c.length-1].ate)')
TOTAL=$(echo "$VOZFIM + $OFF + 2.0" | bc)
N=${#SL[@]}; IN=(); F=""; X=0.3
for i in "${!SL[@]}"; do
  if [ $i -eq 0 ]; then INI=0; else INI=$(echo "${DE[$i]} + $OFF" | bc); fi
  if [ $((i+1)) -lt $N ]; then FIM=$(echo "${DE[$((i+1))]} + $OFF" | bc); else FIM=$TOTAL; fi
  D=$(echo "$FIM - $INI + $X" | bc); q=$(echo "$D * 30" | bc | cut -d. -f1)
  if [ "${SL[$i]}" = "cta" ]; then
    IN+=(-loop 1 -framerate 30 -t $D -i cta.png)
    F+="[$i:v]scale=2160:3840,zoompan=z='1+0.05*on/$q':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,setsar=1,format=yuv420p[s$i];"
  else
    IN+=(-loop 1 -framerate 30 -t $D -i ../saida/${SL[$i]}.jpg)
    F+="[$i:v]split[a$i][b$i];[a$i]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=40:2,eq=brightness=-0.25[f$i];"
    F+="[b$i]scale=2160:2700,zoompan=z='1+0.04*on/$q':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1000x1250:fps=30[z$i];"
    F+="[f$i][z$i]overlay=40:300,fps=30,setsar=1,format=yuv420p[s$i];"
  fi
  DUR[$i]=$(echo "$FIM - $INI" | bc)
done
prev="s0"; off=0
for ((i=1;i<N;i++)); do off=$(echo "$off + ${DUR[$((i-1))]}" | bc); F+="[$prev][s$i]xfade=transition=fade:duration=$X:offset=$off[x$i];"; prev="x$i"; done
IN+=(-i voz.mp3 -stream_loop -1 -i $RAIZ/reels-especiais/tutorial-gerador/assets/trilha.mp3)
V=$N; M=$((N+1)); MS=$(echo "$OFF * 1000" | bc | cut -d. -f1)
F+="[$V:a]adelay=$MS|$MS,apad[n];[n]asplit[n1][n2];"
F+="[$M:a]volume=0.22,afade=t=out:st=$(echo "$TOTAL - 2" | bc):d=2[m];[m][n1]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=400[md];[md][n2]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[au]"
ffmpeg -v error -y "${IN[@]}" -filter_complex "$F" -map "[$prev]" -map "[au]" -t $TOTAL -c:v libx264 -crf 21 -preset medium -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -movflags +faststart story-$P.mp4
echo "ok $TOTAL s"
