// Bug (02/12/2026): o Play da TAB não tocava em produção. O sintetizador do alphaTab roda num Worker criado de blob:,
// a CSP não tinha worker-src e o navegador caía no script-src, que não libera blob:.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { naRaiz } from "../config.mjs";

// Ordem de queda da especificação pra Worker: worker-src, child-src, script-src, default-src.
function regraDoWorker(csp) {
  const regras = new Map(csp.split(";").map((d) => d.trim().split(/\s+/)).map(([nome, ...fontes]) => [nome, fontes]));
  const nome = ["worker-src", "child-src", "script-src", "default-src"].find((n) => regras.has(n));
  return { nome, fontes: regras.get(nome) };
}

// CSP do bloco "/*" (o global) do _headers.
function cspGlobal() {
  const linhas = readFileSync(naRaiz("_headers"), "utf8").split("\n");
  const inicio = linhas.findIndex((l) => l.trim() === "/*");
  const fim = linhas.findIndex((l, i) => i > inicio && /^\S/.test(l));
  const linha = linhas.slice(inicio + 1, fim).find((l) => l.includes("Content-Security-Policy:"));
  return linha.replace(/^.*?Content-Security-Policy:\s*/, "");
}

const ANTIGA = "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com " +
  "https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
  "img-src 'self' https: data: blob:; media-src 'self' blob:; object-src 'none'";

test("prova do bug: na CSP antiga o Worker cai no script-src, sem blob:", () => {
  const { nome, fontes } = regraDoWorker(ANTIGA);
  assert.equal(nome, "script-src");
  assert.ok(!fontes.includes("blob:"));
});

test("_headers atual libera Worker do próprio site e de blob: enquanto a TAB tiver tocador", (t) => {
  if (!/enablePlayer:\s*true/.test(readFileSync(naRaiz("index.html"), "utf8"))) return t.skip("TAB sem tocador");
  const { nome, fontes } = regraDoWorker(cspGlobal());
  assert.equal(nome, "worker-src");
  assert.deepEqual([...fontes].sort(), ["'self'", "blob:"]);
});

test("script-src global continua sem blob: (a liberação é só pro Worker)", () => {
  assert.doesNotMatch(cspGlobal(), /script-src[^;]*blob:/);
});

test("linha da CSP cabe no limite de 2000 caracteres do Cloudflare Pages", () => {
  assert.ok(cspGlobal().length < 1950);
});
