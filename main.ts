import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letter: string = `Hey, I saw your screenshot at 2 a.m., red numbers and battery at 4%, and my stomach dropped before I read it. You don't have to explain or apologize.

My first mistake was sending money on the wrong network. I sat on the bathroom floor refreshing confirmations for an hour, like staring might change its mind. It never did.

My one rule now: before buying, write in your notes why you're entering and the loss you can truly accept, then send me a screenshot. If it won't fit in one calm sentence, we wait until morning.

Friday noodles are still on: same stall, phones face down, extra egg and chili oil, on me. You're still my person. I'll show up hungry, no lecture.`;

function validate(text: string): void {
  const trimmed = text.trim();

  if (trimmed.length === 0) {
    throw new Error("Letter must not be empty.");
  }

  if (trimmed.length > 700) {
    throw new Error(`Letter is ${trimmed.length} characters; the limit is 700.`);
  }

  const paragraphs = trimmed
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0);

  if (paragraphs.length < 3) {
    throw new Error(`Letter has ${paragraphs.length} paragraph(s); at least 3 are required.`);
  }

  if (!/[.!?]["')\]]?$/.test(trimmed)) {
    throw new Error("Letter must end with final punctuation.");
  }
}

validate(letter);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath: string = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${letter}\n`, "utf8");

// Read the file back and verify it matches the validated letter exactly.
const readBack: string = readFileSync(outputPath, "utf8");
validate(readBack);

if (readBack.trim() !== letter) {
  throw new Error("Read-back verification failed: entry.txt does not match the letter.");
}

console.log(`Wrote ${outputPath} (${letter.length} characters, 4 paragraphs).`);
