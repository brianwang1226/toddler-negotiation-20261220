// Three broccolis buys dessert for two: the toddler opens with
// "Mama," and has already closed with the dinosaur; parent just signs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Mama, I eat 3 broccolis, then me and dinosaur get dessert. He said yes.";

const chars = [...line].length;
if (chars < 1 || chars > 120 || line.includes("\n")) {
  throw new Error(`entry is ${chars} chars, outside the 1-120 one-line gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
