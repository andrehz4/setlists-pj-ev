// Gera design/carrossel.html: Patricia Costa (@patsy_costa77), a fã que escreve novelas com nome de música do Pearl Jam.
// Fontes: DMs dela à página (07, 08 e 09/12/2026) e o perfil público AntonellaVedder no Wattpad (API v3, lido em 08/12/2026).
// Fotos: enviadas por ela pra este post (domingo no Ibirapuera). Capas: Wattpad, uso liberado por ela.
// Regra: falar dela e da obra, nunca do enredo (as histórias põem gente real como personagem).
// Revisão de narrativa (09/12): roteirista + Gemini 4 Carbon High. Gancho na capa, payoff no 6.
// Ver: npm run carrossel:ver -- come-back rosa
import fs from "node:fs";
import { capaCheia, slide, pagina, em, texto, linha, caixa, grande, aspas } from "../../scripts/publish/carrossel/pecas.mjs";

const total = 7;
const D = "color:var(--destaque);";
const FW = "Fonte: Wattpad (AntonellaVedder)";
// Foto em moldura, centralizada no slide e no rosto (pos = object-position)
const foto = (arq, larg, alt, rot = 0, pos = "50% 50%") => `<div style="margin:0 auto;background:var(--claro);padding:12px;transform:rotate(${rot}deg);box-shadow:0 18px 44px rgba(0,0,0,.6);width:${larg}px;"><img src="uploads/${arq}" alt="" style="display:block;width:${larg}px;height:${alt}px;object-fit:cover;object-position:${pos};"></div>`;
const capinha = (arq, rot) => foto(arq, 270, 420, rot);
const fila = (arqs, top) => em(top, `<div style="display:flex;gap:34px;justify-content:center;">${arqs.map((a, i) => capinha(a, [-2, 1.5, -1][i])).join("")}</div>`, "left:40px;right:40px;");

const slides = [
  capaCheia({ arq: "solo-capa.jpg", pos: "50% 62%", chapeu: "FÃ QUE ESCREVE", credito: "Foto: Patricia Costa (@patsy_costa77)", tam: 118,
    titulo: `Ela escreveu <span style="${D}">Off He Goes</span>. No show, o Eddie tocou.`, apoio: "A professora com 47 histórias batizadas com músicas do Pearl Jam." }),
  slide({ n: 2, total, chapeu: "QUEM É", titulo: "Patricia Costa", fonte: "Fonte e foto: Patricia Costa",
    corpo: em(320, foto("duas.jpg", 900, 520, -1.2, "50% 40%"), "left:0;right:0;")
      + em(920, texto("49 anos, professora de inglês. Nasceu em São Paulo e mora há 20 anos em Mogi Guaçu. Na foto, ela é a da esquerda.", 38) + linha
      + texto(`Fã desde 1991, quando tinha 13 anos. Antes do domingo no Ibirapuera, foram <span style="${D}">35 anos de espera</span>.`, 38)) }),
  slide({ n: 3, total, chapeu: "COMO COMEÇOU", titulo: "Sem querer", fonte: "Fontes: Patricia Costa e Wattpad (AntonellaVedder)",
    corpo: em(350, texto("Pesquisando a vida do Eddie, ela caiu no Wattpad, o site onde fã escreve histórias sobre os ídolos. A regra dela: cada história nasce de uma música, e os primeiros capítulos explicam a canção.", 38) + linha
      + grande("47 histórias", 110) + texto("desde abril de 2023, assinando como AntonellaVedder", 36) + linha
      + grande("2.162 capítulos", 110) + linha
      + grande("25 mil leituras", 110)) }),
  slide({ n: 4, total, chapeu: "A ESTANTE", titulo: "Reconhece?", fonte: "Capas: Wattpad (AntonellaVedder)",
    corpo: fila(["capa-even-flow.jpg", "capa-black.jpg", "capa-daughter.jpg"], 330) + fila(["capa-corduroy.jpg", "capa-yellow-ledbetter.jpg", "capa-leash.jpg"], 790) }),
  slide({ n: 5, total, chapeu: "IBIRAPUERA 2026", titulo: "Enfim, o Eddie", fonte: "Fonte e foto: Patricia Costa",
    corpo: em(330, foto("patricia-dm-1.jpg", 900, 500, 1.2, "50% 70%"), "left:0;right:0;")
      + em(910, texto("Ela viu o Eddie pela primeira vez no Best of Blues and Rock. Foi nos dois shows.", 38) + linha
      + texto("No domingo pegou grade, com a turma do grupo da Black Circle, banda tributo de São Paulo.", 38)) }),
  slide({ n: 6, total, chapeu: "A COINCIDÊNCIA", titulo: "Off He Goes", fonte: `${FW} · Patricia Costa`,
    corpo: em(340, capinha("capa-off-he-goes.jpg", -2), "left:72px;")
      + em(350, texto("Em junho, ela publicou uma história chamada Off He Goes.", 40) + linha
      + texto("No domingo, as amigas gritaram pedindo a música. O Eddie ouviu, cantou e no fim apontou pra elas.", 40), "left:420px;right:72px;")
      + em(900, aspas("Foi pura coincidência. Elas não leram a história", 70)) }),
  slide({ n: 7, total, chapeu: "E VOCÊ?", titulo: "Vira história?", fonte: "Wattpad: AntonellaVedder · IG: @patsy_costa77",
    corpo: em(350, texto(`As histórias estão no Wattpad, no perfil <span style="${D}">AntonellaVedder</span>. Quer começar? A primeira série dela, Come Back, já está na 5ª temporada.`, 40) + linha
      + texto("No Instagram ela é a @patsy_costa77.", 40) + linha + linha
      + caixa("Qual música do Pearl Jam você queria ver virar história?", "Conta nos comentários.")) }),
];
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), pagina(slides));
console.log("design/carrossel.html:", slides.length, "slides");
