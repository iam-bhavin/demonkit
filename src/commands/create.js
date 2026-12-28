import { packageInfo } from "../config/package-info.js";
import { resolveDestination } from "../generator/destination.js";
import { generateProject } from "../generator/generate-project.js";
import { resolveStarterDir } from "../generator/template-loader.js";
import { askCreateOptions } from "../prompts/create-prompts.js";
import { printWelcome } from "../ui/banner.js";
import { logger } from "../ui/logger.js";
import { withSpinner } from "../ui/spinner.js";

export async function createAction(projectName) {
  printWelcome(packageInfo.version);

  const options = await askCreateOptions({ projectName });

  // Fail early if the template is missing, before touching the user's disk.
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

  await withSpinner(
    "Creating project...",
    () =>
      generateProject({
        templateDir,
        targetDir: destination.targetDir,
        packageName: destination.packageName,
      }),
    { successText: "Project created" },
  );
}
