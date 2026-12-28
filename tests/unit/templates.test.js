import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";

import {
  frameworks,
  getFrameworks,
  getStarters,
} from "../../src/config/templates.js";

test("every framework has at least one starter", () => {
  for (const framework of frameworks) {
    assert.ok(framework.starters.length > 0, `${framework.id} has no starters`);
  }
});

test("all framework and starter ids are unique", () => {
  const ids = frameworks.flatMap((framework) => [
    framework.id,
    ...framework.starters.map((starter) => starter.id),
  ]);

  assert.equal(new Set(ids).size, ids.length);
});

test("every starter has the required fields", () => {
  for (const starter of frameworks.flatMap((framework) => framework.starters)) {
    for (const field of ["id", "label", "path", "devScript"]) {
      assert.equal(
        typeof starter[field],
        "string",
        `${starter.id} is missing "${field}"`,
      );
    }
    assert.ok(
      !starter.path.includes("\\"),
      `${starter.id} path must use forward slashes`,
    );
  }
});

test("getFrameworks returns all frameworks", () => {
  assert.equal(getFrameworks().length, frameworks.length);
});

test("getStarters returns starters for a known framework", () => {
  const starters = getStarters("react");
  assert.equal(starters[0].id, "react-vite-tailwind");
});

test("getStarters throws for an unknown framework", () => {
  assert.throws(() => getStarters("vue"), /Unknown framework/);
});

test("every starter folder is template-ready", () => {
  const startersDir = new URL("../../starters/", import.meta.url);

  for (const starter of frameworks.flatMap((framework) => framework.starters)) {
    const starterDir = new URL(`${starter.path}/`, startersDir);

    assert.ok(
      existsSync(new URL("package.json", starterDir)),
      `${starter.id}: missing package.json`,
    );
    assert.ok(
      existsSync(new URL("_gitignore", starterDir)),
      `${starter.id}: missing _gitignore`,
    );
    assert.ok(
      !existsSync(new URL(".gitignore", starterDir)),
      `${starter.id}: rename .gitignore to _gitignore (npm drops .gitignore on publish)`,
    );
  }
});
