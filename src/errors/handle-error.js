import { logger } from "../ui/logger.js";

export function handleError(error) {
  if (error?.name === "ExitPromptError") {
    logger.newline();
    logger.warn("Operation cancelled.");
    return 130;
  }

  logger.error(error?.message ?? String(error));
  return 1;
}
