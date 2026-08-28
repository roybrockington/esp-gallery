import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * Checks whether a file has been uploaded to /public yet. Lets the page render
 * a placeholder for assets the client hasn't delivered, and flip to the real
 * image automatically once the file lands — no code changes needed.
 */
export function hasAsset(filename: string): boolean {
  return existsSync(join(process.cwd(), "public", filename));
}
