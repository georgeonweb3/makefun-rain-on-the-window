// One Good Line: Rain on the Window — make.fun program/v1 entry (Node 22).
// Blind tournament winner (6-0 over five rivals + control), extra-mile
// sound fix: "each bead holding" softens the cadence into three beats
// and lets the sibilance carry; the upside-down street image is kept.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Rain beaded on the glass, each bead holding the street upside down, smaller and brighter than the real one.";

const MAX_CHARS = 200;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  if (text.length > MAX_CHARS) throw new Error(`gate: ${text.length} chars, max ${MAX_CHARS}`);
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  if (sentences !== 1) throw new Error(`brief: ${sentences} sentences, exactly one required`);
  if (!text.toLowerCase().includes("rain")) throw new Error("brief: must evoke rain on a window");
  if (!text.includes("glass")) throw new Error("brief: needs the window itself");
  if (!text.includes("upside down")) throw new Error("brief: the bead must carry its fresh image");
  if (!text.endsWith("the real one.")) throw new Error("brief: final words must carry the weight");
}

function main(): void {
  checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, LINE, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== LINE) throw new Error("verify: entry.txt mismatch");
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
    throw new Error("verify: entry.txt byte length mismatch");
  }
  checkGate(written);
}

main();
