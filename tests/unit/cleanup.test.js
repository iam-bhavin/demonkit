import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { cleanupProject, withCleanup } from "../../src/generator/cleanup.js";

let tempRoot;

before(async () => {
  tempRoot = await mkdtemp(path.join(os.tmpdir(), "demonkit-test-"));
});

after(async () => {
  await rm(tempRoot, { recursive: true, force: true });
});

async function createProjectFiles(dir) {
  await mkdir(path.join(dir, "src"), { recursive: true });
  await writeFile(path.join(dir, "package.json"), "{}");
  await writeFile(path.join(dir, "src", "main.js"), "");
}

test("removes a project folder that we created", async () => {
  const targetDir = path.join(tempRoot, "new-app");
  await createProjectFiles(targetDir);

  await cleanupProject({ targetDir, existedBefore: false });

  assert.ok(!existsSync(targetDir));
});

test("keeps a folder that existed before, but empties it", async () => {
  const targetDir = path.join(tempRoot, "existing-app");
  await createProjectFiles(targetDir);

  await cleanupProject({ targetDir, existedBefore: true });

  assert.ok(existsSync(targetDir));
  assert.deepEqual(await readdir(targetDir), []);
});

test("does not fail when the folder was never created", async () => {
  const targetDir = path.join(tempRoot, "never-created");

  await cleanupProject({ targetDir, existedBefore: false });
});

test("withCleanup runs cleanup and rethrows when the task fails", async () => {
  let cleanedUp = false;

  await assert.rejects(
    withCleanup(
      async () => {
        throw new Error("disk full");
      },
      async () => {
        cleanedUp = true;
      },
    ),
    /disk full/,
  );

  assert.equal(cleanedUp, true);
});

test("withCleanup returns the result and skips cleanup on success", async () => {
  let cleanedUp = false;

  const result = await withCleanup(
    async () => "done",
    async () => {
      cleanedUp = true;
    },
  );

  assert.equal(result, "done");
  assert.equal(cleanedUp, false);
});

test("withCleanup removes its Ctrl+C listener afterwards", async () => {
  const before = process.listenerCount("SIGINT");

  await withCleanup(
    async () => {},
    async () => {},
  );

  assert.equal(process.listenerCount("SIGINT"), before);
});
