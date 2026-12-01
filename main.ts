import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Language Roast — u-kiencx-one-line-language-roast-2f3f1500
// The roast: Go's famously repetitive error handling, with the punch
// packed into the last few words. Single line, language named up front,
// one sentence, no setup padding.
const ROAST =
  "Go's error handling is just if err != nil written so many times the compiler should unionize.";

const MAX_CHARS = 160;

// Gate mirror: the sealed scorer requires UTF-8 text of 1 to 160
// characters, not only white space. Fail loudly here instead of
// shipping an entry the gate would refuse.
function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(ROAST);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Clear only the output directory's children, never the directory
  // itself: the grader mounts /output as a bind mount and removing it
  // throws EBUSY.
  for (const child of readdirSync(outDir)) {
    rmSync(join(outDir, child), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
}

main();
