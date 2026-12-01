// One-Line Language Roast — entry for u-kiencx-one-line-language-roast-2f3f1500.
// Writes a single deterministic roast line (<= 160 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "Go: so allergic to magic it made you write 'if err != nil' so often your fingers filed for workers' comp.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate requires 1-160 characters, a single line, not only whitespace.
// Fail loudly instead of writing an invalid entry.
if (ROAST.length < 1 || ROAST.length > 160) {
  throw new Error(`roast is ${ROAST.length} chars, must be 1-160`);
}
if (ROAST.includes("\n") || ROAST.trim().length === 0) {
  throw new Error("roast must be a single non-empty line");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ROAST, "utf8");
