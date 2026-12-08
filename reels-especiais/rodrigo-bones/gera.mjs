// Hard to Imagine #3. Fotos em design/uploads/ (fora do git). Ver: npm run carrossel:ver -- rodrigo-bones verde-forte
// Texto: palavras do Rodrigo nas DMs de 07/12/2026, cortadas e reordenadas. Nada inventado. Fotos de outras fãs ficaram de fora.
// Ângulo (revisão Carbon High + vídeo do Long Way): a escolha a dez metros do Eddie, não "o boné não entregue".
// O Eddie acenou PARA TODOS (palavras dele): nunca escrever que acenou pro Rodrigo ou pros bonés.
import fs from "node:fs";
import { montarHistoria } from "../../scripts/publish/carrossel/hard-to-imagine/molde.mjs";

const DELE = "Foto: arquivo @rodrigo_napier";
const html = montarHistoria({
  numero: 3, fa: "@rodrigo_napier",
  autorizado: true, // Andre em 07/12: quem manda a história já autoriza
  capa: { foto: "capa.jpg", titulo: "A dez metros dele", credito: DELE, pos: "60% 30%", semNome: true },
  quem: { titulo: "Prazer, sou fã", nome: "Rodrigo", credito: DELE, foto: "rodrigo.jpg",
    textos: ["Sou de São Paulo e tenho 54 anos. Fui nos dois dias de show, e em 2018 também.", "Pro show do Eddie no Ibirapuera, eu tive uma ideia."], // 53 anos, faz 54 em 16/12 (antes do post de 21/12)
    caixa: ["Fiz tudo isso", "por ser fã dele."] },
  cenas: [
    { chapeu: "A IDEIA", titulo: "30 bonés", foto: "bone.jpg", credito: DELE, textos: [
      "Mandei fazer 30 bonés para um grupo seleto de fãs, igual a umas meninas no exterior, que compraram o boné e a camisa 34 que ele ama.",
      "Seria uma grande homenagem: todos uniformizados na grade com o boné azul e vermelho."] },
    { chapeu: "O PLANO", titulo: "Um era dele", foto: "tv.jpg", credito: "Imagem: vídeo de @rodrigo_napier", textos: [
      "Todas foram com a camisa 34 azul, escrito Eddie atrás, e o meu boné. Todo mundo queria saber onde comprava.",
      "E eu reservei um para entregar ao Eddie."] },
    { chapeu: "NO DIA", titulo: "Antes do show", foto: "antes.jpg", credito: DELE, textos: [
      "Antes do show, fui ver onde seria o palco!",
      "No final, a turma não conseguiu se encontrar. Por causa da forte chuva, fiquei na grade."] },
    { chapeu: "LONG WAY", titulo: "Dez metros", foto: "chuva.jpg", credito: DELE, textos: [
      "Foi à noite, no dia 22, segundo dia de show. Tocava Long Way, e ele chegou bem perto, apenas uns dez metros.",
      "Eu ia lançar o boné, mas pensei bem: poderia machucar ou cair fora do palco."],
      destaque: "E fiquei com ele guardado." },
    { chapeu: "NA GRADE", titulo: "\"Eddie, Eddie\"", foto: "aceno.jpg", credito: "Imagem: vídeo de uma amiga do @rodrigo_napier", textos: [
      "Uma amiga gravou. No começo do vídeo, dá para ouvir a minha voz chamando \"Eddie, Eddie\".",
      "Depois ele acena para todos."] },
    { chapeu: "NO TELÃO", titulo: "As meninas", foto: "telao.jpg", credito: "Imagem: vídeo de @rodrigo_napier", textos: [
      "Depois, muitas que compraram me perguntaram se eu consegui entregar. Disse que não.",
      "Mas o mais bacana: as meninas guerreiras da grade, como a Marcia, a Jamilie e a Thais, passavam toda hora no telão, bem perto do palco, com o boné que eu criei para o evento."] },
    { frase: "Está guardado aqui para ele em casa, o último boné.", foto: "guardado.jpg", credito: DELE, tam: 84 },
  ],
});
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), html);
