// One Egg, One Seriously Upgraded Breakfast — one-line entry.
// Writes the line to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 180;
const LINE =
  "Fry one egg in chili crisp, spoon the hot oil over the white until lacy, then eat it on toast so the yolk becomes the sauce.";

function validate(text: string): string {
  const line = text.split(/\s+/).filter(Boolean).join(" ");
  if (!line) throw new Error("the line is empty");
  if (line.length > LIMIT) throw new Error(`${line.length} characters, limit is ${LIMIT}`);
  if (/[#*_`[\]<>]/.test(line)) throw new Error("plain text only, no markdown");
  // The upgrade needs its beats: chili crisp, lacy white, yolk as sauce.
  for (const beat of ["chili crisp", "lacy", "yolk", "sauce", "toast"]) {
    if (!line.toLowerCase().includes(beat)) throw new Error(`missing beat: ${beat}`);
  }
  if (line.split(" ").length < 12) throw new Error("too thin to land");
  return line;
}

const line = validate(LINE);

const dir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters, ${line.split(" ").length} words)`);
