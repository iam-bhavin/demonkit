import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import {
  detectPackageManager,
  installDependencies,
  isPackageManagerAvailable,
} from "../../src/installer/package-manager.js";

let tempRoot;

before(async () => {
  tempRoot = await mkdtemp(path.join(os.tmpdir(), "demonkit-test-"));
});

after(async () => {
  await rm(tempRoot, { recursive: true, force: true });
});

test("detects the package manager from the user agent", () => {
  assert.equal(
    detectPackageManager("pnpm/10.2.0 npm/? node/v24.15.0 linux x64"),
    "pnpm",
  );
  assert.equal(detectPackageManager("yarn/4.6.0 npm/? node/v24.15.0"), "yarn");
  assert.equal(detectPackageManager("bun/1.3.0 npm/? node/v24.15.0"), "bun");
  assert.equal(detectPackageManager("npm/11.2.0 node/v24.15.0"), "npm");
});

test("falls back to npm when the user agent is missing or unknown", () => {
  assert.equal(detectPackageManager(undefined), "npm");
  assert.equal(detectPackageManager(""), "npm");
  assert.equal(detectPackageManager("deno/2.0.0"), "npm");
});

test("reports an installed command as available", async () => {
  assert.equal(await isPackageManagerAvailable("node"), true);
});

test("reports a missing command as unavailable", async () => {
  assert.equal(
    await isPackageManagerAvailable("definitely-not-a-package-manager"),
    false,
  );
});

test("a failed install throws a readable error with the exit code", async () => {
  // "node install" fails because there is no file called "install",
  // which simulates a package manager that exits with an error.
  await assert.rejects(installDependencies("node", tempRoot), (error) => {
    assert.match(error.message, /"node install" failed with exit code 1/);
    assert.match(error.message, /Cannot find module/);
    assert.ok(error.cause);
    return true;
  });
});

test("a missing package manager throws a readable error", async () => {
  await assert.rejects(
    installDependencies("definitely-not-a-package-manager", tempRoot),
    /"definitely-not-a-package-manager install" failed/,
  );
});
