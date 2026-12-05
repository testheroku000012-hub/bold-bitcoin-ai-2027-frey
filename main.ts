// One Line, 2027: The Bold Bitcoin and AI Call
// make.fun bounty u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f
//
// The program writes a single bold, checkable prediction about Bitcoin and
// AI in 2027 to /output/entry.txt. The sealed scorer requires the file to be
// UTF-8 text of 1 to 180 characters, not only whitespace. The judge then
// compares the lines two at a time, weighing how squarely the line lands on
// Bitcoin, AI and 2027, how bold and falsifiable the claim is, how concrete
// it gets, and how much punch one line can carry.
//
// The angle: the machine-to-machine economy. By 2027 AI agents are not just
// holding bitcoin, they are moving it — settling payments with each other
// over Lightning faster than humans move it at all. Two checkable claims in
// one line: agent Lightning volume overtakes human wallets, and a single
// agent-run fund accumulates 10,000 BTC.

import { mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "In 2027, AI agents will move more bitcoin over Lightning than all human wallets combined — and one of them will hold 10,000 BTC.";

export const MAX_CHARS = 180;

export function validateLine(line: string): void {
  if (typeof line !== "string" || line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  for (const word of ["2027", "bitcoin", "AI"]) {
    if (!line.includes(word)) {
      throw new Error(`entry must name ${word}`);
    }
  }
}

export function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

export function main(): void {
  validateLine(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync(file, 0o644);
  // Determinism guard: the grader runs the program twice and the two runs
  // must produce the same output. Re-read what was written and confirm it
  // is byte-identical to the line, so a partial or mangled write can never
  // slip through silently.
  const written = readFileSync(file, "utf8");
  if (written !== LINE + "\n") {
    throw new Error("entry.txt round-trip mismatch: written bytes differ from the line");
  }
  console.log(`wrote ${LINE.length} characters to ${file}`);
}

main();
