#!/bin/zsh
# Junta o material da Retrô 2026 em assets/ (fora do git): trechos mudos 1080x1920, telas do site, artes e fontes.
set -e
cd "$(dirname "$0")/.."
RE=../..; IB=$RE/show-ibirapuera; TS=$RE/tutorial-site
mkdir -p assets/{clip,site,arte,fonts,sfx}
cp $TS/fonts/f2.ttf $TS/fonts/f5.ttf assets/fonts/
cp $TS/assets/sfx/whoosh.mp3 $TS/assets/sfx/papel.mp3 $TS/assets/sfx/toque.mp3 assets/sfx/
cp $TS/assets/perfil-quadrado-1000.jpg assets/arte/perfil.jpg
# Trechos do Ibirapuera (celular do Andre), mudos, 6 s a partir de 35% do vídeo
corta() { local d=$(ffprobe -v quiet -show_entries format=duration -of csv=p=0 $1); local ss=$(python3 -I -c "print(round($d*${3:-0.35},2))")
  ffmpeg -v error -y -ss $ss -t 6 -i $1 -an -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30" -c:v libx264 -crf 20 -pix_fmt yuv420p assets/clip/$2.mp4; }
corta $IB/brutos/20261120_201310.mp4 eddie-chapeu
corta $IB/brutos/20261120_202615.mp4 lanternas
corta $IB/brutos/20261120_210557.mp4 vermelho
corta $IB/brutos/20261120_212144.mp4 violao
corta $IB/brutos2/20261121_204420.mp4 noite2
corta $IB/brutos/20261120_143252.mp4 chegada 0.2
corta $IB/brutos2/20261121_172936.mp4 publico 0.3
# Telas do site (780x1688, já mudas)
for v in letra timeline; do cp $TS/gravacoes/$v/video.mp4 assets/site/$v.mp4; done
for v in play instrumentos; do cp $TS/gravacoes/cifras-ep/$v/video.mp4 assets/site/cifras-$v.mp4; done
for v in solo mudo bateria; do cp $TS/gravacoes/tab-ep/$v/video.mp4 assets/site/tab-$v.mp4; done
for v in abre bandas; do cp $TS/gravacoes/agenda-ep/$v/video.mp4 assets/site/agenda-$v.mp4; done
for v in noticias gerador forum ranking rarity deep gallery highlights banda; do cp gravacoes/$v/video.mp4 assets/site/$v.mp4; done
# Stories dos tutoriais (sem som)
for v in timeline cifras tab agenda; do f=$TS/renders/tutorial-$v-story.mp4; [ $v = agenda ] && f=$TS/renders/tutorial-agenda-story-v2.mp4
  ffmpeg -v error -y -ss 3 -t 5 -i $f -an -vf "scale=1080:1920,fps=30" -c:v libx264 -crf 22 -pix_fmt yuv420p assets/clip/story-$v.mp4; done
# Artes dos carrosséis (slides 1080x1350)
cp $RE/guitarra-sergio/saida/0{1,2,5,7}.jpg assets/arte/ && for i in 1 2 5 7; do mv assets/arte/0$i.jpg assets/arte/guitarra-$i.jpg; done
cp $RE/sp-espetacular/saida/01.jpg assets/arte/sp-1.jpg; cp $RE/sp-espetacular/saida/05.jpg assets/arte/sp-5.jpg; cp $RE/sp-espetacular/saida/06.jpg assets/arte/sp-6.jpg
cp $RE/montana-grind/saida/01.jpg assets/arte/montana.jpg; cp $RE/rodman-black/saida/01.jpg assets/arte/rodman.jpg; cp $RE/turne-desarmamento/saida/01.jpg assets/arte/desarmamento.jpg
cp $RE/eddu-maracana/saida/01.jpg assets/arte/eddu.jpg; cp $RE/rodrigo-bones/saida/01.jpg assets/arte/rodrigo.jpg
cp $RE/eddu-maracana/saida/03.jpg assets/arte/eddu-3.jpg; cp $RE/rodrigo-bones/saida/02.jpg assets/arte/rodrigo-2.jpg
echo prep ok
