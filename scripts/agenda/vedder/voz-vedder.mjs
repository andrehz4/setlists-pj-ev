// Falas de abertura do story de show Vedder, com o nome do ARTISTA ("Hoje tem tributo ao Eddie Vedder com Sérgio
// Vedder!"). Gravadas pelo agenda-voz.yml (gravar-voz.mjs) como as das bandas. Enquanto não estiverem gravadas,
// o show segue no story normal da banda (vozVedderPronta).
import fs from "node:fs";
import { VOZES, arquivoDaFala, nomeFalado } from "../redes/voz.mjs";

// "o Edu Vedder" foi a versão que o Andre aprovou de ouvido nesta frase (02/12/2026)
const COM_ARTIGO = { "Edu Vedder": "o Edu Vedder" };
const comArtigo = (a) => COM_ARTIGO[a] || a;

export const ABERTURAS_VEDDER = [
  (a) => `Hoje tem tributo ao Eddie Vedder com ${a}!`,
  (a) => `Anota aí: hoje tem ${a} cantando Eddie Vedder!`,
  (a) => `Hoje a noite é de Eddie Vedder na voz de ${a}!`,
  (a) => `Programa garantido: hoje tem ${comArtigo(a)} cantando Eddie Vedder!`, // "hoje" no fim saía "Roge" (02/12)
  (a) => `Atenção, galera: hoje tem tributo ao Eddie Vedder com ${a}!`,
  (a) => `Into the Wild ao vivo: hoje tem show de ${a}!`,
  (a) => `Bora cantar Society junto? Hoje tem ${a} ao vivo!`,
  (a) => `Alô, fã do Eddie Vedder! Hoje tem ${a} no palco!`,
];

// nomes dos artistas cadastrados (bandas.json, campo vedder)
export const artistasVedder = (bandas) => [...new Set(bandas.map((b) => b.vedder?.nome).filter(Boolean))];
export const falasVedder = (bandas) => artistasVedder(bandas).flatMap((n) => ABERTURAS_VEDDER.map((f) => f(nomeFalado(n))));

export const vozVedderPronta = (nome, existe = fs.existsSync) =>
  VOZES.every((v) => ABERTURAS_VEDDER.every((f) => existe(arquivoDaFala(f(nomeFalado(nome)), v))));
