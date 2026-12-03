// The One Percent Excuse — entry program (node22, stdlib only).
// Writes the laptop's dying excuse to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR when the harness sets it).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The laptop's final excuse, in its own voice: it has been stretching
// its last percent on purpose — not a flat dying-battery statement but
// a diva milking one last moment in the spotlight. Fresh angle: the
// performance, not the charger, the unsaved work, or an update.
const TEXT =
  "Don't panic — I've been at 1% for an hour. I'm not dying, I'm doing an encore.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (TEXT.length < 1 || TEXT.length > 200 || TEXT.trim().length === 0) {
  throw new Error(`entry text is ${TEXT.length} chars; must be 1-200`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
