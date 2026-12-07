// Hard to Imagine #2. Fotos em design/uploads/ (fora do git). Ver: npm run carrossel:ver -- eddu-maracana verde-forte
// Texto: palavras do Eddu na DM de 07/12/2026, só cortadas. Nada inventado.
import fs from "node:fs";
import { montarHistoria } from "../../scripts/publish/carrossel/hard-to-imagine/molde.mjs";

const DELE = "Foto: arquivo @pearljamsp";
const VIDEO = "Imagem: vídeo da Lost Dogs (YouTube)";
const html = montarHistoria({
  numero: 2, fa: "@pearljamsp",
  autorizado: true, // Andre em 07/12: quem manda a história já autoriza; Eddu mandou história, fotos, nome e @ pra publicar
  capa: { foto: "capa.jpg", titulo: "Cantei com o Eddie no Maracanã", credito: "Foto: Bianca Bibiano", pos: "56% 30%", semNome: true },
  quem: { titulo: "Prazer, sou fã", nome: "Eddu", credito: DELE, foto: "rio.jpg",
    textos: ["Sou de São Paulo e vocalista da Lost Dogs, cover de Pearl Jam há 26 anos.",
      "Em 2009 e 2013, fomos convidados pela Universal para o pré-lançamento do Backspacer e do Lightning Bolt."],
    caixa: ["Mas em 2015 tinha algo preparado", "que nem hoje dá para acreditar."] },
  cenas: [
    { chapeu: "COMO COMEÇOU", titulo: "Meu aniversário", foto: "sp.jpg", credito: DELE, textos: [
      "Em 2015, acompanhei a turnê do Lightning Bolt pelo Brasil, justamente no mês do meu aniversário. Em todos os shows fiquei na grade.",
      "Em São Paulo ele me viu e, na última música, me deu um tamborine em Yellow Ledbetter."] },
    { chapeu: "EM BH", titulo: "De novo!", foto: "polaroide.jpg", credito: "Polaroide: Mike McCready. Foto: arquivo @pearljamsp", textos: [
      "Fui para BH e lá peguei grade de novo. Ele me via e disse que iria me pagar uma cerveja.",
      "Em Rockin' in the Free World, me deu novamente o tamborine."] },
    { chapeu: "NO RIO", titulo: "Cara, vai pra grade", foto: "palco.jpg", credito: VIDEO, textos: [
      "Chegando no Rio, estava muito cansado. Acompanhar a turnê é punk. Eu não ia pegar a grade.",
      "Mas parece que algo falou dentro de mim: “Cara, vai pra grade... é o último show.” Acordei e fui direto para o Maracanã."] },
    { chapeu: "DIFÍCIL DE IMAGINAR", titulo: "Subi no palco", foto: "telao.jpg", credito: DELE, textos: [
      "Levei um tecido preto escrito: “Estou comemorando meu aniversário e tenho um grande sonho de cantar com você.”",
      "Ele viu e me chamou para subir. Assisti três músicas do palco até ele se aproximar."],
      destaque: "Cara, foi surreal." },
    { chapeu: "DEPOIS", titulo: "Ele lembrou", foto: "hotel.jpg", credito: DELE, textos: [
      "Em 2018 fui no Rio, no Lolla e nos três shows solo dele. Você acredita que ele lembrou de mim? Minha esposa e meu filho conheceram ele.",
      "Tenho uma filha chamada Olivia, em homenagem a ele e à esposa dele. E pude falar para ele sobre isso."] },
    { chapeu: "2026", titulo: "Na memória", foto: "eddu.jpg", credito: DELE, textos: [
      "Em 2026 fomos nos dois shows do Eddie no Ibirapuera.",
      "Não sou muito de tirar fotos nos shows. Sou mais daquele que registra na memória. Curto o show cada segundo. Quase nunca pego no celular."] },
    { frase: "Minha vida não tem como ser contada sem envolver o Pearl Jam.", foto: "hotel2.jpg", credito: DELE, tam: 76 },
  ],
});
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), html);
