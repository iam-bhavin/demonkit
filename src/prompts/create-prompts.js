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

async function checkProjectName(name) {
  const result = validateProjectName(name);

  if (!result.valid) {
    throw new CliError(
      `Invalid project name "${name}": ${result.errors.join(", ")}`,
    );
  }

  await resolveDestination(name);
  return name;
}

async function resolveProjectName(projectNameArg, { yes }) {
  if (projectNameArg !== undefined) {
    return checkProjectName(projectNameArg.trim());
  }

  if (yes) {
    return checkProjectName(DEFAULT_PROJECT_NAME);
  }

  const answer = await input({
    message: "Project name:",
    default: DEFAULT_PROJECT_NAME,
    validate: validateNameInput,
  });

  return answer.trim();
}

async function chooseOne(message, items, { yes }) {
  if (items.length === 1 || yes) {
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

function pickDefaultPackageManager(available) {
  const detected = detectPackageManager();

  if (available.get(detected)) {
    return detected;
  }
  return PACKAGE_MANAGERS.find((name) => available.get(name)) ?? "npm";
}

export async function askCreateOptions({
  projectName: projectNameArg,
  yes = false,
  install: installFlag,
} = {}) {
  // Start checking which package managers are installed right away,
  // so the result is ready by the time we ask.
  const availabilityPromise = getAvailablePackageManagers();

  const projectName = await resolveProjectName(projectNameArg, { yes });
  const framework = await chooseOne("Framework:", getFrameworks(), { yes });
  const starter = await chooseOne("Starter:", getStarters(framework.id), {
    yes,
  });

  const available = await availabilityPromise;
  const defaultPackageManager = pickDefaultPackageManager(available);

  const packageManager = yes
    ? defaultPackageManager
    : await select({
        message: "Package manager:",
        default: defaultPackageManager,
        choices: PACKAGE_MANAGERS.map((name) => ({
          name,
          value: name,
          disabled: available.get(name) ? false : "(not installed)",
        })),
      });

  // --no-install always wins; --yes means "install"; otherwise ask.
  let install;
  if (installFlag === false) {
    install = false;
  } else if (yes) {
    install = true;
  } else {
    install = await confirm({
      message: "Install dependencies?",
      default: true,
    });
  }

  return { projectName, framework, starter, packageManager, install };
}
