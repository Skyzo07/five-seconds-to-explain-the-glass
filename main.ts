import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Five Seconds to Explain the Glass — the cat's defence, one sentence, 67 characters.
// The glass held a rival: the cat's own reflection staring back from the water.
// A house cat does not apologise for defending its territory; it states the fact
// and moves on. No gravity, no slippery edge, no already-falling — a fresh idea
// the cat can say out loud in five seconds, with zero remorse.
const LINE =
  "There was a second cat inside it, and I was defending my territory.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
