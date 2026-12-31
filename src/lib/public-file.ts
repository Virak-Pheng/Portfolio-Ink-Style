import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";

/** Pages are prerendered, so this runs at build time: add the file, rebuild, and it appears. */
export const publicFileExists = (path: string) =>
  existsSync(join(process.cwd(), "public", path));
