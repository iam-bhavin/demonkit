import { test } from "node:test";
import assert from "node:assert/strict";

import { CliError } from "../../src/errors/cli-error.js";
import { handleError, isDebugEnabled } from "../../src/errors/handle-error.js";

// Runs handleError while capturing everything it prints.
function captureOutput(t, fn) {
  const lines = [];
  const record = (...args) => lines.push(args.join(" "));

  t.mock.method(console, "log", record);
  t.mock.method(console, "warn", record);
  t.mock.method(console, "error", record);

  const exitCode = fn();
  return { exitCode, output: lines.join("\n") };
}

function systemError(code, path) {
  return Object.assign(new Error(`${code}: failed, open '${path}'`), {
    code,
    path,
    syscall: "open",
  });
}

test("Ctrl+C in a prompt exits with 130", (t) => {
  const error = Object.assign(new Error("User force closed"), {
    name: "ExitPromptError",
  });

  const { exitCode, output } = captureOutput(t, () =>
    handleError(error, { debug: false }),
  );

  assert.equal(exitCode, 130);
  assert.match(output, /Operation cancelled/);
});

test("a CliError shows its message and hint, and no bug report link", (t) => {
  const error = new CliError("The folder is not empty.", {
    hint: "Choose another name.",
  });

  const { exitCode, output } = captureOutput(t, () =>
    handleError(error, { debug: false }),
  );

  assert.equal(exitCode, 1);
  assert.match(output, /The folder is not empty\./);
  assert.match(output, /Choose another name\./);
  assert.doesNotMatch(output, /bug/);
});

test("a permission error is explained, even when wrapped in a cause", (t) => {
  const error = new Error("Could not create project", {
    cause: systemError("EACCES", "/root/app"),
  });

  const { exitCode, output } = captureOutput(t, () =>
    handleError(error, { debug: false }),
  );

  assert.equal(exitCode, 1);
  assert.match(output, /Permission denied: \/root\/app/);
  assert.match(output, /folder you own/);
});

test("an unexpected error asks for a bug report and suggests DEBUG", (t) => {
  const { exitCode, output } = captureOutput(t, () =>
    handleError(new TypeError("x is undefined"), { debug: false }),
  );

  assert.equal(exitCode, 1);
  assert.match(output, /Unexpected error: x is undefined/);
  assert.match(output, /github\.com\/iam-bhavin\/demonkit\/issues/);
  assert.match(output, /DEBUG=demonkit/);
});

test("debug mode prints the stack and the cause chain", (t) => {
  const error = new CliError("Install failed", {
    cause: new Error("exit code 1"),
  });

  const { output } = captureOutput(t, () =>
    handleError(error, { debug: true }),
  );

  assert.match(output, /CliError: Install failed\n\s+at /);
  assert.match(output, /Caused by: Error: exit code 1/);
});

test("DEBUG=demonkit or DEBUG=* enables debug mode", () => {
  assert.equal(isDebugEnabled({ DEBUG: "demonkit" }), true);
  assert.equal(isDebugEnabled({ DEBUG: "express,demonkit" }), true);
  assert.equal(isDebugEnabled({ DEBUG: "*" }), true);
  assert.equal(isDebugEnabled({ DEBUG: "express" }), false);
  assert.equal(isDebugEnabled({}), false);
});
