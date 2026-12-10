#!/bin/bash
# Story-chamada do Hard to Imagine: 2,5 s do Eddie (AOL Sessions) + 5 telas com zoom lento + voz + legendas + música baixa.
# Rodar de dentro da pasta story/ depois de node voz.mjs e node telas.mjs.
set -e
A="/Volumes/SSD Terra Gentil/pearl-jam/oficiais/06 AOL Sessions/001 Hard To Imagine - AOL Sessions - Pearl Jam [9Uw-0IVIhCw].mp4"; W=../../rodrigo-bones/story/hti.wav
INI=94.5; TOTAL=35.5
CENAS=(chegaram quadro segunda dm todos); DUR=(4.1 10.2 5.1 7.8 5.8); X=0.4
IN=(-ss $INI -t 3 -i "$A"); F="[0:v]crop=360:640:450:0,scale=1080:1920:flags=lanczos,fps=30,setsar=1,format=yuv420p[ab];"
for i in "${!CENAS[@]}"; do
  L=$(echo "${DUR[$i]} + $X" | bc); IN+=(-loop 1 -framerate 30 -t $L -i "t-${CENAS[$i]}.png"); n=$((i+1)); q=$(echo "$L * 30" | bc | cut -d. -f1)
  F+="[$n:v]scale=4320:7680:flags=lanczos,zoompan=z='1+0.06*on/$q':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,setsar=1,format=yuv420p[s$i];"
done
prev="s0"; off=0
for i in 1 2 3 4; do off=$(echo "$off + ${DUR[$((i-1))]}" | bc); F+="[$prev][s$i]xfade=transition=fade:duration=$X:offset=$off[x$i];"; prev="x$i"; done
F+="[ab][$prev]xfade=transition=fade:duration=0.5:offset=2.5[v];"
IN+=(-i voz.mp3 -ss $INI -t 40 -i "$W"); V=6; M=7
prev="v"; i=0
while IFS=, read -r de ate; do
  IN+=(-loop 1 -t 40 -i "leg/$i.png"); n=$((i+8))
  F+="[$prev][$n:v]overlay=0:0:enable='between(t,$de,$ate)'[o$i];"; prev="o$i"; i=$((i+1))
done < <(node -e 'require("./leg/tempos.json").forEach(l=>console.log(l.de+","+l.ate))')
F+="[$prev]format=yuv420p[vf];"
F+="[$V:a]adelay=2500|2500,apad=whole_dur=$TOTAL[n];[n]asplit[n1][n2];"
F+="[$M:a]volume='if(lt(t,2.4),1,0.13)':eval=frame,afade=t=out:st=33:d=2.5[m];[m][n1]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=500[md];[md][n2]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[au]"
ffmpeg -v error -y "${IN[@]}" -filter_complex "$F" -map "[vf]" -map "[au]" -t $TOTAL -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart story-hti-chamada.mp4
ffmpeg -v error -y -i story-hti-chamada.mp4 -c:v libx264 -crf 25 -preset slow -c:a copy -movflags +faststart story-hti-chamada-meta.mp4
