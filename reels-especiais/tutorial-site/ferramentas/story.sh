#!/bin/zsh
# Versão de story (até 60 s): renders/tutorial-<EP>-story.mp4 (EP=cifras; padrão timeline). No fim devolve clipes, mix e index à versão normal.
set -e
cd "$(dirname "$0")/.."
export STORY=1 EP=${EP:-timeline}
[ $EP = timeline ] && PAG=index.html MIX=assets/mix.wav || { PAG=$EP.html; MIX=assets/$EP/mix.wav; }
VEL=$(node --input-type=module -e "import('$PWD/ferramentas/tempos.mjs').then((m) => console.log(m.VEL))")
node ferramentas/clipes.mjs > /dev/null; node ferramentas/audio.mjs; node ferramentas/compor.mjs
npx --yes hyperframes@0.9.56 render -c $PAG -o renders/story-cru.mp4 --fps 60 > renders/render-story.log 2>&1 < /dev/null
ffmpeg -nostdin -y -loglevel error -i renders/story-cru.mp4 -i $MIX -filter_complex "[0:v]setpts=PTS/$VEL,fps=30[v]" -map '[v]' -map 1:a -c:v libx264 -preset slow -crf 22 -maxrate 4500k -bufsize 9M -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart renders/tutorial-$EP-story.mp4
rm renders/story-cru.mp4
unset STORY
node ferramentas/clipes.mjs > /dev/null; node ferramentas/audio.mjs > /dev/null; node ferramentas/compor.mjs > /dev/null
