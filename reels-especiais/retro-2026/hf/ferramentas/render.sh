#!/bin/zsh
# Render completo: monta, mixa, renderiza o vídeo (HyperFrames) e junta o som. Saída renders/retro-2026-<rótulo>.mp4
set -e
cd "$(dirname "$0")/.."
R=${1:-previa}
node ferramentas/montar.mjs; node ferramentas/audio.mjs
npx --yes hyperframes@0.9.56 render -c index.html -o renders/cru.mp4 --fps 30 > renders/render.log 2>&1 < /dev/null
ffmpeg -nostdin -y -loglevel error -i renders/cru.mp4 -i assets/mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 20 -maxrate 6000k -bufsize 12M -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart renders/retro-2026-$R.mp4
rm renders/cru.mp4; echo "ok renders/retro-2026-$R.mp4"
