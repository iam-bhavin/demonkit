import { setTimeout as sleep } from "node:timers/promises";

import { packageInfo } from "../config/package-info.js";
import { resolveDestination } from "../generator/destination.js";
import { resolveStarterDir } from "../generator/template-loader.js";
import { askCreateOptions } from "../prompts/create-prompts.js";
import { printWelcome } from "../ui/banner.js";
import { logger } from "../ui/logger.js";
import { withSpinner } from "../ui/spinner.js";

export async function createAction(projectName) {
  printWelcome(packageInfo.version);

  const options = await askCreateOptions({ projectName });

  // Fail early if the template is missing, before touching the user's disk.
  // The folder is copied in Milestone 6.
  // eslint-disable-next-line no-unused-vars
  const templateDir = await resolveStarterDir(options.starter);

  // Final check right before writing (the folder may have changed since the prompt).
  const destination = await resolveDestination(options.projectName);

  logger.newline();
  logger.info(`Location:        ${destination.targetDir}`);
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
