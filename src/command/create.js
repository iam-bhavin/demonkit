import { packageInfo } from "../config/package-info.js";
import { printWelcome } from "../ui/banner.js";
import { logger } from "../ui/logger.js";

export async function createAction(projectName) {
  printWelcome(packageInfo.version);

  if (projectName) {
    logger.info(`Project name: ${projectName}`);
  } else {
    logger.info("No project name given, you will be asked for one.");
  }
}
