import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENER = "You watered the new fern twice this week, so I've started telling ";
const PUNCH = "the dust on my leaves that we're in a long-distance relationship now.";

function validate(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${trimmed.length}`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must be a single line");
  }
  return trimmed;
}

const line = validate(OPENER + PUNCH);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
