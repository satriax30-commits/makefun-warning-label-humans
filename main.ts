// The Most Honest Warning Label for Humans
// u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
//
// Writes one deterministic warning label to /output/entry.txt.
// The label follows the proven winner shape: a formal "WARNING:" plus
// ONE specific, named human absurdity (a number, a time, a concrete
// scene) with the twist landing in the final clause.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: Do not ask contents how they are, because a 4-second pause means you have agreed to a 27-minute story about their neighbour's fence.";

// Gate check (kit RULES.txt): UTF-8, 1-180 chars, at most 25 words,
// one line, plain text. Fail loudly instead of writing a bad entry.
if (
  LABEL.length < 1 ||
  LABEL.length > 180 ||
  LABEL.trim().split(/\s+/).length > 25 ||
  LABEL.includes("\n")
) {
  throw new Error("Label violates the kit gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LABEL, "utf8");
