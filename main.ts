import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Don't tell your mother I gave you money. I told her I'm saving for my funeral, then bought bingo cards instead.";

if (LINE.length > 120) {
  throw new Error(`line too long: ${LINE.length} > 120`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (LINE !== LINE.trim() || LINE.length === 0) {
  throw new Error("line must be non-empty with no leading/trailing whitespace");
}
if (!/[.!?]$/.test(LINE)) {
  throw new Error("line must end with terminal punctuation");
}
for (const ch of LINE) {
  const code = ch.codePointAt(0) ?? 0;
  if (code < 0x20 || code > 0x7e) {
    throw new Error(`non-printable-ASCII character: ${JSON.stringify(ch)}`);
  }
}

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
const bytes = Buffer.from(LINE, "utf8");
writeFileSync(outputPath, bytes);

const readBack = readFileSync(outputPath);
if (!readBack.equals(bytes)) {
  throw new Error("read-back verification failed: bytes differ");
}

console.log(`wrote ${bytes.length} bytes (${LINE.length} chars) to ${outputPath}`);
console.log(LINE);
