import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { execa } from "execa";

const BIN_PATH = fileURLToPath(new URL("../../bin/index.js", import.meta.url));

let tempRoot;

before(async () => {
  tempRoot = await mkdtemp(path.join(os.tmpdir(), "demonkit-test-"));
});

after(async () => {
  await rm(tempRoot, { recursive: true, force: true });
});

// Runs the real CLI as a separate process, the way a user would.
function runCli(args, { cwd = tempRoot } = {}) {
  return execa(process.execPath, [BIN_PATH, ...args], {
    cwd,
    all: true, // stdout + stderr in order (the spinner writes to stderr)
    reject: false,
    env: { NO_COLOR: "1", npm_config_user_agent: "" },
  });
}

test("--version prints the version from package.json", async () => {
  const packageJson = JSON.parse(
    await readFile(new URL("../../package.json", import.meta.url), "utf8"),
  );

  const result = await runCli(["--version"]);

  assert.equal(result.exitCode, 0);
  assert.equal(result.stdout, packageJson.version);
});

test("--help lists the arguments and options", async () => {
  const result = await runCli(["--help"]);

  assert.equal(result.exitCode, 0);
  assert.match(result.stdout, /Usage: create-demonkit/);
  assert.match(result.stdout, /--yes/);
  assert.match(result.stdout, /--no-install/);
});

test("an unknown option fails with a helpful message", async () => {
  const result = await runCli(["--banana"]);

  assert.equal(result.exitCode, 1);
  assert.match(result.stderr, /unknown option '--banana'/);
});

test("an invalid project name fails before creating anything", async () => {
  const result = await runCli(["My App", "--yes", "--no-install"]);

  assert.equal(result.exitCode, 1);
  assert.match(result.stderr, /Invalid project name "My App"/);
  assert.ok(!existsSync(path.join(tempRoot, "My App")));
});

test("an existing non-empty folder is never touched", async () => {
  const dir = path.join(tempRoot, "taken");
  await mkdir(dir);
  await writeFile(path.join(dir, "notes.txt"), "keep me");

  const result = await runCli(["taken", "--yes", "--no-install"]);

  assert.equal(result.exitCode, 1);
  assert.match(result.stderr, /already exists and is not empty/);
  assert.equal(await readFile(path.join(dir, "notes.txt"), "utf8"), "keep me");
});

test("creates a complete project with --yes --no-install", async () => {
  const result = await runCli(["my-app", "--yes", "--no-install"]);
  const projectDir = path.join(tempRoot, "my-app");

  assert.equal(result.exitCode, 0, result.stderr);
  assert.match(result.all, /Project created/);
  assert.match(result.all, /cd my-app/);
  assert.match(result.all, /npm install/);

  const packageJson = JSON.parse(
    await readFile(path.join(projectDir, "package.json"), "utf8"),
  );
  assert.equal(packageJson.name, "my-app");
  assert.ok(existsSync(path.join(projectDir, ".gitignore")));
  assert.ok(existsSync(path.join(projectDir, "src", "App.jsx")));
  assert.ok(!existsSync(path.join(projectDir, "_gitignore")));
  assert.ok(!existsSync(path.join(projectDir, "node_modules")));
});

test('creates a project in the current folder with "."', async () => {
  const dir = path.join(tempRoot, "dot-app");
  await mkdir(dir);

  const result = await runCli([".", "--yes", "--no-install"], { cwd: dir });

  assert.equal(result.exitCode, 0, result.stderr);
  assert.doesNotMatch(result.all, /\n\s+cd /);

  const packageJson = JSON.parse(
    await readFile(path.join(dir, "package.json"), "utf8"),
  );
  assert.equal(packageJson.name, "dot-app");
});
