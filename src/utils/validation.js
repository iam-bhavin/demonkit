import validateNpmPackageName from "validate-npm-package-name";

const WINDOWS_RESERVED_NAME = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\..*)?$/i;

export function validateProjectName(name) {
  if (name === ".") {
    return { valid: true, errors: [] };
  }

  const result = validateNpmPackageName(name);
  const errors = [...(result.errors ?? []), ...(result.warnings ?? [])];

  if (name.startsWith("@")) {
    errors.push(
      'scoped names like "@scope/name" are not supported, use a plain name',
    );
  }

  if (WINDOWS_RESERVED_NAME.test(name)) {
    errors.push(`"${name}" is a reserved name on Windows`);
  }

  if (name.endsWith(".")) {
    errors.push("name cannot end with a period");
  }

  return { valid: errors.length === 0, errors };
}
