import { cp, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// Entries at the template root that must never be copied.
// They only exist while developing the starter locally.
const EXCLUDED_ENTRIES = new Set([
  "node_modules",
  "dist",
  "package-lock.json",
  "pnpm-lock.yaml",
  "yarn.lock",
  "bun.lock",
  "bun.lockb",
]);

// npm drops files named ".gitignore" when publishing, so templates
// store them under another name and we restore the real name here.
const RENAMED_ENTRIES = new Map([["_gitignore", ".gitignore"]]);

export async function copyTemplate(templateDir, targetDir) {
  const entries = await readdir(templateDir);

  await mkdir(targetDir, { recursive: true });

  for (const entry of entries) {
    if (EXCLUDED_ENTRIES.has(entry)) {
      continue;
    }

    const targetName = RENAMED_ENTRIES.get(entry) ?? entry;

    await cp(path.join(templateDir, entry), path.join(targetDir, targetName), {
      recursive: true,
      force: false,
      errorOnExist: true,
    });
  }
}

export async function updatePackageName(targetDir, packageName) {
  const packageJsonPath = path.join(targetDir, "package.json");
  const packageJson = JSON.parse(await readFile(packageJsonPath, "utf8"));

  packageJson.name = packageName;

  await writeFile(packageJsonPath, `${JSON.stringify(packageJson, null, 2)}\n`);
}

export async function generateProject({ templateDir, targetDir, packageName }) {
  await copyTemplate(templateDir, targetDir);
  await updatePackageName(targetDir, packageName);
}
