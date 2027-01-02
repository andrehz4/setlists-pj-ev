// Slide final da cápsula: manda o leitor pra legenda imitando a própria legenda do Instagram,
// com o dedo no "mais". Ligado por CAPSULA_CHAMADA=legenda; sem isso, sai o slide antigo.
import path from "node:path";
import { F_ANTON, F_INTER, F_INTER_XB, F_PLAYFAIR } from "../../fontconfig-boot.mjs";
import { sharp, SLIDE_W, SLIDE_H, SLIDES_DIR, escapeXml, hexToRgb, ensureSlidesDir, fundo } from "../../slide/base.mjs";
import { capsuleColors, buildCtaSlide } from "../../slide/capsula.mjs";
import { measureText } from "../../slide/texto.mjs";
import { mao } from "./mao.mjs";
import { AMARELO, chamadaLigada } from "./rodape.mjs";

const CORPO = 40;
const CARD = { x: 60, y: 690, w: 960, h: 290, pad: 40 };
const MAIS = "mais";

const larguraTexto = (t, family = F_INTER) => measureText(t, { size: CORPO, family });

// Quebra o começo do título em duas linhas, como o Instagram faz, deixando espaço pro "… mais".
export async function linhasDaLegenda(titulo, medir = larguraTexto) {
  const util = CARD.w - CARD.pad * 2;
  const limites = [util - (await medir("smufdpj", F_INTER_XB)) - 14, util - 210];
  const palavras = String(titulo || "").trim().split(/\s+/);
  const linhas = [];
  for (const limite of limites) {
    let linha = "";
    while (palavras.length) {
      const tentativa = linha ? `${linha} ${palavras[0]}` : palavras[0];
      if ((await medir(tentativa)) > limite) break;
      linha = tentativa;
      palavras.shift();
    }
    linhas.push(linha);
  }
  return linhas;
}

const seta = (x, y) => `<path d="M${x - 46} ${y} L${x} ${y + 42} L${x + 46} ${y}" fill="none" stroke="${AMARELO}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>`;

export async function svgChamada({ titulo, frase = ["A HISTÓRIA", "CONTINUA"] }, cor) {
  const { accent } = capsuleColors(cor);
  const cx = SLIDE_W / 2;
  const [l1, l2] = await linhasDaLegenda(titulo);
  const x0 = CARD.x + CARD.pad;
  const y1 = CARD.y + 90, y2 = y1 + 66;
  const xTexto = x0 + Math.round(await larguraTexto("smufdpj", F_INTER_XB)) + 14;
  const xMais = x0 + Math.round(await larguraTexto(`${l2}…`)) + 30;
  const wMais = Math.round(await larguraTexto(MAIS, F_INTER_XB));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SLIDE_W}" height="${SLIDE_H}" viewBox="0 0 ${SLIDE_W} ${SLIDE_H}">
  <rect width="${SLIDE_W}" height="${SLIDE_H}" fill="${accent}"/>
  <text x="${cx}" y="80" text-anchor="middle" font-family="${F_PLAYFAIR}" font-style="italic" font-weight="900" font-size="30" fill="#ffffff" letter-spacing="-0.5">Só Mais um Fã de PEARL JAM</text>
  <text x="${cx}" y="290" text-anchor="middle" font-family="${F_ANTON}" font-size="150" fill="#ffffff">${escapeXml(frase[0])}</text>
  <text x="${cx}" y="446" text-anchor="middle" font-family="${F_ANTON}" font-size="150" fill="#ffffff">${escapeXml(frase[1])}</text>
  <rect x="150" y="476" width="780" height="172" fill="${AMARELO}"/>
  <text x="${cx}" y="618" text-anchor="middle" font-family="${F_ANTON}" font-size="150" fill="#0b0b0b">NA LEGENDA</text>

  <rect x="${CARD.x}" y="${CARD.y}" width="${CARD.w}" height="${CARD.h}" rx="28" fill="#ffffff"/>
  <text x="${x0}" y="${y1}" font-family="${F_INTER_XB}" font-weight="800" font-size="${CORPO}" fill="#0b0b0b">smufdpj</text>
  <text x="${xTexto}" y="${y1}" font-family="${F_INTER}" font-size="${CORPO}" fill="#0b0b0b">${escapeXml(l1)}</text>
  <text x="${x0}" y="${y2}" font-family="${F_INTER}" font-size="${CORPO}" fill="#0b0b0b">${escapeXml(l2)}…</text>
  <rect x="${xMais - 16}" y="${y2 - 44}" width="${wMais + 32}" height="62" rx="14" fill="${AMARELO}" stroke="#0b0b0b" stroke-width="4"/>
  <text x="${xMais}" y="${y2}" font-family="${F_INTER_XB}" font-weight="800" font-size="${CORPO}" fill="#0b0b0b">${MAIS}</text>
  ${mao({ x: xMais + wMais / 2, y: y2 + 26, escala: 1.05, giro: -12 })}

  <text x="${CARD.x}" y="1096" font-family="${F_ANTON}" font-size="76" fill="#ffffff">TOQUE EM “MAIS”</text>
  <text x="${CARD.x}" y="1156" font-family="${F_INTER_XB}" font-weight="800" font-size="36" fill="#ffffff">aqui embaixo, no texto do post</text>
  ${[250, cx, SLIDE_W - 250].map((x) => seta(x, 1212) + seta(x, 1268)).join("")}
</svg>`;
}

export async function buildSlideFinal(cap, destId, cor) {
  if (!chamadaLigada()) {
    return buildCtaSlide({ hook: "o maior acervo de Pearl Jam do Brasil" }, destId, cor);
  }
  return gravarChamada({ titulo: cap.title_pt }, destId, cor);
}

export async function gravarChamada(dados, destId, cor) {
  await ensureSlidesDir();
  const dest = path.join(SLIDES_DIR, `${destId}.jpg`);
  const svg = await svgChamada(dados, cor);
  const base = await fundo(hexToRgb(capsuleColors(cor).accent));
  await sharp(base).composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 88, mozjpeg: true }).toFile(dest);
  return { path: dest, id: destId, reused: false };
}
