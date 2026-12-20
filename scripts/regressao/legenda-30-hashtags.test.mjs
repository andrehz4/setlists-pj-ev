// 20/12/2026: o reel W51 saiu com 31 hashtags e o IG recusou ("The caption was too long", com só 1380 caracteres).
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildReelCaption } from "../publish/ig/legendas.mjs";

test("legenda nunca passa de 30 hashtags", () => {
  const items = Array.from({ length: 8 }, (_, i) => ({ id: `n${i}`, title_pt: `Manchete ${i}`,
    tags: [`a${i}`, `b${i}`, `c${i}`, `d${i}`, `e${i}`] }));
  const c = buildReelCaption(items, { weekLabel: "14 A 20 DEZ" });
  assert.ok((c.match(/#/g) || []).length <= 30, `${(c.match(/#/g) || []).length} hashtags`);
  assert.match(c, /#pearljam/);
});
