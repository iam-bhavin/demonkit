import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { resolveDestination } from "../../src/generator/destination.js";

let tempRoot;

before(async () => {
  tempRoot = await mkdtemp(path.join(os.tmpdir(), "demonkit-test-"));
});

after(async () => {
  await rm(tempRoot, { recursive: true, force: true });
});

test("a new project name resolves to a folder that does not exist yet", async () => {
  const result = await resolveDestination("my-app", tempRoot);

  assert.equal(result.targetDir, path.join(tempRoot, "my-app"));
  assert.equal(result.packageName, "my-app");
  assert.equal(result.isCurrentDir, false);
  assert.equal(result.existedBefore, false);
});

test("an existing empty folder is allowed", async () => {
  await mkdir(path.join(tempRoot, "empty-app"));

  const result = await resolveDestination("empty-app", tempRoot);

  assert.equal(result.existedBefore, true);
});

test("an existing non-empty folder is rejected", async () => {
  const dir = path.join(tempRoot, "full-app");
  await mkdir(dir);
  await writeFile(path.join(dir, "notes.txt"), "keep me");

  await assert.rejects(resolveDestination("full-app", tempRoot), /not empty/);
});

test("an existing file with the project name is rejected", async () => {
  await writeFile(path.join(tempRoot, "file-app"), "");

  await assert.rejects(
    resolveDestination("file-app", tempRoot),
    /already exists as a file/,
  );
});

test('"." uses the current folder and its name', async () => {
  const dir = path.join(tempRoot, "current-app");
  await mkdir(dir);

  const result = await resolveDestination(".", dir);

  assert.equal(result.targetDir, dir);
  assert.equal(result.packageName, "current-app");
  assert.equal(result.isCurrentDir, true);
  assert.equal(result.existedBefore, true);
});

test('"." is rejected when the current folder is not empty', async () => {
  const dir = path.join(tempRoot, "busy-app");
  await mkdir(dir);
  await writeFile(path.join(dir, "index.js"), "");

  await assert.rejects(resolveDestination(".", dir), /not empty/);
});

test('"." is rejected when the folder name is not a valid package name', async () => {
  const dir = path.join(tempRoot, "My Folder");
  await mkdir(dir);

  await assert.rejects(
    resolveDestination(".", dir),
    /not a valid package name/,
  );
});

test("a path outside the current folder is rejected", async () => {
  await assert.rejects(
    resolveDestination("../escape", tempRoot),
    /must be inside/,
  );
});
