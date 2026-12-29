import { test } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";

// Servidor local no lugar do Instagram: IG_API_BASE precisa existir antes do import.
test("cover_url substitui thumb_offset no container do reel", async () => {
  let corpo = "";
  const srv = http.createServer((req, res) => {
    req.on("data", (d) => { corpo += d; }).on("end", () => { res.setHeader("content-type", "application/json"); res.end('{"id":"C1"}'); });
  });
  await new Promise((r) => srv.listen(0, "127.0.0.1", r));
  process.env.IG_API_BASE = `http://127.0.0.1:${srv.address().port}`;
  try {
    const { createReelContainer } = await import("./containers.mjs");
    await createReelContainer({ igUserId: "1", accessToken: "t", videoUrl: "https://x/v.mp4", caption: "oi", thumbOffsetMs: 3000, coverUrl: "https://x/c.jpg" });
    corpo = decodeURIComponent(corpo);
    assert.match(corpo, /https:\/\/x\/c\.jpg/);
    assert.match(corpo, /cover_url/);
    assert.doesNotMatch(corpo, /thumb_offset/);
  } finally { srv.close(); }
});
