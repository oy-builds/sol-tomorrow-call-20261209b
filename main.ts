// SOL Tomorrow: The Sharpest One-Line Call — writes one SOL price call
// for tomorrow (10 Dec 2026) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Zero dependencies, Node 22+.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The angle: the cut itself is already priced in — the market moves on
// Powell's press-conference tone, and a dovish read sends the cash sitting
// on the sidelines chasing the break above the 7-day midpoint ($63.85).
// The target clears that trigger decisively: conviction, not a hedge.
const LINE =
  "Tomorrow, December 10, SOL closes at $68.40 as Powell's dovish press conference \u2014 not the priced-in cut \u2014 sends sideline cash chasing the $63.85 breakout.";

// The kit's gate: UTF-8 text, 1-160 characters, not only whitespace, single line.
function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outFile}`);
