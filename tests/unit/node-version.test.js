import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import {
  isSupportedNodeVersion,
  SUPPORTED_NODE_RANGE,
} from "../../src/utils/node-version.js";

const supported = [
  "v22.22.2",
  "v22.30.0",
  "v24.15.0",
  "v24.20.1",
  "v26.0.0",
  "v27.1.0",
];
const unsupported = [
  "v18.20.0",
  "v20.19.0",
  "v22.22.1",
  "v22.0.0",
  "v23.11.0",
  "v24.14.9",
  "v25.9.0",
];

for (const version of supported) {
  test(`supports ${version}`, () => {
    assert.equal(isSupportedNodeVersion(version), true);
  });
}

for (const version of unsupported) {
  test(`rejects ${version}`, () => {
    assert.equal(isSupportedNodeVersion(version), false);
  });
}

test("the supported range matches engines.node in package.json", async () => {
  const packageJson = JSON.parse(
    await readFile(new URL("../../package.json", import.meta.url), "utf8"),
  );

  assert.equal(packageJson.engines.node, SUPPORTED_NODE_RANGE);
});
