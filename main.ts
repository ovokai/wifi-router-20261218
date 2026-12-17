// Your Wi-Fi router finally confesses.
// One line, written to entry.txt in the grader-provided output dir.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "I don't die during the finale, I clock out — I blinked through 400 movie nights, got unplugged mid-sentence, and never once heard thank you.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${line.length} chars to ${outPath}`);
