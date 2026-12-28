import { stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { CliError } from "../errors/cli-error.js";
import { isPathInside } from "../utils/paths.js";

const STARTERS_DIR_URL = new URL("../../starters/", import.meta.url);
const STARTERS_DIR = fileURLToPath(STARTERS_DIR_URL);

export async function resolveStarterDir(starter) {
  // No trailing slash: with one, Windows and Linux disagree on what stat()
  // does for a file ("file/"), so the same mistake gave different errors.
  const starterDir = fileURLToPath(new URL(starter.path, STARTERS_DIR_URL));

  if (!isPathInside(STARTERS_DIR, starterDir)) {
    throw new Error(
      `Template "${starter.id}" has an invalid path: "${starter.path}"`,
    );
  }

  let stats;
  try {
    stats = await stat(starterDir);
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "ENOTDIR") {
      throw new CliError(
        `Template "${starter.id}" was not found in this installation.`,
        { hint: "Try reinstalling create-demonkit.", cause: error },
      );
    }
    throw error;
  }

  if (!stats.isDirectory()) {
    throw new Error(`Template "${starter.id}" is not a folder: ${starterDir}`);
  }

  return starterDir;
}
