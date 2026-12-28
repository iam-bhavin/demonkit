import { test } from "node:test";
import assert from "node:assert/strict";

import { validateProjectName } from "../../src/utils/validation.js";

const validNames = ["my-app", "my_app", "app123", "example.com", "."];

const invalidNames = [
  "",
  "My-App",
  "my app",
  "../evil",
  "/etc",
  "..",
  ".hidden",
  "http",
  "node_modules",
  "@scope/app",
  "con",
  "nul.txt",
  "foo.",
  "café",
  "a".repeat(215),
];

for (const name of validNames) {
  test(`accepts "${name}"`, () => {
    const result = validateProjectName(name);
    assert.equal(result.valid, true, result.errors.join(", "));
    assert.deepEqual(result.errors, []);
  });
}

for (const name of invalidNames) {
  test(`rejects "${name.slice(0, 20)}"`, () => {
    const result = validateProjectName(name);
    assert.equal(result.valid, false);
    assert.ok(result.errors.length > 0, "should explain why it is invalid");
  });
}
