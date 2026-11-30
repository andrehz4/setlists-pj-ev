// Gera design/carrossel.html: "A música que salvou o Dennis Rodman" (entrevista que circulou em 27/11/2026, via @nonstop).
// Só tipografia (foto do Rodman é de agência e não pode). Tema sensível: nunca citar o método, fechar com o CVV.
// Fontes: livro Bad As I Wanna Be (1996), Rolling Stone, Seattle Times (Dallas 1998), Loudwire, a fala do próprio vídeo.
// Uso: node reels-especiais/rodman-black/gera.mjs && node scripts/publish/carrossel/render.mjs \
//        reels-especiais/rodman-black/design/carrossel.html reels-especiais/rodman-black/saida vermelho
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const TOTAL = 9;
const BS = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;";
const S = "width:1080px;height:1350px;position:relative;overflow:hidden;flex:none;";
const rodape = (n, fonte = "") => `
  <div style="position:absolute;bottom:40px;left:72px;right:72px;display:flex;align-items:center;justify-content:space-between;color:var(--claro);">
    <div style="display:flex;align-items:center;gap:14px;"><div style="width:62px;height:62px;border-radius:50%;overflow:hidden;border:3px solid var(--destaque);background:var(--papel);"><img src="uploads/selo-smufdpj.jpg" alt="selo" style="width:100%;height:100%;object-fit:cover;transform:scale(1.1);"></div><div style="font-weight:800;font-size:26px;">@smufdpj</div></div>
    <div style="display:flex;align-items:center;gap:22px;font-weight:700;font-size:22px;"><div style="color:rgba(255,255,255,.75);">${fonte}</div><div style="${BS}font-size:30px;color:var(--destaque);">${String(n).padStart(2, "0")}/${TOTAL}</div></div>
  </div>`;
const tag = (txt) => `<div style="display:inline-block;background:var(--destaque);color:var(--claro);font-weight:900;font-size:24px;letter-spacing:.14em;padding:8px 14px;">${txt}</div>`;
const titulo = (t, tam = 130) => `<div style="margin-top:18px;${BS}font-size:${tam}px;line-height:.88;text-transform:uppercase;letter-spacing:-2px;color:var(--claro);">${t}</div>`;
const texto = (t, tam = 40) => `<div style="font-weight:800;font-size:${tam}px;line-height:1.22;">${t}</div>`;
const fundo = `${S}background:var(--fundo);color:var(--claro);`;
// Número gigante vazado no fundo (camisa 91 do Bulls)
const marca = (t, top = 520, tam = 760) => `<div style="position:absolute;top:${top}px;right:-40px;${BS}font-size:${tam}px;line-height:.8;color:transparent;-webkit-text-stroke:4px rgba(232,32,42,.35);">${t}</div>`;
const aspas = (t, tam = 64) => `<div style="position:relative;padding-left:8px;"><div style="position:absolute;top:-120px;left:-14px;${BS}font-size:260px;color:var(--destaque);line-height:1;">“</div><div style="position:relative;${BS}font-size:${tam}px;line-height:1.02;text-transform:uppercase;">${t}</div></div>`;
const linha = `<div style="height:26px"></div>`;
// Foto em moldura branca (uploads/<arq>), recorte por object-fit
const foto = (arq, larg, alt, rot = 0) => `<div style="background:var(--claro);padding:12px;transform:rotate(${rot}deg);box-shadow:0 18px 44px rgba(0,0,0,.6);width:${larg}px;"><img src="uploads/${arq}" alt="" style="display:block;width:${larg}px;height:${alt}px;object-fit:cover;"></div>`;

const slides = [];

slides.push(`<div data-screen-label="slide-01" style="${fundo}">
  <div style="position:absolute;top:60px;left:72px;">${tag("A MÚSICA QUE SALVOU")}</div>
  <div style="position:absolute;top:140px;left:60px;">${foto("capa.jpg", 936, 520, -1.5)}</div>
  <div style="position:absolute;top:735px;left:64px;right:64px;${BS}font-size:118px;line-height:.86;text-transform:uppercase;letter-spacing:-2px;">O Pearl Jam salvou a vida do <span style="color:var(--destaque);">Dennis Rodman</span></div>
  <div style="position:absolute;top:1100px;left:64px;right:64px;">${texto("Quem diz é ele, numa entrevista que voltou a circular esta semana. A música tem nome: “Black”.", 32)}</div>
  <div style="position:absolute;bottom:54px;left:64px;font-size:20px;font-weight:700;color:rgba(255,255,255,.7);">Imagem: @nonstop</div>
  <div style="position:absolute;bottom:42px;right:64px;${BS}font-size:44px;color:var(--destaque);letter-spacing:2px;">ARRASTA →</div>
</div>`);

slides.push(`<div data-screen-label="slide-02" style="${fundo}">
  <div style="position:absolute;top:72px;left:72px;right:72px;">${tag("QUEM É")}${titulo("O rei do rebote")}</div>
  <div style="position:absolute;top:290px;left:72px;">${foto("bulls.jpg", 912, 460, 1.5)}</div>
  <div style="position:absolute;top:820px;left:72px;right:72px;">${texto("Cinco títulos da NBA: dois com o Detroit Pistons, em 1989 e 1990, e três com o Chicago Bulls do Michael Jordan, de 1996 a 1998.", 36)}${linha}${texto("Liderou a liga em rebotes por sete temporadas seguidas, usava a camisa 91 e entrou no Hall da Fama em 2011.", 36)}</div>
  ${rodape(2, "Imagem: @nonstop")}
</div>`);

slides.push(`<div data-screen-label="slide-03" style="${fundo}">
  <div style="position:absolute;top:72px;left:72px;right:72px;">${tag("ABRIL DE 1993")}${titulo("A noite no estacionamento")}</div>
  <div style="position:absolute;top:440px;right:72px;">${foto("pistons.jpg", 380, 506, 2)}</div>
  <div style="position:absolute;top:450px;left:72px;width:520px;">${texto("Rodman ainda jogava no Pistons e vivia o pior momento da vida, com o casamento desmoronando.", 38)}${linha}${texto("Uma noite, foi de caminhonete até o estacionamento do ginásio do time, em Auburn Hills, pensando em tirar a própria vida.", 38)}</div>
  ${rodape(3, "Fonte: Bad As I Wanna Be (1996) · Imagem: @nonstop")}
</div>`);

slides.push(`<div data-screen-label="slide-04" style="${fundo}">
  ${marca("BLACK", 850, 380)}
  <div style="position:absolute;top:72px;left:72px;right:72px;">${tag("O QUE TOCAVA")}${titulo("Even Flow. Black. E o sono.")}</div>
  <div style="position:absolute;top:470px;left:72px;right:72px;">${texto("No som da caminhonete, Pearl Jam. Entre as músicas que tocaram estavam “Even Flow” e “Black”, e ele acabou pegando no sono.", 46)}${linha}${texto("Acordou vivo. No livro, ele conta que a escolha daquela noite foi o que deixou ele virar a pessoa que é hoje.", 46)}</div>
  ${rodape(4, "Fonte: Bad As I Wanna Be (1996)")}
</div>`);

slides.push(`<div data-screen-label="slide-05" style="${fundo}">
  <div style="position:absolute;top:72px;left:72px;">${tag("NAS PALAVRAS DELE")}</div>
  <div style="position:absolute;top:330px;left:72px;right:72px;">${aspas("Quem não gosta dessa banda no planeta Terra? Talvez o diabo.", 82)}</div>
  <div style="position:absolute;top:760px;left:72px;right:72px;${BS}font-size:120px;line-height:.9;text-transform:uppercase;color:var(--destaque);">Ela salvou a minha vida, cara.</div>
  <div style="position:absolute;top:1060px;left:72px;right:72px;">${texto("Dennis Rodman, sobre “Black”, na entrevista que circulou esta semana.", 30)}</div>
  ${rodape(5, "Vídeo: @nonstop")}
</div>`);

slides.push(`<div data-screen-label="slide-06" style="${fundo}">
  <div style="position:absolute;top:72px;left:72px;right:72px;">${tag("TRILHA DE TODO DIA")}${titulo("Vestiário com Pearl Jam")}</div>
  <div style="position:absolute;top:430px;right:72px;">${foto("fones.jpg", 360, 480, -2)}</div>
  <div style="position:absolute;top:520px;left:72px;width:540px;">${aspas("Toda vez que eu ia pra academia ou pro vestiário, eu colocava Pearl Jam.", 56)}</div>
  <div style="position:absolute;top:980px;left:72px;right:72px;">${texto("A amizade com o Eddie Vedder começou num voo de última hora pra Las Vegas, pra ver o Jane’s Addiction. O Eddie chamou de começo de uma amizade longa e profunda.", 34)}</div>
  ${rodape(6, "Fontes: Rolling Stone, Loudwire · Imagem: @nonstop")}
</div>`);

slides.push(`<div data-screen-label="slide-07" style="${fundo}">
  <div style="position:absolute;top:72px;left:72px;right:72px;">${tag("NO PALCO")}${titulo("Do vestiário pro show")}</div>
  <div style="position:absolute;top:800px;left:260px;">${foto("eddie.jpg", 540, 318, -1.5)}</div>
  <div style="position:absolute;top:1158px;left:260px;width:700px;font-size:18px;font-weight:700;color:rgba(255,255,255,.7);">Rodman e Eddie numa festa com o Liquid Soul. Foto: John Reilly, CC BY-SA 4.0</div>
  <div style="position:absolute;top:400px;left:72px;right:72px;">
    <div style="${BS}font-size:64px;color:var(--destaque);">DALLAS, 1998</div>${texto("Subiu no palco no meio do show, dançou e fez reverência pro amigo.", 36)}${linha}
    <div style="${BS}font-size:64px;color:var(--destaque);">WRIGLEY FIELD, 2016 E 2018</div>${texto("Em 2016, pegou o Eddie no colo no palco. Em 2018, entregou pra ele o ukulele de “Sleeping By Myself” e pegou o microfone.", 36)}</div>
  ${rodape(7, "Fontes: Seattle Times, Rolling Stone, Loudwire")}
</div>`);

slides.push(`<div data-screen-label="slide-08" style="${fundo}">
  <div style="position:absolute;top:72px;left:72px;right:72px;">${tag("COREIA DO NORTE")}${titulo("Pearl Jam em Pyongyang", 120)}</div>
  <div style="position:absolute;top:420px;right:72px;">${foto("aviao.jpg", 440, 330, 2)}</div>
  <div style="position:absolute;top:430px;left:72px;width:470px;">${texto("Em 2013, o Rodman virou o americano mais improvável da Coreia do Norte: foi várias vezes ao país e ficou amigo do Kim Jong Un.", 34)}</div>
  <div style="position:absolute;top:850px;left:72px;right:72px;">${texto("Num jantar em dezembro daquele ano, cantou Pearl Jam no karaokê. E deixou uma lista de músicas pra tocarem na próxima visita, começando pelo Pearl Jam.", 36)}${linha}${texto("Na visita seguinte, segundo ele, tocaram todas.", 36)}</div>
  <div style="position:absolute;top:1190px;left:72px;right:72px;font-size:18px;font-weight:700;color:rgba(255,255,255,.7);">Rodman embarcando pra Pyongyang em 2014. Foto: Laika ac, CC BY-SA 2.0</div>
  ${rodape(8, "Fonte: ABC News")}
</div>`);

slides.push(`<div data-screen-label="slide-09" style="${fundo}">
  <div style="position:absolute;top:72px;left:72px;right:72px;">${tag("E VOCÊ?")}${titulo("Qual música do PJ já te segurou?", 130)}</div>
  <div style="position:absolute;top:560px;left:72px;right:72px;">${texto("Conta nos comentários a música que te acompanhou num dia difícil.", 42)}</div>
  <div style="position:absolute;top:820px;left:72px;right:72px;background:var(--papel);color:var(--fundo);padding:28px 32px;">
    <div style="font-weight:900;font-size:36px;line-height:1.2;">Se você está passando por um momento difícil, fala com alguém.</div>
    <div style="margin-top:12px;font-weight:800;font-size:32px;line-height:1.25;">CVV: ligue 188, de graça, 24 horas por dia, ou acesse cvv.org.br</div></div>
  ${rodape(9, "Vídeo: @nonstop")}
</div>`);

const html = `<!DOCTYPE html>
<!-- Gerado por reels-especiais/rodman-black/gera.mjs (não editar à mão). Modelo: media/carrossel/ranking/modelo.html -->
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><script src="./support.js"></script></head>
<body><x-dc><helmet>
<meta name="design_doc_mode" content="canvas">
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Archivo:wght@500;700;800;900&display=swap" rel="stylesheet">
<style>:root{--destaque:#E8202A;--fundo:#0F0B0B;--alerta:#FFCC1A;--papel:#F4EEE6;--papel2:#E6DCCD;--claro:#fff;}body{margin:0;background:#1c1c1c;}</style>
</helmet>
<section style="display:flex;flex-wrap:wrap;gap:64px;padding:80px;align-items:flex-start;font-family:'Archivo',sans-serif;">
${slides.join("\n")}
</section></x-dc></body></html>`;
fs.writeFileSync(path.join(dir, "design", "carrossel.html"), html);
console.log("design/carrossel.html:", slides.length, "slides");
