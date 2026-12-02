// Prévia da agenda Eddie Vedder SEM publicar: carrossel de quarta + story em vídeo de cada artista num dia, com os
// clipes reais do acervo (link público do R2), a foto real e as vozes que já existirem (fala não gravada sai muda).
// Saída em media/agenda/_previa/ (fora do git).
// Uso: node scripts/agenda/vedder/previa.mjs [--dia 2026-12-03] [--inicio 2026-12-02] [--vedder id1,id2] [--sem-story]
//   --vedder: ids de shows.json pra tratar como Vedder (antes da coleta nova marcar sozinha).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { naRaiz } from "../../config.mjs";
import { lerEstado } from "../../lib/estado.mjs";
import { diaBRT } from "../../lib/brt.mjs";
import { creditarArtista } from "./artista.mjs";
import { showsVedder, legendaVedder, OPCOES_CARROSSEL, DIAS } from "./post.mjs";
import { somaDias } from "../redes/semana.mjs";
import { gerarCarrossel } from "../redes/carrossel/montar.mjs";
import { storiesDoDia, falasDaBanda, clipesDoStory } from "../redes/story-banda/dados.mjs";
import { cortarData } from "../redes/story-banda/data-cortada.mjs";
import { renderizarStory } from "../redes/story-banda/render.mjs";
import { variacaoDoDia } from "../redes/story-banda/variacao.mjs";
import { carregarTransicoes } from "../../publish/reel/transicoes.mjs";
import { materializar } from "../../publish/reel/acervo-r2.mjs";
import { listTracks, dayOfYear } from "../../publish/story-track.mjs";

const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : d; };
const dia = arg("dia", somaDias(diaBRT(), 1));
const inicio = arg("inicio", diaBRT());
const forcar = new Set(String(arg("vedder", "")).split(",").filter(Boolean));
const SAIDA = naRaiz("media/agenda/_previa");
fs.mkdirSync(SAIDA, { recursive: true });

const { shows } = await lerEstado(naRaiz("media/agenda/shows.json"), { shows: [] });
const { bandas } = await lerEstado(naRaiz("media/agenda/bandas.json"), { bandas: [] });
const cad = new Map(bandas.map((b) => [b.conta, b]));
const marcados = shows.map((s) => (forcar.has(s.id) ? { ...s, formato: "vedder" } : s))
  .flatMap((s) => (cad.get(s.banda) ? creditarArtista([s], cad.get(s.banda)) : [s]));

// carrossel de quarta (próximos 14 dias a partir de --inicio)
const lista = showsVedder(marcados, inicio);
console.log(`[previa] carrossel ${inicio} a ${somaDias(inicio, DIAS - 1)}: ${lista.length} show(s)`);
if (lista.length) {
  const slides = await gerarCarrossel(lista, bandas, inicio, somaDias(inicio, DIAS - 1), "azul", SAIDA, `carrossel-${inicio}`, OPCOES_CARROSSEL);
  fs.writeFileSync(path.join(SAIDA, `carrossel-${inicio}-legenda.txt`), legendaVedder(lista, inicio) + "\n");
  console.log(slides.map((s) => `  ${path.relative(naRaiz("."), s.arquivo)} (${s.tipo}: ${s.contas.join(", ")})`).join("\n"));
}

// story de cada artista no --dia (mesmo sorteio de clipes, voz e mapa do story real)
if (!process.argv.includes("--sem-story")) {
  const stories = storiesDoDia(marcados, bandas, dia, { vedderPronto: () => true }).filter((st) => st.vedder);
  console.log(`[previa] story ${dia}: ${stories.length} artista(s)`);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "previa-vedder-"));
  const tracks = await listTracks();
  for (const [k, st] of stories.entries()) {
    const clipes = materializar(clipesDoStory(carregarTransicoes(), dia, k) || []).map((t) => t.arq);
    if (clipes.length < 3) { console.warn(`[previa] ${st.banda}: sem 3 clipes do acervo (sem rede?)`); continue; }
    const f = falasDaBanda(st, k);
    const falas = { abertura: f.abertura, whoosh: f.whoosh, estado: f.estado, hora: f.hora, final: f.final,
      data: f.dataInteira ? cortarData(f.dataInteira, tmp) : null };
    const mudas = Object.entries(falas).filter(([, v]) => !v).map(([n]) => n);
    const logo = [st.fotoArtista, st.contaPura, st.fotoReserva].filter(Boolean).map((c) => naRaiz(`media/agenda/fotos/${c}.jpg`)).find((x) => fs.existsSync(x)) || null;
    const saida = path.join(SAIDA, `story-${dia}-${st.chaveLog}.mp4`);
    await renderizarStory({ story: st, tema: "azul", variacao: variacaoDoDia(dia, st, k, []), logo, clipes, falas,
      trilha: tracks[(dayOfYear(new Date(`${dia}T12:00:00Z`)) + k) % tracks.length].path, trilhaVolume: 0.16, saida });
    console.log(`  ${path.relative(naRaiz("."), saida)} (voz ${f.voz.nome}${mudas.length ? `; sem voz: ${mudas.join(", ")}` : ""})`);
  }
  fs.rmSync(tmp, { recursive: true, force: true });
}
