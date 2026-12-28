import { Command } from "commander";
import { packageInfo } from "./config/package-info.js";
import { createAction } from "./commands/create.js";

export async function run(argv = process.argv) {
  const program = new Command();

  program
    .name(packageInfo.name)
    .description(packageInfo.description)
    .version(packageInfo.version, "-v, --version", "Show the version number")
    .argument("[project-name]", "Name of the project folder to create")
    .action(createAction);

  await program.parseAsync(argv);
}
