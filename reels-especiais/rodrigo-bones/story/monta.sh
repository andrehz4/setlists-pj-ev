#!/bin/bash
# Story HTI #3 com música (AOL Sessions) + legendas. Rodar de dentro da pasta story/ depois do story-hti-3.mp4.
set -e
A="/Volumes/SSD Terra Gentil/pearl-jam/oficiais/06 AOL Sessions/001 Hard To Imagine - AOL Sessions - Pearl Jam [9Uw-0IVIhCw].mp4"
IN=(); OV=""; prev="v"; i=0
while IFS=, read -r de ate; do
  IN+=(-loop 1 -t 38 -i "leg/$i.png"); n=$((i+3))
  OV+="[$prev][$n:v]overlay=0:0:enable='between(t,$de,$ate)'[o$i];"; prev="o$i"; i=$((i+1))
done < <(node -e 'require("./leg/tempos.json").forEach(l=>console.log(l.de+","+l.ate))')
ffmpeg -v error -y -ss 94.5 -t 3 -i "$A" -i story-hti-3.mp4 -ss 94.5 -t 38 -i hti.wav "${IN[@]}" -filter_complex "\
[0:v]crop=360:640:450:0,scale=1080:1920:flags=lanczos,fps=30,setsar=1,format=yuv420p[a];[1:v]fps=30,setsar=1,format=yuv420p[b];[a][b]xfade=transition=fade:duration=0.5:offset=2.5[v];\
${OV}[$prev]format=yuv420p[vf];\
[1:a]adelay=2500|2500,apad=whole_dur=36.9[n];[n]asplit[n1][n2];\
[2:a]volume='if(lt(t,2.4),1,0.13)':eval=frame,afade=t=out:st=34.4:d=2.5[m];[m][n1]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=500[md];[md][n2]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[au]" \
-map "[vf]" -map "[au]" -t 36.9 -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart story-hti-3-musica.mp4
ffmpeg -v error -y -i story-hti-3-musica.mp4 -c:v libx264 -crf 25 -preset slow -c:a copy -movflags +faststart story-hti-3-musica-meta.mp4
