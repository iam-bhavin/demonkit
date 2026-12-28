import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";

import { isPathInside } from "../../src/utils/paths.js";

const parent = path.resolve("projects");

test("a child folder is inside its parent", () => {
  assert.equal(isPathInside(parent, path.join(parent, "my-app")), true);
});

test("a deeply nested folder is inside its parent", () => {
  assert.equal(isPathInside(parent, path.join(parent, "a", "b", "c")), true);
});

test("the parent itself is not inside itself", () => {
  assert.equal(isPathInside(parent, parent), false);
});

test("the grandparent is not inside", () => {
  assert.equal(isPathInside(parent, path.dirname(parent)), false);
});

test("a sibling folder is not inside", () => {
  assert.equal(isPathInside(parent, path.resolve("other")), false);
});

test("a sibling with the same prefix is not inside", () => {
  assert.equal(isPathInside(parent, path.resolve("projects-old")), false);
});

test("a traversal path is not inside", () => {
  assert.equal(isPathInside(parent, path.join(parent, "..", "secret")), false);
});

test('a child folder whose name starts with ".." is inside', () => {
  assert.equal(isPathInside(parent, path.join(parent, "..cache")), true);
});
