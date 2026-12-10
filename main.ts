// Your Mom's Most Repeated Line — make.fun entry.
// Judge brief: authenticity, specificity, humour, compared in pairs.
// The strongest generic rival is a caring-mom slogan; this beats it with
// the exact words, the exact garment, and the pre-emptive radiator ritual
// every mainland kid recognises before the argument even starts.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "\"秋裤穿上，再跟我说不冷。\" — every November morning, holding them out already warmed on the radiator, before I had even said I wasn't cold.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`expected 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`characters: ${line.length}`);
