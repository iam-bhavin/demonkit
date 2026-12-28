export function getInstallCommand(packageManager) {
  return packageManager === "yarn" ? "yarn" : `${packageManager} install`;
}

export function getRunCommand(packageManager, script) {
  if (packageManager === "npm" || packageManager === "bun") {
    return `${packageManager} run ${script}`;
  }
  return `${packageManager} ${script}`;
}
