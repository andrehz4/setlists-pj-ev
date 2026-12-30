// Checklist de banda cover: tudo que a Blaymorphed (a mais completa) tem, virado em conferência automática.
// Cada item: { id, nome, passo (seção do README), situacao(b, ctx) -> { ok, info, opcional, aviso } }. aviso = depende da banda publicar. ctx vem do contexto.mjs.
// Peça nova que passar a existir pra uma banda: acrescentar aqui E no README, senão a próxima banda entra sem ela.
import { ABERTURAS, VOZES, arquivoDaFala, fraseEstado, nomeFalado } from "../redes/voz.mjs";

const BASE = ["conta", "nome", "cidade", "uf", "resumo"];
export const MIN_TRECHOS = 6; // abaixo disso o reel da semana repete imagem
const DIAS_LEITURA = 3;
const ARQUIVOS_PAGINA = ["index.html", "musicas.json", "fundo-banda.mp4", "fundo-banda-quadro.jpg", "logo.jpg", "logo-redondo.jpg"];
const falta = (lista, bom) => ({ ok: !lista.length, info: lista.length ? `falta ${lista.join(", ")}` : bom });

export function falasDaBanda(b, shows) {
  const ufs = [...new Set(shows.map((s) => s.uf).filter(Boolean))];
  const textos = [...ABERTURAS.map((f) => f(nomeFalado(b.nome))), ...ufs.map(fraseEstado).filter(Boolean)];
  return VOZES.flatMap((v) => textos.map((t) => arquivoDaFala(t, v)));
}

export const ITENS = [
  { id: "cadastro", nome: "Cadastro", passo: 1, situacao: (b) => {
    const r = falta(BASE.filter((k) => !b[k]), "completo");
    return r.ok && !b.desde ? { ok: true, info: "sem o ano de fundação (opcional)" } : r;
  } },
  { id: "leitura", nome: "Instagram lido", passo: 1, situacao: (b, c) => {
    const i = c.infos[b.conta];
    if (!i?.lidoEm) return { ok: false, info: "nunca lido" };
    const dias = Math.floor((c.agora - Date.parse(i.lidoEm)) / 864e5);
    return { ok: dias <= DIAS_LEITURA, info: dias ? `há ${dias} dia(s)` : "hoje" };
  } },
  { id: "foto", nome: "Foto do card", passo: 1, situacao: (b, c) => ({ ok: c.tem(`media/agenda/fotos/${b.conta}.jpg`), info: "" }) },
  { id: "shows", nome: "Shows na agenda", passo: 2, situacao: (b, c) => {
    const meus = c.shows.filter((s) => s.banda === b.conta && !s.fechado);
    const ruins = meus.filter((s) => !(s.casa || s.casaNome) || !s.cidade || !s.hora);
    const quais = ruins.map((s) => `${s.data.slice(8)}/${s.data.slice(5, 7)}`).join(", ");
    if (!meus.length) return { ok: true, info: "nenhum marcado" };
    return { ok: !ruins.length, aviso: true, info: `${meus.length} show(s)${ruins.length ? `, sem casa, cidade ou hora: ${quais}` : ""}` };
  } },
  { id: "pagina", nome: "Página de setlist", passo: 3, situacao: (b, c) => {
    const slug = c.slugs[b.conta];
    if (!slug) return { ok: false, info: "não existe" };
    return falta(ARQUIVOS_PAGINA.filter((a) => !c.tem(`setlist/${slug}/${a}`)), `/setlist/${slug}/`);
  } },
  { id: "logo", nome: "Logo na folha", passo: 3, situacao: (b, c) => ({ ok: c.tem(`setlist-ibirapuera/img/logo-${b.conta}.png`), info: "" }) },
  { id: "trechos", nome: "Vídeos da banda", passo: 4, situacao: (b, c) => {
    const n = c.trechos(b.conta);
    return { ok: n >= MIN_TRECHOS, info: `${n} trecho(s)${n < MIN_TRECHOS ? `, mínimo ${MIN_TRECHOS}` : ""}` };
  } },
  { id: "voz", nome: "Voz do story", passo: 5, situacao: (b, c) => {
    const f = falasDaBanda(b, c.shows.filter((s) => s.banda === b.conta)), n = f.filter((x) => !c.temAbs(x)).length;
    return { ok: !n, info: n ? `faltam ${n} de ${f.length} falas (gasta crédito)` : `${f.length} falas` };
  } },
  { id: "tutorial", nome: "Vídeo tutorial", passo: 6, situacao: (b, c) => {
    const slug = c.slugs[b.conta];
    return { ok: Boolean(slug) && c.tem(`reels-especiais/tutorial-bandas/bandas/${slug}.json`), info: "" };
  } },
  { id: "mensagem", nome: "Mensagem pra banda", passo: 7, situacao: (b, c) => {
    const slug = c.slugs[b.conta];
    return { ok: Boolean(slug) && c.tem(`reels-especiais/tutorial-bandas/mensagem-${slug}.txt`), info: "" };
  } },
  { id: "vedder", nome: "Show solo do vocalista", passo: 8, situacao: (b) => ({ ok: Boolean(b.vedder), opcional: true, info: b.vedder?.nome || "só se fizer tributo ao Eddie" }) },
];

// Perfil de artista (Lenny Prado, Daniel Lima) não é banda: só cadastro, leitura, foto e shows.
const DE_ARTISTA = new Set(["cadastro", "leitura", "foto", "shows", "vedder"]);

export function conferirBanda(b, ctx) {
  return ITENS.filter((i) => !b.artista || DE_ARTISTA.has(i.id)).map((i) => ({ id: i.id, nome: i.nome, passo: i.passo, ...i.situacao(b, ctx) }));
}
export const pendencias = (r) => r.filter((i) => !i.ok && !i.opcional && !i.aviso);
