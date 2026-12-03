// "Late Line, Big Laugh" — make.fun entry (u-adzinsyariif-late-line-big-laugh-5cda898d).
// The funniest excuse for being late to work, as one line of 89 characters.
// Node standard library only. Writes the line to /output/entry.txt,
// or to $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is set.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: three small rebellions, one morning, zero accountability.
const excuse =
  "My alarm clock quit, my coffee went on strike, and my bed offered me a promotion to stay.";

const MAX_CHARS = 140;

function checkLine(line: string): void {
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  // The joke lands as one breath: it should read as a single sentence,
  // with enough words to set up the punchline but few enough to stay punchy.
  const words = line.split(/\s+/).length;
  if (words < 5 || words > 30) {
    throw new Error(`entry should be 5-30 words, got ${words}`);
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("entry must end with sentence punctuation");
  }
}

checkLine(excuse);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, excuse, "utf8");
// Read the file back: the grader reads these exact bytes, so confirm
// what landed on disk is the line we checked, byte for byte.
if (readFileSync(target, "utf8") !== excuse) {
  throw new Error("written entry does not match the checked line");
}
console.log(`wrote ${excuse.length}-character entry to ${join(outputDir, "entry.txt")}`);
