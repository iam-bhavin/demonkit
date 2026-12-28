import { packageInfo } from "../config/package-info.js";
import { logger } from "../ui/logger.js";
import { CliError } from "./cli-error.js";

const SYSTEM_ERRORS = {
  EACCES: {
    message: "Permission denied",
    hint: "Choose a folder you own, or check the folder's permissions.",
  },
  EPERM: {
    message: "Operation not permitted",
    hint: "Another program may be using the file, or the folder is protected.",
  },
  ENOSPC: {
    message: "Not enough disk space",
    hint: "Free up some disk space and try again.",
  },
  EROFS: {
    message: "The file system is read-only",
    hint: "Choose a folder on a writable drive.",
  },
};

export function isDebugEnabled(env = process.env) {
  return /\bdemonkit\b|^\*$/.test(env.DEBUG ?? "");
}

function findSystemError(error) {
  for (let current = error; current; current = current.cause) {
    if (Object.hasOwn(SYSTEM_ERRORS, current.code ?? "")) {
      return current;
    }
  }
  return undefined;
}

function printDebugDetails(error) {
  logger.newline();
  for (
    let current = error, depth = 0;
    current;
    current = current.cause, depth++
  ) {
    console.error(
      depth === 0 ? current.stack : `Caused by: ${current.stack ?? current}`,
    );
  }
}

export function handleError(error, { debug = isDebugEnabled() } = {}) {
  if (error?.name === "ExitPromptError") {
    logger.newline();
    logger.warn("Operation cancelled.");
    return 130;
  }

  const systemError = findSystemError(error);

  if (error instanceof CliError) {
    logger.error(error.message);
    if (error.hint) {
      logger.info(error.hint);
    }
  } else if (systemError) {
    const { message, hint } = SYSTEM_ERRORS[systemError.code];
    logger.error(
      systemError.path ? `${message}: ${systemError.path}` : message,
    );
    logger.info(hint);
  } else {
    logger.error(`Unexpected error: ${error?.message ?? String(error)}`);
    logger.info(
      `This is probably a bug. Please report it: ${packageInfo.bugsUrl}`,
    );
  }

  if (debug) {
    printDebugDetails(error);
  } else if (!(error instanceof CliError)) {
    logger.info("Run again with DEBUG=demonkit to see full details.");
  }

  return 1;
}
