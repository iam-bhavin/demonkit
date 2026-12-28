#!/usr/bin/env node
import {
  isSupportedNodeVersion,
  SUPPORTED_NODE_RANGE,
} from "../src/utils/node-version.js";

if (!isSupportedNodeVersion(process.version)) {
  console.error(
    `create-demonkit requires Node.js ${SUPPORTED_NODE_RANGE}, but you are using ${process.version}.\nPlease upgrade Node.js: https://nodejs.org`,
  );
  process.exit(1);
}

// Load the rest only after the version check: dependencies may use
// features that crash on older Node.js versions.
const { handleError } = await import("../src/errors/handle-error.js");
const { run } = await import("../src/index.js");

run().catch((error) => {
  process.exitCode = handleError(error);
});
