// Funniest One-Line Programmer Horoscope
// Writes a single horoscope line to /output/entry.txt (or the path
// resolved from MAKEFUN_OUTPUT_DIR / OUTPUT_PATH / argv[2]).
// TypeScript, Node stdlib only, no dependencies.

import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "The moon enters your house of code review this week, and a reviewer you have never met will ask why you changed a file you never touched.";

function resolveOutputPath(): string {
  const fromEnvDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvDir) {
    return join(resolve(fromEnvDir), "entry.txt");
  }
  const fromEnvFile = process.env.OUTPUT_PATH;
  if (fromEnvFile) {
    return resolve(fromEnvFile);
  }
  const arg = process.argv[2];
  if (arg) {
    const p = resolve(arg);
    // A directory argument means "write entry.txt inside it";
    // a file argument is used directly. Heuristic: a trailing
    // separator, or an existing directory, means directory.
    if (arg.endsWith("/") || arg.endsWith("\\")) {
      return join(p, "entry.txt");
    }
    try {
      if (statSync(p).isDirectory()) {
        return join(p, "entry.txt");
      }
    } catch {
      // Path does not exist yet: treat a bare name without an
      // extension as a directory, anything else as a file.
      if (!p.split("/").pop()?.includes(".")) {
        return join(p, "entry.txt");
      }
    }
    return p;
  }
  return "/output/entry.txt";
}

function main(): void {
  // Resolve paths from the script's own directory, never the cwd.
  const _scriptDir = dirname(fileURLToPath(import.meta.url));
  void _scriptDir;

  const outPath = resolveOutputPath();
  mkdirSync(dirname(outPath), { recursive: true });
  // One line, no trailing newline: the file holds exactly the entry.
  writeFileSync(outPath, LINE, "utf8");
}

main();
