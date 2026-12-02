// The Microwave's Best Excuse — make.fun entry.
// Writes the microwave's one-line excuse (cold food, plate still spinning) to /output/entry.txt.
// Gate: UTF-8, 1..280 characters, not only white space; one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry, heating the food is a premium feature; your free tier only includes the light, the hum and a scalding-hot bowl.";

const MAX_CHARS = 280;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`excuse is ${chars} chars; gate allows 1..${MAX_CHARS}`);
  if (text.trim().length === 0) throw new Error("excuse is only white space");
  if (/[\r\n]/.test(text)) throw new Error("excuse must be a single line");
}

checkGate(EXCUSE);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(`wrote ${[...EXCUSE].length} chars to ${join(outDir, "entry.txt")}`);
