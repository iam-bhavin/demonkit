import { test } from "node:test";
import assert from "node:assert/strict";

import {
  getInstallCommand,
  getRunCommand,
} from "../../src/config/package-managers.js";

test("install commands", () => {
  assert.equal(getInstallCommand("npm"), "npm install");
  assert.equal(getInstallCommand("pnpm"), "pnpm install");
  assert.equal(getInstallCommand("yarn"), "yarn");
  assert.equal(getInstallCommand("bun"), "bun install");
});

test("run commands", () => {
  assert.equal(getRunCommand("npm", "dev"), "npm run dev");
  assert.equal(getRunCommand("pnpm", "dev"), "pnpm dev");
  assert.equal(getRunCommand("yarn", "dev"), "yarn dev");
  assert.equal(getRunCommand("bun", "dev"), "bun run dev");
});
