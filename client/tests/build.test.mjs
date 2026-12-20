import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { test } from "node:test";

const output = new URL("../../server/static-dpw/generated/", import.meta.url);

test("Django can serve the production entry point and its JS and CSS under /static/", async () => {
  const html = await readFile(new URL("index.html", output), "utf8");
  const assets = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)].map(m => m[1]);
  assert.ok(assets.some(path => path.endsWith(".js")));
  assert.ok(assets.some(path => path.endsWith(".css")));
  for (const path of assets) {
    assert.match(path, /^\/static\/[\w.-]+$/);
    assert.ok((await stat(new URL(path.slice(1), output))).size > 0);
  }
});
