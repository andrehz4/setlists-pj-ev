// Roda o pipeline REAL de publicacao contra o mock, setando as envs que
// apontam a Graph API e o fetch de media pro server local. Cross-plataforma
// (nao depende de cross-env). Uso:
//   node mock-ig/run.mjs feed    -> run-publish.mjs (carrossel/single)
//   node mock-ig/run.mjs story   -> run-publish-story.mjs
//   node mock-ig/run.mjs reel    -> run-publish-reel.mjs (fora do domingo BRT, acrescentar --force)
//   node mock-ig/run.mjs show-da-semana [--force] -> show-da-semana/publicar.mjs (slides do R2, fila não é gravada)
//
// Pressupoe o mock server rodando (npm run mock:server) na MOCK_IG_PORT.

const PORT = process.env.MOCK_IG_PORT || "8788";
const base = `http://127.0.0.1:${PORT}`;

process.env.IG_API_BASE ||= base;
process.env.REPO_PUBLIC_BASE ||= base; // o "IG" busca os slides/MP4 do mock
process.env.IG_USER_ID ||= "mock_user";
process.env.IG_ACCESS_TOKEN ||= "mock_token";
// Facebook Pages tambem apontado pro mock: o e2e do feed exercita os 2 canais.
process.env.FB_API_BASE ||= base;
process.env.FB_PAGE_ID ||= "mock_page";
process.env.FB_PAGE_TOKEN ||= "mock_token";
process.env.PUBLISH_FB ||= "1";

const mode = ["story", "reel", "capsula", "contrib", "agenda-reel", "show-da-semana"].includes(process.argv[2]) ? process.argv[2] : "feed";
// passa o resto dos args (ex: --max-batches=2) pro pipeline; --no-git sempre
// (os slides ficam no disco e o mock serve de la, nada vai pro github).
const passthrough = process.argv.slice(3);
process.argv = [process.argv[0], process.argv[1], "--no-git", ...passthrough];

console.log(`[mock-ig/run] modo=${mode} IG_API_BASE=${base} (--no-git forcado)`);

if (mode === "story") {
  await import("../scripts/publish/run-publish-story.mjs");
} else if (mode === "reel") {
  await import("../scripts/publish/run-publish-reel.mjs");
} else if (mode === "agenda-reel") {
  process.env.AGENDA_REEL ||= "1";
  const { publicarReelAgenda } = await import("../scripts/publish/agenda-reel/publicar.mjs");
  const i = passthrough.indexOf("--inicio");
  await publicarReelAgenda({ inicio: i >= 0 ? passthrough[i + 1] : undefined, git: false });
} else if (mode === "show-da-semana") {
  process.env.SHOW_DA_SEMANA ||= "1";
  const { publicarShowDaSemana } = await import("../scripts/publish/show-da-semana/publicar.mjs");
  await publicarShowDaSemana({ force: passthrough.includes("--force"), git: false });
} else if (mode === "contrib") {
  await import("../scripts/contrib/publicar.mjs");
} else if (mode === "capsula") {
  await import("../scripts/publish/run-publish-capsula.mjs");
} else {
  await import("../scripts/publish/run-publish.mjs");
}
