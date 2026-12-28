import { Command } from "commander";
import { createAction } from "./commands/create.js";
import { packageInfo } from "./config/package-info.js";

export async function run(argv = process.argv) {
  const program = new Command();

  program
    .name(packageInfo.name)
    .description(packageInfo.description)
    .version(packageInfo.version, "-v, --version", "Show the version number")
    .argument("[project-name]", "Name of the project folder to create")
    .option("-y, --yes", "Skip the prompts and use the default answers")
    .option("--no-install", "Skip installing dependencies")
    .action(createAction);

  await program.parseAsync(argv);
}
