// news-image-20261204 — entry program.
//
// Copies the finished front page (entry.png, in this repository) into the
// output directory and verifies the copy is byte-identical with SHA-256,
// so both grading runs produce exactly the same file.
//
// Usage:  MAKEFUN_OUTPUT_DIR=out node main.ts
// The output directory defaults to "out" when the variable is not set.

import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The program is deliberately a plain copy, not a drawing routine: the
// front page is fixed artwork, so copying it (and checking the hash) is
// the simplest way to guarantee both grading runs write identical bytes.
// No network, no clock and no randomness are involved anywhere.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const SOURCE = new URL("./entry.png", import.meta.url).pathname;
const TARGET = join(OUTPUT_DIR, "entry.png");

function sha256(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);

const sourceHash = sha256(SOURCE);
const targetHash = sha256(TARGET);
if (sourceHash !== targetHash) {
  throw new Error(
    `entry.png copy mismatch: source ${sourceHash} != output ${targetHash}`,
  );
}

console.log(`Wrote ${TARGET} (sha256 ${targetHash})`);
