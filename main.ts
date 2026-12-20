import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One line a toddler says while negotiating bedtime with a parent.
// Beat 1: the parent's own rule, quoted back ("bed at eight").
// Beat 2: the toddler reads eight as an age and checks it against three.
// Beat 3: the bill lands on the parent — five more years awake.
const entry =
  "Mama, you said bed at eight, but I'm only three, so I get five more years awake.";

// Gate self-check: UTF-8 text, 1-120 characters, truly one line.
if (
  entry.length < 1 ||
  entry.length > 120 ||
  entry.trim().length === 0 ||
  entry.includes("\n") ||
  !entry.endsWith(".")
) {
  console.error(`gate check failed: ${entry.length} chars`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
const outPath = outDir ? join(outDir, "entry.txt") : "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
