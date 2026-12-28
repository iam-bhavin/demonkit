import { setTimeout as sleep } from "node:timers/promises";

import { packageInfo } from "../config/package-info.js";
import { askCreateOptions } from "../prompts/create-prompts.js";
import { printWelcome } from "../ui/banner.js";
import { logger } from "../ui/logger.js";
import { withSpinner } from "../ui/spinner.js";

export async function createAction(projectName) {
  printWelcome(packageInfo.version);

  const options = await askCreateOptions({ projectName });

  logger.newline();
  logger.info(`Project:         ${options.projectName}`);
  logger.info(`Starter:         ${options.starter.label}`);
  logger.info(`Package manager: ${options.packageManager}`);
  logger.info(`Install:         ${options.install ? "yes" : "no"}`);
  logger.newline();

  // TEMP (Milestone 3 demo): replace with real work in Milestone 6
  await withSpinner("Preparing project...", () => sleep(1500), {
    successText: "Project ready",
  });
}
