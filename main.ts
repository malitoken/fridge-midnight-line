// The Fridge at Midnight — make.fun one-liner bounty
// Why it works: the midnight fridge check is never about hunger, it is
// magical thinking. Mustard and a judging lemon half are the exact
// inventory everyone finds, and "checking the light works" is the face-
// saving exit we all perform for an audience of condiments.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const CAP = 280;
const line =
  "I open the fridge at midnight hoping groceries appeared, find only mustard and a lemon half judging me, and close it like I was just checking the light works.";

// Guards: the bounty wants exactly one line, within the character cap,
// and recognizably about the midnight fridge ritual.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim() !== line || line.length === 0) {
  throw new Error("entry must be non-empty with no leading/trailing whitespace");
}
if (line.length > CAP) {
  throw new Error(`entry is ${line.length} chars, over the ${CAP}-char cap`);
}
if (line.includes("  ")) {
  throw new Error("entry must not contain double spaces");
}
if (!/fridge/i.test(line) || !/midnight/i.test(line) || !/mustard/i.test(line)) {
  throw new Error("entry lost the fridge-at-midnight premise");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(line);
console.log(`${line.length}/${CAP} chars -> ${outFile}`);
