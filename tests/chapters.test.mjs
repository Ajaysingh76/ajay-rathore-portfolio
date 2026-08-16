import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

async function readChapters() {
  return readFile(new URL("content/chapters.ts", projectRoot), "utf8");
}

test("every featured chapter ships chapter-engine code data", async () => {
  const source = await readChapters();
  const featuredCount = (source.match(/featured:\s*true/g) ?? []).length;
  const codeBlockCount = (source.match(/code:\s*\{/g) ?? []).length;

  assert.ok(featuredCount > 0, "expected at least one featured chapter");
  assert.equal(codeBlockCount, featuredCount, "every featured chapter must define a code block");

  const compileStamps = source.match(/compileStamp:\s*"([^"]+)"/g) ?? [];
  assert.equal(compileStamps.length, featuredCount, "every chapter code block needs a compile stamp");
  for (const stamp of compileStamps) {
    assert.match(stamp, /Compiling /);
  }

  const editCount = (source.match(/reloadTime:\s*\d+/g) ?? []).length;
  assert.ok(editCount >= featuredCount, "every chapter needs at least one scroll-driven edit");
});

test("every chapter edit targets a string that exists in its source", async () => {
  const source = await readChapters();
  const segments = source.split(/code:\s*\{/).slice(1);

  for (const segment of segments) {
    const editsStart = segment.indexOf("edits:");
    assert.ok(editsStart > -1, "chapter code block is missing an edits array");

    const sourcePart = segment.slice(0, editsStart);
    const editsPart = segment.slice(editsStart);
    const beforeStrings = [...editsPart.matchAll(/before:\s*"((?:[^"\\]|\\.)*)"/g)].map((match) => match[1]);

    assert.ok(beforeStrings.length > 0, "chapter edits must not be empty");
    for (const before of beforeStrings) {
      assert.ok(
        sourcePart.includes(before),
        `edit target "${before}" does not appear in the chapter source`,
      );
    }
  }
});
