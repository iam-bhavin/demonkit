import { execa } from "execa";

import { PACKAGE_MANAGERS } from "../config/constants.js";
import { CliError } from "../errors/cli-error.js";

const OUTPUT_LINES_ON_FAILURE = 15;

export function detectPackageManager(
  userAgent = process.env.npm_config_user_agent,
) {
  const name = userAgent?.split("/")[0];
  return PACKAGE_MANAGERS.includes(name) ? name : "npm";
}

export async function isPackageManagerAvailable(packageManager) {
  try {
    await execa(packageManager, ["--version"], { timeout: 10_000 });
    return true;
  } catch {
    return false;
  }
}

export async function getAvailablePackageManagers() {
  const checks = await Promise.all(
    PACKAGE_MANAGERS.map(async (packageManager) => [
      packageManager,
      await isPackageManagerAvailable(packageManager),
    ]),
  );
  return new Map(checks);
}

function lastLines(text = "", count = OUTPUT_LINES_ON_FAILURE) {
  return text.trim().split("\n").slice(-count).join("\n");
}

export async function installDependencies(packageManager, cwd) {
  try {
    await execa(packageManager, ["install"], { cwd, all: true });
  } catch (error) {
    const exitInfo =
      error.exitCode === undefined ? "" : ` with exit code ${error.exitCode}`;
    const output = lastLines(error.all);

    throw new CliError(
      `"${packageManager} install" failed${exitInfo}.${output ? `\n\n${output}` : ""}`,
      { cause: error },
    );
  }
}
