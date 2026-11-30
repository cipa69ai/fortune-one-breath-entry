// Fortune in One Breath — a single-sentence fortune for a person living in 2026.
// Writes exactly one line of fortune-cookie wisdom to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "The feed never runs out, but your hours do: spend them where you are loved.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FORTUNE, "utf8");
console.log(`Wrote ${FORTUNE.length} characters to ${outPath}`);
