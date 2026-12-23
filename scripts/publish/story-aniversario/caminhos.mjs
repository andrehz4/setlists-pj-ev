// Caminhos do story-convite de aniversário: tudo fica em reels-especiais/<pasta>/story/ (fora do git, igual ao do Eddie 62).
import { fileURLToPath } from "node:url";

export const RAIZ = fileURLToPath(new URL("../../../", import.meta.url)).replace(/\/$/, "");
export const dirCarrossel = (pasta) => `${RAIZ}/reels-especiais/${pasta}`;
export const dirStory = (pasta) => `${dirCarrossel(pasta)}/story`;
export const TRILHA = `${RAIZ}/reels-especiais/tutorial-gerador/assets/trilha.mp3`;
