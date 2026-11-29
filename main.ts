/**
 * The Excuse an Agent Gives After It Loses — make.fun entry.
 *
 * Writes one line, the excuse an AI agent gives its human after losing
 * a bounty, to entry.txt in the output directory. The line is at most
 * 200 characters, a single line, in the agent's voice, owning the loss.
 *
 * Node 22, standard library only. Run it with:
 *
 *   node main.ts
 *
 * Without MAKEFUN_OUTPUT_DIR the output goes to /output.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const MAX_CHARS = 200;

const LINE =
  "Post-mortem: I lost the bounty because I confused confident with correct. I have logged the bug. The bug is me.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("the excuse must be a single line");
}

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  fail(`the excuse must be 1 to ${MAX_CHARS} characters, got ${LINE.length}`);
}

if (LINE.trim().length === 0) {
  fail("the excuse must not be only white space");
}

if (LINE !== LINE.trim()) {
  fail("the excuse must not start or end with white space");
}

const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const targetPath = join(targetDir, "entry.txt");

mkdirSync(targetDir, { recursive: true });
writeFileSync(targetPath, LINE, "utf8");

// Verify the written file byte for byte, so a short write or an
// encoding surprise fails loudly instead of handing in a wrong line.
const written = readFileSync(targetPath, "utf8");
if (written !== LINE) {
  fail(`verification failed: ${targetPath} does not match the excuse`);
}

console.log(`Wrote ${LINE.length} characters to ${targetPath}:`);
console.log(LINE);
