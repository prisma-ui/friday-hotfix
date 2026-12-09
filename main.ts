// Friday 5 PM Hotfix — the sharpest one-line commit message for a
// Friday 5pm hotfix.
//
// The message names the breakage (checkout charging twice) and admits
// exactly one thing in parentheses: the fix was tested in production,
// on a Friday at 5pm. One confession, no hedging, no cliché — the
// hour does the joking.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "fix: checkout charged twice (one-line change, tested in prod, Friday 5pm)";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 100 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 100) {
  throw new Error(`hotfix line is ${LINE.length} characters, outside the 1-100 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
