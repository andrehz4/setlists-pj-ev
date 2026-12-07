// Hard to Imagine #1. Fotos em design/uploads/ (fora do git). Ver: npm run carrossel:ver -- bandeira-glen verde-forte
// Texto: palavras da Natália na DM de 06/12/2026, só cortadas. Nada inventado.
import fs from "node:fs";
import { montarHistoria } from "../../scripts/publish/carrossel/hard-to-imagine/molde.mjs";

const DELA = "Foto: arquivo @naah_dmoura_";
const html = montarHistoria({
  numero: 1, fa: "@naah_dmoura_",
  autorizado: true, // Andre liberou em 06/12: ela mandou a história pra publicar ("vou amar participar") e sabe da data
  capa: { foto: "capa.jpg", titulo: "Joguei minha bandeira pro Eddie", credito: DELA, pos: "50% 45%", semNome: true },
  quem: { titulo: "Prazer, sou fã", nome: "Natália", credito: DELA, foto: "natalia.jpg",
    textos: ["Sou de Santo André e tenho 29 anos.", "Desde que me conheço por gente, sou apaixonada pela banda."],
    caixa: ["As músicas dele me salvaram.", "Tive momentos muito difíceis na minha vida."] },
  cenas: [
    { chapeu: "COMO COMEÇOU", titulo: "A ideia da bandeira", foto: "arte.jpg", credito: DELA, textos: [
      "Eddie fez muitas turnês com Glen. Esse seria mais um show em que os dois entrariam no palco juntos.",
      "Fiz o pedido pela Shopee. A bandeira só chegou um dia antes do show e, para completar, chegou no lugar errado!"] },
    { chapeu: "NO DIA", titulo: "Eu era a número 63", foto: "fila.jpg", credito: DELA, textos: [
      "Saí de casa às 6h da manhã. Só havia 62 pessoas na minha frente.",
      "Ficamos bem na grade e, na nossa frente, havia a escada do palco."] },
    { frase: "Eu quis demonstrar com a bandeira um pouco de afeto.", foto: "aberta.jpg", credito: DELA, tam: 76 },
    { chapeu: "O SUSTO", titulo: "Caiu no degrau", foto: "degrau.jpg", credito: "Vídeo: arquivo @naah_dmoura_", textos: [
      "Joguei minha bandeira, que acabou caindo no degrau. Ele seguiu sem pegá-la.",
      "Pensei que tivesse caído embaixo da escada, mas alguém havia pegado. Eu só não tinha visto quem foi."] },
    { chapeu: "DIFÍCIL DE IMAGINAR", titulo: "Ele voltou", foto: "palco.jpg", credito: "Foto: autor desconhecido", textos: [
      "Ele encerrou a apresentação, as luzes se apagaram. Para minha surpresa, se acenderam novamente e ele voltou.",
      "Falou que guardaria a bandeira como recordação. Pediu que a abrissem no palco."],
      destaque: "Foi mágico!" },
  ],
});
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), html);
