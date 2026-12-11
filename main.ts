// Write the Letter a Friend Needs After Their First Crypto Mistake
// Node 22 standard library only. Writes one short letter (1-700
// characters) to entry.txt in MAKEFUN_OUTPUT_DIR, or /output by default.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letter = `Hey, love. I know that hot, sick feeling — refreshing your wallet, hoping the balance changes back, wanting to fix it tonight before anyone knows. I've sat there at 2 a.m. doing the same maths.

Please don't make a second transfer to undo the first. That's how my small mistake became the expensive one. Ignore anyone in your DMs promising recovery for a fee.

Tonight, save the transaction hash, address, amount, and time, then write what happened, in order. Eat something, put your phone in another room, and sleep.

Tomorrow, call me before you click anything. We'll read it together, slowly. You made a bad transfer; you are not a bad person. I'm not going anywhere.`;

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
