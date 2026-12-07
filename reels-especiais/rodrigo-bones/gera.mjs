// Hard to Imagine #3. Fotos em design/uploads/ (fora do git). Ver: npm run carrossel:ver -- rodrigo-bones verde-forte
// Texto: palavras do Rodrigo na DM de 07/12/2026, só cortadas. Nada inventado. Fotos de outras fãs ficaram de fora.
import fs from "node:fs";
import { montarHistoria } from "../../scripts/publish/carrossel/hard-to-imagine/molde.mjs";

const DELE = "Foto: arquivo @rodrigo_napier";
const html = montarHistoria({
  numero: 3, fa: "@rodrigo_napier",
  autorizado: true, // Andre em 07/12: quem manda a história já autoriza; Rodrigo mandou história e fotos pra publicar
  capa: { foto: "capa.jpg", titulo: "Guardei o boné do Eddie", credito: DELE, pos: "60% 30%", semNome: true },
  quem: { titulo: "Prazer, sou fã", nome: "Rodrigo", credito: DELE, foto: "rodrigo.jpg",
    textos: ["Sou de São Paulo.", "Pro show do Eddie no Ibirapuera, eu tive uma ideia."],
    caixa: ["Fiz tudo isso", "por ser fã dele."] },
  cenas: [
    { chapeu: "A IDEIA", titulo: "30 bonés", foto: "bone.jpg", credito: DELE, textos: [
      "Mandei fazer 30 bonés para um grupo seleto de fãs, igual a umas meninas no exterior, que compraram o boné e a camisa 34 que ele ama.",
      "Seria uma grande homenagem: todos uniformizados na grade com o boné azul e vermelho."] },
    { chapeu: "O PLANO", titulo: "Um era dele", foto: "plano.jpg", credito: DELE, textos: [
      "A ideia inicial era todas irem com a camisa 34 azul, escrito Eddie atrás, e o meu boné.",
      "E eu reservei um para entregar ao Eddie."] },
    { chapeu: "NO DIA", titulo: "Antes do show", foto: "antes.jpg", credito: DELE, textos: [
      "Antes do show, fui ver onde seria o palco!",
      "O melhor: todo mundo queria saber onde comprava o boné."] },
    { chapeu: "A CHUVA", titulo: "Dez metros", foto: "chuva.jpg", credito: DELE, textos: [
      "Por causa da forte chuva, fiquei na grade. Ele chegou bem perto, apenas uns dez metros.",
      "Eu ia lançar o boné, mas pensei bem: poderia machucar alguém ou cair fora do palco."] },
    { chapeu: "NO TELÃO", titulo: "As meninas", foto: "grade.jpg", credito: DELE, textos: [
      "No final, a turma não conseguiu se encontrar.",
      "Mas as meninas guerreiras da grade passavam toda hora no telão, bem perto do palco, com o boné que eu criei para o evento."],
      destaque: "Isso me confortou." },
    { chapeu: "DEPOIS", titulo: "Não entreguei", foto: "tv.jpg", credito: "Imagem: vídeo de @rodrigo_napier", textos: [
      "Depois, muitas que compraram me perguntaram se eu consegui entregar o boné.",
      "Disse que não."] },
    { frase: "Está guardado aqui para ele em casa, o último boné.", foto: "guardado.jpg", credito: DELE, tam: 84 },
  ],
});
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), html);
