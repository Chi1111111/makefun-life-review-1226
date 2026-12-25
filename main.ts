// Funniest one-line review of your own year — make.fun entry generator.
// Writes the one-sentence review to entry.txt and prints JSON.
// No dependencies. Run with Node.js 22.6+ (type stripping handles .ts):
//   node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry =
  "A beautifully shot mess with no plot, pacing issues, and a lead who keeps promising the sequel will explain everything.";

const MAX_CHARACTERS = 160;
if (entry.length === 0 || entry.length > MAX_CHARACTERS) {
  throw new Error(`Entry must be 1-${MAX_CHARACTERS} characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line");
}
const terminators = (entry.match(/[.!?]/g) || []).length;
if (terminators !== 1 || entry.trim() !== entry) {
  throw new Error(`Entry must be exactly one trimmed sentence, got ${terminators} terminators`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(JSON.stringify({ entry, characters: entry.length }));
