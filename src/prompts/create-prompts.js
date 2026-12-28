import { confirm, input, select } from "@inquirer/prompts";

import { DEFAULT_PROJECT_NAME, PACKAGE_MANAGERS } from "../config/constants.js";
import { getFrameworks, getStarters } from "../config/templates.js";
import { CliError } from "../errors/cli-error.js";
import { resolveDestination } from "../generator/destination.js";
import {
  detectPackageManager,
  getAvailablePackageManagers,
} from "../installer/package-manager.js";
import { logger } from "../ui/logger.js";
import { validateProjectName } from "../utils/validation.js";

async function validateNameInput(value) {
  const name = value.trim();
  const result = validateProjectName(name);

  if (!result.valid) {
    return result.errors[0];
  }

  try {
    await resolveDestination(name);
    return true;
  } catch (error) {
    return error.message;
  }
}

async function resolveProjectName(projectNameArg) {
  if (projectNameArg !== undefined) {
    const name = projectNameArg.trim();
    const result = validateProjectName(name);

    if (!result.valid) {
      throw new CliError(
        `Invalid project name "${name}": ${result.errors.join(", ")}`,
      );
    }

    await resolveDestination(name);
    return name;
  }

  const answer = await input({
    message: "Project name:",
    default: DEFAULT_PROJECT_NAME,
    validate: validateNameInput,
  });

  return answer.trim();
}

async function chooseOne(message, items) {
  if (items.length === 1) {
    logger.info(`${message} ${items[0].label}`);
    return items[0];
  }

  return select({
    message,
    choices: items.map((item) => ({
      name: item.label,
      value: item,
      description: item.description,
    })),
  });
}

export async function askCreateOptions({ projectName: projectNameArg } = {}) {
  // Start checking which package managers are installed right away,
  // so the result is ready by the time we ask.
  const availabilityPromise = getAvailablePackageManagers();

  const projectName = await resolveProjectName(projectNameArg);
  const framework = await chooseOne("Framework:", getFrameworks());
  const starter = await chooseOne("Starter:", getStarters(framework.id));

  const available = await availabilityPromise;
  const detected = detectPackageManager();

  const packageManager = await select({
    message: "Package manager:",
    default: available.get(detected) ? detected : undefined,
    choices: PACKAGE_MANAGERS.map((name) => ({
      name,
      value: name,
      disabled: available.get(name) ? false : "(not installed)",
    })),
  });

  const install = await confirm({
    message: "Install dependencies?",
    default: true,
  });

  return { projectName, framework, starter, packageManager, install };
}
