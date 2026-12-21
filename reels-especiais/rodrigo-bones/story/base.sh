#!/bin/bash
# Tela base (fã, palco, card, chamada) + voz -> story-hti-3.mp4. O trecho do palco sai da versão de véspera em antiga/.
set -e
ffmpeg -nostdin -v error -y -loop 1 -framerate 30 -t 14.05 -i fa.png -ss 14.1 -t 4.2 -i antiga/story-hti-3.mp4 -loop 1 -framerate 30 -t 4.4 -i card.png -loop 1 -framerate 30 -t 13 -i cta.png -i voz.mp3 -filter_complex "\
[0:v]fps=30,format=yuv420p,setsar=1,settb=1/30[a];[1:v]setpts=(PTS-STARTPTS)*1.15,fps=30,format=yuv420p,setsar=1,settb=1/30[b];[2:v]fps=30,format=yuv420p,setsar=1,settb=1/30[c];[3:v]fps=30,format=yuv420p,setsar=1,settb=1/30[d];\
[a][b]xfade=duration=0.4:offset=13.65[x];[x][c]xfade=duration=0.4:offset=18.0[y];[y][d]xfade=duration=0.4:offset=22.0[v];[4:a]adelay=400|400,apad=whole_dur=34.4[au]" \
-map "[v]" -map "[au]" -t 34.4 -r 30 -c:v libx264 -crf 16 -preset veryfast -c:a aac -b:a 192k story-hti-3.mp4
