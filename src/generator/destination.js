import { readdir } from "node:fs/promises";
import path from "node:path";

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
      throw new Error(`"${projectName}" already exists as a file.`, {
        cause: error,
      });
    }
    throw error;
  }

  if (entries.length > 0) {
    throw new Error(
      projectName === "."
        ? "The current folder is not empty."
        : `The folder "${projectName}" already exists and is not empty.`,
    );
  }

  return { existedBefore: true };
}

export async function resolveDestination(projectName, cwd = process.cwd()) {
  const isCurrentDir = projectName === ".";
  const targetDir = path.resolve(cwd, projectName);

  if (!isCurrentDir && !isPathInside(cwd, targetDir)) {
    throw new Error("The project folder must be inside the current folder.");
  }

  const packageName = path.basename(targetDir);

  if (isCurrentDir) {
    const result = validateProjectName(packageName);

    if (!result.valid) {
      throw new Error(
        `The current folder name "${packageName}" is not a valid package name (${result.errors[0]}).`,
      );
    }
  }

  const { existedBefore } = await checkTargetDir(targetDir, projectName);

  return { targetDir, packageName, isCurrentDir, existedBefore };
}
