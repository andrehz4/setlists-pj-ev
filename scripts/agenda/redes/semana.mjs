// "Agenda da semana" (segunda a domingo): seleção dos shows e legenda com o @ da banda e o @ da casa.
// Funções puras, testadas.
import { horaCurta } from "./regiao.mjs";
import { contaDoShow, chaveDoShow } from "../vedder/artista.mjs";

const SEMANA = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
export const somaDias = (dia, n) => new Date(Date.parse(`${dia}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
export const diaSemana = (d) => SEMANA[new Date(`${d}T12:00:00Z`).getUTCDay()];
export const dm = (d) => d.split("-").reverse().slice(0, 2).join("/");
// Segunda-feira da semana do dia (a própria, se já for segunda).
export const segundaDa = (dia) => somaDias(dia, -((new Date(`${dia}T12:00:00Z`).getUTCDay() + 6) % 7));

// Shows públicos de `inicio` (inclusive) até `dias - 1` dias depois (semana = 7).
export function showsDaSemana(shows, inicio, dias = 7) {
  const fim = somaDias(inicio, dias - 1);
  return shows.filter((s) => !s.fechado && s.data >= inicio && s.data <= fim);
}

// O Instagram recusa legenda com mais de 20 menções: passado o teto, o nome sai sem "@" (a agenda continua inteira).
export const MAX_MENCOES = 20;

// Agrupada por banda: o @ da banda aparece uma vez só, com os shows dela embaixo (menos repetição = menos cara
// de spam). @ de casa repetida também sai uma vez só; da 2a em diante vai sem @.
// `opts` (agenda Eddie Vedder, scripts/agenda/vedder/): titulo(inicio, fim), dias e hashtags próprios.
const TITULO = (i, f) => `🎸 AGENDA DA SEMANA: Pearl Jam ao vivo no Brasil (${dm(i)} a ${dm(f)})`;
const TAGS = "#pearljam #pearljamcover #pearljamtributo #agendadeshows #smufdpj";
const AVISO = "Confirme sempre no perfil da banda antes de sair de casa.";
export function legendaSemana(lista, inicio, { titulo = TITULO, dias = 7, hashtags = TAGS, aviso = AVISO } = {}) {
  let mencoes = 0;
  const citadas = new Set();
  const arroba = (h) => {
    if (citadas.has(h) || mencoes >= MAX_MENCOES) return h;
    citadas.add(h); mencoes++;
    return `@${h}`;
  };
  const porBanda = new Map();
  for (const s of lista) (porBanda.get(chaveDoShow(s)) || porBanda.set(chaveDoShow(s), []).get(chaveDoShow(s))).push(s);
  // artista sem @ próprio (Eddu Vedder): nome e o @ da banda entre parênteses
  const quem = (s) => (s.artista && !s.contaArtista ? `${s.artista} (${arroba(s.banda)})` : arroba(contaDoShow(s)));
  const linhas = [...porBanda].flatMap(([, shows], i) => [
    ...(i ? [""] : []),
    quem(shows[0]),
    ...shows.map((s) => {
      const onde = s.casa ? arroba(s.casa) : s.casaNome || "";
      const lugar = [onde, [s.cidade, s.uf].filter(Boolean).join("/")].filter(Boolean).join(", ");
      return `${diaSemana(s.data)} ${dm(s.data)} · ${lugar || "local a confirmar"}${s.hora ? ` (${horaCurta(s.hora)})` : ""}`
        .replace(/\s+/g, " ").trim();
    }),
  ]);
  return [
    titulo(inicio, somaDias(inicio, dias - 1)),
    "",
    ...linhas,
    "",
    aviso,
    "Agenda completa e atualizada: somaisumfadepearljam.com.br/agenda",
    "",
    hashtags,
  ].join("\n");
}

export const contasDaSemana = (lista) => [...new Set(lista.flatMap((s) => [contaDoShow(s), s.casa].filter(Boolean)))];
