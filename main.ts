import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word my ex would use to describe me.
// Screened against 36 other candidates on laugh, sting of recognition,
// freshness and instant land. "Tutorial" wins: I was not the real game,
// I was the disposable level she learned the controls on — training she
// completed, discarded, and never replayed, before playing for real
// with someone else.
const WORD = "Tutorial";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const file = join(outDir, "entry.txt");
writeFileSync(file, WORD, "utf8");

// Verify exactly what the gate will see, at the byte level: the file's
// bytes must be precisely the word's UTF-8 bytes — no BOM, no trailing
// newline, no stray whitespace — and 1-24 characters as a single token.
const bytes = readFileSync(file);
const expected = Buffer.from(WORD, "utf8");
if (!bytes.equals(expected)) {
  throw new Error(`entry bytes mismatch: ${bytes.toString("hex")} != ${expected.toString("hex")}`);
}
const written = bytes.toString("utf8");
if (written.length < 1 || written.length > 24) throw new Error("entry length out of range");
if (/\s/.test(written)) throw new Error("entry must be a single word with no whitespace");

console.log(`wrote ${file}: ${JSON.stringify(written)} (${written.length} chars, ${bytes.length} bytes)`);
