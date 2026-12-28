import pc from "picocolors";

export const logger = {
  info(message) {
    console.log(`${pc.cyan("ℹ")} ${message}`);
  },
  success(message) {
    console.log(`${pc.green("✔")} ${message}`);
  },
  warn(message) {
    console.warn(`${pc.yellow("⚠")} ${message}`);
  },
  error(message) {
    console.error(`${pc.red("✖")} ${message}`);
  },
  newline() {
    console.log();
  },
};
