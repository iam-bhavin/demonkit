import { before, test } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

import { execa } from "execa";

import { getFrameworks, getStarters } from "../../src/config/templates.js";

const ROOT_DIR = fileURLToPath(new URL("../..", import.meta.url));

// Files that must never be published: dependencies, build output,
// lockfiles and local environment files (which may contain secrets).
const FORBIDDEN = [
  /(^|\/)node_modules\//,
  /(^|\/)dist\//,
  /(^|\/)(package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb?)$/,
  /(^|\/)\.env$/,
  /\.local$/,
  /(^|\/)\.gitignore$/,
];

let publishedFiles;

before(async () => {
  // --dry-run lists what "npm publish" would upload, without creating a file.
  const { stdout } = await execa(
    "npm",
    ["pack", "--dry-run", "--json", "--ignore-scripts"],
    { cwd: ROOT_DIR },
  );
  const [result] = JSON.parse(stdout);
  publishedFiles = result.files.map((file) => file.path.replaceAll("\\", "/"));
});

test("the package includes the CLI entry point and source", () => {
  assert.ok(publishedFiles.includes("bin/index.js"));
  assert.ok(publishedFiles.includes("src/index.js"));
  assert.ok(publishedFiles.includes("package.json"));
  assert.ok(publishedFiles.includes("README.md"));
  assert.ok(publishedFiles.includes("LICENSE"));
});

test("the package includes every registered starter", () => {
  for (const framework of getFrameworks()) {
    for (const starter of getStarters(framework.id)) {
      const dir = `starters/${starter.path}`;

      assert.ok(publishedFiles.includes(`${dir}/package.json`), dir);
      assert.ok(publishedFiles.includes(`${dir}/_gitignore`), dir);
    }
  }
});

test("the package leaves out development-only files", () => {
  const devOnly = publishedFiles.filter((file) =>
    /^(tests|docs|\.github)\//.test(file),
  );

  assert.deepEqual(devOnly, []);
});

test("the package never contains dependencies, build output, lockfiles or secrets", () => {
  const leaked = publishedFiles.filter((file) =>
    FORBIDDEN.some((pattern) => pattern.test(file)),
  );

  assert.deepEqual(leaked, []);
});
