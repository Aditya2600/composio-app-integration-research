import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("build output contains the app shell and mounted script", async () => {
  const html = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");

  assert.match(html, /<div id="root">/);
  assert.match(html, /<title>App Integration Research Atlas<\/title>/);
  assert.match(html, /<script[^>]+type="module"[^>]+src="[^"]+"/);
});
