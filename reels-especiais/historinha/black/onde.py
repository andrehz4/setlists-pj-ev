"""Onde a historinha do Black grava e lê o que é pesado: sempre no SSD. Desligado = para com aviso, nunca cai de volta no Mac."""
import os, sys
SSD = '/Volumes/SSD Terra Gentil'
if not os.path.ismount(SSD): sys.exit('PAROU: o SSD Terra Gentil está desligado. Ligue o SSD e rode de novo (nada foi gravado no Mac).')
SAIDA = SSD + '/setlists-pj-ev/reels-especiais/historinha/black/saida'
