import pc from "picocolors";

import {
  getInstallCommand,
  getRunCommand,
} from "../config/package-managers.js";

export function printNextSteps({
  cdPath,
  packageManager,
  devScript,
  installed,
}) {
  const steps = [];

  if (cdPath) {
    steps.push(`cd ${cdPath}`);
  }
  if (!installed) {
    steps.push(getInstallCommand(packageManager));
  }
  steps.push(getRunCommand(packageManager, devScript));

  console.log();
  console.log(pc.bold("Next steps:"));
  console.log();
  for (const step of steps) {
    console.log(`  ${pc.cyan(step)}`);
  }
  console.log();
  console.log("Happy coding! 🚀");
  console.log();
}
