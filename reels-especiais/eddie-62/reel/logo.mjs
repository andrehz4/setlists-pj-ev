// Rodapé de marca do reel (selo + @smufdpj), igual aos carrosséis; some quando sobe a caixa de comentários.
import fs from "node:fs";
import sharp from "sharp";
const selo = fs.readFileSync(process.argv[2]).toString("base64");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">
<defs><clipPath id="c"><circle cx="113" cy="1633" r="38"/></clipPath>
<filter id="s"><feDropShadow dx="0" dy="2" stdDeviation="4" flood-opacity=".6"/></filter></defs>
<circle cx="113" cy="1633" r="41" fill="#4FC3F7" filter="url(#s)"/>
<image href="data:image/jpeg;base64,${selo}" x="71" y="1591" width="84" height="84" clip-path="url(#c)"/>
<text x="170" y="1645" font-family="Inter" font-weight="800" font-size="34" fill="#fff" filter="url(#s)">@smufdpj</text></svg>`;
await sharp(Buffer.from(svg)).png().toFile("camadas/logo.png");
console.log("ok logo");
