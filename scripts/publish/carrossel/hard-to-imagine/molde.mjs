// Molde do quadro "Hard to Imagine" (história real de fã): recebe os dados da história e devolve o HTML dos slides.
// Ordem fixa: capa, quem conta, cenas, chamada. Exemplo completo: reels-especiais/hard-to-imagine-piloto/gera.mjs
import { capaCheia, slide, pagina, em, foto, texto, linha, caixa, aspas } from "../pecas.mjs";

export const ASSINATURA = "Difícil de imaginar. Mas aconteceu comigo.";
const mao = (t, tam = 50, cor = "var(--destaque)") => `<div style="font-family:'Permanent Marker',cursive;font-size:${tam}px;line-height:1.1;color:${cor};">${t}</div>`;
const nome = (larg) => `<img src="uploads/nome.png" alt="Hard to Imagine" style="display:block;width:${larg}px;">`;
const paragrafos = (ts) => ts.map((t) => texto(t)).join(linha);
const vaga = `<div style="background:var(--claro);padding:12px;transform:rotate(-2deg);width:400px;"><div style="width:400px;height:500px;background:var(--papel2);color:var(--fundo);display:flex;align-items:center;justify-content:center;text-align:center;font-weight:900;font-size:38px;line-height:1.2;">FOTO<br>DO FÃ<br>AQUI</div></div>`;
// O subir.mjs recusa página com data-rascunho: história sem autorização nunca vai pro ar.
const carimbo = (t) => em(72, `<div data-rascunho style="background:var(--papel);color:var(--fundo);font-weight:900;font-size:20px;letter-spacing:.06em;padding:10px 14px;">${t}</div>`, "right:64px;");

const capa = ({ numero, fa, capa: c }) => capaCheia({ arq: c.foto, chapeu: `HARD TO IMAGINE #${numero}`, pos: c.pos, altura: c.altura ?? 960, tam: c.tam ?? 132,
  credito: c.credito, titulo: c.semNome ? c.titulo : `${nome(800)}<div style="height:22px"></div>${c.titulo}`,
  apoio: mao(ASSINATURA, 40, "var(--claro)") + `<div style="margin-top:12px;">${fa}</div>` });

const quemConta = ({ quem: q }, total) => slide({ n: 2, total, chapeu: "QUEM CONTA", titulo: q.titulo, fonte: q.credito,
  corpo: em(350, q.foto ? foto(q.foto, 400, 500, -2) : vaga, "left:72px;")
    + em(350, mao(q.nome, 58) + linha + paragrafos(q.textos), "left:560px;right:72px;") + (q.caixa ? em(960, caixa(...q.caixa)) : "") });

// Cena com `frase` = citação grande (palavras exatas da pessoa); sem `frase` = foto, título e parágrafos.
const cena = (c, n, total, fa) => {
  const giro = n % 2 ? 1.2 : -1.2;
  const corpo = c.frase
    ? em(160, foto(c.foto, 912, 560, giro)) + em(890, aspas(c.frase, c.tam ?? 92)) + em(1120, mao(fa, 42))
    : em(310, foto(c.foto, 912, 500, giro)) + em(890, paragrafos(c.textos) + (c.destaque ? linha + texto(c.destaque, 38, "var(--destaque)") : ""));
  return slide({ n, total, chapeu: c.chapeu ?? "NAS PALAVRAS DE QUEM VIVEU", titulo: c.titulo, fonte: c.credito, corpo });
};

const chamada = (fa, total) => slide({ n: total, total, chapeu: "HARD TO IMAGINE", titulo: "E com você?",
  corpo: em(330, mao("Aconteceu com você também?", 62))
    + em(490, texto(`Você tem uma história única com o Pearl Jam, igual à de <span style="color:var(--destaque)">${fa}</span>?`, 54))
    + em(800, caixa("Manda pra gente por DM", "ou conta aqui nos comentários. A próxima pode ser a sua.")) + em(1050, nome(700)) });

export function montarHistoria(h) {
  if (!/^@[\w.]+$/.test(h.fa || "")) throw new Error("fa: o @ de quem viveu a história, com arroba");
  for (const c of [h.capa, ...h.cenas]) if (!c.credito) throw new Error("foto sem crédito: dizer quem tirou");
  if (h.quem.foto && !h.quem.credito) throw new Error("foto sem crédito: dizer quem tirou");
  const total = h.cenas.length + 3;
  const slides = [capa(h), quemConta(h, total), ...h.cenas.map((c, i) => cena(c, i + 3, total, h.fa)), chamada(h.fa, total)];
  // Só `autorizado: true` tira o carimbo.
  const selo = h.autorizado === true ? "" : carimbo(h.carimbo ?? "RASCUNHO · SEM AUTORIZAÇÃO");
  return pagina(slides.map((s) => s.replace(/<\/div>$/, `${selo}</div>`))).replace("&family=Archivo", "&family=Permanent+Marker&family=Archivo");
}
