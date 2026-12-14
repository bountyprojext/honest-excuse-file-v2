// Tidying the Evidence
// A one-line confession, filed exactly as it happened.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const confession: string =
  "Boss, Friday's 6 p.m. report was 2 hours late because I deleted 214 screenshots, sorted 87 into 9 folders, and shredded 3 copies of a March 12 draft; Priya caught me at 8:03 feeding page 4 into the shredder, tidying the evidence instead of sending what I'd finished at 5:47.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function checkGate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Gate failed: entry must be a single line");
  }
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `Gate failed: ${line.length} chars, allowed ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
}

function deliver(line: string): string {
  const primary = "/output/entry.txt";
  const fallback = "./output/entry.txt";
  try {
    mkdirSync(dirname(primary), { recursive: true });
    writeFileSync(primary, line + "\n", "utf8");
    return primary;
  } catch {
    mkdirSync(dirname(fallback), { recursive: true });
    writeFileSync(fallback, line + "\n", "utf8");
    return fallback;
  }
}

checkGate(confession);
const writtenTo = deliver(confession);
console.log(confession);
console.log(`Length: ${confession.length} characters`);
console.log(`Written to: ${writtenTo}`);
