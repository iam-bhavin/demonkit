import path from "node:path";

export function isPathInside(parentDir, childPath) {
  const relative = path.relative(parentDir, childPath);

  return (
    relative !== "" &&
    relative !== ".." &&
    !relative.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(relative)
  );
}
