// Write the Letter a Friend Needs After Their First Crypto Mistake
// Node 22 standard library only. Writes one short letter (1-700
// characters) to entry.txt in MAKEFUN_OUTPUT_DIR, or /output by default.
// The letter opens on a 2 a.m. screenshot, admits the writer's own
// wrong-network mistake, and hands over one rule: write the reason for
// entering and the acceptable loss in your notes, and screenshot it to
// a friend before buying.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letter = `Hey. That screenshot you sent at 2 a.m. — I recognised the feeling before I even read the numbers.

My first mistake was sending money on the wrong network. I watched it confirm, block after block, knowing nothing would pull it back. I refreshed anyway, for an hour.

Here's the one rule I actually keep, and I'm handing it to you: before you buy, write in your notes why you're entering and the loss you can accept, then send me a screenshot. If the reason won't fit in one calm sentence, don't enter.

Friday noodles, same as always, phones face-down on the table, your extra egg on me. You're still the same person you were before that screenshot — and I'm still coming hungry.`;

function validateLetter(text: string): number {
  const characters = [...text].length;
  const paragraphs = text.split("\n\n");
  const words = text.trim().split(/\s+/u).filter(Boolean);

  const problems: string[] = [];
  if (characters < 1 || characters > 700) {
    problems.push(`must be 1-700 characters, got ${characters}`);
  }
  if (text.trim() === "" || text !== text.trim()) {
    problems.push("must not be empty or have leading/trailing whitespace");
  }
  if (/[\r\t\f\v]|[^\P{C}\n]/u.test(text)) {
    problems.push("must not contain tabs, carriage returns, or control characters");
  }
  if (/ {2,}|\n{3,}/u.test(text)) {
    problems.push("must not contain double spaces or more than one blank line");
  }
  if (paragraphs.length < 3 || paragraphs.some((p) => p.trim() === "")) {
    problems.push("must contain at least three non-empty paragraphs");
  }
  if (words.length < 50) {
    problems.push(`must be a substantive letter, got only ${words.length} words`);
  }
  if (!/[.!?]$/u.test(text)) {
    problems.push("must end with sentence punctuation");
  }
  if (/\b(?:TODO|FIXME|lorem ipsum)\b|\[[^\]]+\]|\{[^}]+\}/iu.test(text)) {
    problems.push("must not contain placeholders");
  }

  if (problems.length > 0) {
    throw new Error(`invalid letter: ${problems.join("; ")}`);
  }
  return characters;
}

const characters = validateLetter(letter);

const configuredOutputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
const outputDir = configuredOutputDir ? configuredOutputDir : "/output";
mkdirSync(outputDir, { recursive: true });
const destination = join(outputDir, "entry.txt");
writeFileSync(destination, letter, "utf8");
console.log(`${destination} (${characters} characters)`);
