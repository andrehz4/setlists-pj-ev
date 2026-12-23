// Último slide dos aniversários da banda: chamada pra seguir a @smufdpj (troca o antigo "Tem show!" com bandas cover,
// que exigia refazer o slide na semana de cada aniversário; decisão do Andre em 23/12/2026).
// Usa o selo que todo carrossel já tem em design/uploads/selo-smufdpj.jpg.
import { slide, em, texto, grande } from "./pecas.mjs";

const BS = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;";

export function slideSeguir({ n, total, nome }) {
  const selo = `<div style="display:flex;align-items:center;gap:40px;">
    <div style="width:300px;height:300px;flex:none;border-radius:50%;overflow:hidden;border:8px solid var(--destaque);background:var(--papel);box-shadow:0 18px 44px rgba(0,0,0,.6);"><img src="uploads/selo-smufdpj.jpg" alt="" style="width:100%;height:100%;object-fit:cover;"></div>
    <div><div style="${BS}font-size:92px;line-height:.9;color:var(--destaque);">@smufdpj</div>
    <div style="margin-top:14px;font-weight:800;font-size:30px;line-height:1.2;">Só mais um fã de Pearl Jam</div></div></div>`;
  const corpo = em(300, selo)
    + em(680, texto("Todo dia tem coisa nova por aqui: notícia do Pearl Jam e do Eddie, história de fã, show, raridade e carrossel como este. Segue a gente pra não perder nada.", 34))
    + em(1010, grande(`Feliz aniversário, ${nome}!`, 76) + texto(`Happy birthday, ${nome}! Follow @smufdpj. Full story in English in the caption.`, 26, "rgba(255,255,255,.8)"));
  return slide({ n, total, chapeu: "SEGUE A GENTE", titulo: "Tem sempre mais", corpo, fonte: "Só mais um fã de PJ" });
}
