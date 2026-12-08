import { mkdirSync, writeFileSync, chmodSync, readFileSync, statSync } from "node:fs";

const line =
  "Recalculating: in 47 feet, turn sharp left through the cornfield and follow the John Deere.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);

// Read back and prove the entry is exactly the line, inside the 1-200 char gate.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("entry.txt does not match the line");
}
if (back.length < 1 || back.length > 200) {
  throw new Error(`entry length ${back.length} is outside the 1-200 gate`);
}
const mode = statSync("/output/entry.txt").mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`entry mode ${mode.toString(8)} is not 0644`);
}
