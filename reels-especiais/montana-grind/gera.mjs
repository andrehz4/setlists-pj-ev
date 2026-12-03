// Gera design/carrossel.html: "Montana Grind", o documentário do brasileiro Danilo dos Reis com trilha do Jeff Ament.
// Imagens: material oficial do filme (trailer, teaser, pôster, vídeo da sessão em São Paulo), sempre com crédito.
// Fontes: montanagrind.com, montanapoolservice.com, Missoulian, AP (06/06/2026), Flathead Beacon (2014), Wishlist Foundation,
// Super Rádio Tupi, shop.pearljam.com, JustWatch (29/11/2026). Uso: node reels-especiais/montana-grind/gera.mjs && \
//   node scripts/publish/carrossel/render.mjs reels-especiais/montana-grind/design/carrossel.html reels-especiais/montana-grind/saida azul
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const TOTAL = 10;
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
const aspas = (t, tam = 64) => `<div style="position:relative;padding-left:8px;"><div style="position:absolute;top:-120px;left:-14px;${BS}font-size:260px;color:var(--destaque);line-height:1;">“</div><div style="position:relative;${BS}font-size:${tam}px;line-height:1.02;text-transform:uppercase;">${t}</div></div>`;
const linha = `<div style="height:26px"></div>`;
// Foto em moldura branca (uploads/<arq>), recorte por object-fit
const foto = (arq, larg, alt, rot = 0) => `<div style="background:var(--claro);padding:12px;transform:rotate(${rot}deg);box-shadow:0 18px 44px rgba(0,0,0,.6);width:${larg}px;"><img src="uploads/${arq}" alt="" style="display:block;width:${larg}px;height:${alt}px;object-fit:cover;"></div>`;

const slides = [];
const D = "color:var(--destaque);";
const slide = (n, t, ttl, corpo, fonte, tam = 124) => slides.push(`<div data-screen-label="slide-${String(n).padStart(2, "0")}" style="${fundo}">
  <div style="position:absolute;top:72px;left:72px;right:72px;">${tag(t)}${ttl ? titulo(ttl, tam) : ""}</div>
  ${corpo}${rodape(n, fonte)}</div>`);
const em = (top, html, extra = "left:72px;right:72px;") => `<div style="position:absolute;top:${top}px;${extra}">${html}</div>`;
const ano = (t) => `<div style="${BS}font-size:84px;line-height:1;${D}">${t}</div>`;

slides.push(`<div data-screen-label="slide-01" style="${fundo}">
  ${em(60, tag("MONTANA GRIND"))}${em(140, foto("capa.jpg", 936, 526, -1.5), "left:60px;")}
  ${em(745, `<div style="${BS}font-size:112px;line-height:.87;text-transform:uppercase;letter-spacing:-2px;">Um brasileiro filmou por 11 anos as pistas do <span style="${D}">Jeff Ament</span></div>`, "left:64px;right:64px;")}
  ${em(1150, texto("Pista de skate onde não tinha nada. E a trilha é do baixista do Pearl Jam.", 32), "left:64px;right:64px;")}
  <div style="position:absolute;bottom:54px;left:64px;font-size:20px;font-weight:700;color:rgba(255,255,255,.7);">Imagem: Montana Grind / Time Riding Productions</div>
  <div style="position:absolute;bottom:42px;right:64px;${BS}font-size:44px;${D}letter-spacing:2px;">ARRASTA →</div>
</div>`);

slide(2, "O FILME", "67 minutos, 11 anos", em(350, foto("poster.jpg", 420, 622, -2), "left:72px;")
  + em(350, texto("Danilo dos Reis, o Dan Reis, é brasileiro. Dirigiu, filmou e montou o documentário.", 38) + linha
  + texto("Gravou de 2014 a 2025, em mais de 30 pistas e comunidades de Montana, nos Estados Unidos.", 38) + linha
  + texto("O assunto é o que uma pista de skate faz por cidade pequena e reserva indígena.", 38), "left:560px;right:72px;"), "Fontes: montanagrind.com, Tupi");

slide(3, "DE ONDE VEM", "Menino de Big Sandy", em(310, foto("jeff.jpg", 912, 450, 1.2), "left:72px;")
  + em(830, texto("O Jeff cresceu numa cidade de Montana que tem 605 moradores no censo de 2020. Via as manobras na revista Skateboarder e treinava nas rampas que o pai, George, ajudava a construir.", 36) + linha
  + texto("“Ele me deu uma habilidade pra vida”, diz o Jeff sobre o pai.", 36)), "Fontes: AP, Flathead Beacon · Imagem: Montana Grind", 118);

slide(4, "O TRABALHO", "Mais de 40 pistas", em(310, foto("mps.jpg", 912, 480, -1.2), "left:72px;")
  + em(860, texto("É o que a Montana Pool Service, a ONG do Jeff, já ajudou a pagar em cidades rurais e comunidades indígenas.", 38) + linha
  + texto("Em junho, a AP contou o plano: até o fim de 2026, pelo menos uma pista em cada reserva indígena do estado.", 38)), "Fontes: MPS, AP · Foto: MPS");

slide(5, "BROWNING", "Thunder Park", em(310, foto("browning.jpg", 912, 450, 1.2), "left:72px;")
  + em(830, texto("Na reserva Blackfeet, a pista tem mais de 1.100 m² e custou 250 mil dólares. A maior parte veio da fundação do Pearl Jam, que recebia 2 dólares de cada ingresso. O resto o Jeff pôs do bolso.", 36) + linha
  + texto("No verão, o povo Blackfeet leva refeição de graça todo dia pra pista.", 36)), "Fontes: Flathead Beacon, Wishlist · Foto: MPS", 118);

slide(6, "ELES CRESCERAM", "O mesmo menino", em(320, ano("2015") + foto("jc2015.jpg", 440, 560, -1.5), "left:60px;") + em(320, ano("2024") + foto("jc2024.jpg", 440, 560, 1.5), "left:556px;")
  + em(1035, texto("JC Larson, nove anos depois. O filme volta aos mesmos skatistas: tem criança que vira adulto, e adulto que vira pai e põe o filho em cima do skate.", 36)), "Fonte: Missoulian · Imagens: Montana Grind");

slide(7, "NAS PALAVRAS DELES", "", em(150, foto("silhueta.jpg", 936, 440, -1.2), "left:60px;")
  + em(770, aspas("Eu entendo a solidão que pode existir num lugar isolado.", 68)) + em(925, texto("Jeff Ament", 30))
  + em(1000, `<div style="${BS}font-size:68px;line-height:1;text-transform:uppercase;${D}">“Me deu um propósito pra viver, de verdade.”</div>`)
  + em(1150, texto("Jay Bitsui, skatista criado em Browning", 30)), "Fonte: Missoulian · Imagem: Montana Grind");

slide(8, "A TRILHA", "Jeff Diction assina", em(330, foto("vinil.jpg", 420, 431, -2), "left:72px;")
  + em(330, texto("O Dan desafiou o Jeff a escrever a música-tema. Saíram onze faixas, com ajuda dos amigos do skate.", 38) + linha
  + texto("Jeff Diction é o nome que ele usa desde a banda Deranged Diction.", 38), "left:560px;right:72px;")
  + em(860, texto("Tem P.E.S.T., Power Paws e Morasky no meio, e a faixa-título é punk. Saiu em vinil cinza, cor de concreto, e está nas plataformas de música.", 38)), "Fontes: loja do Pearl Jam, Missoulian, Wishlist");

slide(9, "PASSOU AQUI", "Estreia em SP", em(310, foto("cinema.jpg", 912, 500, 1.2), "left:72px;")
  + em(880, texto("A primeira sessão na América do Sul foi em 1º de agosto de 2026, na Matilha Cultural, com exposição de fotos, shapes na parede e som ao vivo.", 38) + linha
  + texto("Em 15 de novembro, foi programado pro Grand Rex, em Paris, na noite do livro do Jeff.", 38)), "Fonte e imagem: Montana Grind");

slide(10, "ONDE VER", "Agora é a sua vez", em(340, texto("Pelo site do Pearl Jam", 46).replace('style="', `style="${D}`)
  + texto("Aluguel de 48 horas no Channel 10c, por US$&nbsp;4,99. O site do filme diz que sócio do Ten Club vê de graça.", 38) + linha
  + texto("Nos Estados Unidos", 46).replace('style="', `style="${D}`) + texto("Amazon, Tubi e Plex, na checagem do JustWatch de 29/11. No Brasil, procura no seu streaming. O áudio é em inglês.", 38))
  + em(880, `<div style="background:var(--papel);color:var(--fundo);padding:30px 34px;"><div style="font-weight:900;font-size:40px;line-height:1.2;">Você anda ou já andou de skate ouvindo Pearl Jam?</div><div style="margin-top:12px;font-weight:800;font-size:34px;line-height:1.25;">Conta qual música e marca quem andava com você.</div></div>`), "montanagrind.com");

const html = `<!DOCTYPE html>
<!-- Gerado por reels-especiais/montana-grind/gera.mjs (não editar à mão). Modelo: media/carrossel/ranking/modelo.html -->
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
