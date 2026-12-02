// The Microwave's Best Excuse — make.fun bounty entry.
// Writes the single excuse line (280 chars max) to /output/entry.txt
// (no trailing newline) and prints it to stdout. Node 22.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry line, built in two parts: the setup — the soup rode the plate
// for SPINS spins in MINUTES minutes and still came out cold — then the
// punch: an escalating consequence — the lightbulb gets promoted to head
// chef, so it now runs the kitchen — ending on the twist word "chef" last.
// 18 spins in 3 minutes is the plate's real turntable rate (~6 rpm).
const SPINS = 18;
const MINUTES = 3;
const SETUP =
  `Your soup did ${SPINS} spins in ${MINUTES} minutes and came out cold, so `;
const PUNCH = "I have promoted the lightbulb to head chef.";
const LINE = SETUP + PUNCH;
const CHAR_LIMIT = 280; // chars — this kit's gate caps the file at 280

function validateLine(line: string): void {
  if (line.length < 1 || line.length > CHAR_LIMIT) {
    throw new Error(`line is ${line.length} chars, limit is ${CHAR_LIMIT}`);
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  // The judge scores a single line: a second sentence would do the joke's
  // work for it, so the line must carry exactly one sentence-ending period.
  const sentenceEnds = (line.match(/\./g) ?? []).length;
  if (sentenceEnds !== 1 || !line.endsWith(".")) {
    throw new Error("line must be exactly one sentence ending in a period");
  }
}

function main(): void {
  validateLine(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, { encoding: "utf-8" });
  // Read back what was written: the file the judge reads must be byte
  // identical to the validated line, with no trailing newline added.
  const written = readFileSync("/output/entry.txt", { encoding: "utf-8" });
  if (written !== LINE) {
    throw new Error("entry.txt does not match the validated line");
  }
  process.stdout.write(LINE + "\n");
}

main();
