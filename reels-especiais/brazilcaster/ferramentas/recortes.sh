#!/bin/zsh
# Corta os trechos reais (sem som, 30 fps, vertical) para assets/real/. Rodar na pasta do projeto: zsh ferramentas/recortes.sh
# Fontes em brutos/ (yt-dlp, fora do git) e na entrevista da Aléxia Loren.
set -e
mkdir -p assets/real
B=brutos/gif4ejUtssY.mp4; F=brutos/kT2CqCsHTLc.mp4; E=../guitarra-sergio/video/andre.mp4
X=(-an -r 30 -c:v libx264 -preset medium -pix_fmt yuv420p -g 15 -movflags +faststart)
# saída, fonte, início, duração, x do recorte (0 a 1)
cheio() { ffmpeg -v error -y -ss $3 -t $4 -i $2 -vf "crop=ih*9/16:ih:(iw-ow)*$5:0,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5" -crf 17 $X assets/real/$1.mp4 }
# recorte quase quadrado sobre o próprio trecho desfocado: saída, fonte, início, duração, x, largura/altura
quadro() { ffmpeg -v error -y -ss $3 -t $4 -i $2 -filter_complex "[0:v]split[a][b];[a]crop=ih*9/16:ih:(iw-ow)*$5:0,scale=270:480,gblur=sigma=14,scale=1080:1920,eq=brightness=-0.12[f];[b]crop=ih*$6:ih:(iw-ow)*$5:0,scale=1080:-2:flags=lanczos[q];[f][q]overlay=0:(H-h)/2" -crf 17 $X assets/real/$1.mp4 }
cheio tocando $B 249.4 4.5 0.35
cheio bandeira $F 256.6 1.8 0.6
cheio escudo $B 289.3 2.4 0.6
quadro foto $E 1438 3.3 0.75 1.0
quadro estojo $E 1161.6 4.4 0.6 1.0
# Fundo vivo: Eddie com a Brazilcaster, desfocado e escurecido
P="crop=ih*9/16:ih:(iw-ow)*0.5:0,scale=540:960,gblur=sigma=5,eq=brightness=-0.1:saturation=0.85,scale=1080:1920,fps=30"
ffmpeg -v error -y -ss 226.2 -t 24 -i $B -ss 150.5 -t 18.5 -i $B -ss 22 -t 10.5 -i $B -ss 262 -t 12 -i $B -ss 214.3 -t 3 -i $B -filter_complex "[0:v][1:v][2:v][3:v][4:v]concat=n=5,$P" -crf 23 $X assets/real/fundo.mp4
