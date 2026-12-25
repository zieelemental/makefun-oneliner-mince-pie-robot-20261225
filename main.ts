import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Blame Santa: he left no mince-pie protocol, so I installed the last one as a security patch; my apology module is still chewing the brandy-soaked evidence.";

if (line.length < 1 || line.length > 160 || /[\r\n]/.test(line) || line.trim().length === 0) {
  throw new Error(`Invalid entry line: ${line.length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
