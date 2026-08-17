import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    {
      ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
    },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the portfolio homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Ajay Singh Rathore — Software Engineer<\/title>/i);
  assert.match(html, /I make product[\s\S]*decisions[\s\S]*visible/);
  assert.match(html, /Selected work/);
  assert.match(html, /Software Engineer/);
  assert.match(html, /Nutraize/);
  assert.match(html, /nineti GMBH/);
  assert.match(html, /ajaysinghtogawas@outlook\.com/);
  assert.match(html, /Email Ajay/);
  assert.match(html, /application\/ld\+json/);
  assert.equal((html.match(/<h1[\s>]/gi) ?? []).length, 1, "homepage must render exactly one h1");
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("server-renders the chapter scenes with their code and metrics", async () => {
  const response = await render();
  const html = await response.text();

  for (const chapterTitle of ["Nutraize", "7 Min Workout", "Yoga", "Foodie Flow"]) {
    assert.match(html, new RegExp(chapterTitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
  assert.match(html, /15 sec scan-to-macro/);
  assert.match(html, /3 tested state boundaries/);
  assert.match(html, /12 guided exercises/);
  assert.match(html, /Compiling nutraize/);
  assert.match(html, /class FoodScanner extends StatefulWidget/, "chapter Dart source must be crawler-readable");
  assert.match(html, /class CartCubit extends Cubit/);
  assert.match(html, /More builds/, "archive section must render for non-featured projects");
});

test("starter preview infrastructure is removed", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /export const metadata:\s*Metadata/);
  assert.match(layout, /Software Engineer/);
  assert.equal(page.includes("import type { Metadata }"), false);
  assert.doesNotMatch(page, /_sites-preview|SkeletonPreview|codex-preview/);
  assert.doesNotMatch(layout, /_sites-preview|codex-preview|Starter Project/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("../app/_sites-preview/SkeletonPreview.tsx", import.meta.url)));
});
