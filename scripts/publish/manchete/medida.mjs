// Medida real do Anton (renderiza e mede a tinta). Separado do ajuste porque carrega o sharp.
import { F_ANTON } from "../fontconfig-boot.mjs";
import { measureText } from "../slide/texto.mjs";

export const medirAnton = (letterSpacing = 0.35) => (t, fs) =>
  measureText(t, { size: fs, family: F_ANTON, letterSpacing });
