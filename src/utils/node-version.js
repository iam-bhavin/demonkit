// Keep in sync with "engines.node" in package.json (a test checks this).
// This file must not import anything: it runs before any dependency is loaded.
export const SUPPORTED_NODE_RANGE = "^22.22.2 || ^24.15.0 || >=26.0.0";

const MINIMUM_BY_MAJOR = {
  22: [22, 22, 2],
  24: [24, 15, 0],
};
const FIRST_UNRESTRICTED_MAJOR = 26;

function compare(a, b) {
  for (let i = 0; i < 3; i++) {
    if (a[i] !== b[i]) {
      return a[i] - b[i];
    }
  }
  return 0;
}

export function isSupportedNodeVersion(version) {
  const parts = version.replace(/^v/, "").split(".").map(Number);
  const [major] = parts;

  if (major >= FIRST_UNRESTRICTED_MAJOR) {
    return true;
  }

  const minimum = MINIMUM_BY_MAJOR[major];
  return minimum !== undefined && compare(parts, minimum) >= 0;
}
