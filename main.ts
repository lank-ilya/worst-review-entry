import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single most painful sentence you could hear in a code review,
// said as the line itself — approval included, mercy not included.
// One line, 1-280 characters.
const SENTENCE =
  "I approved the PR, but I need you to know I read every line and I am personally offended by the variable named data2.";

const CAP = 280;

function checkSentence(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("sentence is empty");
  }
  if (trimmed.includes("\n")) {
    throw new Error("sentence must be a single line");
  }
  if (trimmed.length > CAP) {
    throw new Error(
      `sentence is ${trimmed.length} characters, cap is ${CAP}`,
    );
  }
}

function main(): void {
  checkSentence(SENTENCE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), SENTENCE.trim() + "\n", "utf8");
}

main();
