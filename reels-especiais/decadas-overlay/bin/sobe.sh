#!/bin/zsh
# sobe.sh <pasta> "<destino no drive>" "<Nome da Música>"
D="$1"; R="$2"; N="$3"; n=$(python3 -c "import json;print(json.load(open('$D/plano.json'))['nome'])")
rclone copyto "$D/saida/$n-decadas-AO-VIVO.mp4" "gdrive:$R/$N - decadas.mp4" && rclone copyto "$D/legenda.txt" "gdrive:$R/LEGENDA.txt" && rclone copyto "$D/POSTAR.txt" "gdrive:$R/COMO POSTAR.txt" && rclone lsl "gdrive:$R/"
