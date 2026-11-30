// Gera design/carrossel.html: "Os dois pôsteres do Ibirapuera viram um só" (Ian Williams 20/11 + Munk One 22/11).
// Crédito da descoberta (@mih__carvalho) só no último slide e na legenda. Modelo do ranking (Claude Design), paleta laranja.
// design/uploads/painel.png (1637x1054, fora do git) sai do monta-painel.mjs (sexta 791 px + domingo 846 px, alinhados).
// Uso: node reels-especiais/posters-interligados/gera.mjs && node scripts/publish/carrossel/render.mjs \
//        reels-especiais/posters-interligados/design/carrossel.html reels-especiais/posters-interligados/saida laranja
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const TOTAL = 8;
const PW = 1637, PH = 1054; // painel com os dois pôsteres lado a lado
const BS = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;";
const S = "width:1080px;height:1350px;position:relative;overflow:hidden;flex:none;";
const rodape = (n) => `
  <div style="position:absolute;bottom:40px;left:72px;right:72px;display:flex;align-items:center;justify-content:space-between;color:var(--claro);">
    <div style="display:flex;align-items:center;gap:14px;"><div style="width:62px;height:62px;border-radius:50%;overflow:hidden;border:3px solid var(--destaque);background:var(--papel);"><img src="uploads/selo-smufdpj.jpg" alt="selo" style="width:100%;height:100%;object-fit:cover;transform:scale(1.1);"></div><div style="font-weight:800;font-size:26px;">@smufdpj</div></div>
    <div style="display:flex;align-items:center;gap:22px;font-weight:700;font-size:22px;"><div>Arte: @ianwilliamsart e @munk_one</div><div style="${BS}font-size:30px;color:var(--destaque);">${String(n).padStart(2, "0")}/${TOTAL}</div></div>
  </div>`;
const tag = (txt) => `<div style="display:inline-block;background:var(--destaque);color:var(--fundo);font-weight:900;font-size:24px;letter-spacing:.14em;padding:8px 14px;">${txt}</div>`;
// Lupa: recorte (x,y,w,h em px do painel) mostrado com largura `larg`, moldura branca, leve giro e linha da emenda (emX)
const EMENDA = 791;
const lupa = (x, y, w, h, larg, rot = 0, num = "", emenda = false) => {
  const k = larg / w, alt = Math.round(h * k);
  const linha = emenda ? `<div style="position:absolute;top:12px;bottom:12px;left:${12 + (EMENDA - x) * k - 2}px;width:0;border-left:4px dashed var(--destaque);"></div>` : "";
  return `<div style="position:relative;background:var(--claro);padding:12px;transform:rotate(${rot}deg);box-shadow:0 18px 44px rgba(0,0,0,.5);width:${larg}px;">
  <div style="width:${larg}px;height:${alt}px;background:url(uploads/painel.png) no-repeat;background-size:${PW * k}px ${PH * k}px;background-position:${-x * k}px ${-y * k}px;"></div>${linha}
  ${num ? `<div style="position:absolute;top:-26px;left:-26px;width:76px;height:76px;border-radius:50%;background:var(--alerta);color:var(--claro);display:flex;align-items:center;justify-content:center;${BS}font-size:46px;">${num}</div>` : ""}</div>`;
};
const titulo = (t, tam = 130) => `<div style="margin-top:18px;${BS}font-size:${tam}px;line-height:.88;text-transform:uppercase;letter-spacing:-2px;color:var(--destaque);">${t}</div>`;
const texto = (t) => `<div style="font-weight:800;font-size:38px;line-height:1.22;">${t}</div>`;
const fundo = `${S}background:var(--fundo);color:var(--claro);`;
const legenda = (t) => `<div style="font-weight:800;font-size:26px;line-height:1.2;color:var(--destaque);">${t}</div>`;

const slides = [];

slides.push(`<div data-screen-label="slide-01" style="${fundo}">
  <div style="position:absolute;top:60px;left:72px;">${tag("VOCÊ TINHA REPARADO?")}</div>
  <div style="position:absolute;top:160px;left:60px;">${lupa(0, 0, PW, PH, 936, -1.5, "", true)}</div>
  <div style="position:absolute;top:820px;left:64px;right:64px;${BS}font-size:118px;line-height:.88;text-transform:uppercase;color:var(--destaque);letter-spacing:-2px;">Os dois pôsteres são um só</div>
  <div style="position:absolute;top:1060px;left:64px;right:64px;font-weight:800;font-size:34px;line-height:1.2;">O Eddie Vedder fez duas noites no Ibirapuera pelo Best of Blues and Rock, e cada uma ganhou um pôster oficial. Coloca um do lado do outro e a paisagem continua.</div>
  <div style="position:absolute;bottom:42px;right:64px;${BS}font-size:44px;color:var(--destaque);letter-spacing:2px;">ARRASTA →</div>
</div>`);

slides.push(`<div data-screen-label="slide-02" style="${fundo}">
  <div style="position:absolute;top:72px;left:72px;right:72px;">${tag("COMO MONTAR")}${titulo("Sexta na esquerda, domingo na direita", 112)}</div>
  <div style="position:absolute;top:440px;left:64px;">${lupa(0, 0, 791, PH, 420, -2)}</div>
  <div style="position:absolute;top:440px;left:556px;">${lupa(791, 0, 846, PH, 450, 2)}</div>
  <div style="position:absolute;top:1060px;left:72px;width:440px;">${legenda("20/11 · Ian Williams")}</div>
  <div style="position:absolute;top:1060px;left:570px;width:440px;">${legenda("22/11 · Munk One")}</div>
  <div style="position:absolute;top:1120px;left:72px;right:72px;font-weight:800;font-size:30px;line-height:1.2;">Dois artistas, dois shows inesquecíveis do Eddie em São Paulo e uma paisagem só, que continua de um papel pro outro.</div>
  ${rodape(2)}
</div>`);

slides.push(`<div data-screen-label="slide-03" style="${fundo}">
  <div style="position:absolute;top:72px;left:72px;right:72px;">${tag("1 · A PONTE")}${titulo("A Estaiada se completa")}</div>
  <div style="position:absolute;top:370px;left:220px;">${lupa(580, 0, 470, 440, 630, -1.5, "1", true)}</div>
  <div style="position:absolute;top:1000px;left:72px;right:72px;">${texto("Os cabos verdes que saem do canto do pôster de sexta vão parar no mastro em X do pôster de domingo. O cartão-postal de São Paulo só fica inteiro com os dois juntos.")}</div>
  ${rodape(3)}
</div>`);

slides.push(`<div data-screen-label="slide-04" style="${fundo}">
  <div style="position:absolute;top:72px;left:72px;right:72px;">${tag("2 · O MORRO")}${titulo("O mato não acaba na borda")}</div>
  <div style="position:absolute;top:370px;left:240px;">${lupa(620, 280, 400, 360, 600, 1.5, "2", true)}</div>
  <div style="position:absolute;top:990px;left:72px;right:72px;">${texto("O morro azul que o motoboy encara na sexta continua no morro verde do domingo, na mesma altura. Concreto e mata, do jeito que os dois artistas enxergaram o Ibirapuera.")}</div>
  ${rodape(4)}
</div>`);

slides.push(`<div data-screen-label="slide-05" style="${fundo}">
  <div style="position:absolute;top:72px;left:72px;right:72px;">${tag("3 · A ÁGUA")}${titulo("O rio dourado atravessa")}</div>
  <div style="position:absolute;top:390px;left:150px;">${lupa(560, 760, 480, 294, 760, -1.5, "3", true)}</div>
  <div style="position:absolute;top:910px;left:72px;right:72px;">${texto("A água laranja onde a capivara caminha vira o caminho dourado que atravessa o pôster de domingo até o cervo. Da moradora mais famosa dos parques de SP ao bicho encantado, é o mesmo rio.")}</div>
  ${rodape(5)}
</div>`);

slides.push(`<div data-screen-label="slide-06" style="${fundo}">
  <div style="position:absolute;top:72px;left:72px;right:72px;">${tag("4 · OS PEIXES")}${titulo("Peixe dourado nos dois")}</div>
  <div style="position:absolute;top:400px;left:70px;">${lupa(270, 580, 250, 160, 450, -3, "4")}</div>
  <div style="position:absolute;top:400px;left:570px;">${lupa(1435, 278, 169, 127, 430, 2.5)}</div>
  <div style="position:absolute;top:830px;left:72px;right:72px;">${texto("Os peixes dourados voam nas duas noites, como as carpas do lago do Ibirapuera, ali do lado do palco.")}<div style="height:22px"></div>${texto("E a cidade fecha as duas pontas: prédios acesos na esquerda do de sexta e na direita do de domingo.")}</div>
  ${rodape(6)}
</div>`);

slides.push(`<div data-screen-label="slide-07" style="${fundo}">
  <div style="position:absolute;top:72px;left:72px;right:72px;">${tag("5 · AS ESCALAÇÕES")}${titulo("Muda só um nome")}</div>
  <div style="position:absolute;top:400px;left:70px;">${lupa(150, 400, 160, 170, 420, -2, "5")}</div>
  <div style="position:absolute;top:420px;left:570px;">${lupa(1171, 606, 169, 122, 420, 2)}</div>
  <div style="position:absolute;top:900px;left:72px;right:72px;">${texto("Simon Townshend e Linka Moja estão nos dois pôsteres. O terceiro nome muda: Samuel Rosa na sexta, Vitor Kley no domingo.")}<div style="height:22px"></div>${texto("Duas noites do Eddie em São Paulo, cada uma com a sua lembrança pra pendurar na parede.")}</div>
  ${rodape(7)}
</div>`);

slides.push(`<div data-screen-label="slide-08" style="${fundo}">
  <div style="position:absolute;top:72px;left:72px;right:72px;">${tag("E VOCÊ?")}${titulo("Trouxe os dois pra casa?", 150)}</div>
  <div style="position:absolute;top:640px;left:72px;right:72px;font-weight:900;font-size:42px;line-height:1.15;">Quem foi nas duas noites do Eddie no Ibirapuera tem o par completo. Pendura um do lado do outro, tira foto e marca a gente. Quem só tem um, marca quem tem o outro.</div>
  <div style="position:absolute;top:960px;left:72px;right:72px;background:var(--destaque);color:var(--fundo);padding:22px 28px;font-weight:900;font-size:32px;line-height:1.2;">Quem reparou primeiro foi a @mih__carvalho.<br>Arte de @ianwilliamsart e @munk_one.</div>
  ${rodape(8)}
</div>`);

const html = `<!DOCTYPE html>
<!-- Gerado por reels-especiais/posters-interligados/gera.mjs (não editar à mão). Modelo: media/carrossel/ranking/modelo.html -->
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><script src="./support.js"></script></head>
<body><x-dc><helmet>
<meta name="design_doc_mode" content="canvas">
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Archivo:wght@500;700;800;900&display=swap" rel="stylesheet">
<style>:root{--destaque:#FFCC1A;--fundo:#14110F;--alerta:#E0361C;--papel:#f3efe6;--papel2:#E9E1CF;--claro:#fff;}body{margin:0;background:#1c1c1c;}</style>
</helmet>
<section style="display:flex;flex-wrap:wrap;gap:64px;padding:80px;align-items:flex-start;font-family:'Archivo',sans-serif;">
${slides.join("\n")}
</section></x-dc></body></html>`;
fs.writeFileSync(path.join(dir, "design", "carrossel.html"), html);
console.log("design/carrossel.html:", slides.length, "slides");
