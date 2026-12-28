import { readdir } from "node:fs/promises";
import path from "node:path";

import { CliError } from "../errors/cli-error.js";
import { isPathInside } from "../utils/paths.js";
import { validateProjectName } from "../utils/validation.js";

async function checkTargetDir(targetDir, projectName) {
  let entries;
  try {
    entries = await readdir(targetDir);
  } catch (error) {
    if (error.code === "ENOENT") {
      return { existedBefore: false };
    }
    if (error.code === "ENOTDIR") {
      throw new CliError(`"${projectName}" already exists as a file.`, {
        hint: "Choose a different project name.",
        cause: error,
      });
    }
    throw error;
  }

  if (entries.length > 0) {
    throw projectName === "."
      ? new CliError("The current folder is not empty.", {
          hint: "Run create-demonkit in an empty folder, or pass a project name.",
        })
      : new CliError(
          `The folder "${projectName}" already exists and is not empty.`,
          { hint: "Choose a different project name." },
        );
  }

  return { existedBefore: true };
}

export async function resolveDestination(projectName, cwd = process.cwd()) {
  const isCurrentDir = projectName === ".";
  const targetDir = path.resolve(cwd, projectName);

  if (!isCurrentDir && !isPathInside(cwd, targetDir)) {
    throw new CliError("The project folder must be inside the current folder.");
  }

  const packageName = path.basename(targetDir);

  if (isCurrentDir) {
    const result = validateProjectName(packageName);

    if (!result.valid) {
      throw new CliError(
        `The current folder name "${packageName}" is not a valid package name (${result.errors[0]}).`,
        {
          hint: "Pass a project name instead, for example: create-demonkit my-app",
        },
      );
    }
  }

  const { existedBefore } = await checkTargetDir(targetDir, projectName);

  return { targetDir, packageName, isCurrentDir, existedBefore };
}
