// Peças prontas dos carrosséis especiais (molde do Rodman e do Montana Grind), 1080x1350. Devolvem HTML; cores vêm da paleta.
// Uso e exemplo completo no README desta pasta ("Carrossel novo, passo a passo").
const BS = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;";
const S = "width:1080px;height:1350px;position:relative;overflow:hidden;flex:none;";
const dois = (n) => String(n).padStart(2, "0");

export const linha = `<div style="height:26px"></div>`;
export const tag = (t) => `<div style="display:inline-block;background:var(--destaque);color:var(--claro);font-weight:900;font-size:24px;letter-spacing:.14em;padding:8px 14px;">${t}</div>`;
// Título de UMA linha (até uns 18 caracteres em 124 px): com duas linhas ele entra em cima da foto.
export const titulo = (t, tam = 124) => `<div style="margin-top:18px;${BS}font-size:${tam}px;line-height:.88;text-transform:uppercase;letter-spacing:-2px;color:var(--claro);">${t}</div>`;
export const texto = (t, tam = 38, cor = "inherit") => `<div style="font-weight:800;font-size:${tam}px;line-height:1.22;color:${cor};">${t}</div>`;
export const grande = (t, tam = 84) => `<div style="${BS}font-size:${tam}px;line-height:1;text-transform:uppercase;color:var(--destaque);">${t}</div>`;
export const aspas = (t, tam = 68) => `<div style="position:relative;padding-left:8px;"><div style="position:absolute;top:-120px;left:-14px;${BS}font-size:260px;color:var(--destaque);line-height:1;">“</div><div style="position:relative;${BS}font-size:${tam}px;line-height:1.02;text-transform:uppercase;">${t}</div></div>`;
// Foto com moldura branca (uploads/<arq>), recortada em larg x alt, com leve giro.
export const foto = (arq, larg, alt, rot = 0) => `<div style="background:var(--claro);padding:12px;transform:rotate(${rot}deg);box-shadow:0 18px 44px rgba(0,0,0,.6);width:${larg}px;"><img src="uploads/${arq}" alt="" style="display:block;width:${larg}px;height:${alt}px;object-fit:cover;"></div>`;
export const caixa = (forte, resto = "") => `<div style="background:var(--papel);color:var(--fundo);padding:30px 34px;"><div style="font-weight:900;font-size:40px;line-height:1.2;">${forte}</div><div style="margin-top:12px;font-weight:800;font-size:34px;line-height:1.25;">${resto}</div></div>`;
// Põe qualquer peça numa altura do slide.
export const em = (top, html, extra = "left:72px;right:72px;") => `<div style="position:absolute;top:${top}px;${extra}">${html}</div>`;

const rodape = (n, total, fonte) => `
  <div style="position:absolute;bottom:40px;left:72px;right:72px;display:flex;align-items:center;justify-content:space-between;color:var(--claro);">
    <div style="display:flex;align-items:center;gap:14px;"><div style="width:62px;height:62px;border-radius:50%;overflow:hidden;border:3px solid var(--destaque);background:var(--papel);"><img src="uploads/selo-smufdpj.jpg" alt="selo" style="width:100%;height:100%;object-fit:cover;transform:scale(1.1);"></div><div style="font-weight:800;font-size:26px;">@smufdpj</div></div>
    <div style="display:flex;align-items:center;gap:22px;font-weight:700;font-size:22px;"><div style="color:rgba(255,255,255,.75);">${fonte}</div><div style="${BS}font-size:30px;color:var(--destaque);">${dois(n)}/${total}</div></div>
  </div>`;

// Capa de impacto: foto de borda a borda, sombra embaixo e título grande. `pos` = object-position (onde fica o rosto/ação);
// `altura` = até onde a foto desce (menor = menos zoom em foto deitada; 900 deixa o rosto inteiro acima do título).
export const capaCheia = ({ arq, chapeu, titulo: t, apoio = "", credito, pos = "50% 50%", tam = 138, altura = 900 }) => `<div data-screen-label="slide-01" style="${S}background:var(--fundo);color:var(--claro);">
  <img src="uploads/${arq}" alt="" style="position:absolute;top:0;left:0;width:100%;height:${altura}px;object-fit:cover;object-position:${pos};">
  <div style="position:absolute;top:0;left:0;right:0;height:${altura + 2}px;background:linear-gradient(to bottom,rgba(0,0,0,.35) 0%,transparent 20%,transparent 62%,var(--fundo) 100%);"></div>
  ${em(60, tag(chapeu), "left:64px;")}
  <div style="position:absolute;left:60px;right:60px;bottom:120px;"><div style="${BS}font-size:${tam}px;line-height:.86;text-transform:uppercase;letter-spacing:-3px;">${t}</div><div style="margin-top:26px;">${texto(apoio, 36)}</div></div>
  <div style="position:absolute;bottom:50px;left:64px;font-size:20px;font-weight:700;color:rgba(255,255,255,.75);">${credito}</div>
  <div style="position:absolute;bottom:38px;right:64px;${BS}font-size:46px;color:var(--destaque);letter-spacing:2px;">ARRASTA →</div>
</div>`;

// Slide comum: chapéu, título, corpo e rodapé com fonte/crédito.
export const slide = ({ n, total, chapeu, titulo: t = "", corpo, fonte = "", tam }) => `<div data-screen-label="slide-${dois(n)}" style="${S}background:var(--fundo);color:var(--claro);">
  ${em(72, tag(chapeu) + (t ? titulo(t, tam) : ""))}${corpo}${rodape(n, total, fonte)}
</div>`;

export function pagina(slides) {
  if (slides.length < 2 || slides.length > 10) throw new Error(`carrossel do Instagram leva de 2 a 10 slides, veio ${slides.length}`);
  return `<!DOCTYPE html>
<!-- Gerado por gera.mjs com scripts/publish/carrossel/pecas.mjs (não editar à mão) -->
<html><head><meta charset="utf-8"><script src="./support.js"></script></head>
<body><x-dc><helmet>
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Archivo:wght@500;700;800;900&display=swap" rel="stylesheet">
<style>:root{--destaque:#E8202A;--fundo:#0F0B0B;--alerta:#FFCC1A;--papel:#F4EEE6;--papel2:#E6DCCD;--claro:#fff;}body{margin:0;background:#1c1c1c;}</style>
</helmet>
<section style="display:flex;flex-wrap:wrap;gap:64px;padding:80px;align-items:flex-start;font-family:'Archivo',sans-serif;">
${slides.join("\n")}
</section></x-dc></body></html>`;
}
