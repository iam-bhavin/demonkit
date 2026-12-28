import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { frameworks } from "../../src/config/templates.js";
import {
  copyTemplate,
  generateProject,
} from "../../src/generator/generate-project.js";
import { resolveStarterDir } from "../../src/generator/template-loader.js";

let tempRoot;
let fixtureDir;

async function createFile(filePath, content = "") {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, content);
}

before(async () => {
  tempRoot = await mkdtemp(path.join(os.tmpdir(), "demonkit-test-"));
  fixtureDir = path.join(tempRoot, "fixture");

  await createFile(path.join(fixtureDir, "package.json"), '{ "name": "x" }');
  await createFile(path.join(fixtureDir, "_gitignore"), "node_modules\n");
  await createFile(path.join(fixtureDir, ".prettierrc.json"), "{}");
  await createFile(path.join(fixtureDir, "src", "main.js"), "");
  await createFile(path.join(fixtureDir, "node_modules", "dep", "index.js"));
  await createFile(path.join(fixtureDir, "dist", "index.html"));
  await createFile(path.join(fixtureDir, "package-lock.json"), "{}");
});

after(async () => {
  await rm(tempRoot, { recursive: true, force: true });
});

test("copies template files, including hidden files and subfolders", async () => {
  const targetDir = path.join(tempRoot, "copy-app");

  await copyTemplate(fixtureDir, targetDir);

  assert.ok(existsSync(path.join(targetDir, "package.json")));
  assert.ok(existsSync(path.join(targetDir, ".prettierrc.json")));
  assert.ok(existsSync(path.join(targetDir, "src", "main.js")));
});

test("renames _gitignore to .gitignore", async () => {
  const targetDir = path.join(tempRoot, "gitignore-app");

  await copyTemplate(fixtureDir, targetDir);

  assert.ok(existsSync(path.join(targetDir, ".gitignore")));
  assert.ok(!existsSync(path.join(targetDir, "_gitignore")));
});

test("skips node_modules, dist and lockfiles", async () => {
  const targetDir = path.join(tempRoot, "excluded-app");

  await copyTemplate(fixtureDir, targetDir);

  assert.ok(!existsSync(path.join(targetDir, "node_modules")));
  assert.ok(!existsSync(path.join(targetDir, "dist")));
  assert.ok(!existsSync(path.join(targetDir, "package-lock.json")));
});

test("copies into an existing empty folder", async () => {
  const targetDir = path.join(tempRoot, "empty-app");
  await mkdir(targetDir);

  await copyTemplate(fixtureDir, targetDir);

  assert.ok(existsSync(path.join(targetDir, "package.json")));
});

test("generates a project from every real starter", async () => {
  for (const starter of frameworks.flatMap((framework) => framework.starters)) {
    const targetDir = path.join(tempRoot, `real-${starter.id}`);
    const templateDir = await resolveStarterDir(starter);

    await generateProject({ templateDir, targetDir, packageName: "my-app" });

    const packageJson = JSON.parse(
      await readFile(path.join(targetDir, "package.json"), "utf8"),
    );
    assert.equal(packageJson.name, "my-app");
    assert.ok(existsSync(path.join(targetDir, ".gitignore")));
    assert.ok(!existsSync(path.join(targetDir, "node_modules")));
  }
});
