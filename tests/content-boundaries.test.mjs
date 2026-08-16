import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

async function readProjectFile(relativePath) {
  return readFile(new URL(relativePath, projectRoot), "utf8");
}

test("the route stays a composition root", async () => {
  const page = await readProjectFile("app/page.tsx");

  assert.match(page, /import\s+\{\s*PortfolioRoot\s*\}\s+from/);
  assert.match(page, /return\s+<PortfolioRoot\s*\/>/);
  assert.doesNotMatch(page, /const\s+(projects|experience|skills|principles)\b/);
  assert.doesNotMatch(page, /Ajay Singh Rathore|ajaysinghtogawas@outlook\.com/);
});

test("content modules declare typed boundaries", async () => {
  const [profile, chapters] = await Promise.all([
    readProjectFile("content/profile.ts"),
    readProjectFile("content/chapters.ts"),
  ]);

  assert.match(profile, /export type ProfileContent\s*=/);
  assert.match(profile, /export const profile\s*=\s*[\s\S]*satisfies ProfileContent/);
  assert.match(chapters, /export type Chapter\s*=/);
  assert.match(chapters, /export const chapters\s*=\s*[\s\S]*satisfies readonly Chapter\[\]/);
});

test("every chapter screenshot reference resolves to a bundled asset", async () => {
  const chapters = await readProjectFile("content/chapters.ts");
  const screenshotPaths = [...chapters.matchAll(/src:\s*["'](\/project-media\/[^"']+)["']/g)]
    .map((match) => match[1]);

  assert.ok(screenshotPaths.length >= 9, "expected the chapter archive to include screenshot references");

  await Promise.all(screenshotPaths.map((screenshotPath) => access(new URL(`public${screenshotPath}`, projectRoot))));
});
