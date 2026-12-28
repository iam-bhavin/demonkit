#!/usr/bin/env node
import { handleError } from "../src/errors/handle-error.js";
import { run } from "../src/index.js";

run().catch((error) => {
  process.exitCode = handleError(error);
});
