#!/bin/bash
# Abertura com o Eddie de 29/12: quadros pela fila comum (retoma de onde parou) e montagem. Uso: [BONECO=meshy] gerar_nova.sh
cd "$(dirname "$0")" || exit 1; . ./onde.sh
R=/Users/andrehz/Documents/Githubhz/estudio-animacao/reels-3d/blender.sh; export R3D_ESCALA=${R3D_ESCALA:-67}
for p in "A 0-78" "C 0-68" "B 0-54"; do set -- $p; "$R" abertura_nova.py "$1" "$2" || exit 1; done
P="$SAIDA/novo"; V=$P/abertura-eddie-novo.mp4; [ "$BONECO" = meshy ] && P="$SAIDA/meshy" && V=$P/abertura-eddie-meshy.mp4
QUADROS="$P" python3 monta_abertura.py "$V" && ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$V"
