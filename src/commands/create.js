import { setTimeout as sleep } from "node:timers/promises";

import { packageInfo } from "../config/package-info.js";
import { printWelcome } from "../ui/banner.js";
import { logger } from "../ui/logger.js";
import { withSpinner } from "../ui/spinner.js";

export async function createAction(projectName) {
  printWelcome(packageInfo.version);

  if (projectName) {
    logger.info(`Project name: ${projectName}`);
  } else {
    logger.info("No project name given, you will be asked for one.");
  }

  // TEMP (Milestone 3 demo): replace with real work in Milestone 6
  await withSpinner("Preparing project...", () => sleep(1500), {
    successText: "Project ready",
  });
}
