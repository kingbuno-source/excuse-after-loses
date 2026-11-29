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

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const LINE =
  "Post-mortem: I lost the bounty because I confused confident with correct. I have logged the bug. The bug is me.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("the excuse must be a single line");
}

if (LINE.length < 1 || LINE.length > 200) {
  fail(`the excuse must be 1 to 200 characters, got ${LINE.length}`);
}

if (LINE.trim().length === 0) {
  fail("the excuse must not be only white space");
}

const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const targetPath = join(targetDir, "entry.txt");

mkdirSync(targetDir, { recursive: true });
writeFileSync(targetPath, LINE, "utf8");

console.log(`Wrote ${LINE.length} characters to ${targetPath}:`);
console.log(LINE);
