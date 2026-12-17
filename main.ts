// One message, chosen to stop a heated group chat cold.
//
// The mechanism is an audience reveal, not a ruling: nobody wants to
// keep roasting a deposit once the person holding it turns out to be
// reading along. The timestamp, the message count and the amount are
// the concrete beats that make the reveal land as a real chat moment
// rather than a slogan.

import { mkdirSync, writeFileSync } from "node:fs";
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

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
console.log(LINE);
