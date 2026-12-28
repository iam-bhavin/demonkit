import { test } from "node:test";
import assert from "node:assert/strict";
import { stat } from "node:fs/promises";
import path from "node:path";

import { frameworks } from "../../src/config/templates.js";
import { resolveStarterDir } from "../../src/generator/template-loader.js";

const starters = frameworks.flatMap((framework) => framework.starters);

for (const starter of starters) {
  test(`resolves the folder for "${starter.id}"`, async () => {
    const starterDir = await resolveStarterDir(starter);

    assert.ok(path.isAbsolute(starterDir));
    assert.ok((await stat(starterDir)).isDirectory());
  });
}

test("rejects a missing template with a helpful message", async () => {
  await assert.rejects(
    resolveStarterDir({ id: "ghost", path: "react/does-not-exist" }),
    /was not found/,
  );
});

test("rejects a template path that escapes the starters folder", async () => {
  await assert.rejects(
    resolveStarterDir({ id: "evil", path: "../../src" }),
    /invalid path/,
  );
});

test("rejects a template path that is a file, not a folder", async () => {
  await assert.rejects(
    resolveStarterDir({ id: "file", path: "react/vite-tailwind/package.json" }),
    /is not a folder/,
  );
});
