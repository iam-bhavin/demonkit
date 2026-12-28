import { readdir, rm } from "node:fs/promises";
import path from "node:path";

export async function cleanupProject({ targetDir, existedBefore }) {
  if (!existedBefore) {
    await rm(targetDir, { recursive: true, force: true });
    return;
  }

  // The folder existed and was empty before we started,
  // so everything inside it now was created by us.
  const entries = await readdir(targetDir);

  for (const entry of entries) {
    await rm(path.join(targetDir, entry), { recursive: true, force: true });
  }
}

export async function withCleanup(task, cleanup) {
  let interrupted = false;

  // Use `on`, not `once`: `once` removes the listener before it runs, and
  // other libraries (ora, via signal-exit) then think nobody handles SIGINT
  // and kill the process before our cleanup finishes.
  const onInterrupt = async () => {
    if (interrupted) {
      return;
    }
    interrupted = true;
    await cleanup();
    process.exit(130);
  };

  process.on("SIGINT", onInterrupt);

  try {
    return await task();
  } catch (error) {
    await cleanup();
    throw error;
  } finally {
    if (!interrupted) {
      process.off("SIGINT", onInterrupt);
    }
  }
}
