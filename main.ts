// One technically-true excuse for being late, written to the gate file.
// The watch is the culprit: its auto-pause treated a red light as recovery,
// and the rest-day it logged now pushes tomorrow's alarm later too.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "My watch paused my run to the station at a red light until I'd " +
  "'recovered', so I stood there 11 minutes obeying it. It logged that " +
  "as a rest day and moved tomorrow's alarm later.";

const GATE_LIMIT = 180;
const OUTPUT_PATH = "/output/entry.txt";

function assertGateShape(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("excuse must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must stay on one line");
  }
  if ([...line].length > GATE_LIMIT) {
    throw new Error(`excuse is ${[...line].length} chars, gate is ${GATE_LIMIT}`);
  }
  if (line !== line.trim()) {
    throw new Error("excuse must not carry leading or trailing whitespace");
  }
  if (/ {2,}/.test(line) || line.includes("\t")) {
    throw new Error("excuse spacing must be single plain spaces");
  }
  const bytes = Buffer.byteLength(line, "utf8");
  if (bytes > GATE_LIMIT) {
    throw new Error(`excuse is ${bytes} bytes, gate is ${GATE_LIMIT}`);
  }
}

assertGateShape(EXCUSE);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");

// Read the gate file back: what the judge reads must be byte-for-byte the
// line that passed the checks above, with no newline quietly appended.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== EXCUSE) {
  throw new Error("gate file does not match the validated excuse");
}
console.log(
  `wrote and verified ${[...EXCUSE].length}-character excuse at ${OUTPUT_PATH}`,
);
