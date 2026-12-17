// One message, chosen to stop a heated group chat cold.
//
// The mechanism is an audience reveal, not a ruling: nobody wants to
// keep roasting a deposit once the person holding it turns out to be
// reading along. The timestamp, the message count and the amount are
// the concrete beats that make the reveal land as a real chat moment
// rather than a slogan.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Pause. I added the Airbnb host by accident at 11:52 last night—he's read 187 messages roasting his $90 deposit.";

function outputDir(): string {
  const fromArg = process.argv[2];
  if (fromArg) return fromArg;
  if (process.env.OUTPUT_DIR) return process.env.OUTPUT_DIR;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

// The gate: UTF-8 text of 1 to 280 characters, not only white space,
// and the task's own cap of 25 words. Fail loudly rather than ship a
// line the scorer would refuse.
function checkGate(line: string): void {
  const chars = [...line].length;
  const words = line.trim().split(/\s+/).filter(Boolean).length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (words > 25) {
    throw new Error(`entry must be 25 words or fewer, got ${words}`);
  }
}

checkGate(LINE);

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, LINE, "utf8");

// Read back and require an exact match, so a truncated or re-encoded
// write is caught here instead of at the gate.
const written = readFileSync(target, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
console.log(LINE);
